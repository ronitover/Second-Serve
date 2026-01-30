import { useState, useEffect, useRef } from 'react';
import '../App.css';
import NgoHeader from './NgoHeader';
import NgoFooter from './NgoFooter';

// Placeholder volunteer data – replace with real data when wired to backend
const VOLUNTEERS = [
  { id: 1, name: 'Priya Sharma', available: true },
  { id: 2, name: 'Rahul Kumar', available: false },
  { id: 3, name: 'Anita Reddy', available: true },
  { id: 4, name: 'Vikram Singh', available: true },
  { id: 5, name: 'Meera Patel', available: false },
];

// Placeholder recent donations – replace with real data when wired to backend
const RECENT_DONATIONS = [
  { id: 1, donor: 'Spice Trail Caterers', item: 'Dal, rice, roti', quantity: '80 plates', date: '2026/01/30', status: 'In Transit' },
  { id: 2, donor: 'Taj Palace Restaurant', item: 'Biryani, raita', quantity: '45 plates', date: '2026/01/27', status: 'Completed' },
  { id: 3, donor: 'Sagar Ratna', item: 'South Indian thali', quantity: '60 plates', date: '2026/01/26', status: 'Completed' },
  { id: 4, donor: 'Haldiram\'s', item: 'Packaged snacks, sweets', quantity: '25 plates', date: '2026/01/25', status: 'Completed' },
];

// Donation details shape – matches donor form fields (DonorDonate.jsx). Replace with API data when wired.
// Temporary info: Indian catering company with logo image; donor note left blank.
const PLACEHOLDER_DONATION_FOR_REVIEW = {
  requestId: 'FDR-88291',
  donorName: 'Spice Trail Caterers',
  donorAddress: 'Block A, Okhla Industrial Area Phase 1, New Delhi 110020',
  donorImageUrl: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=256&h=256&fit=crop',
  // Donor donation form fields:
  foodName: 'Dal, rice, roti and mixed veg',
  dietaryType: 'Veg',
  timeCooked: '11:30',
  expiryWindow: '6 Hours',
  quantity: '80',
  storage: '', // donor form: '' = None (default), 'cold' = Cold Storage
  allergens: ['None'],
  donorNote: '',
};

// Format 24h "HH:mm" to 12h "h:mm AM/PM"
function formatTime12h(timeStr) {
  if (!timeStr || typeof timeStr !== 'string') return '—';
  const [hStr, mStr] = timeStr.trim().split(':');
  const h = parseInt(hStr, 10);
  const m = mStr != null ? parseInt(mStr, 10) : 0;
  if (Number.isNaN(h)) return timeStr;
  const h12 = h % 12 || 12;
  const ampm = h < 12 ? 'AM' : 'PM';
  const mm = Number.isNaN(m) ? '00' : String(m).padStart(2, '0');
  return `${h12}:${mm} ${ampm}`;
}

// Parse expiry window string to hours (e.g. "6 Hours" -> 6, "8+ Hours" -> 8)
function parseExpiryWindow(str) {
  if (!str || typeof str !== 'string') return 0;
  const match = str.match(/(\d+)/);
  return match ? Math.max(0, parseInt(match[1], 10)) : 0;
}

// Format remaining seconds as "H:MM:SS" or "Expired"
function formatExpiryCountdown(totalSeconds) {
  if (totalSeconds <= 0) return 'Expired';
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = Math.floor(totalSeconds % 60);
  const mm = String(m).padStart(2, '0');
  const ss = String(s).padStart(2, '0');
  return `${h}:${mm}:${ss}`;
}

const CHIME_DURATION_MS = 12000; // 12 seconds
const CHIME_INTERVAL_MS = 1000;  // repeat every 1s (higher frequency)

