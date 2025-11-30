import express from 'express';
import { registerAdmin, loginAdmin, me } from '../controllers/authController.js';
import { protect } from '../middlewares/auth.js';

const router = express.Router();

// POST - Register admin (restricted via ADMIN_CREATE_SECRET or allowed only when no admin exists)
router.post('/register', registerAdmin);

// POST - Login admin
router.post('/login', loginAdmin);

// GET - Current admin
router.get('/me', protect, me);

export default router;
