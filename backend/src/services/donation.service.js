import supabase from '../config/supabaseClient.js';

export const createDonationService = async (data, donorId) => {
  const {
    foodName,
    dietaryType,
    timeCooked,
    expiryWindow,
    quantity,
    storage,
    allergens,
    pickupAddress,
    pickupLat,
    pickupLng
  } = data;

  // Validate required fields
  if (!foodName || !dietaryType || !timeCooked || !expiryWindow || !quantity) {
    throw new Error('Food name, dietary type, time cooked, expiry window, and quantity are required');
  }

  // Split food names by comma and trim whitespace
  const foodNames = foodName
    .split(',')
    .map(name => name.trim())
    .filter(name => name.length > 0);

  if (foodNames.length === 0) {
    throw new Error('At least one valid food name is required');
  }

  // Convert allergens array to comma-separated string for database
  let allergensStr = 'None';
  if (Array.isArray(allergens) && allergens.length > 0) {
    allergensStr = allergens.filter(a => a && a.trim()).join(', ');
  } else if (typeof allergens === 'string') {
    allergensStr = allergens.trim() || 'None';
  }

  // Prepare location data (store full address)
  const location = pickupAddress || null;

  // Storage: convert empty string to 'None', otherwise use the value
  const storageValue = storage === 'cold' ? 'Cold Storage' : 'None';

  // Time format is already in HH:mm (24-hour) format from frontend
  // PostgreSQL time type accepts HH:mm:ss format, so append :00 for seconds
  const timeForDb = timeCooked.includes(':') ? `${timeCooked}:00` : timeCooked;

  // Create an array of donation records (one for each food name)
  const donationsToInsert = foodNames.map(name => ({
    food_name: name,
    dietary_type: dietaryType,
    time_cooked: timeForDb,
    expiry_window: expiryWindow,
    quantity: parseInt(quantity, 10),
    storage: storageValue,
    allergens: allergensStr,
    location: location,
    donor_id: donorId
  }));

  // Insert all donations at once
  const { data: donations, error } = await supabase
    .from('donor_donate')
    .insert(donationsToInsert)
    .select();

  if (error) throw error;

  // Create pending match rows for all NGOs (first-come-first-serve)
  const { data: ngos, error: ngoError } = await supabase
    .from('ngo_register')
    .select('ngo_id');

  if (ngoError) {
    console.error('Failed to fetch NGOs for matches:', ngoError.message || ngoError);
  }
  if (!ngoError && Array.isArray(ngos) && ngos.length > 0) {
    const ngoIds = ngos
      .map((ngo) => ngo?.ngo_id)
      .filter((id) => id != null);
    if (ngoIds.length > 0) {
      const rows = donations
        .flatMap((donation) => ngoIds.map((ngoId) => ({
          donation_id: donation.id,
          ngo_id: ngoId,
          status: 'pending'
        })));
      if (rows.length > 0) {
        const { error: matchInsertError } = await supabase
          .from('donation_matches')
          .insert(rows);
        if (matchInsertError) {
          console.error('Failed to create donation matches:', matchInsertError.message || matchInsertError);
        }
      }
    }
  }

  return donations;
};

export const getDonorDonationsService = async (donorId) => {
  const { data, error } = await supabase
    .from('donor_donate')
    .select('*')
    .eq('donor_id', donorId)
    .order('created_at', { ascending: false });

  if (error) throw error;

  return data;
};
