import supabase from '../config/supabaseClient.js';

export const addNgoVolunteersService = async (ngo_id, volunteers) => {
  const rows = volunteers.map(v => ({
    ngo_id,
    volunteer_name: v.name,
    phone: v.phone
  }));

  const { data, error } = await supabase
    .from('ngo_volunteers')
    .insert(rows)
    .select();

  if (error) throw error;
  return data;
};
