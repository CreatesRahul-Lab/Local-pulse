// Quick script to seed sample articles into MongoDB
const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb://localhost:27017/localpulse';

const ArticleSchema = new mongoose.Schema({
  title: String,
  content: String,
  summary: String,
  url: String,
  source: String,
  location: {
    city: String,
    state: String,
    country: String,
    latitude: Number,
    longitude: Number,
  },
  publishedAt: Date,
  scrapedAt: { type: Date, default: Date.now },
  credibility: {
    score: Number,
    status: String,
    bias: String,
    reasoning: String,
  },
  imageUrl: String,
  author: String,
  category: String,
  upvotes: { type: Number, default: 0 },
  downvotes: { type: Number, default: 0 },
  commentCount: { type: Number, default: 0 },
  flagCount: { type: Number, default: 0 },
  embedding: [Number],
  clusterID: String,
  isVerified: { type: Boolean, default: false },
}, { timestamps: true });

ArticleSchema.index({ url: 1 }, { unique: true });

const Article = mongoose.models.Article || mongoose.model('Article', ArticleSchema);

const sampleArticles = [
  {
    title: "Chandigarh Municipal Corporation Announces New Waste Management Initiative",
    content: "The Chandigarh Municipal Corporation has launched a comprehensive waste management program aimed at making the city cleaner and greener. The initiative includes door-to-door garbage collection, segregation of wet and dry waste, and establishment of recycling centers across the city. Mayor announced that this program will create job opportunities and reduce environmental pollution significantly.",
    summary: "Chandigarh MC launches new waste management program with door-to-door collection and recycling centers",
    url: "https://example.com/chandigarh-waste-management-" + Date.now(),
    source: "The Tribune",
    location: {
      city: "Chandigarh",
      state: "Punjab",
      country: "India",
      latitude: 30.7333,
      longitude: 76.7794
    },
    publishedAt: new Date(),
    credibility: {
      score: 85,
      status: "verified",
      bias: "neutral",
      reasoning: "Official government announcement with verifiable facts"
    },
    category: "Environment",
    isVerified: true,
    upvotes: 24,
  },
  {
    title: "Punjab Farmers Report Bumper Wheat Harvest This Season",
    content: "Farmers across Punjab are celebrating a bumper wheat harvest this season, with yields exceeding expectations by 15%. Agricultural experts attribute this success to favorable weather conditions, improved irrigation systems, and adoption of modern farming techniques. The state government has assured timely procurement of crops at minimum support prices.",
    summary: "Punjab farmers achieve 15% higher wheat yields due to favorable conditions and modern farming",
    url: "https://example.com/punjab-wheat-harvest-" + Date.now(),
    source: "Hindustan Times",
    location: {
      city: "Chandigarh",
      state: "Punjab",
      country: "India",
      latitude: 30.7333,
      longitude: 76.7794
    },
    publishedAt: new Date(Date.now() - 3600000),
    credibility: {
      score: 92,
      status: "verified",
      bias: "neutral",
      reasoning: "Corroborated by multiple agricultural department sources"
    },
    category: "Agriculture",
    isVerified: true,
    upvotes: 45,
  },
  {
    title: "Panjab University Announces Merit Scholarships for 500 Students",
    content: "Panjab University has announced a new scholarship program that will benefit 500 meritorious students from economically weaker sections. The scholarships will cover full tuition fees and provide monthly stipends. Vice Chancellor emphasized the university's commitment to making quality education accessible to all deserving students regardless of their financial background.",
    summary: "PU announces scholarships for 500 students covering full tuition and stipends",
    url: "https://example.com/pu-scholarships-" + Date.now(),
    source: "Indian Express",
    location: {
      city: "Chandigarh",
      state: "Punjab",
      country: "India",
      latitude: 30.7333,
      longitude: 76.7794
    },
    publishedAt: new Date(Date.now() - 7200000),
    credibility: {
      score: 88,
      status: "verified",
      bias: "neutral",
      reasoning: "Official university announcement with clear details"
    },
    category: "Education",
    isVerified: true,
    upvotes: 67,
  },
  {
    title: "New Metro Extension to Connect Mohali with Chandigarh Airport",
    content: "The Chandigarh Metro Rail Corporation has approved a new extension line that will directly connect Mohali residential areas with Chandigarh International Airport. The 12-km stretch is expected to be completed in 24 months and will significantly reduce travel time. This development is expected to boost real estate in the region and improve connectivity.",
    summary: "Metro extension to connect Mohali with Chandigarh Airport in 24 months",
    url: "https://example.com/metro-extension-" + Date.now(),
    source: "Times of India",
    location: {
      city: "Chandigarh",
      state: "Punjab",
      country: "India",
      latitude: 30.7333,
      longitude: 76.7794
    },
    publishedAt: new Date(Date.now() - 10800000),
    credibility: {
      score: 79,
      status: "verified",
      bias: "neutral",
      reasoning: "Confirmed by metro corporation officials"
    },
    category: "Infrastructure",
    isVerified: true,
    upvotes: 89,
  },
  {
    title: "Chandigarh Tops Cleanliness Survey Among Union Territories for Third Year",
    content: "Chandigarh has secured the top position in the cleanliness survey among all Union Territories for the third consecutive year. The survey evaluated various parameters including waste management, sanitation facilities, and citizen feedback. The UT Administration credited this achievement to active citizen participation and efficient municipal services.",
    summary: "Chandigarh ranks #1 in cleanliness among UTs for third consecutive year",
    url: "https://example.com/chandigarh-cleanliness-" + Date.now(),
    source: "The Hindu",
    location: {
      city: "Chandigarh",
      state: "Punjab",
      country: "India",
      latitude: 30.7333,
      longitude: 76.7794
    },
    publishedAt: new Date(Date.now() - 14400000),
    credibility: {
      score: 95,
      status: "verified",
      bias: "neutral",
      reasoning: "Based on official government survey data"
    },
    category: "Civic",
    isVerified: true,
    upvotes: 120,
  }
];

async function seedDatabase() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✓ Connected to MongoDB');

    console.log('Clearing existing articles...');
    await Article.deleteMany({});
    console.log('✓ Cleared existing articles');

    console.log('Inserting sample articles...');
    await Article.insertMany(sampleArticles);
    console.log(`✓ Inserted ${sampleArticles.length} sample articles`);

    console.log('\n✅ Database seeded successfully!');
    console.log(`\nSample articles added for: Chandigarh, Punjab`);
    console.log('Refresh your browser to see the articles!\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
