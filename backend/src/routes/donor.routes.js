import express from 'express';
import { registerDonor, getAllDonors } from '../controllers/donor.controller.js';

const router = express.Router();

router.post('/register', registerDonor);
router.get('/all', getAllDonors);

export default router;