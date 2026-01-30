import { addNgoVolunteersService } from '../services/ngoVolunteer.service.js';

export const addNgoVolunteers = async (req, res) => {
  try {
    const ngo_id = req.user.ngo_reg_id; // ✅ matches FK
    const { volunteers } = req.body;

    if (!ngo_id) {
      return res.status(400).json({
        success: false,
        message: 'NGO ID missing from token'
      });
    }

    const result = await addNgoVolunteersService(ngo_id, volunteers);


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
