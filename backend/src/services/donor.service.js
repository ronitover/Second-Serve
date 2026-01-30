import supabase from '../config/supabaseClient.js';
import { hashPassword } from '../utils/hashPassword.js';

export const registerDonorService = async (data) => {
  const { name, phno, email, pass, add, closeat } = data;
  const hashedPass = await hashPassword(pass);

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
    .select();

  if (error) throw error;
  return donor;
};

export const getAllDonorsService = async () => {
  const { data, error } = await supabase
    .from('donor_register')
    .select('*');

  if (error) throw error;
  return data;
};