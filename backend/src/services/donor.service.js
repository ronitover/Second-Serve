import supabase from '../config/supabaseClient.js';

export const registerDonorService = async (data) => {
  const { data: donor, error } = await supabase
    .from('donor_register')
    .insert([data])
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