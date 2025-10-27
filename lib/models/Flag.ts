import mongoose, { Schema, Model } from 'mongoose';
import { Flag as IFlag } from '@/types';

const FlagSchema = new Schema<IFlag>(
  {
    articleId: { type: String, required: true, index: true },
    userId: { type: String, required: true },
    reason: { type: String, required: true },
    status: { type: String, enum: ['pending', 'reviewed', 'dismissed'], default: 'pending' },
  },
  { timestamps: true }
);

FlagSchema.index({ articleId: 1, status: 1 });

const Flag: Model<IFlag> =
  mongoose.models.Flag || mongoose.model<IFlag>('Flag', FlagSchema);

export default Flag;
