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

  const token = generateToken({ id: donor.id, email: donor.email });

  return { donor, token };
};
