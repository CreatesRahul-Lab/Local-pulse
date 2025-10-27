import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import connectDB from '@/lib/db/mongodb';
import Comment from '@/lib/models/Comment';
import Article from '@/lib/models/Article';

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { articleId, content } = body;

    if (!articleId || !content || content.trim().length === 0) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    await connectDB();

    const userId = (session.user as any).id;
    const userName = session.user.name || 'Anonymous';
    const userImage = session.user.image;

    // Create comment
    const comment = await Comment.create({
      articleId,
      userId,
      userName,
      userImage,
      content: content.trim(),
    });

    // Update article comment count
    await Article.findByIdAndUpdate(articleId, {
      $inc: { commentCount: 1 },
    });

    return NextResponse.json({
      message: 'Comment posted',
      comment,
    });
  } catch (error) {
    console.error('Comment error:', error);
    return NextResponse.json({ error: 'Failed to post comment' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const articleId = searchParams.get('articleId');

    if (!articleId) {
      return NextResponse.json({ error: 'Article ID required' }, { status: 400 });
    }

    await connectDB();

    const comments = await Comment.find({ articleId })
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();

    return NextResponse.json({ comments });
  } catch (error) {
    console.error('Error fetching comments:', error);
    return NextResponse.json({ error: 'Failed to fetch comments' }, { status: 500 });
  }
}
