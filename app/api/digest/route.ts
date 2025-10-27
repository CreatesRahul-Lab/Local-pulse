import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db/mongodb';
import Article from '@/lib/models/Article';
import DailyDigest from '@/lib/models/DailyDigest';
import { generateDailyDigest } from '@/lib/services/ai';
import { broadcastDigest } from '@/lib/sse/broadcast';
import { startOfDay, endOfDay } from 'date-fns';

export async function POST(req: NextRequest) {
  try {
    // Verify cron secret
    const authHeader = req.headers.get('authorization');
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { city, state, country = 'India', latitude, longitude } = body;

    if (!city || !state) {
      return NextResponse.json(
        { error: 'City and state are required' },
        { status: 400 }
      );
    }

    await connectDB();

    const today = new Date();
    const start = startOfDay(today);
    const end = endOfDay(today);

    // Get verified articles from today
    const articles = await Article.find({
      'location.city': new RegExp(city, 'i'),
      'location.state': new RegExp(state, 'i'),
      isVerified: true,
      publishedAt: { $gte: start, $lte: end },
    })
      .sort({ upvotes: -1, publishedAt: -1 })
      .limit(10)
      .lean();

    if (articles.length === 0) {
      return NextResponse.json({
        message: 'No articles found for today',
        articleCount: 0,
      });
    }

    // Generate digest summary using AI
    const articlesForDigest = articles.map(a => ({
      title: a.title,
      summary: a.summary || a.content.substring(0, 150),
    }));

    const summary = await generateDailyDigest(articlesForDigest);

    // Save digest
    const digest = await DailyDigest.create({
      location: { city, state, country, latitude, longitude },
      date: today,
      summary,
      articleCount: articles.length,
      topStories: articles.slice(0, 5).map(a => a.title),
    });

    // Broadcast digest to SSE clients
    try {
      broadcastDigest(digest);
    } catch (error) {
      console.error('Failed to broadcast digest:', error);
    }

    return NextResponse.json({
      success: true,
      digest: {
        id: digest._id,
        summary: digest.summary,
        articleCount: digest.articleCount,
      },
    });
  } catch (error) {
    console.error('Digest generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate digest' },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const city = searchParams.get('city');
    const state = searchParams.get('state');

    if (!city && !state) {
      return NextResponse.json(
        { error: 'City or state is required' },
        { status: 400 }
      );
    }

    await connectDB();

    const query: any = {};
    if (city) query['location.city'] = new RegExp(city, 'i');
    if (state) query['location.state'] = new RegExp(state, 'i');

    const digest = await DailyDigest.findOne(query)
      .sort({ date: -1 })
      .lean();

    // Return null digest instead of 404 - this is expected when no digest exists yet
    return NextResponse.json({ digest: digest || null });
  } catch (error) {
    console.error('Error fetching digest:', error);
    return NextResponse.json(
      { error: 'Failed to fetch digest' },
      { status: 500 }
    );
  }
}
