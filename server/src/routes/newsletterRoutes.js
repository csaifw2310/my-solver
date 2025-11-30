import express from 'express';
import {
  subscribeNewsletter,
  getSubscribers,
  unsubscribeNewsletter,
} from '../controllers/newsletterController.js';

const router = express.Router();

// POST - Subscribe to newsletter
router.post('/subscribe', subscribeNewsletter);

// POST - Unsubscribe from newsletter
router.post('/unsubscribe', unsubscribeNewsletter);

// GET - Get all subscribers (admin)
router.get('/', getSubscribers);

export default router;
