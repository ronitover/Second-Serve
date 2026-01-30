import supabase from '../config/supabaseClient.js';

export const verifyDonorService = async (data) => {
  const { licno, lictype, expire, donor_id } = data;

  if (!licno || !lictype || !expire || !donor_id) {
    throw new Error('All fields are required');
  }

  const { data: verifyData, error } = await supabase
    .from('donor_verify')
    .insert([{
      licno,
      lictype,
      expire,
      donor_id
    }])
    .select()
    .single();

  if (error) throw error;

  return verifyData;
};
