import { Request, Response, NextFunction } from 'express';
import Booking from '../models/Booking.js';
import Room from '../models/Room.js';
import { AuthRequest } from '../middleware/auth.js';
import { sendBookingConfirmation } from '../utils/emailService.js';

// Get all bookings (admin only)
export const getBookings = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const bookings = await Booking.find().populate('room').sort({ createdAt: -1 });
    res.status(200).json({
      status: 'success',
      results: bookings.length,
      data: { bookings },
    });
  } catch (error) {
    next(error);
  }
};

// Get current user's bookings
export const getMyBookings = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const bookings = await Booking.find({ user: req.user?.id })
      .populate('room')
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      status: 'success',
      results: bookings.length,
      data: { bookings },
    });
  } catch (error) {
    next(error);
  }
};

// Get single booking
export const getBooking = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const booking = await Booking.findById(req.params.id).populate('room');
    if (!booking) {
      res.status(404).json({
        status: 'error',
        message: 'Booking not found',
      });
      return;
    }

    // Check if user owns the booking or is admin
    if (req.user?.role !== 'admin' && booking.user?.toString() !== req.user?.id) {
      res.status(403).json({
        status: 'error',
        message: 'Not authorized to access this booking',
      });
      return;
    }

    res.status(200).json({
      status: 'success',
      data: { booking },
    });
  } catch (error) {
    next(error);
  }
};

// Check room availability
export const checkAvailability = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { roomId, checkIn, checkOut } = req.query;

    if (!roomId || !checkIn || !checkOut) {
      res.status(400).json({
        status: 'error',
        message: 'Please provide roomId, checkIn, and checkOut dates',
      });
      return;
    }

    const checkInDate = new Date(checkIn as string);
    const checkOutDate = new Date(checkOut as string);

    // Check for overlapping bookings
    const overlappingBookings = await Booking.find({
      room: roomId,
      status: { $in: ['pending', 'confirmed'] },
      $or: [
        {
          checkIn: { $lte: checkOutDate },
          checkOut: { $gte: checkInDate },
        },
      ],
    });

    const isAvailable = overlappingBookings.length === 0;

    res.status(200).json({
      status: 'success',
      data: {
        available: isAvailable,
        conflictingBookings: overlappingBookings.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Create booking
export const createBooking = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { roomId, checkIn, checkOut, guests, guestInfo, paymentInfo } = req.body;

    // Validate room exists
    const room = await Room.findById(roomId);
    if (!room) {
      res.status(404).json({
        status: 'error',
        message: 'Room not found',
      });
      return;
    }

    if (!room.availability) {
      res.status(400).json({
        status: 'error',
        message: 'Room is not available for booking',
      });
      return;
    }

    // Check if room is available for the dates
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);

    if (checkOutDate <= checkInDate) {
      res.status(400).json({
        status: 'error',
        message: 'Check-out date must be after check-in date',
      });
      return;
    }

    // Check for overlapping bookings
    const overlappingBookings = await Booking.find({
      room: roomId,
      status: { $in: ['pending', 'confirmed'] },
      $or: [
        {
          checkIn: { $lte: checkOutDate },
          checkOut: { $gte: checkInDate },
        },
      ],
    });

    if (overlappingBookings.length > 0) {
      res.status(400).json({
        status: 'error',
        message: 'Room is not available for the selected dates',
      });
      return;
    }

    // Validate guests
    if (guests > room.capacity) {
      res.status(400).json({
        status: 'error',
        message: `Room capacity is ${room.capacity} guests`,
      });
      return;
    }

    // Calculate total price
    const nights = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24));
    const totalPrice = room.price * nights;

    // Create booking
    const booking = await Booking.create({
      user: req.user?.id,
      room: roomId,
      checkIn: checkInDate,
      checkOut: checkOutDate,
      guests,
      totalPrice,
      status: 'pending',
      guestInfo,
      paymentInfo,
    });

    const populatedBooking = await Booking.findById(booking._id).populate('room');

    // Send confirmation email
    if (guestInfo?.email) {
      try {
        await sendBookingConfirmation(guestInfo.email, {
          bookingId: booking._id.toString(),
          guestName: `${guestInfo.firstName} ${guestInfo.lastName}`,
          roomName: room.name,
          checkIn: checkInDate,
          checkOut: checkOutDate,
          totalPrice: totalPrice,
        });
      } catch (error) {
        console.error('Error sending confirmation email:', error);
        // Don't fail the booking if email fails
      }
    }

    res.status(201).json({
      status: 'success',
      message: 'Booking created successfully',
      data: { booking: populatedBooking },
    });
  } catch (error: any) {
    if (error.name === 'ValidationError') {
      res.status(400).json({
        status: 'error',
        message: error.message,
      });
      return;
    }
    next(error);
  }
};

// Update booking
export const updateBooking = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      res.status(404).json({
        status: 'error',
        message: 'Booking not found',
      });
      return;
    }

    // Check authorization
    if (req.user?.role !== 'admin' && booking.user?.toString() !== req.user?.id) {
      res.status(403).json({
        status: 'error',
        message: 'Not authorized to update this booking',
      });
      return;
    }

    const updatedBooking = await Booking.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('room');

    res.status(200).json({
      status: 'success',
      data: { booking: updatedBooking },
    });
  } catch (error) {
    next(error);
  }
};

// Cancel booking
export const cancelBooking = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      res.status(404).json({
        status: 'error',
        message: 'Booking not found',
      });
      return;
    }

    // Check authorization
    if (req.user?.role !== 'admin' && booking.user?.toString() !== req.user?.id) {
      res.status(403).json({
        status: 'error',
        message: 'Not authorized to cancel this booking',
      });
      return;
    }

    const cancelledBooking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: 'cancelled' },
      { new: true }
    ).populate('room');

    res.status(200).json({
      status: 'success',
      message: 'Booking cancelled successfully',
      data: { booking: cancelledBooking },
    });
  } catch (error) {
    next(error);
  }
};

