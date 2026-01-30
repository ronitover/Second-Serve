import express from 'express';
import { registerNgo } from '../controllers/ngo.controller.js';

const router = express.Router();

router.post('/register', registerNgo);

export default router;
