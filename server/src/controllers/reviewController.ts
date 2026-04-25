import { Request, Response, NextFunction } from 'express';
import Review from '../models/Review.js';
import Room from '../models/Room.js';
import { AuthRequest } from '../middleware/auth.js';

// Get all reviews
export const getReviews = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const reviews = await Review.find().populate('room').sort({ createdAt: -1 });
    res.status(200).json({
      status: 'success',
      results: reviews.length,
      data: { reviews },
    });
  } catch (error) {
    next(error);
  }
};

// Get reviews by room
export const getReviewsByRoom = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const reviews = await Review.find({ room: req.params.roomId })
      .populate('room')
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      status: 'success',
      results: reviews.length,
      data: { reviews },
    });
  } catch (error) {
    next(error);
  }
};

// Get single review
export const getReview = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const review = await Review.findById(req.params.id).populate('room');
    if (!review) {
      res.status(404).json({
        status: 'error',
        message: 'Review not found',
      });
      return;
    }
    res.status(200).json({
      status: 'success',
      data: { review },
    });
  } catch (error) {
    next(error);
  }
};

// Create review
export const createReview = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { roomId, rating, comment, guestName, guestEmail } = req.body;

    // Validate room exists
    const room = await Room.findById(roomId);
    if (!room) {
      res.status(404).json({
        status: 'error',
        message: 'Room not found',
      });
      return;
    }

    // Create review (user is optional for now)
    const review = await Review.create({
      user: req.user?.id,
      room: roomId,
      rating,
      comment,
      guestName: guestName || req.user?.name,
      guestEmail: guestEmail || req.user?.email,
    });

    const populatedReview = await Review.findById(review._id).populate('room');

    res.status(201).json({
      status: 'success',
      message: 'Review created successfully',
      data: { review: populatedReview },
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

// Update review
export const updateReview = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      res.status(404).json({
        status: 'error',
        message: 'Review not found',
      });
      return;
    }

    // Check authorization - user must own review or be admin
    if (req.user?.role !== 'admin' && review.user?.toString() !== req.user?.id) {
      res.status(403).json({
        status: 'error',
        message: 'Not authorized to update this review',
      });
      return;
    }

    const updatedReview = await Review.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('room');

    res.status(200).json({
      status: 'success',
      data: { review: updatedReview },
    });
  } catch (error) {
    next(error);
  }
};

// Delete review
export const deleteReview = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      res.status(404).json({
        status: 'error',
        message: 'Review not found',
      });
      return;
    }

    // Check authorization - user must own review or be admin
    if (req.user?.role !== 'admin' && review.user?.toString() !== req.user?.id) {
      res.status(403).json({
        status: 'error',
        message: 'Not authorized to delete this review',
      });
      return;
    }

    await Review.findByIdAndDelete(req.params.id);

    res.status(200).json({
      status: 'success',
      message: 'Review deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

