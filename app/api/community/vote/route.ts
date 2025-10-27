import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import connectDB from '@/lib/db/mongodb';
import Article from '@/lib/models/Article';
import Vote from '@/lib/models/Vote';

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { articleId, type } = body;

    if (!articleId || !['upvote', 'downvote'].includes(type)) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    await connectDB();

    const userId = (session.user as any).id;

    // Check if user already voted
    const existingVote = await Vote.findOne({ articleId, userId });

    if (existingVote) {
      // Update existing vote
      if (existingVote.type === type) {
        // Remove vote if clicking same button
        await Vote.deleteOne({ _id: existingVote._id });
        
        // Update article count
        const updateField = type === 'upvote' ? 'upvotes' : 'downvotes';
        await Article.findByIdAndUpdate(articleId, {
          $inc: { [updateField]: -1 },
        });

        return NextResponse.json({ message: 'Vote removed' });
      } else {
        // Change vote
        existingVote.type = type;
        await existingVote.save();

        // Update article counts
        const incField = type === 'upvote' ? 'upvotes' : 'downvotes';
        const decField = type === 'upvote' ? 'downvotes' : 'upvotes';
        
        await Article.findByIdAndUpdate(articleId, {
          $inc: { [incField]: 1, [decField]: -1 },
        });

        return NextResponse.json({ message: 'Vote updated' });
      }
    } else {
      // Create new vote
      await Vote.create({ articleId, userId, type });

      // Update article count
      const updateField = type === 'upvote' ? 'upvotes' : 'downvotes';
      await Article.findByIdAndUpdate(articleId, {
        $inc: { [updateField]: 1 },
      });

      return NextResponse.json({ message: 'Vote recorded' });
    }
  } catch (error) {
    console.error('Vote error:', error);
    return NextResponse.json({ error: 'Failed to vote' }, { status: 500 });
  }
}
