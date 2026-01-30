import '../App.css';
import NgoHeader from './NgoHeader';
import NgoFooter from './NgoFooter';

// Indian placeholder data for accepted request / route approval
const ROUTE_DATA = {
  donorName: 'Spice Trail Caterers',
  donorAddress: 'Block A, Okhla Industrial Area Phase 1, New Delhi 110020',
  hubName: 'SecondServe NGO Hub',
  hubAddress: 'Nehru Place, New Delhi 110019',
  estimatedMins: '~18 mins',
  distanceKm: '6.8 km',
  volume: '80 plates',
  temp: 'Hot',
  donorSince: 'Verified Partner since 2023',
  trafficNote: 'Light traffic on Ring Road. Route via Okhla Phase 1 is the most efficient.',
};

function NgoRouteApproval({ onLogout, onBack, onBackToDashboard, onApprove }) {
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
                    onClick={onApprove}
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
                    <div className="flex justify-between items-start">
                      <h3 className="text-[#131613] dark:text-white font-bold text-lg">Route Details</h3>
                      <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold rounded">
                        Fastest Route
                      </span>
                    </div>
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
                    <div className="pt-4 border-t border-ngo-blue/10">
                      <button
                        type="button"
                        className="flex w-full items-center justify-center gap-2 rounded-lg h-10 bg-ngo-blue/10 text-ngo-blue text-sm font-bold hover:bg-ngo-blue/20 transition-colors"
                      >
                        <span className="material-symbols-outlined text-lg">refresh</span>
                        Recalculate Route
                      </button>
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
                        <p className="text-gray-500 dark:text-gray-400 text-[10px] font-bold uppercase">Temp</p>
                        <p className="text-[#131613] dark:text-white text-sm font-bold">{ROUTE_DATA.temp}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Traffic / Info banner */}
              <div className="bg-ngo-blue/5 dark:bg-ngo-blue/10 border border-ngo-blue/20 p-4 rounded-xl flex items-center gap-4">
                <div className="size-10 rounded-full bg-ngo-blue/20 flex items-center justify-center text-ngo-blue shrink-0">
                  <span className="material-symbols-outlined">info</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-ngo-blue font-bold text-sm">Traffic Update</p>
                  <p className="text-ngo-blue/90 dark:text-ngo-blue/80 text-sm">{ROUTE_DATA.trafficNote}</p>
                </div>
                <button type="button" className="text-ngo-blue text-sm font-bold underline underline-offset-4 shrink-0">
                  View Alternatives
                </button>
              </div>
            </div>
          </main>

          <NgoFooter />
        </div>
      </div>
    </div>
  );
}

export default NgoRouteApproval;
