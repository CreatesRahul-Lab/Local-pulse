import connectDB from '@/lib/db/mongodb';
import Article from '@/lib/models/Article';
import { verifyArticle, generateEmbedding } from '@/lib/services/ai';
import { broadcastArticle } from '@/lib/sse/broadcast';
import { nanoid } from 'nanoid';
import Parser from 'rss-parser';

const parser = new Parser({
  customFields: {
    item: ['media:content', 'description', 'content:encoded'],
  },
});

// RSS feeds for regional news (can be extended)
const RSS_FEEDS = [
  'https://timesofindia.indiatimes.com/rssfeeds/4118245.cms',
  'https://www.tribuneindia.com/rss/chandigarh',
  'https://indianexpress.com/section/cities/chandigarh/feed/',
  'https://www.hindustantimes.com/feeds/rss/chandigarh/rssfeed.xml',
];

export interface LocationShape {
  city: string;
  state: string;
  country?: string;
  latitude?: number;
  longitude?: number;
}

export async function runRssScrape(location: LocationShape) {
  await connectDB();

  const savedArticles: any[] = [];
  let scrapedCount = 0;

  for (const feedUrl of RSS_FEEDS) {
    try {
      const feed = await parser.parseURL(feedUrl);

      for (const item of (feed.items || []).slice(0, 10)) {
        try {
          scrapedCount++;

          const url = (item.link || item.guid || '').toString();
          if (!url) continue;

          // Check if already exists
          const existing = await Article.findOne({ url });
          if (existing) continue;

          const content = (item['content:encoded'] || item.content || item.description || '').toString();
          const cleanContent = content.replace(/<[^>]*>/g, '').trim();

          if (!cleanContent || cleanContent.length < 50) continue;

          const source = feedUrl.includes('tribuneindia')
            ? 'The Tribune'
            : feedUrl.includes('timesofindia')
            ? 'Times of India'
            : feedUrl.includes('indianexpress')
            ? 'Indian Express'
            : feedUrl.includes('hindustantimes')
            ? 'Hindustan Times'
            : 'Unknown';

          // AI verification
          const verification = await verifyArticle(item.title || '', cleanContent, source);

          // Embedding
          const embedding = await generateEmbedding(cleanContent.substring(0, 500));

          const article = await Article.create({
            title: item.title,
            content: cleanContent,
            summary: verification.summary,
            url,
            source,
            location: { city: location.city, state: location.state, country: location.country || 'India', latitude: location.latitude, longitude: location.longitude },
            publishedAt: item.pubDate ? new Date(item.pubDate) : new Date(),
            credibility: verification.credibility,
            imageUrl: (item as any).enclosure?.url || null,
            author: (item as any).creator || null,
            embedding,
            clusterID: nanoid(),
            isVerified: verification.credibility.status === 'verified',
          });

          savedArticles.push(article);

          try {
            broadcastArticle(article);
          } catch (err) {
            console.error('Broadcast failed for article', err);
          }

          // small pause to avoid rate limiting on AI
          await new Promise((r) => setTimeout(r, 800));
        } catch (err) {
          console.error('Error processing item from feed', feedUrl, err);
        }
      }
    } catch (err) {
      console.error('Error fetching RSS feed', feedUrl, err);
    }
  }

  return {
    success: true,
    scraped: scrapedCount,
    saved: savedArticles.length,
    articles: savedArticles.map((a) => ({ id: a._id, title: a.title })),
  };
}
