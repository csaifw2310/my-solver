import express from 'express';
import {
  getPortfolio,
  getPortfolioById,
  createPortfolioItem,
  updatePortfolioItem,
  deletePortfolioItem,
} from '../controllers/portfolioController.js';
import { protect, isAdmin } from '../middlewares/auth.js';

const router = express.Router();

// GET - Retrieve all portfolio items
router.get('/', getPortfolio);

// GET - Retrieve specific portfolio item
router.get('/:id', getPortfolioById);

// POST - Create portfolio item (admin)
router.post('/', protect, isAdmin, createPortfolioItem);

// PUT - Update portfolio item (admin)
router.put('/:id', protect, isAdmin, updatePortfolioItem);

// DELETE - Delete portfolio item (admin)
router.delete('/:id', protect, isAdmin, deletePortfolioItem);

export default router;
