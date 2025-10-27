import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db/mongodb';
import Article from '@/lib/models/Article';
import { verifyArticle, generateEmbedding } from '@/lib/services/ai';
import { broadcastArticle } from '@/lib/sse/broadcast';
import { nanoid } from 'nanoid';
import Parser from 'rss-parser';

export const maxDuration = 300; // 5 minutes for serverless function

const parser = new Parser({
  customFields: {
    item: ['media:content', 'description', 'content:encoded']
  }
});

// RSS feeds for Indian news sources
const RSS_FEEDS = [
  'https://timesofindia.indiatimes.com/rssfeeds/4118245.cms', // Chandigarh Times
  'https://www.tribuneindia.com/rss/chandigarh', // Tribune Chandigarh
  'https://indianexpress.com/section/cities/chandigarh/feed/', // Indian Express Chandigarh
  'https://www.hindustantimes.com/feeds/rss/chandigarh/rssfeed.xml', // HT Chandigarh
];

import { runRssScrape } from '@/lib/services/rssScraper';

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization');
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { city, state, country = 'India', latitude, longitude } = body;

    if (!city || !state) {
      return NextResponse.json({ error: 'City and state are required' }, { status: 400 });
    }

    const result = await runRssScrape({ city, state, country, latitude, longitude });

    return NextResponse.json(result);
  } catch (error) {
    console.error('Scraping error:', error);
    return NextResponse.json(
      { error: 'Failed to scrape articles', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
