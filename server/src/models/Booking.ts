import mongoose, { Schema, Document } from 'mongoose';

export interface IBooking extends Document {
  user?: mongoose.Types.ObjectId;
  room: mongoose.Types.ObjectId;
  checkIn: Date;
  checkOut: Date;
  guests: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  guestInfo?: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  paymentInfo?: {
    cardNumber?: string;
    cardHolder?: string;
    expiryDate?: string;
    cvv?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const BookingSchema: Schema = new Schema(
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
    checkIn: {
      type: Date,
      required: [true, 'Please provide check-in date'],
    },
    checkOut: {
      type: Date,
      required: [true, 'Please provide check-out date'],
    },
    guests: {
      type: Number,
      required: [true, 'Please provide number of guests'],
      min: 1,
    },
    totalPrice: {
      type: Number,
      required: [true, 'Please provide total price'],
      min: 0,
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled', 'completed'],
      default: 'pending',
    },
    guestInfo: {
      firstName: String,
      lastName: String,
      email: String,
      phone: String,
    },
    paymentInfo: {
      cardNumber: String,
      cardHolder: String,
      expiryDate: String,
      cvv: String,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IBooking>('Booking', BookingSchema);

