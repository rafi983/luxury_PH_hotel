import express from 'express';
import authRouter from './auth.js';
import roomsRouter from './rooms.js';
import bookingsRouter from './bookings.js';
import reviewsRouter from './reviews.js';
import adminRouter from './admin.js';

const router = express.Router();

router.use('/auth', authRouter);
router.use('/rooms', roomsRouter);
router.use('/bookings', bookingsRouter);
router.use('/reviews', reviewsRouter);
router.use('/admin', adminRouter);

export default router;

