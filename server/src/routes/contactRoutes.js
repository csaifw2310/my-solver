import express from 'express';
import {
  createContact,
  getContacts,
  getContactById,
  deleteContact,
} from '../controllers/contactController.js';
import { protect, isAdmin } from '../middlewares/auth.js';

const router = express.Router();

// POST - Submit contact form
router.post('/', createContact);

// GET - Retrieve all contacts (admin)
router.get('/', protect, isAdmin, getContacts);

// GET - Retrieve specific contact (admin)
router.get('/:id', protect, isAdmin, getContactById);

// DELETE - Delete contact (admin)
router.delete('/:id', protect, isAdmin, deleteContact);

export default router;
