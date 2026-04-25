import { Response, NextFunction } from 'express';
import Booking from '../models/Booking.js';
import Room from '../models/Room.js';
import Review from '../models/Review.js';
import User from '../models/User.js';
import { AuthRequest } from '../middleware/auth.js';
import * as roomController from './roomController.js';
import * as bookingController from './bookingController.js';

// Admin dashboard stats
export const getDashboard = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const [
      totalBookings,
      pendingBookings,
      confirmedBookings,
      totalRooms,
      availableRooms,
      totalReviews,
      totalUsers,
      recentBookings,
    ] = await Promise.all([
      Booking.countDocuments(),
      Booking.countDocuments({ status: 'pending' }),
      Booking.countDocuments({ status: 'confirmed' }),
      Room.countDocuments(),
      Room.countDocuments({ availability: true }),
      Review.countDocuments(),
      User.countDocuments(),
      Booking.find().populate('room').sort({ createdAt: -1 }).limit(5),
    ]);

    // Calculate revenue
    const confirmedBookingsData = await Booking.find({ status: 'confirmed' });
    const revenue = confirmedBookingsData.reduce((sum, booking) => sum + booking.totalPrice, 0);

    res.status(200).json({
      status: 'success',
      data: {
        stats: {
          bookings: {
            total: totalBookings,
            pending: pendingBookings,
            confirmed: confirmedBookings,
            cancelled: totalBookings - pendingBookings - confirmedBookings,
          },
          rooms: {
            total: totalRooms,
            available: availableRooms,
            occupied: totalRooms - availableRooms,
          },
          reviews: totalReviews,
          users: totalUsers,
          revenue: revenue,
        },
        recentBookings,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Admin room management - create room
export const createRoom = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    await roomController.createRoom(req, res, next);
  } catch (error) {
    next(error);
  }
};

// Admin room management - update room
export const updateRoom = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const room = await Room.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!room) {
      res.status(404).json({
        status: 'error',
        message: 'Room not found',
      });
      return;
    }

    res.status(200).json({
      status: 'success',
      data: { room },
    });
  } catch (error) {
    next(error);
  }
};

// Admin room management - delete room
export const deleteRoom = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const room = await Room.findByIdAndDelete(req.params.id);

    if (!room) {
      res.status(404).json({
        status: 'error',
        message: 'Room not found',
      });
      return;
    }

    res.status(200).json({
      status: 'success',
      message: 'Room deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// Admin booking management - update booking status
export const updateBookingStatus = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'confirmed', 'cancelled', 'completed'];

    if (!validStatuses.includes(status)) {
      res.status(400).json({
        status: 'error',
        message: 'Invalid status',
      });
      return;
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    ).populate('room');

    if (!booking) {
      res.status(404).json({
        status: 'error',
        message: 'Booking not found',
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

// Admin - get all users
export const getUsers = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });

    res.status(200).json({
      status: 'success',
      results: users.length,
      data: { users },
    });
  } catch (error) {
    next(error);
  }
};
