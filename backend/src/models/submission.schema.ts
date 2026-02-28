import mongoose, { Document, Types } from 'mongoose';

export type SubmissionStatus = 'pending' | 'approved' | 'rejected';

export interface SubmissionDocument extends Document {
  _id: Types.ObjectId;
  title: string;
  description: string;
  category: string;
  imageUrl: string | null;
  date: Date;
  userId: Types.ObjectId;
  location: { lat: number | null; lng: number | null };
  status: SubmissionStatus;
}

const submissionSchema = new mongoose.Schema<SubmissionDocument>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    category: { type: String, default: 'other', trim: true },
    imageUrl: { type: String, default: null },
    date: { type: Date, default: Date.now },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    location: {
      lat: { type: Number, default: null },
      lng: { type: Number, default: null },
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

export const SubmissionModel = mongoose.model<SubmissionDocument>('Submission', submissionSchema);
