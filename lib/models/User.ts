import mongoose, { Schema, Model } from 'mongoose';
import { User as IUser } from '@/types';

const LocationSchema = new Schema({
  city: { type: String },
  state: { type: String },
  country: { type: String },
  latitude: { type: Number },
  longitude: { type: Number },
});

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String },
    image: { type: String },
    role: { type: String, enum: ['user', 'verified_reporter', 'admin'], default: 'user' },
    location: { type: LocationSchema },
    reputation: { type: Number, default: 0 },
  },
  { timestamps: true }
);

UserSchema.index({ email: 1 }, { unique: true });

const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

export default User;
