import mongoose, { Schema, Document } from 'mongoose';

export interface IRoom extends Document {
  name: string;
  description: string;
  type: string;
  price: number;
  capacity: number;
  size?: string;
  beds?: string;
  amenities: string[];
  images: string[];
  highlights?: string[];
  availability: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const RoomSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a room name'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide a description'],
    },
    type: {
      type: String,
      required: [true, 'Please provide a room type'],
      enum: ['standard', 'deluxe', 'suite', 'presidential'],
    },
    price: {
      type: Number,
      required: [true, 'Please provide a price'],
      min: 0,
    },
    capacity: {
      type: Number,
      required: [true, 'Please provide capacity'],
      min: 1,
    },
    size: {
      type: String,
    },
    beds: {
      type: String,
    },
    amenities: {
      type: [String],
      default: [],
    },
    highlights: {
      type: [String],
      default: [],
    },
    images: {
      type: [String],
      default: [],
    },
    availability: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IRoom>('Room', RoomSchema);

