import express from 'express';
import {
  getTestimonials,
  getTestimonialById,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} from '../controllers/testimonialController.js';
import { protect, isAdmin } from '../middlewares/auth.js';

const router = express.Router();

// GET - Retrieve all testimonials
router.get('/', getTestimonials);

// GET - Retrieve specific testimonial
router.get('/:id', getTestimonialById);

// POST - Create testimonial (admin)
router.post('/', protect, isAdmin, createTestimonial);

// PUT - Update testimonial (admin)
router.put('/:id', protect, isAdmin, updateTestimonial);

// DELETE - Delete testimonial (admin)
router.delete('/:id', protect, isAdmin, deleteTestimonial);

export default router;
