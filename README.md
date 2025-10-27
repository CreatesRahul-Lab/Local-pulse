# LocalPulse 🌍# LocalPulse 🌍This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).



**Serverless Hyperlocal News Aggregator** - Real-time, AI-verified local news powered by Next.js, TypeScript, MongoDB, and Gemini AI.



![LocalPulse](https://img.shields.io/badge/LocalPulse-AI%20Verified%20News-blue?style=for-the-badge)**Serverless Hyperlocal News Aggregator** - Real-time, AI-verified local news powered by Next.js, TypeScript, MongoDB, and Gemini AI.## Getting Started



## 🚀 Features



### Core Features![LocalPulse Banner](https://img.shields.io/badge/LocalPulse-AI%20Verified%20News-blue?style=for-the-badge)First, run the development server:

- **📍 Geo-based News Aggregation** - Automatically detects user location and fetches regional news

- **🤖 AI Verification** - Each article is analyzed by Gemini AI for credibility (0-100 score)

- **✅ Bias Detection** - Identifies neutral, emotional, political, left, or right-leaning content

- **📝 AI Summarization** - 50-100 word summaries for quick reading## 🚀 Features```bash

- **⏰ Scheduled Scraping** - Automatic news updates every 30 minutes via Vercel Cron

- **💬 Community Features** - Upvote, downvote, comment, and flag articlesnpm run dev

- **🔥 Daily Digest** - "Your City in 60 Seconds" AI-generated daily summaries

- **🔗 Article Clustering** - Groups related stories using RAG (embeddings + similarity)### Core Features# or

- **⚡ Real-time Updates** - Server-Sent Events (SSE) for live news feed

- **📍 Geo-based News Aggregation** - Automatically detects user location and fetches regional newsyarn dev

### Tech Highlights

- **100% Serverless** - Runs entirely on Vercel- **🤖 AI Verification** - Each article is analyzed by Gemini AI for credibility (0-100 score)# or

- **Type-Safe** - Full TypeScript coverage with Zod validation

- **Responsive UI** - Mobile-first design with TailwindCSS- **✅ Bias Detection** - Identifies neutral, emotional, political, left, or right-leaning contentpnpm dev

- **Real-time** - SSE for instant updates without polling

- **📝 AI Summarization** - 50-100 word summaries for quick reading# or

---

- **⏰ Scheduled Scraping** - Automatic news updates every 30 minutes via Vercel Cronbun dev

## 🛠️ Tech Stack

- **💬 Community Features** - Upvote, downvote, comment, and flag articles```

| Layer | Technology |

|-------|-----------|- **🔥 Daily Digest** - "Your City in 60 Seconds" AI-generated daily summaries

| Framework | Next.js 16 (App Router) |

| Language | TypeScript |- **🔗 Article Clustering** - Groups related stories using RAG (embeddings + similarity)Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

| Database | MongoDB Atlas |

| ORM | Mongoose |- **⚡ Real-time Feed** - Live updates as new articles are verified

| Scraping | Puppeteer-core + @sparticuz/chromium |

| AI | Google Gemini API |You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

| Auth | NextAuth.js v5 |

| Realtime | Server-Sent Events (SSE) |### Tech Highlights

| Deployment | Vercel |

| Styling | TailwindCSS 4 |- **100% Serverless** - Runs entirely on Vercel EdgeThis project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

| Validation | Zod |

- **Type-Safe** - Full TypeScript coverage with Zod validation

---

- **Responsive UI** - Mobile-first design with TailwindCSS## Learn More

## 📦 Installation

- **SEO Optimized** - Next.js App Router with metadata support

### Prerequisites

- Node.js 18+To learn more about Next.js, take a look at the following resources:

- MongoDB Atlas account (free tier)

- Gemini API key ([Get it here](https://makersuite.google.com/app/apikey))---



### 1. Clone & Install- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.

```bash

git clone <your-repo-url>## 🛠️ Tech Stack- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

cd local-pulse

npm install --legacy-peer-deps

```

| Layer | Technology |You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

### 2. Environment Setup

```bash|-------|-----------|

cp .env.example .env.local

```| Framework | Next.js 16 (App Router) |## Deploy on Vercel



**Required variables:**| Language | TypeScript |

```env

MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/localpulse| Database | MongoDB Atlas |The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

NEXTAUTH_URL=http://localhost:3000

NEXTAUTH_SECRET=<generate-with: openssl rand -base64 32>| ORM | Mongoose |

GEMINI_API_KEY=your-gemini-api-key

CRON_SECRET=your-secret-for-cron-jobs| Scraping | Puppeteer-core + @sparticuz/chromium |Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

NEXT_PUBLIC_APP_URL=http://localhost:3000

```| AI | Google Gemini API (credibility, summarization, embeddings) |

| Auth | NextAuth.js v5 (Google OAuth + Credentials) |

**Optional (Google OAuth):**| Deployment | Vercel (serverless functions) |

```env| Styling | TailwindCSS 4 |

GOOGLE_CLIENT_ID=your-google-client-id| Validation | Zod |

GOOGLE_CLIENT_SECRET=your-google-client-secret

```---



### 3. Run Development Server## 📦 Installation

```bash

npm run dev### Prerequisites

```- Node.js 18+ and npm

- MongoDB Atlas account (free tier works!)

Open [http://localhost:3000](http://localhost:3000)- Gemini API key ([Get it here](https://makersuite.google.com/app/apikey))

- Vercel account (for deployment)

---

### 1. Clone & Install

## 🔥 API Endpoints```bash

git clone <your-repo-url>

### Public Endpointscd local-pulse

npm install --legacy-peer-deps

#### `GET /api/articles````

Fetch articles by location with filters.

### 2. Environment Setup

**Query Params:**Copy `.env.example` to `.env.local` and fill in your values:

- `city` (required)

- `state` (required)```bash

- `page` (optional, default: 1)cp .env.example .env.local

- `status` (optional) - `verified`, `unverified`, `opinion````



#### `GET /api/stream`**Required variables:**

Server-Sent Events endpoint for real-time updates.```env

MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/localpulse

**Query Params:**NEXTAUTH_URL=http://localhost:3000

- `city` (required)NEXTAUTH_SECRET=<generate-with: openssl rand -base64 32>

- `state` (required)GEMINI_API_KEY=your-gemini-api-key

CRON_SECRET=your-secret-for-cron-jobs

**Returns:** SSE stream with new articles and digestsNEXT_PUBLIC_APP_URL=http://localhost:3000

```

### Protected Endpoints

**Optional (for Google OAuth):**

#### `POST /api/community/vote````env

Upvote/downvote articles (requires authentication)GOOGLE_CLIENT_ID=your-google-client-id

GOOGLE_CLIENT_SECRET=your-google-client-secret

#### `POST /api/community/comments````

Post comments (requires authentication)

### 3. Run Development Server

### Cron Endpoints```bash

npm run dev

#### `POST /api/scrape````

Scrapes news and broadcasts via SSE (requires CRON_SECRET)

Open [http://localhost:3000](http://localhost:3000)

#### `POST /api/digest`

Generates daily digest (requires CRON_SECRET)---



---## 🗂️ Project Structure



## ⚡ Real-time Updates with SSE```

local-pulse/

LocalPulse uses **Server-Sent Events** for real-time updates:├── app/

│   ├── api/

### How it Works│   │   ├── auth/           # NextAuth endpoints

1. Client connects to `/api/stream?city=Mumbai&state=Maharashtra`│   │   ├── articles/       # Article CRUD

2. Server keeps connection open│   │   ├── scrape/         # News scraper (cron)

3. When new articles are scraped, server pushes updates to all connected clients│   │   ├── community/      # Votes, comments, flags

4. Client receives instant notifications│   │   └── digest/         # Daily AI digest

│   └── page.tsx            # Main news feed

### Features├── components/

- ✅ **Zero polling** - Server pushes updates│   ├── ui/                 # Reusable UI components

- ✅ **Automatic reconnection** - Handles network issues│   ├── ArticleCard.tsx     # News article card

- ✅ **Browser notifications** - Optional desktop alerts│   └── LocationDetector.tsx

- ✅ **Live status indicator** - Shows connection state├── lib/

- ✅ **Low latency** - Updates appear instantly│   ├── db/                 # MongoDB connection

│   ├── models/             # Mongoose schemas

### Usage in Code│   ├── services/

```typescript│   │   ├── ai.ts           # Gemini AI integration

import { useSSE } from '@/lib/hooks/useSSE';│   │   └── scraper.ts      # Puppeteer scraper

│   └── utils/              # Helpers (geolocation, etc.)

// In your component├── types/                  # TypeScript interfaces

const { isConnected, newArticle, newDigest } = useSSE(city, state);├── .env.local              # Environment variables

├── vercel.json             # Cron job configuration

useEffect(() => {└── README.md

  if (newArticle) {```

    // Handle new article

    console.log('New article:', newArticle);---

  }

}, [newArticle]);## 🔥 API Routes

