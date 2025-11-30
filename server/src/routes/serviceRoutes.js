import express from 'express';
import {
  getServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
} from '../controllers/serviceController.js';

const router = express.Router();

// GET - Retrieve all services
router.get('/', getServices);

// GET - Retrieve specific service
router.get('/:id', getServiceById);

// POST - Create service (admin)
router.post('/', createService);

// PUT - Update service (admin)
router.put('/:id', updateService);

// DELETE - Delete service (admin)
router.delete('/:id', deleteService);

export default router;
