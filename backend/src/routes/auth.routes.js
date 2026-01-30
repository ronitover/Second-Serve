import express from 'express';
import { login, ngoLogin } from '../controllers/auth.controller.js';

const router = express.Router();

// Donor login
router.post('/login', login);

// NGO login
router.post('/ngo/login', ngoLogin);

export default router;
