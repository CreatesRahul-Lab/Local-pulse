import { NextRequest, NextResponse } from 'next/server';
import { runRssScrape } from '@/lib/services/rssScraper';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { city, state, country = 'India', latitude, longitude } = body;

    if (!city || !state) {
      return NextResponse.json({ error: 'City and state are required' }, { status: 400 });
    }

    // Run the scraper without requiring CRON_SECRET (triggered by client)
    const result = await runRssScrape({ city, state, country, latitude, longitude });

    return NextResponse.json(result);
  } catch (error) {
    console.error('Trigger scrape error:', error);
    return NextResponse.json({ error: 'Failed to run scraper', details: error instanceof Error ? error.message : 'Unknown' }, { status: 500 });
  }
}
