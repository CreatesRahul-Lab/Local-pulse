import { NewsSource } from '@/types';

// Regional news sources database
export const NEWS_SOURCES: NewsSource[] = [
  // Punjab
  {
    name: 'Punjab Kesari',
    url: 'https://www.punjabkesari.in/punjab',
    regions: ['Punjab', 'Chandigarh'],
  },
  {
    name: 'Tribuneindia - Punjab',
    url: 'https://www.tribuneindia.com/news/punjab',
    regions: ['Punjab', 'Chandigarh'],
  },
  // Delhi
  {
    name: 'Times of India - Delhi',
    url: 'https://timesofindia.indiatimes.com/city/delhi',
    regions: ['Delhi', 'New Delhi'],
  },
  {
    name: 'Hindustan Times - Delhi',
    url: 'https://www.hindustantimes.com/cities/delhi-news',
    regions: ['Delhi', 'New Delhi'],
  },
  // Maharashtra
  {
    name: 'Mumbai Mirror',
    url: 'https://mumbaimirror.indiatimes.com/',
    regions: ['Maharashtra', 'Mumbai'],
  },
  {
    name: 'Times of India - Mumbai',
    url: 'https://timesofindia.indiatimes.com/city/mumbai',
    regions: ['Maharashtra', 'Mumbai'],
  },
  // Karnataka
  {
    name: 'Times of India - Bangalore',
    url: 'https://timesofindia.indiatimes.com/city/bengaluru',
    regions: ['Karnataka', 'Bangalore', 'Bengaluru'],
  },
  {
    name: 'Deccan Herald',
    url: 'https://www.deccanherald.com/karnataka',
    regions: ['Karnataka', 'Bangalore', 'Bengaluru'],
  },
  // Tamil Nadu
  {
    name: 'The Hindu - Tamil Nadu',
    url: 'https://www.thehindu.com/news/cities/chennai/',
    regions: ['Tamil Nadu', 'Chennai'],
  },
  {
    name: 'Times of India - Chennai',
    url: 'https://timesofindia.indiatimes.com/city/chennai',
    regions: ['Tamil Nadu', 'Chennai'],
  },
  // West Bengal
  {
    name: 'Times of India - Kolkata',
    url: 'https://timesofindia.indiatimes.com/city/kolkata',
    regions: ['West Bengal', 'Kolkata'],
  },
  {
    name: 'Telegraph India - Kolkata',
    url: 'https://www.telegraphindia.com/west-bengal',
    regions: ['West Bengal', 'Kolkata'],
  },
  // Uttar Pradesh
  {
    name: 'Times of India - Lucknow',
    url: 'https://timesofindia.indiatimes.com/city/lucknow',
    regions: ['Uttar Pradesh', 'Lucknow'],
  },
  {
    name: 'Hindustan Times - UP',
    url: 'https://www.hindustantimes.com/cities/lucknow-news',
    regions: ['Uttar Pradesh', 'Lucknow'],
  },
  // Generic fallback sources
  {
    name: 'The Hindu - National',
    url: 'https://www.thehindu.com/news/national/',
    regions: ['India'],
  },
  {
    name: 'NDTV India',
    url: 'https://www.ndtv.com/india',
    regions: ['India'],
  },
];

export function getSourcesForRegion(state: string, city?: string): NewsSource[] {
  const sources = NEWS_SOURCES.filter((source) => {
    return source.regions.some((region) => {
      const regionLower = region.toLowerCase();
      const stateLower = state.toLowerCase();
      const cityLower = city?.toLowerCase() || '';
      
      return regionLower === stateLower || 
             regionLower === cityLower ||
             regionLower === 'india'; // Always include national sources
    });
  });

  // If no specific sources found, return national sources
  if (sources.length === 0) {
    return NEWS_SOURCES.filter(s => s.regions.includes('India'));
  }

  return sources;
}
