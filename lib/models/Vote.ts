import mongoose, { Schema, Model } from 'mongoose';
import { Vote as IVote } from '@/types';

const VoteSchema = new Schema<IVote>(
  {
    articleId: { type: String, index: true },
    commentId: { type: String, index: true },
    userId: { type: String, required: true },
    type: { type: String, enum: ['upvote', 'downvote'], required: true },
  },
  { timestamps: true }
);

// Ensure a user can only vote once per article/comment
VoteSchema.index({ articleId: 1, userId: 1 }, { unique: true, sparse: true });
VoteSchema.index({ commentId: 1, userId: 1 }, { unique: true, sparse: true });

const Vote: Model<IVote> =
  mongoose.models.Vote || mongoose.model<IVote>('Vote', VoteSchema);

export default Vote;
