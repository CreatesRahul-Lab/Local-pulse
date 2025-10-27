# LocalPulse - Architecture & Implementation Guide

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         User Browser                         │
│  ┌────────────┐  ┌──────────────┐  ┌────────────────────┐  │
│  │ Geolocation│  │  News Feed   │  │  Article Detail    │  │
│  │  Detector  │  │  (Filtering) │  │  (Comments/Votes)  │  │
│  └────────────┘  └──────────────┘  └────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    Next.js API Routes                        │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │ Articles │  │  Scraper │  │Community │  │  Digest  │   │
│  │   API    │  │  (Cron)  │  │   API    │  │   API    │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
         │              │              │              │
         ▼              ▼              ▼              ▼
┌─────────────────────────────────────────────────────────────┐
│                      Services Layer                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │ Puppeteer│  │ Gemini AI│  │  MongoDB │  │  Pusher  │   │
│  │ Scraper  │  │Verification│ │  (Atlas) │  │(Realtime)│   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
```

---

## 📊 Data Flow

### 1. News Scraping & Verification Pipeline

```
[Vercel Cron Job] (Every 30 min)
    │
    ▼
[/api/scrape] 
    │
    ├──► Get regional news sources (based on location)
    │
    ├──► Puppeteer scrapes articles (Serverless Chromium)
    │       └──► Extract: title, content, URL, image, author
    │
    ├──► For each article:
    │       │
    │       ├──► Check if URL already exists in DB
    │       │
    │       ├──► Send to Gemini AI for verification
    │       │       └──► Returns: credibility score, bias, summary
    │       │
    │       ├──► Generate embeddings (for clustering)
    │       │
    │       └──► Save to MongoDB
    │
    ├──► Cluster similar articles (cosine similarity ≥75%)
    │
    └──► Notify frontend via Pusher (optional)
```

### 2. User Interaction Flow

```
[User Opens App]
    │
    ▼
[Geolocation Detection]
    ├──► Browser API (navigator.geolocation)
    ├──► Reverse Geocode (OpenStreetMap)
    └──► Fallback: IP Geolocation
    │
    ▼
[Fetch Articles] (/api/articles?city=X&state=Y)
    ├──► Query MongoDB by location
    ├──► Apply filters (verified/unverified/opinion)
    └──► Return paginated results
    │
    ▼
[Display Feed]
    ├──► Show credibility badges
    ├──► Display AI summaries
    └──► Enable voting/commenting
```

### 3. Daily Digest Generation

```
[Vercel Cron Job] (6 AM Daily)
    │
    ▼
[/api/digest]
    │
    ├──► Get verified articles from last 24 hours
    │
    ├──► Sort by upvotes + recency
    │
    ├──► Send top 10 to Gemini AI
    │       └──► Generate 150-200 word summary
    │
    └──► Save to DailyDigest collection
```

---

## 🔐 Security Measures

### 1. API Protection
```typescript
// Cron endpoints require secret
const authHeader = req.headers.get('authorization');
if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}
```

### 2. Rate Limiting (Recommended Add-on)
```typescript
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(10, '10 s'),
});

// In API route:
const { success } = await ratelimit.limit(ip);
if (!success) return new Response('Too Many Requests', { status: 429 });
```

### 3. Input Validation
```typescript
import { z } from 'zod';

const scrapeSchema = z.object({
  city: z.string().min(1),
  state: z.string().min(1),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
});

const validated = scrapeSchema.parse(body);
```

---

## 🚀 Performance Optimizations

### 1. MongoDB Indexes
```javascript
// Article model indexes (already implemented)
ArticleSchema.index({ 'location.city': 1, publishedAt: -1 });
ArticleSchema.index({ url: 1 }, { unique: true });
ArticleSchema.index({ isVerified: 1, publishedAt: -1 });
```

### 2. Pagination
```typescript
// Server-side pagination (already implemented)
const skip = (page - 1) * limit;
const articles = await Article.find(query)
  .sort({ publishedAt: -1 })
  .skip(skip)
  .limit(limit);
```

### 3. Lean Queries
```typescript
// Use .lean() to return plain objects (faster)
const articles = await Article.find(query).lean();
```

### 4. Caching (Optional Enhancement)
```typescript
import { Redis } from '@upstash/redis';

const redis = Redis.fromEnv();

