import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import '../App.css';
import DonorHeader from './DonorHeader';
import DonorFooter from './DonorFooter';
import { loadGoogleMapsScript } from '../utils/loadGoogleMaps';
import { getApiUrl } from '../config/api';

const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

function DonorDonate({ onBack, onSearchStart, onLogout }) {
  const [form, setForm] = useState({
    foodName: '',
    dietaryType: '',
    timeCooked: '12:00',
    expiryWindow: '',
    quantity: '',
    storage: '',
    allergens: 'None',
    pickupAddress: '',
    pickupLat: null,
    pickupLng: null,
  });
  const [locationLoading, setLocationLoading] = useState(false);
  const [locationError, setLocationError] = useState('');
  const [googleMapsReady, setGoogleMapsReady] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const addressInputRef = useRef(null);
  const autocompleteRef = useRef(null);
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);
  const geocodeTimerRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleRadioChange = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Load Google Maps script on mount (for Places Autocomplete + Geocoding)
  useEffect(() => {
    if (!GOOGLE_API_KEY) return;
    loadGoogleMapsScript()
      .then(() => setGoogleMapsReady(true))
      .catch(() => setLocationError('Google Maps could not be loaded.'));
  }, []);

  // Geocode an address to lat/lng (fallback when Places returns no geometry)
  const geocodeAddress = async (address) => {
    if (!GOOGLE_API_KEY) return null;
    try {
      const res = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${GOOGLE_API_KEY}`
      );
      const data = await res.json();
      if (data.status === 'OK' && data.results?.[0]?.geometry?.location) {
        const loc = data.results[0].geometry.location;
        return { lat: loc.lat, lng: loc.lng };
      }
    } catch (e) {
      /* ignore */
    }
    return null;
  };

  // Attach Places Autocomplete to address input when script is ready
  useEffect(() => {
    if (!googleMapsReady || !addressInputRef.current || !window.google?.maps?.places) return;
    if (autocompleteRef.current) return; // already attached
    const autocomplete = new window.google.maps.places.Autocomplete(addressInputRef.current, {
      types: ['address'],
      fields: ['formatted_address', 'geometry'],
    });
    autocomplete.addListener('place_changed', async () => {
      const place = autocomplete.getPlace();
      const address = place?.formatted_address;
      if (!address) return;

      let lat = null;
      let lng = null;
      if (place?.geometry?.location) {
        lat = place.geometry.location.lat();
        lng = place.geometry.location.lng();
      } else {
        // Many suggestions don't include geometry – geocode the address so map always updates
        const coords = await geocodeAddress(address);
        if (coords) {
          lat = coords.lat;
          lng = coords.lng;
        }
      }

      if (lat != null && lng != null) {
        setForm((prev) => ({
          ...prev,
          pickupAddress: address,
          pickupLat: lat,
          pickupLng: lng,
        }));
        setLocationError('');
      } else {
        setForm((prev) => ({ ...prev, pickupAddress: address }));
        setLocationError('Could not get coordinates for this address.');
      }
    });
    autocompleteRef.current = autocomplete;
  }, [googleMapsReady]);

  // Auto-detect location as user types (debounced geocoding for closest match)
  useEffect(() => {
    if (!GOOGLE_API_KEY || !form.pickupAddress || form.pickupAddress.length < 3) {
      if (geocodeTimerRef.current) clearTimeout(geocodeTimerRef.current);
      return;
    }

    if (geocodeTimerRef.current) clearTimeout(geocodeTimerRef.current);

    geocodeTimerRef.current = setTimeout(async () => {
      try {
        const coords = await geocodeAddress(form.pickupAddress);
        if (coords) {
          setForm((prev) => ({
            ...prev,
            pickupLat: coords.lat,
            pickupLng: coords.lng,
          }));
          setLocationError('');
        }
      } catch (e) {
        // Silently ignore - user might still be typing
      }
    }, 800);

    return () => {
      if (geocodeTimerRef.current) clearTimeout(geocodeTimerRef.current);
    };
  }, [form.pickupAddress]);

  // Create or update map + marker when we have coordinates and Google is ready
  useEffect(() => {
    const lat = form.pickupLat;
    const lng = form.pickupLng;
    if (!googleMapsReady || !mapContainerRef.current || lat == null || lng == null || !window.google?.maps) return;

    const position = { lat: Number(lat), lng: Number(lng) };

    if (!mapInstanceRef.current) {
      const map = new window.google.maps.Map(mapContainerRef.current, {
        center: position,
        zoom: 16,
        mapTypeControl: true,
        streetViewControl: false,
        fullscreenControl: true,
        zoomControl: true,
      });
      const marker = new window.google.maps.Marker({
        position,
        map,
        title: 'Pickup location',
      });
      mapInstanceRef.current = map;
      markerRef.current = marker;
    } else {
      mapInstanceRef.current.setCenter(position);
      mapInstanceRef.current.setZoom(16);
      if (markerRef.current) {
        markerRef.current.setPosition(position);
      }
    }
  }, [googleMapsReady, form.pickupLat, form.pickupLng]);

  const handleDetectLocation = () => {
    setLocationError('');
    setLocationLoading(true);
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.');
      setLocationLoading(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        if (!GOOGLE_API_KEY) {
          setForm((prev) => ({
            ...prev,
            pickupAddress: `Lat: ${latitude.toFixed(5)}, Lng: ${longitude.toFixed(5)}`,
            pickupLat: latitude,
            pickupLng: longitude,
          }));
          setLocationLoading(false);
          return;
        }
        try {
          const res = await fetch(
            `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${GOOGLE_API_KEY}`
          );
          const data = await res.json();
          if (data.status === 'OK' && data.results?.[0]) {
            const addr = data.results[0].formatted_address;
            const loc = data.results[0].geometry?.location;
            setForm((prev) => ({
              ...prev,
              pickupAddress: addr,
              pickupLat: loc?.lat ?? latitude,
              pickupLng: loc?.lng ?? longitude,
            }));
            setLocationError('');
          } else {
            setForm((prev) => ({
              ...prev,
              pickupAddress: `Lat: ${latitude.toFixed(5)}, Lng: ${longitude.toFixed(5)}`,
              pickupLat: latitude,
              pickupLng: longitude,
            }));
          }
        } catch (err) {
          setLocationError('Could not get address for your location.');
          setForm((prev) => ({
            ...prev,
            pickupAddress: `Lat: ${latitude.toFixed(5)}, Lng: ${longitude.toFixed(5)}`,
            pickupLat: latitude,
            pickupLng: longitude,
          }));
        }
        setLocationLoading(false);
      },
      () => {
        setLocationError('Could not detect your location. Check permissions or enter address below.');
        setLocationLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  };

  // Time Cooked: 24h "HH:mm" ↔ 12h hour (1-12), minute, AM/PM
  const timeToParts = (t) => {
    if (!t || !/^\d{1,2}:\d{2}$/.test(t)) return { hour12: 12, minute: '00', ampm: 'AM' };
    const [h, m] = t.split(':').map(Number);
    const h24 = Math.min(23, Math.max(0, h));
    const hour12 = h24 === 0 ? 12 : h24 > 12 ? h24 - 12 : h24;
    const ampm = h24 >= 12 ? 'PM' : 'AM';
    const minNum = Math.min(59, Math.max(0, m));
    const minuteChoices = [0, 15, 30, 45];
    const closest = minuteChoices.reduce((a, b) => Math.abs(a - minNum) <= Math.abs(b - minNum) ? a : b);
    const minute = String(closest).padStart(2, '0');
    return { hour12, minute, ampm };
  };
  const partsToTime = (hour12, minute, ampm) => {
    let h24 = Number(hour12) || 12;
    if (ampm === 'AM' && h24 === 12) h24 = 0;
    if (ampm === 'PM' && h24 !== 12) h24 += 12;
    const m = String(minute).padStart(2, '0');
    return `${String(h24).padStart(2, '0')}:${m}`;
  };
  const timeParts = timeToParts(form.timeCooked);
  const MINUTE_OPTIONS = ['00', '15', '30', '45'];

  const handleTimePartChange = (part, value) => {
    let { hour12, minute, ampm } = timeToParts(form.timeCooked);
    if (part === 'hour12') hour12 = value;
    if (part === 'minute') minute = value;
    if (part === 'ampm') ampm = value;
    setForm((prev) => ({ ...prev, timeCooked: partsToTime(hour12, minute, ampm) }));
  };

  const isFormComplete =
    form.foodName &&
    form.dietaryType &&
    form.timeCooked &&
    form.expiryWindow &&
    form.quantity;
  // storage: '' = None (default), 'cold' = Cold Storage

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('🔵 Submit button clicked!');
    console.log('🔵 Form complete:', isFormComplete);
    
    if (!isFormComplete) {
      console.log('❌ Form incomplete, returning early');
      return;
    }

    setSubmitError('');
    setSubmitting(true);

    try {
      // Get JWT token from localStorage
      const token = localStorage.getItem('donorToken');
      console.log('🔵 JWT Token exists:', !!token);
      console.log('🔵 Token value:', token ? token.substring(0, 50) + '...' : 'null');
      
      if (!token) {
        setSubmitError('Please log in to continue.');
        setSubmitting(false);
        return;
      }

      // Normalize allergens: string (comma-separated) → array for backend
      const allergensArray = form.allergens && form.allergens.trim()
        ? form.allergens.split(',').map((s) => s.trim()).filter(Boolean)
        : ['None'];

      const payload = {
        foodName: form.foodName,
        dietaryType: form.dietaryType,
        timeCooked: form.timeCooked, // Already in HH:mm 24h format
        expiryWindow: form.expiryWindow,
        quantity: form.quantity,
        storage: form.storage,
        allergens: allergensArray,
        pickupAddress: form.pickupAddress || null,
        pickupLat: form.pickupLat ?? null,
        pickupLng: form.pickupLng ?? null,
      };

      console.log('🔵 Payload:', payload);
      console.log('🔵 API URL:', getApiUrl('/api/donation/create'));

      // Call API to save donation
      const response = await axios.post(
        getApiUrl('/api/donation/create'),
        payload,
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );
      
      console.log('✅ API Response:', response.data);

      if (response.data.success) {
        console.log('✅ Donation created successfully!');
        console.log('✅ Response data:', response.data.data);
        
        // Handle multiple donations (array) or single donation (backward compatibility)
        const donations = Array.isArray(response.data.data) ? response.data.data : [response.data.data];
        
        console.log('✅ Number of donations created:', donations.length);
        console.log('✅ Donation IDs:', donations.map(d => d.id));
        
        // Log success (removed alert)
        const donationNames = donations.map(d => d.food_name).join(', ');
        const donationIds = donations.map(d => d.id).join(', ');
        console.log(`✅ Success! ${donations.length} donation(s) created: ${donationNames} (IDs: ${donationIds})`);
        
        // Fetch nearby NGOs for the first donation
        const firstDonationId = donations[0].id;
        console.log('🔍 Finding nearby NGOs for donation:', firstDonationId);
        
        try {
          const matchingResponse = await axios.get(
            getApiUrl(`/api/matching/nearby-ngos/${firstDonationId}`)
          );
          
          console.log('✅ Matching response:', matchingResponse.data);
          
          const matchingData = matchingResponse.data.data;
          const matchedCount = matchingData.matchedCount || 0;
          const expiryInfo = matchingData.expiryInfo;
          
          // Log matching results (removed alerts)
          if (matchedCount > 0) {
            console.log(`🎉 Found ${matchedCount} nearby NGO(s)! Food expires in: ${expiryInfo.remainingHours}h ${expiryInfo.remainingMins}m`);
          } else {
            console.log(`⚠️ No nearby NGOs found within range. Food expires in: ${expiryInfo.remainingHours}h ${expiryInfo.remainingMins}m`);
          }
          
          // Store donation data with matching results
          const donationWithPayload = {
            ...payload,
            donationIds: donations.map(d => d.id),
            donorId: donations[0].donor_id,
            donations: donations,
            matchingResults: matchingData
          };

          // Call parent callback with donation data
          if (onSearchStart) {
            onSearchStart(donationWithPayload);
          }
        } catch (matchError) {
          console.error('❌ Matching error:', matchError);
          console.log('⚠️ Donations created but matching failed. Proceeding anyway...');
          
          // Still proceed even if matching fails
          const donationWithPayload = {
            ...payload,
            donationIds: donations.map(d => d.id),
            donorId: donations[0].donor_id,
            donations: donations,
          };
          
          if (onSearchStart) {
            onSearchStart(donationWithPayload);
          }
        }
      } else {
        setSubmitError('Failed to create donation. Please try again.');
      }
    } catch (err) {
      console.error('❌ Donation submission error:', err);
      console.error('❌ Error response:', err.response?.data);
      console.error('❌ Error message:', err.message);
      const msg = err.response?.data?.message || err.message || 'Failed to submit donation';
      setSubmitError(msg);
    } finally {
      setSubmitting(false);
      console.log('🔵 Submitting state set to false');
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen text-[#131613] dark:text-white">
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <DonorHeader onLogout={onLogout} onBack={onBack} />

          <main className="px-4 md:px-40 flex flex-1 justify-center py-10">
            <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
              {/* PageHeading */}
              <div className="flex flex-wrap justify-between gap-3 mb-6">
                <div className="flex min-w-72 flex-col gap-2">
                  <p className="text-[#131613] dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">
                    New Food Donation
                  </p>
                  <p className="text-zinc-600 dark:text-zinc-400 text-base font-normal leading-normal">
                    Fill in the details to connect with local NGOs for rapid food redistribution.
                  </p>
                </div>
              </div>

              {/* Form Container */}
              <form
                className="bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-primary/10 overflow-hidden"
                onSubmit={handleSubmit}
              >
                {/* SectionHeader: Food Classification */}
                <h2 className="text-[#131613] dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-8 pb-3 pt-8">
                  Donation Details
                </h2>
                <div className="p-8 space-y-8">
                  {/* Row 1: Name and Type */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2">
                      <label className="flex flex-col w-full">
                        <p className="text-[#131613] dark:text-zinc-200 text-base font-medium leading-normal pb-2">Food Name</p>
                        <input
                          name="foodName"
                          value={form.foodName}
                          onChange={handleChange}
                          className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#131613] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 h-14 placeholder:text-zinc-400 p-[15px] text-base font-normal leading-normal"
                          placeholder="e.g., Vegetable Biryani, Penne Pasta, Rice (comma-separated)"
                        />
                      </label>
                    </div>
                    <div className="md:col-span-1">
                      <p className="text-[#131613] dark:text-zinc-200 text-base font-medium leading-normal pb-2">Dietary Type</p>
                      <div className="flex h-14 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-800 p-1.5">
                        <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 has-[:checked]:bg-white dark:has-[:checked]:bg-zinc-700 has-[:checked]:shadow-sm has-[:checked]:text-primary text-zinc-500 text-sm font-bold leading-normal transition-all">
                          <span className="truncate flex items-center gap-1">
                            <span className="material-symbols-outlined text-sm">energy_savings_leaf</span> Veg
                          </span>
                          <input
                            className="invisible w-0"
                            type="radio"
                            name="dietaryType"
                            value="Veg"
                            checked={form.dietaryType === 'Veg'}
                            onChange={() => handleRadioChange('dietaryType', 'Veg')}
                          />
                        </label>
                        <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 has-[:checked]:bg-white dark:has-[:checked]:bg-zinc-700 has-[:checked]:shadow-sm has-[:checked]:text-red-600 text-zinc-500 text-sm font-bold leading-normal transition-all">
                          <span className="truncate flex items-center gap-1">
                            <span className="material-symbols-outlined text-sm">kebab_dining</span> Non-Veg
                          </span>
                          <input
                            className="invisible w-0"
                            type="radio"
                            name="dietaryType"
                            value="Non-Veg"
                            checked={form.dietaryType === 'Non-Veg'}
                            onChange={() => handleRadioChange('dietaryType', 'Non-Veg')}
                          />
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Row 2: Time and Expiry */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col w-full">
                      <p className="text-[#131613] dark:text-zinc-200 text-base font-medium leading-normal pb-2">Time Cooked</p>
                      <div className="flex gap-2 flex-wrap">
                        <select
                          value={timeParts.hour12}
                          onChange={(e) => handleTimePartChange('hour12', e.target.value)}
                          className="form-select flex-1 min-w-0 rounded-xl text-[#131613] dark:text-white border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 h-14 px-3 text-base font-normal leading-normal appearance-none"
                          aria-label="Hour"
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((h) => (
                            <option key={h} value={h}>{h}</option>
                          ))}
                        </select>
                        <select
                          value={timeParts.minute}
                          onChange={(e) => handleTimePartChange('minute', e.target.value)}
                          className="form-select flex-1 min-w-0 rounded-xl text-[#131613] dark:text-white border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 h-14 px-3 text-base font-normal leading-normal appearance-none"
                          aria-label="Minute"
                        >
                          {MINUTE_OPTIONS.map((m) => (
                            <option key={m} value={m}>{m}</option>
                          ))}
                        </select>
                        <select
                          value={timeParts.ampm}
                          onChange={(e) => handleTimePartChange('ampm', e.target.value)}
                          className="form-select flex-1 min-w-0 rounded-xl text-[#131613] dark:text-white border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 h-14 px-3 text-base font-normal leading-normal appearance-none"
                          aria-label="AM/PM"
                        >
                          <option value="AM">AM</option>
                          <option value="PM">PM</option>
                        </select>
                      </div>
                    </div>
                    <label className="flex flex-col w-full">
                      <p className="text-[#131613] dark:text-zinc-200 text-base font-medium leading-normal pb-2">Expiry Window</p>
                      <select
                        name="expiryWindow"
                        value={form.expiryWindow}
                        onChange={handleChange}
                        className="form-select flex w-full min-w-0 rounded-xl text-[#131613] dark:text-white border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 h-14 px-4 text-base font-normal leading-normal appearance-none"
                      >
                        <option value="">Select window</option>
                        <option value="2 Hours">2 Hours</option>
                        <option value="4 Hours">4 Hours</option>
                        <option value="6 Hours">6 Hours</option>
                        <option value="8+ Hours">8+ Hours</option>
                      </select>
                    </label>
                  </div>

                  {/* Row 3: Quantity and Storage */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <label className="flex flex-col w-full">
                      <p className="text-[#131613] dark:text-zinc-200 text-base font-medium leading-normal pb-2">Quantity (Plates)</p>
                      <input
                        name="quantity"
                        value={form.quantity}
                        onChange={handleChange}
                        className="form-input flex w-full min-w-0 rounded-xl text-[#131613] dark:text-white border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 h-14 p-[15px] text-base font-normal leading-normal"
                        min="1"
                        placeholder="Approx number of servings"
                        type="number"
                      />
                    </label>
                    <div>
                      <p className="text-[#131613] dark:text-zinc-200 text-base font-medium leading-normal pb-2">Storage Conditions</p>
                      <button
                        type="button"
                        onClick={() => handleRadioChange('storage', form.storage === 'cold' ? '' : 'cold')}
                        className={`flex items-center justify-center gap-2 h-14 w-full max-w-[280px] rounded-xl border text-sm font-bold transition-all cursor-pointer ${
                          form.storage === 'cold'
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400'
                            : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-700'
                        }`}
                      >
                        <span className="material-symbols-outlined">ac_unit</span>
                        <span>Cold Storage</span>
                      </button>
                      <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-2">Default: none. Select if cold storage is required.</p>
                    </div>
                  </div>

                  {/* Row 4: Allergens – optional text, comma-separated, default None */}
                  <div>
                    <p className="text-[#131613] dark:text-zinc-200 text-base font-medium leading-normal pb-3">
                      Allergens Presence <span className="text-zinc-500 dark:text-zinc-400 font-normal">(optional)</span>
                    </p>
                    <input
                      type="text"
                      name="allergens"
                      value={form.allergens}
                      onChange={handleChange}
                      placeholder="e.g. None, or Dairy, Peanuts, Gluten"
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-[#131613] dark:text-zinc-200 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                    />
                  </div>

                  {/* Location Section */}
                  <div className="pt-4">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <p className="text-[#131613] dark:text-zinc-200 text-base font-bold leading-normal">Pickup Location</p>
                      <button
                        type="button"
                        onClick={handleDetectLocation}
                        disabled={locationLoading}
                        className="flex items-center gap-1.5 text-primary text-sm font-bold hover:underline disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        <span className="material-symbols-outlined text-base">
                          {locationLoading ? 'hourglass_top' : 'my_location'}
                        </span>
                        {locationLoading ? 'Detecting…' : 'Use current location'}
                      </button>
                    </div>
                    {!GOOGLE_API_KEY && (
                      <p className="text-amber-600 dark:text-amber-400 text-sm mb-2">
                        Add VITE_GOOGLE_MAPS_API_KEY to .env for address search and reverse geocoding.
                      </p>
                    )}
                    <label className="block mb-2">
                      <span className="text-[#131613] dark:text-zinc-200 text-sm font-medium">Or search address</span>
                    </label>
                    <input
                      ref={addressInputRef}
                      type="text"
                      value={form.pickupAddress}
                      onChange={(e) => setForm((prev) => ({ ...prev, pickupAddress: e.target.value }))}
                      placeholder="Type address or choose from suggestions…"
                      className="form-input flex w-full min-w-0 rounded-xl text-[#131613] dark:text-white border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 h-14 placeholder:text-zinc-400 px-4 text-base font-normal focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                      disabled={!googleMapsReady && !!GOOGLE_API_KEY}
                    />
                    {locationError && (
                      <p className="text-red-500 dark:text-red-400 text-sm mt-2">{locationError}</p>
                    )}

                    {/* Map visualization + address text */}
                    <div className="mt-4 relative w-full rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800">
                      {locationLoading && (
                        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/90 dark:bg-zinc-900/90">
                          <span className="material-symbols-outlined text-primary text-4xl animate-pulse">my_location</span>
                          <p className="text-[#131613] dark:text-zinc-200 font-medium mt-2">Detecting your location…</p>
                          <p className="text-zinc-500 dark:text-zinc-400 text-sm">Allow browser location access</p>
                        </div>
                      )}
                      {form.pickupLat != null && form.pickupLng != null && googleMapsReady ? (
                        <>
                          <div
                            ref={mapContainerRef}
                            className="w-full h-[320px] min-h-[280px]"
                            aria-label="Pickup location map"
                          />
                          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/85 to-transparent pointer-events-none">
                            <div className="flex items-start gap-2 text-white">
                              <span className="material-symbols-outlined text-primary shrink-0 mt-0.5">location_on</span>
                              <div className="min-w-0 flex-1">
                                <p className="text-sm font-medium leading-snug drop-shadow-md">{form.pickupAddress}</p>
                                <p className="text-xs text-white/80 mt-0.5">
                                  {form.pickupLat.toFixed(5)}, {form.pickupLng.toFixed(5)}
                                </p>
                              </div>
                            </div>
                          </div>
                        </>
                      ) : !locationLoading && (
                        <div className="w-full h-[280px] flex flex-col items-center justify-center text-zinc-500 dark:text-zinc-400 p-6">
                          <span className="material-symbols-outlined text-4xl mb-2">map</span>
                          <p className="text-sm font-medium text-center">Use current location or search an address to see the map</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="flex flex-col md:flex-row items-center justify-end gap-4 p-8 bg-zinc-50 dark:bg-zinc-800/50 border-t border-primary/10">
                  {submitError && (
                    <div className="w-full bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-4">
                      <p className="text-red-600 dark:text-red-400 text-sm font-medium">{submitError}</p>
                    </div>
                  )}
                  <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
                    <button
                      type="submit"
                      disabled={!isFormComplete || submitting}
                      className={`flex min-w-[200px] items-center justify-center overflow-hidden rounded-full h-14 px-8 text-base font-black leading-normal tracking-[0.015em] shadow-lg transition-all ${
                        isFormComplete && !submitting
                          ? 'bg-primary text-white cursor-pointer hover:brightness-95'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      <span className="truncate">{submitting ? 'Submitting...' : 'Submit Donation'}</span>
                    </button>
                  </div>
                </div>
              </form>

              {/* Additional Help Info */}
              <div className="mt-8 flex items-start gap-4 p-4 rounded-xl bg-primary/5 border border-primary/20">
                <span className="material-symbols-outlined text-primary">info</span>
                <div>
                  <p className="text-sm font-bold text-primary">Need urgent pickup?</p>
                  <p className="text-xs text-primary/80">
                    Submit your request and our nearest NGO partner will be notified within 2 minutes.
                  </p>
                </div>
              </div>
            </div>
          </main>

          <DonorFooter />
        </div>
      </div>
    </div>
  );
}

export default DonorDonate;

