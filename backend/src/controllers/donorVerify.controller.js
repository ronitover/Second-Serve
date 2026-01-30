import { verifyDonorService } from '../services/donorVerify.service.js';

export const verifyDonor = async (req, res) => {
  try {
    const result = await verifyDonorService(req.body);
    res.status(201).json({
      success: true,
      data: result
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};
