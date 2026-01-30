import { verifyDonorService, getDonorVerificationService } from '../services/donorVerify.service.js';

export const verifyDonor = async (req, res) => {
  try {
    // Extract donor_id from JWT token (set by auth middleware)
    const donorId = req.user.donor_id || req.user.id;
    const result = await verifyDonorService(req.body, donorId);
    res.status(201).json({
      success: true,
      data: result,
      message: 'License verified successfully. You can now log in.'
    });
  } catch (error) {
    const statusCode = error.message === 'Donor license already verified' ? 409 : 400;
    res.status(statusCode).json({
      success: false,
      message: error.message
    });
  }
};

export const getDonorVerification = async (req, res) => {
  try {
    // Extract donor_id from JWT token (set by auth middleware)
    const donorId = req.user.donor_id || req.user.id;
    const result = await getDonorVerificationService(donorId);
    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};
