import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';

const generateToken = (admin) => {
  return jwt.sign({ id: admin._id, role: admin.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

export const registerAdmin = async (req, res) => {
  try {
    const { name, email, password, secret } = req.body;

    // Allow creation only if no admin exists or correct ADMIN_CREATE_SECRET provided
    const existing = await Admin.findOne();
    if (existing && process.env.ADMIN_CREATE_SECRET) {
      if (!secret || secret !== process.env.ADMIN_CREATE_SECRET) {
        return res.status(403).json({ success: false, message: 'Admin creation is restricted' });
      }
    }

    const found = await Admin.findOne({ email });
    if (found) {
      return res.status(409).json({ success: false, message: 'Admin already exists' });
    }

    const admin = await Admin.create({ name, email, password });

    res.status(201).json({ success: true, data: { id: admin._id, email: admin.email } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' });
    }

    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const isMatch = await admin.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const token = generateToken(admin);

    res.status(200).json({ success: true, token, data: { id: admin._id, email: admin.email } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const me = async (req, res) => {
  try {
    const admin = await Admin.findById(req.admin.id).select('-password');
    if (!admin) return res.status(404).json({ success: false, message: 'Admin not found' });
    res.status(200).json({ success: true, data: admin });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
