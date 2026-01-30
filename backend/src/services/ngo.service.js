import { generateToken } from '../utils/jwt.js';
import { hashPassword } from '../utils/hashPassword.js';
import supabase from '../config/supabaseClient.js';
export const registerNgoService = async (data) => {
  const {
    ngo_name,
    ngo_reg_id,
    phone,
    email,
    pass,
    address,
    opening_time,
    closing_time
  } = data;

  const hashedPass = await hashPassword(pass);

  const { data: ngo, error } = await supabase
    .from('ngo_register')
    .insert([{
      ngo_name,
      ngo_reg_id,
      phone,
      email,
      pass: hashedPass,
      address,
      opening_time,
      closing_time
    }])
    .select()
    .single();

  if (error) throw error;

  // 🔥 AUTO LOGIN AFTER REGISTER
  const token = generateToken({
    ngo_reg_id: ngo.ngo_reg_id,
    role: 'ngo'
  });

  delete ngo.pass;
  return { ngo, token };
};
