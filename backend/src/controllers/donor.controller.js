import { registerDonorService, getAllDonorsService } from '../services/donor.service.js';

export const registerDonor = async (req, res) => {
  try {
    const { donor, token } = await registerDonorService(req.body);
    res.status(201).json({ 
      success: true, 
      data: donor,
      token,
      message: 'Donor registered successfully. Please complete license verification.' 
    });
  } catch (error) {
    const statusCode = error.message === 'Email already registered' ? 400 : 500;
    res.status(statusCode).json({ success: false, message: error.message });
  }
};

export const getAllDonors = async (req, res) => {
  try {
    const donors = await getAllDonorsService();
    res.status(200).json({ success: true, data: donors });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};