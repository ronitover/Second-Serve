import express from 'express';
import { findNearbyNgos, getPendingDonationsForNgo, acceptDonationMatch, getDonationMatchStatus } from '../controllers/matching.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

// Find nearby NGOs for a donation
router.get('/nearby-ngos/:donationId', findNearbyNgos);

// Get pending donations for NGO (protected - NGO must be logged in)
router.get('/pending-donations', protect, getPendingDonationsForNgo);

// NGO accepts a donation match
router.post('/accept', protect, acceptDonationMatch);

// Donor checks match status for a donation
router.get('/status/:donationId', protect, getDonationMatchStatus);

export default router;
