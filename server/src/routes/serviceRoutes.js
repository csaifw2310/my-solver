import express from 'express';
import {
  getServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
} from '../controllers/serviceController.js';
import { protect, isAdmin } from '../middlewares/auth.js';

const router = express.Router();

// GET - Retrieve all services
router.get('/', getServices);

// GET - Retrieve specific service
router.get('/:id', getServiceById);

// POST - Create service (admin)
router.post('/', protect, isAdmin, createService);

// PUT - Update service (admin)
router.put('/:id', protect, isAdmin, updateService);

// DELETE - Delete service (admin)
router.delete('/:id', protect, isAdmin, deleteService);

export default router;
