import express from 'express';
import * as roomController from '../controllers/roomController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.route('/').get(roomController.getRooms);
router.route('/:id').get(roomController.getRoom);

// Protected routes - admin only for creating rooms (handled in admin routes)
// Keeping this for backward compatibility, but admin routes should be used
router.post('/', authenticate, authorize('admin'), roomController.createRoom);

export default router;

