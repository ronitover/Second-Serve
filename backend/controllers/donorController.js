const supabase = require('../config/supabase');
const { getBoundingBox, calculateScore } = require('../services/geoService');

exports.createDonation = async (req, res) => {
  const { donorId, foodItems, servings, expiryTime, lat, lng } = req.body;

  const { data, error } = await supabase
    .from('donations')
    .insert([{ donor_id: donorId, food_items: foodItems, servings, expiry_time: expiryTime, lat, lng }])
    .select();

  if (error) return res.status(400).json(error);

  // LOGIC: Here is where you would trigger Push Notifications to nearby NGOs
  res.status(201).json(data);
};

exports.getNearbyDonations = async (req, res) => {
  const { lat, lng, radius = 5 } = req.query; // Default 5km
  const box = getBoundingBox(parseFloat(lat), parseFloat(lng), radius);

  const { data: donations, error } = await supabase
    .from('donations')
    .select('*')
    .eq('status', 'AVAILABLE')
    .gte('latitude', box.minLat)
    .lte('latitude', box.maxLat)
    .gte('longitude', box.minLng)
    .lte('longitude', box.maxLng);

  if (error) return res.status(400).json(error);
  
  // Rank them before sending to NGO
  const ranked = donations.map(d => ({
    ...d,
    rankScore: calculateScore(0 /* simplify distance for MVP */, d.expiry_time)
  })).sort((a, b) => a.rankScore - b.rankScore);

  res.json(ranked);
};