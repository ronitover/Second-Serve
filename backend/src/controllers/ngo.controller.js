import { registerNgoService } from '../services/ngo.service.js';

export const registerNgo = async (req, res) => {
  try {
    const result = await registerNgoService(req.body);

    res.status(201).json({
      success: true,
      ngo: result.ngo,
      token: result.token
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};
