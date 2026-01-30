import express from 'express';
import { verifyDonor } from '../controllers/donorVerify.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/verify', protect, verifyDonor);

export default router;
