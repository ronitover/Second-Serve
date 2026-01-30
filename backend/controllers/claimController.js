const supabase = require('../config/supabase');

exports.claimDonation = async (req, res) => {
  const { donationId, ngoId } = req.body;

  // ATOMIC UPDATE: Only update if status is still 'AVAILABLE'
  const { data, error } = await supabase
    .from('donations')
    .update({ 
      status: 'CLAIMED', 
      claimed_by: ngoId 
    })
    .eq('id', donationId)
    .eq('status', 'AVAILABLE') // The critical "Lock"
    .select();

  if (error) return res.status(400).json(error);
  
  if (data.length === 0) {
    return res.status(409).json({ message: "Too late! Already claimed by another NGO." });
  }

  res.json({ message: "Succesfully claimed!", donation: data[0] });
};