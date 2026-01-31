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
  // Parse time_cooked (format: "14:30:00")
  const [hours, minutes] = timeCooked.split(':').map(Number);
  
  // Create a date object for today with the cooked time
  const cookedTime = new Date();
  cookedTime.setHours(hours, minutes, 0, 0);
  
  // Parse expiry window (e.g., "4 Hours", "8+ Hours")
  let expiryHours = 4; // default
  const match = expiryWindow.match(/(\d+)/);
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
export const getPendingDonationsForNgoService = async (ngoRegId) => {
  // Get NGO details
  const { data: ngo, error: ngoError } = await supabase
    .from('ngo_register')
    .select('*')
    .eq('ngo_reg_id', ngoRegId)
    .single();

  if (ngoError || !ngo) {
    throw new Error('NGO not found');
  }

  // Get all donations with donor information (join with donor_register)
  const { data: donations, error: donationsError } = await supabase
    .from('donor_donate')
    .select(`
      *,
      donor_register!inner(name, add)
    `)
    .order('created_at', { ascending: false });

  if (donationsError) {
    throw new Error('Failed to fetch donations');
  }

  // Calculate distance and expiry for each donation
  const donationsWithInfo = await Promise.all(
    donations.map(async (donation) => {
      const expiryInfo = calculateExpiryInfo(donation.time_cooked, donation.expiry_window);
      
      let distance = null;
      if (donation.location && ngo.address) {
        distance = await calculateDistance(donation.location, ngo.address);
      }

      return {
        ...donation,
        donorName: donation.donor_register?.name || 'Unknown Donor', // Extract donor name
        donorAddress: donation.donor_register?.add || donation.location, // Extract donor address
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
