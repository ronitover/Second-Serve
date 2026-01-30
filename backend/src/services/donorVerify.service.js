import supabase from '../config/supabaseClient.js';

export const verifyDonorService = async (data, donorIdFromToken) => {
  const { licno, lictype, expire } = data;

  if (!licno || !lictype || !expire) {
    throw new Error('License number, type, and expiry date are required');
  }

  // Use donor_id from JWT token (passed from controller via req.user)
  const donor_id = donorIdFromToken;

  // Check if donor has already been verified
  const { data: existingVerification } = await supabase
    .from('donor_verify')
    .select('*')
    .eq('donor_id', donor_id)
    .single();

  if (existingVerification) {
    throw new Error('Donor license already verified');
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

export const getDonorVerificationService = async (donorId) => {
  const { data, error } = await supabase
    .from('donor_verify')
    .select('*')
    .eq('donor_id', donorId)
    .single();

  if (error) {
    throw new Error('License verification not found');
  }

  return data;
};
