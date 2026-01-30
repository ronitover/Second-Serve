import express from 'express';
import { addNgoVolunteers } from '../controllers/ngoVolunteer.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

// Add NGO volunteers
router.post('/volunteers', protect, addNgoVolunteers);

export default router;
