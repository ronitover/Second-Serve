import express from 'express';
import { verifyDonor, getDonorVerification } from '../controllers/donorVerify.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/verify', protect, verifyDonor);
router.get('/verify', protect, getDonorVerification);

export default router;
