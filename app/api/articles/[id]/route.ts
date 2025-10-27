import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db/mongodb';
import Article from '@/lib/models/Article';
import Comment from '@/lib/models/Comment';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await connectDB();

    const article = await Article.findById(id).lean();
    
    if (!article) {
      return NextResponse.json(
        { error: 'Article not found' },
        { status: 404 }
      );
    }

    // Get comments
    const comments = await Comment.find({ articleId: id })
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();

    // Get related articles (same cluster)
    let relatedArticles: any[] = [];
    if (article.clusterID) {
      relatedArticles = await Article.find({
        clusterID: article.clusterID,
        _id: { $ne: article._id },
      })
        .limit(5)
        .lean();
    }

    return NextResponse.json({
      article,
      comments,
      relatedArticles,
    });
  } catch (error) {
    console.error('Error fetching article:', error);
    return NextResponse.json(
      { error: 'Failed to fetch article' },
      { status: 500 }
    );
  }
}
