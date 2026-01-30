import { useState } from 'react';
import '../App.css';
import NgoHeader from './NgoHeader';
import NgoFooter from './NgoFooter';

// Placeholder volunteers for assign modal – replace with API when wired
const VOLUNTEERS = [
  { id: 1, name: 'Priya Sharma', status: 'Available', distance: '0.8 mi', eta: '5 mins', available: true, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVP_RiqagQo7BVeD93Sg3cflTe8RklDJ36UaFuiXVDeHYm1OjnFq-x9HS4GxefOxegVR4f3W68J0HM1PKugtWvyjs3Y55rx1tkzomxh5exz-YYlgC2z2-oYY6JyDU2rP-2_8VLgZ4NH3D_m7otEYoo-MRmBJayNz-Tt-WCXtzyf5JVGtRG6513pZaR7iLGKtW_iWYDGGDeH5aHQQEMW9SgRqZ-OseOUcANxrZVm1mLlSppHE78zsig7tfgNY1tQCn7-bmwFPQOmLAa' },
  { id: 2, name: 'Rahul Kumar', status: 'On duty', distance: '1.2 mi', eta: '8 mins', available: false, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTpqUnXdYO5ByZLQhPeSaTTDVmCNiG6tt1eqOSJn-Y50H5yEouZd2pklE_Iiylg09vmFix2PMgvBX_ShKKVvuEXrlkzytBupr-UAxdOZ_VVwGSOg-YXwEC830wLz0anRUqbc0DTvdT1AFk6QNo9bu09V4J4WVvS8T2-C89ZJE0NaRXvF9J-eYjGLjGlhbaUHJV4a_5aF2sVH2BoJbOl76jXMDkemPP14hjiGqwz_m_eN7_WiUsr6jgWdckrEEhqeV_T-YRf6ZkzI_3' },
  { id: 3, name: 'Anita Reddy', status: 'Available', distance: '2.5 mi', eta: '12 mins', available: true, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDroY1PLLVuqXFJSabvJWIZ5wylxcFvjjIDyuPTeNXB3ECWGu1vIsMDQ9tQ7eCjuTGiA8ouFb4gVOAUJ6S_g2hq2IznlXUYVCkMylUnL4Cs9sbUB_eqTkCC-VBGkMk6aenYHKBavDaD1StYF3mgJndaVwT54MVJ8Ad30yv_P5ScsW2qOswx3ehQUvIIuqwd7HinReV-9aFOyTAyfGM79FpTlpucCDtdRpjbSqIgVt3HBkKoRx7aOoOU0gox3kzJzBX_FReikw4YWsjZ' },
  { id: 4, name: 'Vikram Singh', status: 'Available', distance: '3.1 mi', eta: '15 mins', available: true, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjzzQ9Laac4ZlmDHEqVR_l-8mqvilXgKG1zNuHTJi-LTB_FAlROT2XbKivx1XeEKFb3_SQFFeCz9VrleimqeDpbnGjoOJ4CsWbQ17iiiiC0XInOsPJselopMgPQuBj4c74FH3qI-GnxMQnIPoU6TJ6LMN36p6u6KNZ4QEKi1ng-5NnY-db0OFLKElEVO3xHE3aX3Z7kh25pZSXeGEFBRp7wpt-6Cms8zD86_YBrbXa65deblwDbb9gGOrVspZNOXL_xueG_nEuoCxU' },
];

// Indian placeholder data for accepted request / route approval
const ROUTE_DATA = {
  donorName: 'Spice Trail Caterers',
  donorAddress: 'Block A, Okhla Industrial Area Phase 1, New Delhi 110020',
  hubName: 'SecondServe NGO Hub',
  hubAddress: 'Nehru Place, New Delhi 110019',
  estimatedMins: '~18 mins',
  distanceKm: '6.8 km',
  volume: '80 plates',
  storage: '', // donor form: '' = None, 'cold' = Cold Storage
  donorSince: 'Verified Partner since 2026',
};

function NgoRouteApproval({ onLogout, onBack, onBackToDashboard, onApprove }) {
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedVolunteerId, setSelectedVolunteerId] = useState(null);

  const handleApproveClick = () => {
    setSelectedVolunteerId(null);
    setShowAssignModal(true);
  };
  const handleAssignConfirm = () => {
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
                    Review timing and volunteer allocation for {ROUTE_DATA.donorName} donation pickup.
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
                          <span className="text-[#131613] dark:text-white font-bold">{ROUTE_DATA.estimatedMins}</span>
                        </div>
                        <div className="w-px h-4 bg-ngo-blue/20" />
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-gray-500 dark:text-gray-400">distance</span>
                          <span className="text-gray-600 dark:text-gray-400 font-medium">{ROUTE_DATA.distanceKm}</span>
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
                      <div
                        className="absolute inset-0 bg-cover bg-center opacity-90 grayscale-[15%]"
                        style={{
                          backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800')",
                        }}
                        aria-hidden
                      />
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                          <path
                            d="M20,80 Q40,60 50,40 T80,20"
                            fill="none"
                            stroke="currentColor"
                            strokeDasharray="4"
                            strokeWidth="2"
                            className="text-ngo-blue"
                          />
                        </svg>
                      </div>
                      <div className="absolute top-[20%] right-[20%] flex flex-col items-center">
                        <span className="material-symbols-outlined text-ngo-blue text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                          location_on
                        </span>
                        <span className="bg-white dark:bg-[#1c261d] px-2 py-1 rounded text-[10px] font-bold shadow-md mt-1 border border-ngo-blue/20">
                          DONOR
                        </span>
                      </div>
                      <div className="absolute bottom-[20%] left-[20%] flex flex-col items-center">
                        <span className="material-symbols-outlined text-gray-700 dark:text-white text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                          home
                        </span>
                        <span className="bg-white dark:bg-[#1c261d] px-2 py-1 rounded text-[10px] font-bold shadow-md mt-1 border border-ngo-blue/20">
                          HUB
                        </span>
                      </div>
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
                              {ROUTE_DATA.donorName}, {ROUTE_DATA.donorAddress}
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-500 dark:text-gray-400 text-xs font-medium uppercase tracking-wider">
                              Drop-off
                            </p>
                            <p className="text-[#131613] dark:text-white text-sm font-semibold">
                              {ROUTE_DATA.hubName}, {ROUTE_DATA.hubAddress}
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
                        <p className="text-[#131613] dark:text-white font-bold leading-tight">{ROUTE_DATA.donorName}</p>
                        <p className="text-gray-500 dark:text-gray-400 text-sm">{ROUTE_DATA.donorSince}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-ngo-blue/5 dark:bg-ngo-blue/10 p-3 rounded-lg border border-ngo-blue/10">
                        <p className="text-gray-500 dark:text-gray-400 text-[10px] font-bold uppercase">Volume</p>
                        <p className="text-[#131613] dark:text-white text-sm font-bold">{ROUTE_DATA.volume}</p>
                      </div>
                      <div className="bg-ngo-blue/5 dark:bg-ngo-blue/10 p-3 rounded-lg border border-ngo-blue/10">
                        <p className="text-gray-500 dark:text-gray-400 text-[10px] font-bold uppercase">Storage Conditions</p>
                        <p className="text-[#131613] dark:text-white text-sm font-bold">{ROUTE_DATA.storage === 'cold' ? 'Cold Storage' : 'None'}</p>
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
