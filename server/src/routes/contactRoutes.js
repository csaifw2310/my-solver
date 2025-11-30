import express from 'express';
import {
  createContact,
  getContacts,
  getContactById,
  deleteContact,
} from '../controllers/contactController.js';

const router = express.Router();

// POST - Submit contact form
router.post('/', createContact);

// GET - Retrieve all contacts (admin)
router.get('/', getContacts);

// GET - Retrieve specific contact (admin)
router.get('/:id', getContactById);

// DELETE - Delete contact (admin)
router.delete('/:id', deleteContact);

export default router;
