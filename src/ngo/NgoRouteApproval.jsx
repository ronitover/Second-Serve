import { useEffect, useMemo, useRef, useState } from 'react';
import '../App.css';
import NgoHeader from './NgoHeader';
import NgoFooter from './NgoFooter';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import { getApiUrl } from '../config/api';
import { loadGoogleMapsScript } from '../utils/loadGoogleMaps';

// Placeholder volunteers for assign modal – replace with API when wired
const VOLUNTEERS = [
  { id: 1, name: 'Priya Sharma', status: 'Available', distance: '0.8 mi', eta: '5 mins', available: true, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVP_RiqagQo7BVeD93Sg3cflTe8RklDJ36UaFuiXVDeHYm1OjnFq-x9HS4GxefOxegVR4f3W68J0HM1PKugtWvyjs3Y55rx1tkzomxh5exz-YYlgC2z2-oYY6JyDU2rP-2_8VLgZ4NH3D_m7otEYoo-MRmBJayNz-Tt-WCXtzyf5JVGtRG6513pZaR7iLGKtW_iWYDGGDeH5aHQQEMW9SgRqZ-OseOUcANxrZVm1mLlSppHE78zsig7tfgNY1tQCn7-bmwFPQOmLAa' },
  { id: 2, name: 'Rahul Kumar', status: 'On duty', distance: '1.2 mi', eta: '8 mins', available: false, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTpqUnXdYO5ByZLQhPeSaTTDVmCNiG6tt1eqOSJn-Y50H5yEouZd2pklE_Iiylg09vmFix2PMgvBX_ShKKVvuEXrlkzytBupr-UAxdOZ_VVwGSOg-YXwEC830wLz0anRUqbc0DTvdT1AFk6QNo9bu09V4J4WVvS8T2-C89ZJE0NaRXvF9J-eYjGLjGlhbaUHJV4a_5aF2sVH2BoJbOl76jXMDkemPP14hjiGqwz_m_eN7_WiUsr6jgWdckrEEhqeV_T-YRf6ZkzI_3' },
  { id: 3, name: 'Anita Reddy', status: 'Available', distance: '2.5 mi', eta: '12 mins', available: true, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDroY1PLLVuqXFJSabvJWIZ5wylxcFvjjIDyuPTeNXB3ECWGu1vIsMDQ9tQ7eCjuTGiA8ouFb4gVOAUJ6S_g2hq2IznlXUYVCkMylUnL4Cs9sbUB_eqTkCC-VBGkMk6aenYHKBavDaD1StYF3mgJndaVwT54MVJ8Ad30yv_P5ScsW2qOswx3ehQUvIIuqwd7HinReV-9aFOyTAyfGM79FpTlpucCDtdRpjbSqIgVt3HBkKoRx7aOoOU0gox3kzJzBX_FReikw4YWsjZ' },
  { id: 4, name: 'Vikram Singh', status: 'Available', distance: '3.1 mi', eta: '15 mins', available: true, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjzzQ9Laac4ZlmDHEqVR_l-8mqvilXgKG1zNuHTJi-LTB_FAlROT2XbKivx1XeEKFb3_SQFFeCz9VrleimqeDpbnGjoOJ4CsWbQ17iiiiC0XInOsPJselopMgPQuBj4c74FH3qI-GnxMQnIPoU6TJ6LMN36p6u6KNZ4QEKi1ng-5NnY-db0OFLKElEVO3xHE3aX3Z7kh25pZSXeGEFBRp7wpt-6Cms8zD86_YBrbXa65deblwDbb9gGOrVspZNOXL_xueG_nEuoCxU' },
];

// Indian placeholder data for accepted request / route approval
const ROUTE_DATA = {
  donorName: '',
  donorAddress: '',
  hubName: '',
  hubAddress: '',
  estimatedMins: '—',
  distanceKm: '—',
  volume: '—',
  storage: '', // donor form: '' = None, 'cold' = Cold Storage
  donorSince: '',
};

function NgoRouteApproval({ onLogout, onBack, onBackToDashboard, onApprove }) {
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedVolunteerId, setSelectedVolunteerId] = useState(null);
  const [mapsReady, setMapsReady] = useState(false);
  const [routeError, setRouteError] = useState('');
  const [etaText, setEtaText] = useState(ROUTE_DATA.estimatedMins);
  const [distanceText, setDistanceText] = useState(ROUTE_DATA.distanceKm);
  const location = useLocation();
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const directionsRendererRef = useRef(null);
  const markersRef = useRef([]);
  const routeData = location.state?.routeData;
  const [routeState, setRouteState] = useState(() => (routeData ? { ...ROUTE_DATA, ...routeData } : ROUTE_DATA));
  const effectiveRouteData = useMemo(() => routeState, [routeState]);

  useEffect(() => {
    let cancelled = false;
    loadGoogleMapsScript()
      .then(() => {
        if (!cancelled) setMapsReady(true);
      })
      .catch(() => {
        if (!cancelled) setRouteError('Google Maps could not be loaded.');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const invalidAddress = (value) => !value || value === 'Address unavailable';
    const hasAddresses = !invalidAddress(effectiveRouteData.donorAddress) && !invalidAddress(effectiveRouteData.hubAddress);
    if (hasAddresses) return;
    const token = localStorage.getItem('ngoToken');
    if (!token) {
      setRouteError('NGO token missing. Please log in again.');
      return;
    }
    const fetchRouteData = async () => {
      try {
        const response = await axios.get(
          getApiUrl('/api/matching/pending-donations'),
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (!response.data?.success) {
          setRouteError('Failed to load pickup details.');
          return;
        }
        const ngo = response.data.data?.ngo;
        const donations = response.data.data?.donations || [];
        const targetId = routeData?.donationId;
        const donation = targetId ? donations.find((d) => d.id === targetId) : donations[0];
        if (!donation || !ngo) {
          setRouteError('Pickup details not available yet.');
          return;
        }
        setRouteState((prev) => ({
          ...prev,
          donationId: donation.id,
          donorName: donation.donorName || donation.donor_register?.name || 'Donor',
          donorAddress: donation.location || donation.donorAddress || donation.donor_register?.add || 'Address unavailable',
          hubName: ngo.ngo_name || 'SecondServe NGO Hub',
          hubAddress: ngo.address || 'Address unavailable',
          estimatedMins: donation.distance?.durationText || prev.estimatedMins,
          distanceKm: donation.distance?.distanceText || prev.distanceKm,
          volume: donation.quantity ? `${donation.quantity} plates` : prev.volume,
          storage: donation.storage || prev.storage,
        }));
      } catch (e) {
        setRouteError('Failed to load pickup details.');
      }
    };
    fetchRouteData();
  }, [effectiveRouteData.donorAddress, effectiveRouteData.hubAddress, routeData]);

  useEffect(() => {
    if (!mapsReady || !mapRef.current || !window.google?.maps) return;
    const donorAddress = effectiveRouteData.donorAddress;
    const hubAddress = effectiveRouteData.hubAddress;
    if (!donorAddress || !hubAddress) return;

    const map = mapInstanceRef.current || new window.google.maps.Map(mapRef.current, {
      center: { lat: 20.5937, lng: 78.9629 }, // India center fallback
      zoom: 12,
      mapTypeControl: true,
      streetViewControl: false,
      fullscreenControl: true,
      zoomControl: true,
    });
    mapInstanceRef.current = map;

    if (!directionsRendererRef.current) {
      directionsRendererRef.current = new window.google.maps.DirectionsRenderer({
        map,
        suppressMarkers: true,
      });
    }

    const service = new window.google.maps.DirectionsService();
    service.route(
      {
        origin: hubAddress,
        destination: hubAddress,
        waypoints: [{ location: donorAddress, stopover: true }],
        optimizeWaypoints: false,
        travelMode: window.google.maps.TravelMode.DRIVING,
      },
      (result, status) => {
        if (status === 'OK' && result?.routes?.[0]?.legs?.length) {
          directionsRendererRef.current.setDirections(result);
          const legs = result.routes[0].legs;
          const totals = legs.reduce(
            (acc, leg) => {
              acc.distanceMeters += leg.distance?.value || 0;
              acc.durationSeconds += leg.duration?.value || 0;
              return acc;
            },
            { distanceMeters: 0, durationSeconds: 0 }
          );
          const totalKm = (totals.distanceMeters / 1000).toFixed(1);
          const totalMins = Math.round(totals.durationSeconds / 60);
          setEtaText(totalMins > 0 ? `${totalMins} mins` : effectiveRouteData.estimatedMins);
          setDistanceText(totals.distanceMeters > 0 ? `${totalKm} km` : effectiveRouteData.distanceKm);
          setRouteError('');

          // Clear existing markers
          markersRef.current.forEach((m) => m.setMap(null));
          markersRef.current = [];

          const ngoPosition = legs[0]?.start_location;
          const donorPosition = legs[0]?.end_location;
          const makePinIcon = (color) => {
            const svg = `
              <svg xmlns="http://www.w3.org/2000/svg" width="36" height="48" viewBox="0 0 36 48">
                <path d="M18 47C18 47 34 29.8 34 18C34 8.6 26.8 1 18 1C9.2 1 2 8.6 2 18C2 29.8 18 47 18 47Z" fill="${color}" stroke="white" stroke-width="2"/>
                <circle cx="18" cy="18" r="8" fill="white" fill-opacity="0.2"/>
              </svg>
            `;
            return {
              url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`,
              scaledSize: new window.google.maps.Size(36, 48),
              labelOrigin: new window.google.maps.Point(18, 18),
            };
          };

          if (ngoPosition) {
            const ngoMarker = new window.google.maps.Marker({
              position: ngoPosition,
              map,
              label: {
                text: 'N',
                color: '#ffffff',
                fontWeight: '700',
                fontSize: '12px',
              },
              icon: makePinIcon('#1e88e5'),
              title: 'NGO',
            });
            markersRef.current.push(ngoMarker);
          }
          if (donorPosition) {
            const donorMarker = new window.google.maps.Marker({
              position: donorPosition,
              map,
              label: {
                text: 'D',
                color: '#ffffff',
                fontWeight: '700',
                fontSize: '12px',
              },
              icon: makePinIcon('#d32f2f'),
              title: 'Donor',
            });
            markersRef.current.push(donorMarker);
          }
        } else {
          setRouteError('Could not calculate route for the provided addresses.');
        }
      }
    );
  }, [mapsReady, effectiveRouteData]);

  const handleApproveClick = () => {
    setSelectedVolunteerId(null);
    setShowAssignModal(true);
  };
  const handleAssignConfirm = async () => {
    const token = localStorage.getItem('ngoToken');
    if (!token) {
      setRouteError('NGO token missing. Please log in again.');
      return;
    }
    if (!effectiveRouteData.donationId) {
      setRouteError('Donation not found for approval.');
      return;
    }
    try {
      await axios.post(
        getApiUrl('/api/matching/accept'),
        { donationId: effectiveRouteData.donationId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    } catch (e) {
      const msg = e.response?.data?.message || 'Failed to accept donation';
      setRouteError(msg);
      return;
    }
    setShowAssignModal(false);
    setSelectedVolunteerId(null);
    if (onApprove) onApprove();
  };
  const handleVolunteerClick = (vol) => {
    if (vol.available) setSelectedVolunteerId((prev) => (prev === vol.id ? null : vol.id));
  };

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen">
      <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <NgoHeader onLogout={onLogout} onBack={onBack} />

          <main className="flex-1 flex justify-center py-8">
            <div className="max-w-[1200px] w-full px-4 md:px-6 flex flex-col gap-6">
              {/* Page Heading – no breadcrumb */}
              <div className="flex flex-wrap justify-between items-end gap-3">
                <div className="flex flex-col gap-2">
                  <h1 className="text-[#131613] dark:text-white text-2xl md:text-3xl font-black leading-tight tracking-[-0.033em]">
                    Review Pickup Route
                  </h1>
                  <p className="text-gray-500 dark:text-gray-400 text-base">
                    Review timing and volunteer allocation for {effectiveRouteData.donorName} donation pickup.
                  </p>
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={onBackToDashboard}
                    className="flex items-center justify-center rounded-lg h-10 px-4 bg-white dark:bg-[#1c261d] border border-ngo-blue/20 text-[#131613] dark:text-white text-sm font-bold hover:bg-ngo-blue/5 transition-colors"
                  >
                    Cancel Request
                  </button>
                  <button
                    type="button"
                    onClick={handleApproveClick}
                    className="flex items-center justify-center rounded-lg h-10 px-6 bg-ngo-blue text-white text-sm font-bold hover:opacity-90 shadow-sm transition-all"
                  >
                    Approve & Assign Volunteer
                  </button>
                </div>
              </div>

              {/* Map + Sidebar */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left: Map */}
                <div className="lg:col-span-2 flex flex-col gap-4">
                  <div className="bg-white dark:bg-[#1c261d] rounded-xl shadow-sm border border-ngo-blue/10 overflow-hidden">
                    {/* Map stats overlay */}
                    <div className="p-4 border-b border-ngo-blue/10 flex justify-between items-center bg-white/80 dark:bg-[#1c261d]/80 backdrop-blur-md">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-ngo-blue">schedule</span>
                          <span className="text-[#131613] dark:text-white font-bold">{etaText}</span>
                        </div>
                        <div className="w-px h-4 bg-ngo-blue/20" />
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-gray-500 dark:text-gray-400">distance</span>
                          <span className="text-gray-600 dark:text-gray-400 font-medium">{distanceText}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          className="p-2 rounded-lg bg-ngo-blue/10 text-ngo-blue hover:bg-ngo-blue/20 transition-colors"
                          aria-label="My location"
                        >
                          <span className="material-symbols-outlined text-sm">my_location</span>
                        </button>
                        <button
                          type="button"
                          className="p-2 rounded-lg bg-ngo-blue/10 text-gray-500 dark:text-gray-400 hover:bg-ngo-blue/20 transition-colors"
                          aria-label="Layers"
                        >
                          <span className="material-symbols-outlined text-sm">layers</span>
                        </button>
                      </div>
                    </div>
                    {/* Map canvas placeholder */}
                    <div className="relative w-full aspect-[16/9] bg-gray-100 dark:bg-gray-900 overflow-hidden">
                      <div ref={mapRef} className="absolute inset-0" />
                      {!mapsReady && !routeError && (
                        <div className="absolute inset-0 flex items-center justify-center text-gray-500 text-sm bg-white/70 dark:bg-[#1c261d]/70">
                          Loading map…
                        </div>
                      )}
                      {routeError && (
                        <div className="absolute inset-0 flex items-center justify-center text-red-600 text-sm bg-white/80 dark:bg-[#1c261d]/80 px-6 text-center">
                          {routeError}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right: Route Details + Donor Info */}
                <div className="flex flex-col gap-4">
                  {/* Route Details */}
                  <div className="p-5 rounded-xl bg-white dark:bg-[#1c261d] shadow-sm border border-ngo-blue/10 flex flex-col gap-4">
                    <h3 className="text-[#131613] dark:text-white font-bold text-lg">Route Details</h3>
                    <div className="flex flex-col gap-3">
                      <div className="flex items-start gap-3">
                        <div className="mt-1 flex flex-col items-center">
                          <div className="size-2 rounded-full bg-ngo-blue" />
                          <div className="w-0.5 h-8 bg-ngo-blue/20" />
                          <div className="size-2 rounded-full bg-gray-400" />
                        </div>
                        <div className="flex flex-col gap-4 flex-1">
                          <div>
                            <p className="text-gray-500 dark:text-gray-400 text-xs font-medium uppercase tracking-wider">
                              Pickup
                            </p>
                            <p className="text-[#131613] dark:text-white text-sm font-semibold">
                              {effectiveRouteData.donorName}, {effectiveRouteData.donorAddress}
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-500 dark:text-gray-400 text-xs font-medium uppercase tracking-wider">
                              Drop-off
                            </p>
                            <p className="text-[#131613] dark:text-white text-sm font-semibold">
                              {effectiveRouteData.hubName}, {effectiveRouteData.hubAddress}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Donor Info */}
                  <div className="p-5 rounded-xl bg-white dark:bg-[#1c261d] shadow-sm border border-ngo-blue/10">
                    <p className="text-gray-500 dark:text-gray-400 text-xs font-medium uppercase tracking-wider mb-3">
                      Donor Information
                    </p>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="size-12 rounded-lg bg-ngo-blue/10 flex items-center justify-center text-ngo-blue">
                        <span className="material-symbols-outlined text-2xl">restaurant</span>
                      </div>
                      <div>
                        <p className="text-[#131613] dark:text-white font-bold leading-tight">{effectiveRouteData.donorName}</p>
                        <p className="text-gray-500 dark:text-gray-400 text-sm">{effectiveRouteData.donorSince}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-ngo-blue/5 dark:bg-ngo-blue/10 p-3 rounded-lg border border-ngo-blue/10">
                        <p className="text-gray-500 dark:text-gray-400 text-[10px] font-bold uppercase">Volume</p>
                        <p className="text-[#131613] dark:text-white text-sm font-bold">{effectiveRouteData.volume}</p>
                      </div>
                      <div className="bg-ngo-blue/5 dark:bg-ngo-blue/10 p-3 rounded-lg border border-ngo-blue/10">
                        <p className="text-gray-500 dark:text-gray-400 text-[10px] font-bold uppercase">Storage Conditions</p>
                        <p className="text-[#131613] dark:text-white text-sm font-bold">{effectiveRouteData.storage === 'cold' ? 'Cold Storage' : 'None'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>

          <NgoFooter />
        </div>
      </div>

      {/* Assign Volunteer modal – NGO blue theme */}
      {showAssignModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <div className="bg-white dark:bg-[#1c2a1d] w-full max-w-[640px] rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-ngo-blue/10">
            <div className="px-8 py-6 border-b border-ngo-blue/10 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-[#131613] dark:text-white tracking-tight">Select Available Volunteer</h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">4 volunteers found within 5 miles of pickup point</p>
              </div>
              <button
                type="button"
                onClick={() => setShowAssignModal(false)}
                className="p-2 hover:bg-ngo-blue/10 rounded-full transition-colors text-gray-500 dark:text-gray-400"
                aria-label="Close"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="p-8 overflow-y-auto max-h-[60vh]">
              <div className="grid grid-cols-2 gap-4">
                {VOLUNTEERS.map((vol) => {
                  const isSelected = selectedVolunteerId === vol.id;
                  const isSelectable = vol.available;
                  return (
                  <button
                    key={vol.id}
                    type="button"
                    onClick={() => handleVolunteerClick(vol)}
                    disabled={!isSelectable}
                    className={`relative text-left rounded-xl p-4 flex flex-col gap-3 transition-all border-2 ${
                      !isSelectable
                        ? 'border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1c2a1d] cursor-not-allowed opacity-75'
                        : isSelected
                          ? 'border-ngo-blue bg-ngo-blue/10 dark:bg-ngo-blue/15 ring-2 ring-ngo-blue ring-offset-2 dark:ring-offset-[#1c2a1d] cursor-pointer'
                          : 'border-ngo-blue/50 bg-ngo-blue/5 dark:bg-ngo-blue/10 hover:border-ngo-blue hover:bg-ngo-blue/10 dark:hover:bg-ngo-blue/15 cursor-pointer'
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute top-3 right-3 size-6 rounded-full bg-ngo-blue flex items-center justify-center">
                        <span className="material-symbols-outlined text-white text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                      </div>
                    )}
                    <div className="flex items-center gap-3">
                      <div
                        className={`size-12 rounded-full border-2 bg-cover bg-center shrink-0 ${isSelectable ? 'border-ngo-blue' : 'border-transparent'}`}
                        style={{ backgroundImage: `url(${vol.avatar})` }}
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-[#131613] dark:text-white font-bold truncate">{vol.name}</h4>
                        <div className={`flex items-center gap-1 text-xs font-bold ${isSelectable ? 'text-ngo-blue' : 'text-gray-500 dark:text-gray-400'}`}>
                          <span className="material-symbols-outlined text-sm">{vol.available ? 'check_circle' : 'schedule'}</span>
                          {vol.status}
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 border-t border-ngo-blue/10 dark:border-ngo-blue/20 pt-3">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-gray-500 dark:text-gray-400 uppercase font-bold">Distance</span>
                        <span className="text-sm font-bold text-[#131613] dark:text-white">{vol.distance}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] text-gray-500 dark:text-gray-400 uppercase font-bold">ETA</span>
                        <span className="text-sm font-bold text-[#131613] dark:text-white">{vol.eta}</span>
                      </div>
                    </div>
                  </button>
                  );
                })}
              </div>
            </div>
            <div className="px-8 py-6 bg-gray-50 dark:bg-gray-900/30 border-t border-ngo-blue/10 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowAssignModal(false)}
                className="px-6 h-12 text-[#131613] dark:text-white font-bold hover:bg-ngo-blue/10 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAssignConfirm}
                disabled={selectedVolunteerId == null}
                className="px-8 h-12 bg-ngo-blue text-white font-bold rounded-xl shadow-lg shadow-ngo-blue/20 hover:opacity-90 active:scale-[0.98] transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:opacity-50"
              >
                <span className="material-symbols-outlined">assignment_ind</span>
                Assign & Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default NgoRouteApproval;
