import { registerService, loginService } from '../services/auth.service.js';

export const register = async (req, res) => {
  try {
    const result = await registerService(req.body);
    res.status(201).json({ success: true, ...result });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, pass } = req.body;
    const result = await loginService(email, pass);
    res.status(200).json({ success: true, ...result });
  } catch (error) {
    res.status(401).json({ success: false, message: error.message });
  }
};