```

### Public Endpoints

---

#### `GET /api/articles`

## 🚀 DeploymentFetch articles for a location with filters.



### Deploy to Vercel**Query Params:**

- `city` (required) - City name

1. **Push to GitHub**- `state` (required) - State name

```bash- `page` (optional, default: 1)

git init- `limit` (optional, default: 20)

git add .- `status` (optional) - `verified`, `unverified`, `opinion`

git commit -m "Initial commit"

git push**Example:**

``````bash

GET /api/articles?city=Mumbai&state=Maharashtra&status=verified

2. **Import to Vercel**```

- Go to [vercel.com](https://vercel.com)

- Import your repository#### `GET /api/articles/[id]`

- Add environment variablesGet single article with comments and related stories.

- Deploy!

#### `GET /api/digest`

3. **Cron Jobs**Get daily AI-generated digest for a location.

Automatically configured via `vercel.json`:

- Scraper: Every 30 minutes### Protected Endpoints (Require Auth)

- Digest: Daily at 6 AM

#### `POST /api/community/vote`

---Upvote or downvote an article.



## 📊 Database Schema**Body:**

```json

### Article Collection{

```typescript  "articleId": "article-id",

{  "type": "upvote"

  title: string}

  content: string```

  summary: string

  url: string (unique)#### `POST /api/community/comments`

  source: stringPost a comment on an article.

  location: { city, state, country, lat, lng }

  publishedAt: Date**Body:**

  credibility: { score, status, bias, reasoning }```json

  upvotes: number{

  downvotes: number  "articleId": "article-id",

  embedding: number[]  "content": "Your comment"

  clusterID: string}

  isVerified: boolean```

}

