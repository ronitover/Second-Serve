import express from 'express';
import donorRoutes from './routes/donor.routes.js';
import authRoutes from './routes/auth.routes.js';
import donorVerifyRoutes from './routes/donorVerify.routes.js';
import ngoRoutes from './routes/ngo.routes.js';

const app = express();
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/donor', donorRoutes);
app.use('/api/donor', donorVerifyRoutes);
app.use('/api/ngo', ngoRoutes);

export default app;
