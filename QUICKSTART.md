# 🚀 LocalPulse - Quick Start Guide

Get LocalPulse running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- MongoDB Atlas account (free)
- Gemini API key (free)

---

## Step 1: Install Dependencies

```bash
npm install --legacy-peer-deps
```

---

## Step 2: Set Up Environment Variables

1. **Copy the example file:**
```bash
cp .env.example .env.local
```

2. **Get your API keys:**

### MongoDB Atlas (Required)
1. Go to [mongodb.com/cloud/atlas/register](https://www.mongodb.com/cloud/atlas/register)
2. Create a free M0 cluster
3. Create a database user
4. Get your connection string
5. Add to `.env.local`:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/localpulse
   ```

### Gemini AI (Required)
1. Go to [makersuite.google.com/app/apikey](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Add to `.env.local`:
   ```env
   GEMINI_API_KEY=your-gemini-api-key-here
   ```

### NextAuth Secret (Required)
Generate a random secret:
```bash
# On Windows PowerShell:
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Minimum 0 -Maximum 256 }))

# On Mac/Linux:
openssl rand -base64 32
```

Add to `.env.local`:
```env
NEXTAUTH_SECRET=your-generated-secret-here
NEXTAUTH_URL=http://localhost:3000
```

### Cron Secret (Required)
Just use any random string:
```env
CRON_SECRET=my-super-secret-cron-key-12345
```

### Optional: Google OAuth
1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect: `http://localhost:3000/api/auth/callback/google`
6. Add to `.env.local`:
   ```env
   GOOGLE_CLIENT_ID=your-client-id
   GOOGLE_CLIENT_SECRET=your-client-secret
   ```

---

## Step 3: Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser!

---

## Step 4: Test News Scraping

### Option 1: Manual API Call (Windows PowerShell)
```powershell
$body = @{
    city = "Mumbai"
    state = "Maharashtra"
    latitude = 19.0760
    longitude = 72.8777
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:3000/api/scrape" `
    -Method POST `
    -Headers @{
        "Content-Type" = "application/json"
        "Authorization" = "Bearer my-super-secret-cron-key-12345"
    } `
    -Body $body
```

### Option 2: Using curl (if installed)
```bash
curl -X POST http://localhost:3000/api/scrape \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer my-super-secret-cron-key-12345" \
  -d '{
    "city": "Mumbai",
    "state": "Maharashtra",
    "latitude": 19.0760,
    "longitude": 72.8777
  }'
```

This will:
1. Scrape news from Mumbai sources
2. Verify each article with AI
3. Generate summaries
4. Save to MongoDB
5. Return the results

---

## Step 5: View Articles

1. Go to [http://localhost:3000](http://localhost:3000)
2. Click "Detect Location" or wait for auto-detection
3. Articles will appear once your location matches scraped data

---

## 🎯 Testing Different Locations

Scrape news for different cities:

### Delhi
```powershell
$body = @{
    city = "Delhi"
    state = "Delhi"
    latitude = 28.7041
    longitude = 77.1025
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:3000/api/scrape" `
    -Method POST `
    -Headers @{
        "Content-Type" = "application/json"
        "Authorization" = "Bearer my-super-secret-cron-key-12345"
    } `
    -Body $body
```

### Bangalore
```powershell
$body = @{
    city = "Bangalore"
    state = "Karnataka"
    latitude = 12.9716
    longitude = 77.5946
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:3000/api/scrape" `
    -Method POST `
    -Headers @{
        "Content-Type" = "application/json"
        "Authorization" = "Bearer my-super-secret-cron-key-12345"
    } `
    -Body $body
```

---

## 🐛 Common Issues

### Port 3000 already in use
```bash
# Kill the process using port 3000
# Windows PowerShell:
Stop-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess -Force

# Then run again:
npm run dev
```

### MongoDB connection fails
- Check your IP is whitelisted in MongoDB Atlas
- Use `0.0.0.0/0` for testing (allows all IPs)
- Verify username/password in connection string

### Puppeteer errors
- Install Chrome locally for development:
  ```bash
  npm install puppeteer --legacy-peer-deps
  ```

### AI verification fails
- Check Gemini API quota at [console.cloud.google.com](https://console.cloud.google.com)
- Verify API key is correct
- Check for rate limits (60 requests/min)

---

## 📚 Next Steps

1. **Add More News Sources**: Edit `lib/utils/newsSources.ts`
2. **Customize UI**: Modify components in `components/`
3. **Deploy to Vercel**: See main README.md
4. **Set Up Cron Jobs**: Automatic scraping every 30 minutes on Vercel

---

## 🎨 Sample .env.local File

```env
# MongoDB
MONGODB_URI=mongodb+srv://myuser:mypassword@cluster0.abc123.mongodb.net/localpulse?retryWrites=true&w=majority

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=abcd1234efgh5678ijkl9012mnop3456

# AI Services
GEMINI_API_KEY=AIzaSyABC123DEF456GHI789JKL012MNO345PQR

# Cron
CRON_SECRET=my-super-secret-cron-key-12345

# Optional: Google OAuth
GOOGLE_CLIENT_ID=123456789012-abcdefghijklmnopqrstuvwxyz123456.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-aBcDeFgHiJkLmNoPqRsTuVwXyZ

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

---

## ✅ You're All Set!

Your LocalPulse instance is now running locally. Happy hacking! 🚀

For production deployment, see the main [README.md](./README.md).
