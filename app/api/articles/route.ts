import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db/mongodb';
import Article from '@/lib/models/Article';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const city = searchParams.get('city');
    const state = searchParams.get('state');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const status = searchParams.get('status'); // verified, unverified, opinion
    const skip = (page - 1) * limit;

    if (!city && !state) {
      return NextResponse.json(
        { error: 'City or state is required' },
        { status: 400 }
      );
    }

    await connectDB();

    // Build query - prioritize state match for regional news
    const query: any = {};
    
    // Always match by state if provided (to show regional news)
    if (state) {
      query['location.state'] = new RegExp(state, 'i');
    }
    
    // Optionally filter by city if provided
    if (city) {
      query['location.city'] = new RegExp(city, 'i');
    }
    
    if (status) {
      query['credibility.status'] = status;
    }

    console.log('Articles query:', JSON.stringify(query));

    // Get articles
    const articles = await Article.find(query)
      .sort({ publishedAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Article.countDocuments(query);

    return NextResponse.json({
      articles,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching articles:', error);
    return NextResponse.json(
      { error: 'Failed to fetch articles' },
      { status: 500 }
    );
  }
}
