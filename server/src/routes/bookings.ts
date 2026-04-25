import express from 'express';
import * as bookingController from '../controllers/bookingController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// Check availability - public
router.get('/check-availability', bookingController.checkAvailability);

// Get all bookings - protected, admin only
router.get('/', authenticate, authorize('admin'), bookingController.getBookings);

// Get user's own bookings - protected
router.get('/my-bookings', authenticate, bookingController.getMyBookings);

// Create booking - can be public (optional auth)
router.post('/', bookingController.createBooking);

router
  .route('/:id')
  .get(authenticate, bookingController.getBooking)
  .put(authenticate, bookingController.updateBooking)
  .delete(authenticate, bookingController.cancelBooking);

export default router;

