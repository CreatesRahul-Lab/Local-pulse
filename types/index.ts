export interface Location {
  city: string;
  state: string;
  country: string;
  latitude: number;
  longitude: number;
}

export interface CredibilityScore {
  score: number; // 0-100
  status: 'verified' | 'unverified' | 'opinion';
  bias: 'neutral' | 'emotional' | 'political' | 'left' | 'right';
  reasoning?: string;
}

export interface Article {
  _id: string;
  title: string;
  content: string;
  summary?: string;
  url: string;
  source: string;
  location: Location;
  publishedAt: Date;
  scrapedAt: Date;
  credibility?: CredibilityScore;
  imageUrl?: string;
  author?: string;
  category?: string;
  upvotes: number;
  downvotes: number;
  commentCount: number;
  flagCount: number;
  embedding?: number[];
  clusterID?: string;
  isVerified: boolean;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  password?: string;
  image?: string;
  role: 'user' | 'verified_reporter' | 'admin';
  location?: Location;
  createdAt: Date;
  reputation: number;
}

export interface Comment {
  _id: string;
  articleId: string;
  userId: string;
  userName: string;
  userImage?: string;
  content: string;
  createdAt: Date;
  upvotes: number;
  downvotes: number;
}

export interface Vote {
  _id: string;
  articleId?: string;
  commentId?: string;
  userId: string;
  type: 'upvote' | 'downvote';
  createdAt: Date;
}

export interface Flag {
  _id: string;
  articleId: string;
  userId: string;
  reason: string;
  createdAt: Date;
  status: 'pending' | 'reviewed' | 'dismissed';
}

export interface NewsSource {
  name: string;
  url: string;
  regions: string[];
  selector?: {
    title?: string;
    link?: string;
    content?: string;
    date?: string;
  };
}

export interface DailyDigest {
  _id: string;
  location: Location;
  date: Date;
  summary: string;
  articleCount: number;
  topStories: string[];
  createdAt: Date;
}
