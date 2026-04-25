import mongoose, { Schema, Document } from 'mongoose';

export interface IReview extends Document {
  user?: mongoose.Types.ObjectId;
  room: mongoose.Types.ObjectId;
  rating: number;
  comment: string;
  guestName?: string;
  guestEmail?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ReviewSchema: Schema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    room: {
      type: Schema.Types.ObjectId,
      ref: 'Room',
      required: [true, 'Please provide a room'],
    },
    rating: {
      type: Number,
      required: [true, 'Please provide a rating'],
      min: 1,
      max: 5,
    },
    comment: {
      type: String,
      required: [true, 'Please provide a comment'],
      trim: true,
    },
    guestName: {
      type: String,
    },
    guestEmail: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IReview>('Review', ReviewSchema);

