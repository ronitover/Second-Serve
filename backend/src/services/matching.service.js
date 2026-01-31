import supabase from '../config/supabaseClient.js';
import axios from 'axios';

const GOOGLE_MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY;

/**
 * Calculate distance between donation location and NGO using Google Distance Matrix API
 */
const calculateDistance = async (origin, destination) => {
  if (!GOOGLE_MAPS_API_KEY) {
    console.warn('Google Maps API key not configured');
    return null;
  }

  try {
    const url = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${encodeURIComponent(origin)}&destinations=${encodeURIComponent(destination)}&key=${GOOGLE_MAPS_API_KEY}`;
    
    const response = await axios.get(url);
    
    if (response.data.status === 'OK' && response.data.rows?.[0]?.elements?.[0]?.status === 'OK') {
      const element = response.data.rows[0].elements[0];
      return {
        distanceKm: (element.distance.value / 1000).toFixed(2), // Convert meters to km
        distanceText: element.distance.text,
        durationText: element.duration.text,
        durationMinutes: Math.round(element.duration.value / 60)
      };
    }
    
    return null;
  } catch (error) {
    console.error('Distance calculation error:', error.message);
    return null;
  }
};

/**
 * Calculate expiry time based on time_cooked and expiry_window
 */
const calculateExpiryInfo = (timeCooked, expiryWindow) => {
  if (!timeCooked || typeof timeCooked !== 'string') {
    return {
      cookedTime: null,
      expiryTime: null,
      expiryHours: 0,
      remainingMinutes: 0,
      remainingHours: 0,
      remainingMins: 0,
      isExpired: true,
      urgencyLevel: 'high'
    };
  }

  // Parse time_cooked (format: "14:30:00")
  const [hours, minutes] = timeCooked.split(':').map(Number);
  
  // Create a date object for today with the cooked time
  const cookedTime = new Date();
  cookedTime.setHours(hours, minutes, 0, 0);
  
  // Parse expiry window (e.g., "4 Hours", "8+ Hours")
  let expiryHours = 4; // default
  const match = typeof expiryWindow === 'string' ? expiryWindow.match(/(\d+)/) : null;
  if (match) {
    expiryHours = parseInt(match[1]);
  }
  
  // Calculate expiry time
  const expiryTime = new Date(cookedTime.getTime() + expiryHours * 60 * 60 * 1000);
  
  // Calculate remaining time
  const now = new Date();
  const remainingMs = expiryTime.getTime() - now.getTime();
  const remainingMinutes = Math.floor(remainingMs / (1000 * 60));
  const remainingHours = Math.floor(remainingMinutes / 60);
  const remainingMins = remainingMinutes % 60;
  
  return {
    cookedTime: cookedTime.toISOString(),
    expiryTime: expiryTime.toISOString(),
    expiryHours,
    remainingMinutes,
    remainingHours,
    remainingMins,
    isExpired: remainingMs <= 0,
    urgencyLevel: remainingMinutes < 60 ? 'high' : remainingMinutes < 120 ? 'medium' : 'low'
  };
};

const getNgoId = (ngo) => ngo?.ngo_id ?? null;

const createMatchRows = async (donationId, ngos) => {
  if (!donationId || !Array.isArray(ngos) || ngos.length === 0) return;
  const ngoIds = ngos.map(getNgoId).filter((id) => id != null);
  if (ngoIds.length === 0) return;

  const { data: existing, error: existingError } = await supabase
    .from('donation_matches')
    .select('ngo_id')
    .eq('donation_id', donationId)
    .in('ngo_id', ngoIds);

  if (existingError) throw existingError;

  const existingSet = new Set((existing || []).map((row) => row.ngo_id));
  const rows = ngoIds
    .filter((ngoId) => !existingSet.has(ngoId))
    .map((ngoId) => ({
      donation_id: donationId,
      ngo_id: ngoId,
      status: 'pending'
    }));

  if (rows.length === 0) return;
  const { error } = await supabase
    .from('donation_matches')
    .insert(rows);
  if (error) throw error;
};


/**
 * Find nearby NGOs for a donation with distance and expiry info
 */
export const findNearbyNgosService = async (donationId) => {
  // Get donation details
  const { data: donation, error: donationError } = await supabase
    .from('donor_donate')
    .select('*')
    .eq('id', donationId)
    .single();

  if (donationError || !donation) {
    throw new Error('Donation not found');
  }

  // Get all NGOs
  const { data: ngos, error: ngosError } = await supabase
    .from('ngo_register')
    .select('*');

  if (ngosError) {
    throw new Error('Failed to fetch NGOs');
  }

  // Calculate expiry info
  const expiryInfo = calculateExpiryInfo(donation.time_cooked, donation.expiry_window);

  // If expired, don't proceed
  if (expiryInfo.isExpired) {
    return {
      donation,
      expiryInfo,
      matchedNgos: [],
      message: 'This donation has expired and cannot be matched'
    };
  }

  // Calculate distance for each NGO
  const ngosWithDistance = await Promise.all(
    ngos.map(async (ngo) => {
      let distance = null;
      
      if (donation.location && ngo.address) {
        distance = await calculateDistance(donation.location, ngo.address);
      }

      return {
        ...ngo,
        distance,
        // Remove sensitive data
        pass: undefined
      };
    })
  );

  // Sort by distance (closest first), put NGOs without distance at end
  const sortedNgos = ngosWithDistance.sort((a, b) => {
    if (!a.distance) return 1;
    if (!b.distance) return -1;
    return parseFloat(a.distance.distanceKm) - parseFloat(b.distance.distanceKm);
  });

  // Filter NGOs within reasonable distance (e.g., 50km) and can pick up before expiry
  const matchedNgos = sortedNgos.filter(ngo => {
    if (!ngo.distance) return false;
    const distanceKm = parseFloat(ngo.distance.distanceKm);
    const travelTime = ngo.distance.durationMinutes;
    
    // NGO must be within 50km and able to reach before expiry
    return distanceKm <= 50 && travelTime < expiryInfo.remainingMinutes;
  });

  // Persist match notifications for all NGOs (first-come-first-serve)
  try {
    await createMatchRows(donationId, sortedNgos);
  } catch (error) {
    console.error('Failed to create match rows:', error.message);
  }

  return {
    donation,
    expiryInfo,
    allNgos: sortedNgos,
    matchedNgos,
    totalNgos: ngos.length,
    matchedCount: matchedNgos.length
  };
};

/**
 * Get all pending donations for an NGO with expiry info
 */
const resolveNgo = async (ngoIdentifier) => {
  const query = supabase.from('ngo_register').select('*');
  if (ngoIdentifier && typeof ngoIdentifier === 'object' && ngoIdentifier.ngo_id != null) {
    return query.eq('ngo_id', ngoIdentifier.ngo_id).single();
  }
  return query.eq('ngo_id', ngoIdentifier).single();
};

export const getPendingDonationsForNgoService = async (ngoIdentifier) => {
  // Get NGO details by ngo_id
  const { data: ngo, error: ngoError } = await resolveNgo(ngoIdentifier);

  if (ngoError || !ngo) {
    throw new Error('NGO not found');
  }

  // Fetch pending match rows for this NGO
  const ngoId = getNgoId(ngo);
  if (ngoId == null) {
    throw new Error('NGO not found');
  }

  const { data: matchRows, error: matchError } = await supabase
    .from('donation_matches')
    .select('donation_id')
    .eq('ngo_id', ngoId)
    .eq('status', 'pending');

  if (matchError) {
    throw new Error('Failed to fetch matches');
  }

  const donationIds = (matchRows || []).map((m) => m.donation_id);
  if (donationIds.length === 0) {
    return {
      ngo,
      donations: [],
      totalDonations: 0,
      activeDonations: 0,
      expiredCount: 0
    };
  }

  // Get matched donations (avoid join dependency on FK)
  const { data: donations, error: donationsError } = await supabase
    .from('donor_donate')
    .select('*')
    .in('id', donationIds)
    .order('created_at', { ascending: false });

  if (donationsError) {
    throw new Error('Failed to fetch donations');
  }

  // Fetch donor details (supports donor_id or id linkage)
  const donorIds = Array.from(new Set((donations || []).map((d) => d.donor_id).filter((id) => id != null)));
  let donors = [];
  if (donorIds.length > 0) {
    const { data: donorsByDonorId } = await supabase
      .from('donor_register')
      .select('*')
      .in('donor_id', donorIds);
    const { data: donorsById } = await supabase
      .from('donor_register')
      .select('*')
      .in('id', donorIds);
    donors = [
      ...(donorsByDonorId || []),
      ...(donorsById || [])
    ];
  }
  const donorByDonorId = new Map(donors.map((d) => [d.donor_id, d]));
  const donorById = new Map(donors.map((d) => [d.id, d]));

  // Calculate distance and expiry for each donation
  const donationsWithInfo = await Promise.all(
    donations.map(async (donation) => {
      const expiryInfo = calculateExpiryInfo(donation.time_cooked, donation.expiry_window);
      
      let distance = null;
      if (donation.location && ngo.address) {
        distance = await calculateDistance(donation.location, ngo.address);
      }

      const donorRecord = donorByDonorId.get(donation.donor_id) || donorById.get(donation.donor_id) || null;

      return {
        ...donation,
        donorName: donorRecord?.name || 'Unknown Donor', // Extract donor name
        donorAddress: donorRecord?.add || donation.location, // Extract donor address
        expiryInfo,
        distance,
        canPickup: distance ? distance.durationMinutes < expiryInfo.remainingMinutes : false
      };
    })
  );

  // Filter out expired donations and sort by urgency
  const activeDonations = donationsWithInfo
    .filter(d => !d.expiryInfo.isExpired)
    .sort((a, b) => {
      // Sort by urgency level (high > medium > low)
      const urgencyOrder = { high: 0, medium: 1, low: 2 };
      return urgencyOrder[a.expiryInfo.urgencyLevel] - urgencyOrder[b.expiryInfo.urgencyLevel];
    });

  return {
    ngo,
    donations: activeDonations,
    totalDonations: donations.length,
    activeDonations: activeDonations.length,
    expiredCount: donations.length - activeDonations.length
  };
};

export const acceptDonationMatchService = async (donationId, ngoIdentifier) => {
  const { data: ngo, error: ngoError } = await resolveNgo(ngoIdentifier);
  if (ngoError || !ngo) {
    throw new Error('NGO not found');
  }
  const ngoId = getNgoId(ngo);
  if (ngoId == null) {
    throw new Error('NGO not found');
  }

  // Check if already accepted by any NGO
  const { data: existingAccepted, error: acceptedError } = await supabase
    .from('donation_matches')
    .select('*')
    .eq('donation_id', donationId)
    .eq('status', 'accepted')
    .maybeSingle();

  if (acceptedError) throw acceptedError;
  if (existingAccepted) {
    throw new Error('Donation already accepted');
  }

  // Ensure match row exists for this NGO
  const { data: existingMatch, error: matchLookupError } = await supabase
    .from('donation_matches')
    .select('*')
    .eq('donation_id', donationId)
    .eq('ngo_id', ngoId)
    .maybeSingle();

  if (matchLookupError) throw matchLookupError;

  let matchRow = existingMatch;
  if (!matchRow) {
    const { data: inserted, error: insertError } = await supabase
      .from('donation_matches')
      .insert([{
        donation_id: donationId,
        ngo_id: ngoId,
        status: 'pending'
      }])
      .select()
      .single();
    if (insertError) throw insertError;
    matchRow = inserted;
  }

  // Accept this match
  const { data: acceptedMatch, error: updateError } = await supabase
    .from('donation_matches')
    .update({
      status: 'accepted',
      accepted_at: new Date().toISOString()
    })
    .eq('id', matchRow.id)
    .select()
    .single();

  if (updateError) throw updateError;

  // Reject other pending matches for this donation
  await supabase
    .from('donation_matches')
    .update({ status: 'rejected' })
    .eq('donation_id', donationId)
    .neq('ngo_id', matchRow.ngo_id);

  return acceptedMatch;
};

export const getDonationMatchStatusService = async (donationId, donorId) => {
  // Verify donor owns the donation
  const { data: donation, error: donationError } = await supabase
    .from('donor_donate')
    .select('id, donor_id')
    .eq('id', donationId)
    .single();

  if (donationError || !donation) {
    throw new Error('Donation not found');
  }
  if (String(donation.donor_id) !== String(donorId)) {
    throw new Error('Unauthorized');
  }

  const { data: match, error: matchError } = await supabase
    .from('donation_matches')
    .select('*')
    .eq('donation_id', donationId)
    .eq('status', 'accepted')
    .order('accepted_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (matchError) throw matchError;
  if (!match) {
    return { status: 'pending' };
  }

  const { data: ngo } = await supabase
    .from('ngo_register')
    .select('*')
    .eq('ngo_id', match.ngo_id)
    .maybeSingle();

  return {
    status: 'accepted',
    match,
    ngo,
    volunteer: null
  };
};
