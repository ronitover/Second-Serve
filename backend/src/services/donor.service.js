import supabase from '../config/supabaseClient.js';
import { hashPassword } from '../utils/hashPassword.js';
import { generateToken } from '../utils/jwt.js';

export const registerDonorService = async (data) => {
  const { name, phno, email, pass, add, closeat } = data;
  const hashedPass = await hashPassword(pass);

  // Check if email already exists
  const { data: existingDonor } = await supabase
    .from('donor_register')
    .select('email')
    .eq('email', email)
    .single();

  if (existingDonor) {
    throw new Error('Email already registered');
  }

  const { data: donor, error } = await supabase
    .from('donor_register')
    .insert([{
      name,
      phno,
      email,
      pass: hashedPass,
      add,
      closeat
    }])
    .select()
    .single();

  if (error) throw error;

  // Generate JWT token with donor_id
  const token = generateToken({
    id: donor.id,
    donor_id: donor.donor_id,
    email: donor.email,
    role: 'donor'
  });

  return { donor, token };
};

export const getAllDonorsService = async () => {
  const { data, error } = await supabase
    .from('donor_register')
    .select('*');

  if (error) throw error;
  return data;
};