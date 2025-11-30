import express from 'express';
import {
  subscribeNewsletter,
  getSubscribers,
  unsubscribeNewsletter,
} from '../controllers/newsletterController.js';
import { protect, isAdmin } from '../middlewares/auth.js';

const router = express.Router();

// POST - Subscribe to newsletter
router.post('/subscribe', subscribeNewsletter);

// POST - Unsubscribe from newsletter
router.post('/unsubscribe', unsubscribeNewsletter);

// GET - Get all subscribers (admin)
router.get('/', protect, isAdmin, getSubscribers);

export default router;
