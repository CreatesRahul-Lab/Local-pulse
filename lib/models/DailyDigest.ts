import mongoose, { Schema, Model } from 'mongoose';
import { DailyDigest as IDailyDigest } from '@/types';

const LocationSchema = new Schema({
  city: { type: String, required: true },
  state: { type: String, required: true },
  country: { type: String, required: true },
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
});

const DailyDigestSchema = new Schema<IDailyDigest>(
  {
    location: { type: LocationSchema, required: true },
    date: { type: Date, required: true },
    summary: { type: String, required: true },
    articleCount: { type: Number, required: true },
    topStories: [{ type: String }],
  },
  { timestamps: true }
);

DailyDigestSchema.index({ 'location.city': 1, date: -1 });
DailyDigestSchema.index({ date: -1 });

const DailyDigest: Model<IDailyDigest> =
  mongoose.models.DailyDigest || mongoose.model<IDailyDigest>('DailyDigest', DailyDigestSchema);

export default DailyDigest;
