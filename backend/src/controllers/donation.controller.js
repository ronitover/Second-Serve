import { createDonationService, getDonorDonationsService } from '../services/donation.service.js';

export const createDonation = async (req, res) => {
  try {
    // Extract donor_id from JWT token (set by auth middleware)
    const donorId = req.user.donor_id || req.user.id;
    const donation = await createDonationService(req.body, donorId);
    res.status(201).json({
      success: true,
      data: donation,
      message: 'Donation created successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

export const getDonorDonations = async (req, res) => {
  try {
    // Extract donor_id from JWT token
    const donorId = req.user.donor_id || req.user.id;
    const donations = await getDonorDonationsService(donorId);
    res.status(200).json({
      success: true,
      data: donations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
