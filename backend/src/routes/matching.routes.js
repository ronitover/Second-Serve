import express from 'express';
import { findNearbyNgos, getPendingDonationsForNgo } from '../controllers/matching.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

// Find nearby NGOs for a donation
router.get('/nearby-ngos/:donationId', findNearbyNgos);

// Get pending donations for NGO (protected - NGO must be logged in)
router.get('/pending-donations', protect, getPendingDonationsForNgo);

export default router;
