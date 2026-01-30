import express from 'express';
import { createDonation, getDonorDonations } from '../controllers/donation.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/create', protect, createDonation);
router.get('/my-donations', protect, getDonorDonations);

export default router;
