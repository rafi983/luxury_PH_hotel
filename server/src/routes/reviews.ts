import express from 'express';
import * as reviewController from '../controllers/reviewController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// Get all reviews - public
router.get('/', reviewController.getReviews);

// Get reviews by room - public
router.route('/room/:roomId').get(reviewController.getReviewsByRoom);

// Create review - protected (optional, can be public)
router.post('/', reviewController.createReview);

router
  .route('/:id')
  .get(reviewController.getReview)
  .put(authenticate, reviewController.updateReview)
  .delete(authenticate, reviewController.deleteReview);

export default router;

