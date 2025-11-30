import express from 'express';
import {
  getPortfolio,
  getPortfolioById,
  createPortfolioItem,
  updatePortfolioItem,
  deletePortfolioItem,
} from '../controllers/portfolioController.js';

const router = express.Router();

// GET - Retrieve all portfolio items
router.get('/', getPortfolio);

// GET - Retrieve specific portfolio item
router.get('/:id', getPortfolioById);

// POST - Create portfolio item (admin)
router.post('/', createPortfolioItem);

// PUT - Update portfolio item (admin)
router.put('/:id', updatePortfolioItem);

// DELETE - Delete portfolio item (admin)
router.delete('/:id', deletePortfolioItem);

export default router;
