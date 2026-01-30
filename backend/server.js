const express = require('express');
const cors = require('cors');
const donationController = require('./controllers/donationController');
const claimController = require('./controllers/claimController');

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.post('/api/donations', donationController.createDonation);
app.get('/api/donations/nearby', donationController.getNearbyDonations);
app.post('/api/donations/claim', claimController.claimDonation);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Hackathon server running on port ${PORT}`));