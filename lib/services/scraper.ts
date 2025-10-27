import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';
import { NewsSource } from '@/types';

export interface ScrapedArticle {
  title: string;
  url: string;
  content: string;
  publishedAt?: Date;
  imageUrl?: string;
  author?: string;
}

// For local development vs production
const isDev = process.env.NODE_ENV === 'development';

export async function scrapeNewsSource(source: NewsSource): Promise<ScrapedArticle[]> {
  let browser = null;

  try {
    // Launch browser - different setup for dev vs production
    if (isDev) {
      // For local development, use local Chrome
      browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
      });
    } else {
      // For Vercel/production, use chromium layer
      browser = await puppeteer.launch({
        args: chromium.args,
        defaultViewport: { width: 1280, height: 720 },
        executablePath: await chromium.executablePath(),
        headless: true,
      });
    }

    const page = await browser.newPage();
    
    // Set user agent to avoid bot detection
    await page.setUserAgent(
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    );

    await page.goto(source.url, { 
      waitUntil: 'networkidle2',
      timeout: 30000 
    });

    // Generic scraping logic - tries to find article links and extract content
    const articles = await page.evaluate(() => {
      const results: ScrapedArticle[] = [];
      
      // Common selectors for news article links
      const selectors = [
        'article a[href]',
        '.story a[href]',
        '.news-item a[href]',
        'h2 a[href]',
        'h3 a[href]',
        '.headline a[href]',
        '[class*="story"] a[href]',
        '[class*="article"] a[href]',
      ];

      const links: HTMLAnchorElement[] = [];
      
      for (const selector of selectors) {
        const elements = document.querySelectorAll(selector);
        elements.forEach((el) => {
          if (el instanceof HTMLAnchorElement && el.href) {
            links.push(el);
          }
        });
        if (links.length >= 5) break; // Found enough links
      }

      // Extract unique article links
      const seen = new Set<string>();
      
      for (const link of links.slice(0, 10)) {
        if (seen.has(link.href)) continue;
        seen.add(link.href);

        // Extract text content
        const title = link.textContent?.trim() || '';
        if (!title || title.length < 10) continue;

        // Try to find associated content
        let content = '';
        const parent = link.closest('article, .story, .news-item, div');
        if (parent) {
          const paragraphs = parent.querySelectorAll('p');
          content = Array.from(paragraphs)
            .map(p => p.textContent?.trim())
            .filter(Boolean)
            .join(' ');
        }

        // Try to find image
        let imageUrl = '';
        if (parent) {
          const img = parent.querySelector('img');
          if (img?.src) {
            imageUrl = img.src;
          }
        }

        results.push({
          title,
          url: link.href,
          content: content || title,
          imageUrl,
        });

        if (results.length >= 5) break;
      }

      return results;
    });

    await browser.close();

    // Filter and clean results
    return articles
      .filter(a => a.title.length >= 10 && a.url.startsWith('http'))
      .map(a => ({
        ...a,
        publishedAt: new Date(), // Default to now; could be enhanced with date parsing
      }));

  } catch (error) {
    console.error(`Error scraping ${source.name}:`, error);
    if (browser) {
      await browser.close();
    }
    return [];
  }
}

export async function scrapeMultipleSources(sources: NewsSource[]): Promise<ScrapedArticle[]> {
  const results = await Promise.allSettled(
    sources.map(source => scrapeNewsSource(source))
  );

  const articles: ScrapedArticle[] = [];
  
  results.forEach(result => {
    if (result.status === 'fulfilled') {
      articles.push(...result.value);
    }
  });

  // Remove duplicates based on URL
  const uniqueArticles = Array.from(
    new Map(articles.map(a => [a.url, a])).values()
  );

  return uniqueArticles;
}