```### Cron Endpoints (Protected by CRON_SECRET)



---#### `POST /api/scrape`

Scrapes news for a location, verifies with AI, and saves to DB.

## 🎨 Customization

**Headers:**

### Add News Sources```

Edit `lib/utils/newsSources.ts`:Authorization: Bearer <CRON_SECRET>

```

```typescript

export const NEWS_SOURCES: NewsSource[] = [**Body:**

  {```json

    name: 'Your Local Paper',{

    url: 'https://example.com/news',  "city": "Mumbai",

    regions: ['YourCity', 'YourState'],  "state": "Maharashtra",

  },  "country": "India",

];  "latitude": 19.0760,

```  "longitude": 72.8777

}

### Switch AI Provider```

Edit `lib/services/ai.ts` to use OpenAI instead of Gemini

---

---

## ⚙️ How It Works

## 🐛 Troubleshooting

### 1. **Location Detection**

### SSE Connection Issues```

- Check browser console for errorsUser → Browser Geolocation API → Reverse Geocoding (OpenStreetMap)

- Verify `/api/stream` endpoint is accessible→ Get City/State → Fetch Regional News

- Ensure no firewall blocking SSE connections```



### MongoDB Connection Fails### 2. **News Scraping Pipeline**

- Whitelist IP: `0.0.0.0/0` in MongoDB Atlas```

- Verify connection string formatCron Job (every 30 min) → Puppeteer Scraper → Extract Articles

- Check database user permissions→ Send to Gemini AI → Get Credibility + Summary

→ Generate Embeddings → Cluster Similar Articles

### Puppeteer Errors→ Save to MongoDB

- Install local Chrome for development:```

  ```bash

  npm install puppeteer --legacy-peer-deps### 3. **AI Verification**

  ```Each article is analyzed for:

- **Credibility Score** (0-100) based on source, writing quality, citations

---- **Status**: `verified` (≥70), `unverified` (40-69), `opinion` (<40)

- **Bias**: `neutral`, `emotional`, `political`, `left`, `right`

## 📝 License- **Summary**: 50-100 word AI-generated summary



MIT License - Free to use for hackathons and personal projects!### 4. **Article Clustering (RAG)**

```

---Article Text → Gemini Embeddings → Cosine Similarity

→ Group Articles (≥75% similarity) → Display as "Related Stories"

## 🙌 Credits```



Built with:---

- [Next.js](https://nextjs.org)

- [MongoDB](https://www.mongodb.com)## 🚀 Deployment

- [Google Gemini AI](https://ai.google.dev)

- [Puppeteer](https://pptr.dev)### Deploy to Vercel

- [NextAuth.js](https://next-auth.js.org)

- [TailwindCSS](https://tailwindcss.com)1. **Push to GitHub**

```bash

---git init

git add .

**Built for Hackathons** ⚡ **Powered by AI** 🤖 **Real-time with SSE** 📡git commit -m "Initial commit"

git remote add origin <your-github-repo>
git push -u origin main
```

2. **Import to Vercel**
- Go to [vercel.com](https://vercel.com)
- Import your GitHub repository
- Add environment variables from `.env.local`
- Deploy!

3. **Configure Cron Jobs**
Vercel automatically reads `vercel.json`:
- Scraper runs every 30 minutes
- Digest generates at 6 AM daily

4. **Set up MongoDB Atlas**
- Create a free cluster at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
- Whitelist Vercel IPs (or use `0.0.0.0/0` for testing)
- Copy connection string to `MONGODB_URI`

---

## 📊 Database Schema

### Article Collection
```typescript
{
  title: string
  content: string
  summary: string
  url: string (unique)
  source: string
  location: { city, state, country, latitude, longitude }
  publishedAt: Date
  credibility: { score, status, bias, reasoning }
  upvotes: number
  downvotes: number
  commentCount: number
  embedding: number[]
  clusterID: string
  isVerified: boolean
}
```

---

## 🎨 Customization

### Add New News Sources
Edit `lib/utils/newsSources.ts`:

```typescript
export const NEWS_SOURCES: NewsSource[] = [
  {
    name: 'Your Local Paper',
    url: 'https://example.com/news',
    regions: ['YourCity', 'YourState'],
  },
  // ... add more
];
```

### Change AI Provider
Switch from Gemini to OpenAI in `lib/services/ai.ts`:

```typescript
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function verifyArticle(title, content, source) {
  const completion = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [{ role: 'user', content: `Verify: ${title}...` }],
  });
  // ... parse response
}
```

---

## 🐛 Troubleshooting

### Puppeteer Issues on Vercel
- We use `@sparticuz/chromium` for serverless Chromium
- Max function duration: 300 seconds (set in `app/api/scrape/route.ts`)
- If scraping fails, check Vercel logs

### MongoDB Connection Errors
- Ensure IP whitelist includes `0.0.0.0/0` or Vercel IPs
- Check connection string format: `mongodb+srv://...`
- Verify database user has read/write permissions

### AI Verification Fails
- Check Gemini API quota: [console.cloud.google.com](https://console.cloud.google.com)
- Fallback to unverified status (already implemented)

---

## 📝 License

MIT License - Feel free to use for your hackathon or personal projects!

---

## 🙌 Credits

Built with:
- [Next.js](https://nextjs.org)
- [MongoDB](https://www.mongodb.com)
- [Google Gemini AI](https://ai.google.dev)
- [Puppeteer](https://pptr.dev)
- [NextAuth.js](https://next-auth.js.org)
- [TailwindCSS](https://tailwindcss.com)

---

**Built for Hackathons** ⚡ **Powered by AI** 🤖 **Made with ❤️**
