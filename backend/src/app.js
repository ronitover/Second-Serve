import express from 'express';
import cors from 'cors';
import donorRoutes from './routes/donor.routes.js';
import authRoutes from './routes/auth.routes.js';
import donorVerifyRoutes from './routes/donorVerify.routes.js';
import ngoRoutes from './routes/ngo.routes.js';
import ngoVolunteerRoutes from './routes/ngoVolunteer.routes.js';
import donationRoutes from './routes/donation.routes.js';
import matchingRoutes from './routes/matching.routes.js';

const app = express();
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/donor', donorRoutes);
app.use('/api/donor', donorVerifyRoutes);
app.use('/api/ngo', ngoRoutes);
app.use('/api/ngo', ngoVolunteerRoutes);
app.use('/api/donation', donationRoutes);
app.use('/api/matching', matchingRoutes);

export default app;
