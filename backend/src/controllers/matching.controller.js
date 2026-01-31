import { findNearbyNgosService, getPendingDonationsForNgoService } from '../services/matching.service.js';

export const findNearbyNgos = async (req, res) => {
  try {
    const { donationId } = req.params;
    
    if (!donationId) {
      return res.status(400).json({
        success: false,
        message: 'Donation ID is required'
      });
    }

    const result = await findNearbyNgosService(donationId);
    
    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const getPendingDonationsForNgo = async (req, res) => {
  try {
    // Get NGO ID from JWT token
    const ngoRegId = req.user.ngo_reg_id;
    
    if (!ngoRegId) {
      return res.status(401).json({
        success: false,
        message: 'NGO authentication required'
      });
    }

    const result = await getPendingDonationsForNgoService(ngoRegId);
    
    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