// Cache articles for 5 minutes
const cacheKey = `articles:${city}:${state}:${page}`;
const cached = await redis.get(cacheKey);

if (cached) return NextResponse.json(cached);

// ... fetch from DB
await redis.setex(cacheKey, 300, data);
```

---

## 🧪 Testing Strategy

### 1. API Testing
```bash
# Test scraper endpoint
curl -X POST http://localhost:3000/api/scrape \
  -H "Authorization: Bearer your-cron-secret" \
  -H "Content-Type: application/json" \
  -d '{"city":"Mumbai","state":"Maharashtra","latitude":19.0760,"longitude":72.8777}'

# Test articles endpoint
curl "http://localhost:3000/api/articles?city=Mumbai&state=Maharashtra"

# Test digest endpoint
curl "http://localhost:3000/api/digest?city=Mumbai&state=Maharashtra"
```

### 2. MongoDB Queries
```javascript
// Check article count by location
db.articles.countDocuments({ 'location.city': 'Mumbai' })

// Find unverified articles
db.articles.find({ isVerified: false })

// Get credibility distribution
db.articles.aggregate([
  { $group: { _id: '$credibility.status', count: { $sum: 1 } } }
])
```

### 3. AI Verification Testing
```typescript
// Test AI service directly
import { verifyArticle } from '@/lib/services/ai';

const result = await verifyArticle(
  'Test Article Title',
  'Test article content...',
  'Test Source'
);

console.log(result);
```

---

## 📈 Scaling Considerations

### Current Limits
- **Vercel Function Timeout**: 300 seconds (scraper)
- **Gemini API Rate Limit**: 60 requests/minute (free tier)
- **MongoDB Atlas Free Tier**: 512MB storage, shared cluster

### Scaling Strategies

#### 1. Distribute Scraping
```typescript
// Instead of scraping all sources at once:
const sources = getSourcesForRegion(state, city);

// Batch process in chunks
for (const batch of chunk(sources, 2)) {
  await scrapeMultipleSources(batch);
  await sleep(1000); // Avoid rate limits
}
```

#### 2. Queue System (Advanced)
```typescript
import { Queue } from 'bullmq';
import { Redis } from 'ioredis';

const scrapeQueue = new Queue('scrape', {
  connection: new Redis(process.env.REDIS_URL),
});

// Add job
await scrapeQueue.add('scrape-location', {
  city: 'Mumbai',
  state: 'Maharashtra',
});

// Process jobs in background workers
```

#### 3. CDN Caching
```typescript
// In Next.js API routes:
export const revalidate = 300; // Cache for 5 minutes

// Or use Vercel Edge Config for hot data
```

---

## 🔄 Deployment Checklist

### Pre-Deployment
- [ ] All environment variables set in Vercel
- [ ] MongoDB Atlas IP whitelist includes Vercel IPs
- [ ] Gemini API key has sufficient quota
- [ ] NEXTAUTH_SECRET is production-safe (32+ chars)
- [ ] CRON_SECRET is unique and secure

### Post-Deployment
- [ ] Test scraper cron job runs successfully
- [ ] Verify articles appear in feed
- [ ] Check MongoDB Atlas metrics
- [ ] Monitor Vercel function logs
- [ ] Test authentication flow
- [ ] Verify geolocation detection

### Monitoring
```bash
# Vercel CLI
vercel logs --follow

# MongoDB Atlas
# Dashboard → Metrics → Monitor query performance

# Gemini API
# Google Cloud Console → API Dashboard
```

---

## 🎯 Feature Roadmap

### Phase 1 (Current MVP)
- ✅ Location-based news aggregation
- ✅ AI credibility verification
- ✅ Community voting/comments
- ✅ Daily digest generation

### Phase 2 (Enhancements)
- [ ] User profiles & reputation system
- [ ] Email notifications for digest
- [ ] Advanced filters (category, date range)
- [ ] Real-time feed updates (Pusher integration)
- [ ] Mobile app (React Native)

### Phase 3 (Advanced)
- [ ] Custom news source submission
- [ ] Multi-language support
- [ ] Trend analysis dashboard
- [ ] News alerts for breaking stories
- [ ] Browser extension

---

## 📚 API Reference

See [README.md](./README.md) for complete API documentation.

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test locally
5. Submit a pull request

---

**Questions?** Check [QUICKSTART.md](./QUICKSTART.md) for setup help.
