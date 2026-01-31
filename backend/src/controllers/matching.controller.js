import { findNearbyNgosService, getPendingDonationsForNgoService, acceptDonationMatchService, getDonationMatchStatusService } from '../services/matching.service.js';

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
    const ngoIdentifier = req.user.ngo_id ?? null;
    
    if (!ngoIdentifier) {
      return res.status(401).json({
        success: false,
        message: 'NGO authentication required'
      });
    }

    const result = await getPendingDonationsForNgoService(ngoIdentifier);
    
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

export const acceptDonationMatch = async (req, res) => {
  try {
    const ngoIdentifier = req.user.ngo_id ?? null;
    if (!ngoIdentifier) {
      return res.status(401).json({
        success: false,
        message: 'NGO authentication required'
      });
    }
    const { donationId } = req.body;
    if (!donationId) {
      return res.status(400).json({
        success: false,
        message: 'Donation ID is required'
      });
    }
    const result = await acceptDonationMatchService(donationId, ngoIdentifier);
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    const statusCode = error.message === 'Donation already accepted' ? 409 : 400;
    res.status(statusCode).json({
      success: false,
      message: error.message
    });
  }
};

export const getDonationMatchStatus = async (req, res) => {
  try {
    const { donationId } = req.params;
    if (!donationId) {
      return res.status(400).json({
        success: false,
        message: 'Donation ID is required'
      });
    }
    const donorId = req.user.donor_id || req.user.id;
    const result = await getDonationMatchStatusService(donationId, donorId);
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    const statusCode = error.message === 'Unauthorized' ? 403 : 404;
    res.status(statusCode).json({
      success: false,
      message: error.message
    });
  }
};
