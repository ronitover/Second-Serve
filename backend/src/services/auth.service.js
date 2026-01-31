import supabase from '../config/supabaseClient.js';
import { hashPassword, comparePassword } from '../utils/hashPassword.js';
import { generateToken } from '../utils/jwt.js';

export const registerService = async (data) => {
  const hashedPass = await hashPassword(data.pass);

  const { data: donor, error } = await supabase
    .from('donor_register')
    .insert([{ ...data, pass: hashedPass }])
    .select()
    .single();

  if (error) throw error;

  const token = generateToken({ id: donor.id, email: donor.email });

  return { donor, token };
};

export const loginService = async (email, password) => {
  const { data: donor, error } = await supabase
    .from('donor_register')
    .select('*')
    .eq('email', email)
    .single();

  if (error || !donor) throw new Error('Invalid credentials');

  const isMatch = await comparePassword(password, donor.pass);
  if (!isMatch) throw new Error('Invalid credentials');

  // Include donor_id in JWT token (same as registration)
  const token = generateToken({ 
    id: donor.id, 
    donor_id: donor.donor_id,
    email: donor.email,
    role: 'donor'
  });

  return { donor, token };
};

// NGO LOGIN
export const ngoLoginService = async (email, password) => {
  const { data: ngo, error } = await supabase
    .from('ngo_register')
    .select('*')
    .eq('email', email)
    .single();

  if (error || !ngo) {
    throw new Error('Invalid email or password');
  }

  const isMatch = await comparePassword(password, ngo.pass);
  if (!isMatch) {
    throw new Error('Invalid email or password');
  }

  const token = generateToken({
  ngo_reg_id: ngo.ngo_reg_id, 
  role: 'ngo'
});



  // Remove password before sending
  delete ngo.pass;

  return { ngo, token };
};