import mongoose, { Schema, Model } from 'mongoose';
import { Article as IArticle } from '@/types';

const LocationSchema = new Schema({
  city: { type: String, required: true },
  state: { type: String, required: true },
  country: { type: String, required: true },
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
});

const CredibilityScoreSchema = new Schema({
  score: { type: Number, required: true, min: 0, max: 100 },
  status: { type: String, enum: ['verified', 'unverified', 'opinion'], required: true },
  bias: { type: String, enum: ['neutral', 'emotional', 'political', 'left', 'right'], required: true },
  reasoning: { type: String },
});

const ArticleSchema = new Schema<IArticle>(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    summary: { type: String },
    url: { type: String, required: true },
    source: { type: String, required: true },
    location: { type: LocationSchema, required: true },
    publishedAt: { type: Date, required: true },
    scrapedAt: { type: Date, default: Date.now },
    credibility: { type: CredibilityScoreSchema },
    imageUrl: { type: String },
    author: { type: String },
    category: { type: String },
    upvotes: { type: Number, default: 0 },
    downvotes: { type: Number, default: 0 },
    commentCount: { type: Number, default: 0 },
    flagCount: { type: Number, default: 0 },
    embedding: [{ type: Number }],
    clusterID: { type: String },
    isVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Indexes
ArticleSchema.index({ 'location.city': 1, publishedAt: -1 });
ArticleSchema.index({ 'location.state': 1, publishedAt: -1 });
ArticleSchema.index({ url: 1 }, { unique: true });
ArticleSchema.index({ clusterID: 1 });
ArticleSchema.index({ isVerified: 1, publishedAt: -1 });

const Article: Model<IArticle> =
  mongoose.models.Article || mongoose.model<IArticle>('Article', ArticleSchema);

export default Article;
