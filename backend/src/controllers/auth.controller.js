import {
  registerService,
  loginService,
  ngoLoginService
} from '../services/auth.service.js';

// DONOR REGISTER
export const register = async (req, res) => {
  try {
    const result = await registerService(req.body);
    res.status(201).json({ success: true, ...result });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// DONOR LOGIN
export const login = async (req, res) => {
  try {
    const { email, pass } = req.body;

    if (!email || !pass) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }

    const result = await loginService(email, pass);
    res.status(200).json({ success: true, ...result });
  } catch (error) {
    res.status(401).json({ success: false, message: error.message });
  }
};

// NGO LOGIN
export const ngoLogin = async (req, res) => {
  try {
    const { email, pass } = req.body;

    if (!email || !pass) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }

    const result = await ngoLoginService(email, pass);

    res.status(200).json({
      success: true,
      token: result.token,
      ngo: result.ngo
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: error.message
    });
  }
};