// Soft two-tone chime (Find My style) – plays once
function playFindMyStyleChime(ctx) {
  if (!ctx || ctx.state === 'closed') return;
  const t = ctx.currentTime;
  const playTone = (freq, start, duration = 0.4) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(0.2, start + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    osc.start(start);
    osc.stop(start + duration);
  };
  playTone(523.25, t);       // C5
  playTone(659.25, t + 0.4); // E5
}

const REJECTION_REASONS = [
  { id: 'volunteers', label: 'Volunteers are busy', description: 'No volunteers available for pickup at this time' },
  { id: 'toofar', label: 'Too far', description: 'Location is outside of our pickup radius' },
  { id: 'foodtype', label: 'Food type not supported', description: 'We do not have the facilities for this specific category' },
  { id: 'expiry', label: 'Expiry too soon', description: 'Food items will expire before distribution is possible' },
];

function NgoDashboard({ onLogout, onAcceptRequest }) {
  const [showNotification, setShowNotification] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [showRejectionModal, setShowRejectionModal] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('volunteers');
  const [rejectionNotes, setRejectionNotes] = useState('');
  const [expiryRemainingSeconds, setExpiryRemainingSeconds] = useState(null);
  const [headerNotifications, setHeaderNotifications] = useState([]);
  const expiryEndTimeRef = useRef(null);
  const chimeContextRef = useRef(null);
  const chimeIntervalRef = useRef(null);
  const chimeTimeoutRef = useRef(null);

  const computeExpiryFromDonation = () => {
    const d = PLACEHOLDER_DONATION_FOR_REVIEW;
    const [hStr, mStr] = (d.timeCooked || '').split(':').map(Number);
    const cookDate = new Date();
    cookDate.setHours(Number.isNaN(hStr) ? 0 : hStr, Number.isNaN(mStr) ? 0 : mStr, 0, 0);
    const expiryHours = parseExpiryWindow(d.expiryWindow);
    let expiresAt = new Date(cookDate.getTime() + expiryHours * 3600 * 1000);
    if (expiresAt <= new Date()) {
      expiresAt = new Date(Date.now() + expiryHours * 3600 * 1000);
    }
    expiryEndTimeRef.current = expiresAt;
    setExpiryRemainingSeconds(Math.max(0, Math.floor((expiresAt - Date.now()) / 1000)));
  };

  const stopChime = () => {
    if (chimeTimeoutRef.current) {
      clearTimeout(chimeTimeoutRef.current);
      chimeTimeoutRef.current = null;
    }
    if (chimeIntervalRef.current) {
      clearInterval(chimeIntervalRef.current);
      chimeIntervalRef.current = null;
    }
    if (chimeContextRef.current) {
      try {
        chimeContextRef.current.close();
      } catch (_) {}
      chimeContextRef.current = null;
    }
  };

  const startChime = () => {
    stopChime();
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      ctx.resume?.();
      chimeContextRef.current = ctx;
      playFindMyStyleChime(ctx);
      chimeIntervalRef.current = setInterval(() => playFindMyStyleChime(ctx), CHIME_INTERVAL_MS);
      chimeTimeoutRef.current = setTimeout(stopChime, CHIME_DURATION_MS);
    } catch (_) {}
  };

  const openNotification = () => {
    computeExpiryFromDonation();
    setShowNotification(true);
    startChime(); // start in same click so browser allows audio
  };

  const openReviewModal = () => {
    setShowNotification(false);
    setShowReviewModal(true);
    computeExpiryFromDonation();
  };

  const closeReviewModal = () => {
    setShowReviewModal(false);
    setExpiryRemainingSeconds(null);
    expiryEndTimeRef.current = null;
  };

  const handleDismissPopup = () => {
    const d = PLACEHOLDER_DONATION_FOR_REVIEW;
    const expiryStr = expiryRemainingSeconds != null && expiryRemainingSeconds > 0
      ? formatExpiryCountdown(expiryRemainingSeconds) + ' left'
      : 'Expires soon';
    setHeaderNotifications((prev) => [
      ...prev,
      {
        id: `dismissed-${Date.now()}`,
        title: 'Donation request',
        description: `${d.donorName} – surplus food available for pickup (1.2 km away, ${expiryStr}).`,
        time: 'Just now',
        icon: 'notifications',
      },
    ]);
    setShowNotification(false);
  };

  const openPopupFromNotification = () => {
    computeExpiryFromDonation();
    setShowNotification(true);
  };

  const openRejectionModal = () => {
    setShowReviewModal(false);
    setShowRejectionModal(true);
    setRejectionReason('volunteers');
    setRejectionNotes('');
  };

  const closeRejectionModal = () => {
    setShowRejectionModal(false);
  };

  const confirmRejectionAndGoToDashboard = () => {
    setShowRejectionModal(false);
    setShowReviewModal(false);
    setShowNotification(false);
    setRejectionNotes('');
  };

  useEffect(() => {
    const isOpen = showNotification || showReviewModal;
    if (!isOpen || expiryEndTimeRef.current == null) return;
    const interval = setInterval(() => {
      const remaining = Math.max(0, Math.floor((expiryEndTimeRef.current - Date.now()) / 1000));
      setExpiryRemainingSeconds(remaining);
    }, 1000);
    return () => clearInterval(interval);
  }, [showNotification, showReviewModal]);

  // Stop chime when popup is dismissed or user opens Review
  useEffect(() => {
    if (!showNotification) stopChime();
  }, [showNotification]);

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen">
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        {/* Pop-up notification – incoming donation (ngo-blue theme) */}
        {showNotification && (
          <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-full max-w-md px-4">
            <div className="bg-white dark:bg-[#1c261d] rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-ngo-blue/20 dark:border-ngo-blue/30 p-5 flex flex-col gap-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ngo-blue/10 text-ngo-blue">
                    <span className="material-symbols-outlined">fastfood</span>
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-base font-bold text-[#131613] dark:text-white leading-tight">New Donation Request</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">A nearby donor has surplus food available for pickup.</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowNotification(false)}
                  className="text-gray-500 hover:text-[#131613] dark:hover:text-white transition-colors"
                  aria-label="Close notification"
                >
                  <span className="material-symbols-outlined text-xl">close</span>
                </button>
              </div>
              <div className="flex items-center gap-4 px-1">
                <div className="flex items-center gap-1.5 text-xs font-medium text-gray-600 dark:text-gray-400">
                  <span className="material-symbols-outlined text-sm text-ngo-blue">location_on</span>
                  <span>1.2 km away</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-medium text-gray-600 dark:text-gray-400">
                  <span className="material-symbols-outlined text-sm text-amber-500">alarm</span>
                  <span className="tabular-nums">
                    {expiryRemainingSeconds != null
                      ? (expiryRemainingSeconds <= 0 ? 'Expired' : `${formatExpiryCountdown(expiryRemainingSeconds)} left`)
                      : '—'}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-end gap-3 mt-1">
                <button
                  type="button"
                  onClick={handleDismissPopup}
                  className="px-4 py-2 text-sm font-bold text-[#131613] dark:text-white hover:bg-ngo-blue/10 dark:hover:bg-ngo-blue/20 rounded-lg transition-colors"
                >
                  Dismiss
                </button>
                <button
                  type="button"
                  onClick={openReviewModal}
                  className="px-6 py-2 text-sm font-bold text-white bg-ngo-blue hover:opacity-90 rounded-lg shadow-sm transition-all flex items-center gap-2"
                >
                  Review
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Donation Review Modal – dimmed backdrop, data from donor donation details */}
        {showReviewModal && (() => {
          const d = PLACEHOLDER_DONATION_FOR_REVIEW;
          const storageLabel = d.storage === 'cold' ? 'Cold Storage' : 'None';
          const storageHint = d.storage === 'cold' ? 'Keep at 4°C' : null;
          const quantityPlates = d.quantity ? `${d.quantity} Plates` : '—';
          const allergensText = Array.isArray(d.allergens) && d.allergens.length > 0 ? d.allergens.join(', ') : 'None listed';
          return (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
            <div className="relative w-full max-w-2xl bg-background-light dark:bg-background-dark rounded-xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden border border-ngo-blue/10">
              {/* Header (sticky) */}
              <div className="sticky top-0 z-10 bg-background-light dark:bg-background-dark border-b border-ngo-blue/10">
                <div className="flex items-center justify-between p-6">
                  <div className="flex flex-col gap-1">
                    <h1 className="text-[#131613] dark:text-white text-2xl font-bold leading-tight">Donation Details</h1>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">Request ID: #{d.requestId}</p>
                  </div>
                  <div className="flex gap-3 items-center">
                    <div className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-amber-500/10 pl-2 pr-4 border border-amber-500/20">
                      <span className="material-symbols-outlined text-amber-500 text-[18px]">alarm</span>
                      <p className="text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider leading-normal tabular-nums">
                        {expiryRemainingSeconds != null
                          ? (expiryRemainingSeconds <= 0 ? 'Expired' : `${formatExpiryCountdown(expiryRemainingSeconds)} left`)
                          : 'Expires Soon'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={closeReviewModal}
                      className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                      aria-label="Close modal"
                    >
                      <span className="material-symbols-outlined">close</span>
                    </button>
                  </div>
                </div>
              </div>
              {/* Scrollable content */}
              <div className="flex-1 overflow-y-auto">
                {/* Donor card */}
                <div className="p-6 pb-0">
                  <h3 className="text-[#131613] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] mb-3">Donor Information</h3>
                  <div className="flex flex-stretch justify-between gap-4 rounded-xl bg-white dark:bg-[#1c261d] p-4 border border-ngo-blue/10 shadow-sm">
                    <div className="flex flex-[2_2_0px] flex-col gap-4">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-ngo-blue text-sm">verified_user</span>
                          <p className="text-ngo-blue text-xs font-bold uppercase tracking-wider leading-normal">License Verified</p>
                        </div>
                        <p className="text-[#131613] dark:text-white text-lg font-bold leading-tight">{d.donorName}</p>
                        <p className="text-gray-500 dark:text-gray-400 text-sm font-normal leading-normal">{d.donorAddress}</p>
                      </div>
                      <button type="button" className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center rounded-lg h-9 px-4 bg-ngo-blue/10 text-ngo-blue border border-ngo-blue/20 gap-2 text-sm font-medium w-fit transition-all hover:bg-ngo-blue/20">
                        <span className="material-symbols-outlined text-[18px]">map</span>
                        <span className="truncate">View on Map</span>
                      </button>
                    </div>
                    {d.donorImageUrl && (
                      <div
                        className="w-32 h-32 bg-center bg-no-repeat bg-cover rounded-lg shrink-0 border border-ngo-blue/10"
                        style={{ backgroundImage: `url("${d.donorImageUrl}")` }}
                        aria-hidden
                      />
                    )}
                  </div>
                </div>
                {/* Food Specifications – from donor donation form fields */}
                <div className="p-6">
                  <h3 className="text-[#131613] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] mb-3">Food Specifications</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {/* Food Name (donor form: foodName) */}
                    {d.foodName && (
                      <div className="md:col-span-2 flex items-center gap-4 bg-white dark:bg-[#1c261d] px-4 min-h-[72px] py-2 justify-between rounded-xl border border-ngo-blue/10">
                        <div className="flex items-center gap-4">
                          <div className="text-ngo-blue flex items-center justify-center rounded-lg bg-ngo-blue/10 shrink-0 size-12">
                            <span className="material-symbols-outlined">restaurant</span>
                          </div>
                          <div className="flex flex-col justify-center">
                            <p className="text-gray-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider leading-normal">Food Name</p>
                            <p className="text-[#131613] dark:text-white text-base font-bold leading-tight">{d.foodName}</p>
                          </div>
                        </div>
                      </div>
                    )}
                    {/* Dietary Type (donor form: dietaryType – Veg / Non-Veg) */}
                    <div className="flex items-center gap-4 bg-white dark:bg-[#1c261d] px-4 min-h-[72px] py-2 justify-between rounded-xl border border-ngo-blue/10">
                      <div className="flex items-center gap-4">
                        <div className="text-ngo-blue flex items-center justify-center rounded-lg bg-ngo-blue/10 shrink-0 size-12">
                          <span className="material-symbols-outlined">eco</span>
                        </div>
                        <div className="flex flex-col justify-center">
                          <p className="text-gray-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider leading-normal">Dietary Type</p>
                          <p className="text-[#131613] dark:text-white text-base font-bold leading-tight">{d.dietaryType === 'Veg' ? 'Vegetarian Only' : 'Non-Vegetarian'}</p>
                        </div>
                      </div>
                      <span className="bg-ngo-blue/20 text-ngo-blue px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shrink-0">{d.dietaryType || '—'}</span>
                    </div>
                    {/* Time Cooked (donor form: timeCooked) – displayed as 12h AM/PM */}
                    {d.timeCooked != null && d.timeCooked !== '' && (
                      <div className="flex items-center gap-4 bg-white dark:bg-[#1c261d] px-4 min-h-[72px] py-2 justify-between rounded-xl border border-ngo-blue/10">
                        <div className="flex items-center gap-4">
                          <div className="text-ngo-blue flex items-center justify-center rounded-lg bg-ngo-blue/10 shrink-0 size-12">
                            <span className="material-symbols-outlined">schedule</span>
                          </div>
                          <div className="flex flex-col justify-center">
                            <p className="text-gray-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider leading-normal">Time Cooked</p>
                            <p className="text-[#131613] dark:text-white text-base font-bold leading-tight">{formatTime12h(d.timeCooked)}</p>
                          </div>
                        </div>
                      </div>
                    )}
                    {/* Expiry Window (donor form: expiryWindow) */}
                    {d.expiryWindow && (
                      <div className="flex items-center gap-4 bg-white dark:bg-[#1c261d] px-4 min-h-[72px] py-2 justify-between rounded-xl border border-ngo-blue/10">
                        <div className="flex items-center gap-4">
                          <div className="text-amber-500 flex items-center justify-center rounded-lg bg-amber-500/10 shrink-0 size-12">
                            <span className="material-symbols-outlined">alarm</span>
                          </div>
                          <div className="flex flex-col justify-center">
                            <p className="text-gray-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider leading-normal">Expiry Window</p>
                            <p className="text-[#131613] dark:text-white text-base font-bold leading-tight">{d.expiryWindow}</p>
                          </div>
                        </div>
                      </div>
                    )}
                    {/* Quantity (donor form: quantity – plates/servings) */}
                    <div className="flex items-center gap-4 bg-white dark:bg-[#1c261d] px-4 min-h-[72px] py-2 justify-between rounded-xl border border-ngo-blue/10">
                      <div className="flex items-center gap-4">
                        <div className="text-ngo-blue flex items-center justify-center rounded-lg bg-ngo-blue/10 shrink-0 size-12">
                          <span className="material-symbols-outlined">restaurant</span>
                        </div>
                        <div className="flex flex-col justify-center">
                          <p className="text-gray-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider leading-normal">Quantity (Plates)</p>
                          <p className="text-[#131613] dark:text-white text-base font-bold leading-tight">{quantityPlates}</p>
                        </div>
                      </div>
                    </div>
                    {/* Storage (donor form: none or cold only) */}
                    <div className="flex items-center gap-4 bg-white dark:bg-[#1c261d] px-4 min-h-[72px] py-2 justify-between rounded-xl border border-ngo-blue/10">
                      <div className="flex items-center gap-4">
                        <div className="text-cyan-500 flex items-center justify-center rounded-lg bg-cyan-500/10 shrink-0 size-12">
                          <span className="material-symbols-outlined">ac_unit</span>
                        </div>
                        <div className="flex flex-col justify-center">
                          <p className="text-gray-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider leading-normal">Storage Conditions</p>
                          <p className="text-[#131613] dark:text-white text-base font-bold leading-tight">{storageLabel}</p>
                        </div>
                      </div>
                      {storageHint && <p className="text-[#131613] dark:text-white text-sm font-medium shrink-0">{storageHint}</p>}
                    </div>
                    {/* Allergens (donor form: allergens list) */}
                    <div className="flex items-center gap-4 bg-white dark:bg-[#1c261d] px-4 min-h-[72px] py-2 justify-between rounded-xl border border-ngo-blue/10 md:col-span-2">
                      <div className="flex items-center gap-4">
                        <div className="text-amber-500 flex items-center justify-center rounded-lg bg-amber-500/10 shrink-0 size-12">
                          <span className="material-symbols-outlined">warning</span>
                        </div>
                        <div className="flex flex-col justify-center">
                          <p className="text-gray-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider leading-normal">Allergens Presence</p>
                          <p className="text-[#131613] dark:text-white text-base font-bold leading-tight">{allergensText}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Donor Note (optional – from donor when provided) */}
                  {d.donorNote && (
                    <div className="mt-4 p-4 rounded-xl bg-ngo-blue/5 border border-ngo-blue/10">
                      <p className="text-[#131613] dark:text-white text-sm font-bold mb-1">Donor Note:</p>
                      <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">&quot;{d.donorNote}&quot;</p>
                    </div>
                  )}
                </div>
              </div>
              {/* Sticky footer */}
              <div className="sticky bottom-0 bg-white dark:bg-[#1c261d] border-t border-ngo-blue/10 p-6 shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      closeReviewModal();
                      if (onAcceptRequest) onAcceptRequest();
                    }}
                    className="flex-1 flex items-center justify-center gap-2 bg-ngo-blue text-white font-bold py-3 px-6 rounded-lg transition-all hover:opacity-90 active:scale-[0.98]"
                  >
                    <span className="material-symbols-outlined">check_circle</span>
                    Accept Donation
                  </button>
                  <button
                    type="button"
                    onClick={openRejectionModal}
                    className="flex-1 flex items-center justify-center gap-2 bg-red-500 text-white font-bold py-3 px-6 rounded-lg transition-all hover:bg-red-600 active:scale-[0.98] shadow-sm"
                  >
                    <span className="material-symbols-outlined">cancel</span>
                    Reject
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
        })()}

        {/* Rejection Reason popup – red themed, compact */}
        {showRejectionModal && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
            <div className="w-full max-w-[480px] max-h-[85vh] bg-white dark:bg-[#1c261d] rounded-xl shadow-2xl overflow-hidden border border-red-500/20 flex flex-col">
              <div className="flex items-center justify-between px-4 py-3 border-b border-red-500/10 shrink-0">
                <h2 className="text-[#131613] dark:text-white text-lg font-bold leading-tight">Reason for Rejection</h2>
                <button
                  type="button"
                  onClick={closeRejectionModal}
                  className="text-gray-500 hover:text-[#131613] dark:hover:text-white transition-colors p-1"
                  aria-label="Close"
                >
                  <span className="material-symbols-outlined text-xl">close</span>
                </button>
              </div>
              <div className="flex-1 min-h-0 overflow-y-auto px-4 py-3">
                <p className="text-[#131613] dark:text-gray-400 text-sm leading-snug pb-3">
                  Please select why you cannot accept this donation. This feedback helps donors plan better for future contributions.
                </p>
                <div className="flex flex-col gap-2 pb-3">
                  {REJECTION_REASONS.map((r) => (
                    <label
                      key={r.id}
                      className={`flex items-center gap-3 rounded-lg border px-3 py-2.5 cursor-pointer transition-colors ${
                        rejectionReason === r.id
                          ? 'border-red-500 bg-red-500/5 dark:bg-red-500/10'
                          : 'border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/5'
                      }`}
                    >
                      <input
                        type="radio"
                        name="rejection_reason"
                        checked={rejectionReason === r.id}
                        onChange={() => setRejectionReason(r.id)}
                        className="h-4 w-4 border-2 border-gray-300 dark:border-white/20 text-red-500 focus:ring-red-500 shrink-0"
                      />
                      <div className="flex grow flex-col min-w-0">
                        <p className="text-[#131613] dark:text-white text-sm font-medium leading-tight">{r.label}</p>
                        <p className="text-gray-500 dark:text-gray-400 text-xs leading-tight">{r.description}</p>
                      </div>
                    </label>
                  ))}
                </div>
                <label className="flex flex-col w-full">
                  <p className="text-[#131613] dark:text-white text-xs font-medium pb-1">Additional notes (optional)</p>
                  <textarea
                    value={rejectionNotes}
                    onChange={(e) => setRejectionNotes(e.target.value)}
                    placeholder="Add any extra context for the donor..."
                    className="w-full min-h-16 rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-[#131613] text-[#131613] dark:text-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500/50 resize-none"
                  />
                </label>
              </div>
              <div className="flex items-center justify-end gap-2 px-4 py-3 bg-gray-50 dark:bg-white/5 border-t border-red-500/10 shrink-0">
                <button
                  type="button"
                  onClick={closeRejectionModal}
                  className="flex items-center justify-center rounded-full px-4 h-9 text-sm font-bold text-[#131613] dark:text-white hover:bg-gray-200 dark:hover:bg-white/10 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={confirmRejectionAndGoToDashboard}
                  className="flex items-center justify-center rounded-full px-6 h-9 bg-red-500 text-white text-sm font-bold shadow-lg hover:bg-red-600 hover:scale-[1.02] transition-all"
                >
                  Confirm Rejection
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="layout-container flex h-full grow flex-col">
          <NgoHeader onLogout={onLogout} onLogoClick={openNotification} hideDashboardLink notifications={headerNotifications} onNotificationClick={openPopupFromNotification} />

          <main className="flex flex-1 justify-center py-8">
            <div className="layout-content-container flex flex-col max-w-[1200px] flex-1 px-4 md:px-10">
              {/* Hero – hungry people with plates, India / slums, 90% opacity + text */}
              <div className="relative rounded-xl overflow-hidden border border-ngo-blue/10 shadow-sm mb-8 h-48 sm:h-56 md:h-64 flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1593113598332-cd288d649433?w=1200"
                  alt="Community food support – those in need"
                  className="absolute inset-0 w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h1 className="text-2xl md:text-3xl font-bold drop-shadow-md">Welcome to your NGO dashboard</h1>
                  <p className="text-white/95 text-sm mt-1 drop-shadow-md">Track donations, volunteers, and impact in one place.</p>
                </div>
              </div>

              {/* Statistics box */}
              <div className="bg-white dark:bg-[#1c261d] rounded-xl border border-ngo-blue/10 shadow-sm p-6 mb-8">
                <h2 className="text-[#131613] dark:text-white text-lg font-bold mb-4">Statistics</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex items-center gap-4 p-4 rounded-lg bg-ngo-blue/5 border border-ngo-blue/10">
                    <div className="flex size-14 items-center justify-center rounded-xl bg-ngo-blue text-white">
                      <span className="material-symbols-outlined text-2xl">restaurant</span>
                    </div>
                    <div>
                      <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Food saved</p>
                      <p className="text-2xl font-extrabold text-ngo-blue">100 plates</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 rounded-lg bg-ngo-blue/5 border border-ngo-blue/10">
                    <div className="flex size-14 items-center justify-center rounded-xl bg-ngo-blue text-white">
                      <span className="material-symbols-outlined text-2xl">check_circle</span>
                    </div>
                    <div>
                      <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Donation requests accepted</p>
                      <p className="text-2xl font-extrabold text-ngo-blue">128</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Single banner – hungry/homeless in India, low opacity, Make a Change */}
              <div className="relative rounded-xl overflow-hidden border border-ngo-blue/10 shadow-sm h-44 sm:h-56 mb-8 flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1200"
                  alt="Make a change – supporting those in need"
                  className="absolute inset-0 w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-black/30" />
                <p className="relative z-10 text-white text-3xl sm:text-4xl font-bold tracking-tight drop-shadow-lg">
                  Make a Change
                </p>
              </div>

              {/* Volunteer details – horizontal grid with avatar images and availability dot */}
              <div className="mb-8">
                <h2 className="text-[#131613] dark:text-white text-lg font-bold mb-4">Volunteers</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {VOLUNTEERS.map((v) => (
                    <div
                      key={v.id}
                      className="flex flex-col items-center gap-3 p-4 bg-white dark:bg-[#1c261d] rounded-xl border border-ngo-blue/10 hover:border-ngo-blue/20 transition-all"
                    >
                      <div className="relative">
                        <img
                          src={`https://ui-avatars.com/api/?name=${encodeURIComponent(v.name)}&background=0288D1&color=fff&size=80`}
                          alt={v.name}
                          className="size-20 rounded-full object-cover border-2 border-ngo-blue/20"
                        />
                        <span
                          className={`absolute bottom-0 right-0 size-4 rounded-full border-2 border-white dark:border-[#1c261d] ${
                            v.available ? 'bg-green-500' : 'bg-red-500'
                          }`}
                          title={v.available ? 'Available' : 'Unavailable'}
                        />
                      </div>
                      <p className="text-[#131613] dark:text-white text-sm font-semibold text-center leading-tight">
                        {v.name}
                      </p>
                      <p className={`text-xs font-medium ${v.available ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                        {v.available ? 'Available' : 'Unavailable'}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* NGO impact image */}
              <div className="rounded-xl overflow-hidden border border-ngo-blue/10 shadow-sm mb-8 h-44 sm:h-52">
                <img
                  src="https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=1200"
                  alt="Volunteers and food relief"
                  className="w-full h-full object-cover"
                />
                <div className="relative -mt-20 px-6 pb-4 bg-gradient-to-t from-black/70 to-transparent">
                  <p className="text-white text-base font-semibold">Together we reduce waste and feed communities.</p>
                </div>
              </div>

              {/* Recent Donations – tabular form */}
              <div className="bg-white dark:bg-[#1c261d] rounded-xl border border-ngo-blue/10 shadow-sm overflow-hidden">
                <h2 className="text-[#131613] dark:text-white text-lg font-bold p-6 pb-4">Recent Donations</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-ngo-blue/10 bg-ngo-blue/5">
                        <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400">
                          Donor
                        </th>
                        <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400">
                          Item
                        </th>
                        <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400">
                          Quantity (plates)
                        </th>
                        <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400">
                          Date
                        </th>
                        <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {RECENT_DONATIONS.map((d) => (
                        <tr
                          key={d.id}
                          className="border-b border-ngo-blue/5 last:border-0 hover:bg-ngo-blue/5 transition-colors"
                        >
                          <td className="px-6 py-4 text-sm font-medium text-[#131613] dark:text-white">
                            {d.donor}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{d.item}</td>
                          <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{d.quantity}</td>
                          <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{d.date}</td>
                          <td className="px-6 py-4">
                            <span
                              className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                                d.status === 'Completed'
                                  ? 'bg-ngo-blue/20 text-ngo-blue'
                                  : 'bg-amber-500/20 text-amber-600 dark:text-amber-400'
                              }`}
                            >
                              {d.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </main>

          <NgoFooter />
        </div>
      </div>
    </div>
  );
}

export default NgoDashboard;
