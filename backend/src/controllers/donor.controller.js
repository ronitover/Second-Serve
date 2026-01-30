import { registerDonorService, getAllDonorsService } from '../services/donor.service.js';

export const registerDonor = async (req, res) => {
  try {
    const donor = await registerDonorService(req.body);
    res.status(201).json({ success: true, data: donor });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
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