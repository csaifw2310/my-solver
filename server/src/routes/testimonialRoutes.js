import express from 'express';
import {
  getTestimonials,
  getTestimonialById,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} from '../controllers/testimonialController.js';

const router = express.Router();

// GET - Retrieve all testimonials
router.get('/', getTestimonials);

// GET - Retrieve specific testimonial
router.get('/:id', getTestimonialById);

// POST - Create testimonial (admin)
router.post('/', createTestimonial);

// PUT - Update testimonial (admin)
router.put('/:id', updateTestimonial);

// DELETE - Delete testimonial (admin)
router.delete('/:id', deleteTestimonial);

export default router;
