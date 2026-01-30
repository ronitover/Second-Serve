import { useEffect } from 'react';
import '../App.css';
import NgoHeader from './NgoHeader';
import NgoFooter from './NgoFooter';

// Placeholder – match route approval / donation context when wired to backend
const PICKUP_DATA = {
  donorName: 'Spice Trail Caterers',
  donorAddress: 'Block A, Okhla Industrial Area Phase 1, New Delhi 110020',
  estimatedArrival: '8 mins',
  quantity: '80 plates',
  contents: 'Steamed Rice & Veg Curry',
};

function NgoPickupTracking({ onBackToDashboard, onLogout, onDeliverySuccess }) {
  useEffect(() => {
    const t = setTimeout(() => {
      if (onDeliverySuccess) onDeliverySuccess();
    }, 20000);
    return () => clearTimeout(t);
  }, [onDeliverySuccess]);

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col">
      <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <NgoHeader onLogout={onLogout} onBack={onBackToDashboard} />

          <main className="flex flex-1 overflow-hidden flex-col">
            <div className="flex flex-1 min-h-0">
              {/* Sidebar – pickup & donation details */}
              <aside className="w-full lg:w-80 xl:w-96 bg-white dark:bg-[#1c2a1d] border-r border-ngo-blue/10 flex flex-col shadow-xl shrink-0">
                <div className="p-6 flex flex-col h-full gap-6 overflow-y-auto">
                  <div>
                    <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-4">Pickup Location</p>
                    <div className="flex items-start gap-4 p-4 bg-ngo-blue/5 rounded-2xl border border-ngo-blue/10">
                      <div className="size-14 rounded-xl bg-ngo-blue/20 flex items-center justify-center text-ngo-blue shrink-0">
                        <span className="material-symbols-outlined text-3xl">restaurant</span>
                      </div>
                      <div className="flex flex-col min-w-0">
                        <div className="flex items-center gap-1">
                          <h3 className="text-lg font-bold text-[#131613] dark:text-white leading-tight">{PICKUP_DATA.donorName}</h3>
                          <span className="material-symbols-outlined text-blue-500 text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{PICKUP_DATA.donorAddress}</p>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="w-full bg-ngo-blue text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-ngo-blue/90 transition-all shadow-lg shadow-ngo-blue/20"
                  >
                    <span className="material-symbols-outlined">call</span>
                    Call Donor
                  </button>
                  <div className="h-px bg-gray-100 dark:bg-white/5 w-full" />
                  <div className="flex flex-col gap-4">
                    <h4 className="font-bold text-md flex items-center gap-2 text-[#131613] dark:text-white">
                      <span className="material-symbols-outlined text-ngo-blue">fastfood</span>
                      Donation Details
                    </h4>
                    <div className="space-y-3">
                      <div className="bg-gray-50 dark:bg-white/5 p-4 rounded-xl flex items-center justify-between">
                        <span className="text-sm font-medium text-[#131613] dark:text-white">{PICKUP_DATA.quantity}</span>
                        <span className="text-xs text-gray-400">Packed</span>
                      </div>
                      <div className="bg-gray-50 dark:bg-white/5 p-4 rounded-xl">
                        <p className="text-xs text-gray-400 uppercase font-bold mb-1">Contents</p>
                        <p className="text-sm font-semibold text-[#131613] dark:text-white">{PICKUP_DATA.contents}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </aside>

              {/* Map section */}
              <section className="flex-1 relative bg-gray-200 dark:bg-gray-900 min-h-[400px]">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCxwbz5ZN7nq016Y4ORAI2rOobJjuXl_LFwOUFeFQ7GwHv3JU5vIL2gWidKhiFRu3HwT9JFZtpuSMTVf75IccpzIKr_SlmT-HysWkF4tXzfyexPKkWzvAFdQpRbXEoaDIpTkf0Mj9GmML72IkhtdHs0u2ZhBMPuH4ac7NRM0-2NZjS9NpjLlel08bGrnXWlAOCMyPHgJfw7m4cfE7CEynuxLpGz3Cr4evsa9f8_btMfvvG6aDkkXax-hNYuIV1lPiycxsmi1J-z_3LR')",
                  }}
                >
                  <div className="absolute inset-0 bg-ngo-blue/5" />
                  <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 800 600" preserveAspectRatio="none">
                    <path d="M200,500 L300,450 L450,450 L550,250" fill="none" opacity="0.6" stroke="#0288D1" strokeDasharray="12" strokeWidth="6" />
                  </svg>
                  <div className="absolute top-[15%] right-[20%] flex flex-col items-center">
                    <div className="bg-white dark:bg-[#1c2a1d] px-3 py-1.5 rounded-lg shadow-xl text-xs font-bold mb-2 border border-ngo-blue/20 flex items-center gap-2">
                      <span className="size-2 bg-red-500 rounded-full animate-ping" />
                      {PICKUP_DATA.donorName}
                    </div>
                    <div className="size-12 bg-white dark:bg-[#1c2a1d] rounded-full flex items-center justify-center shadow-2xl border-2 border-ngo-blue">
                      <span className="material-symbols-outlined text-ngo-blue text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
                    </div>
                  </div>
                  <div className="absolute bottom-[25%] left-[15%] flex flex-col items-center">
                    <div className="size-14 bg-ngo-blue rounded-full flex items-center justify-center shadow-2xl border-4 border-white dark:border-[#1c2a1d]">
                      <span className="material-symbols-outlined text-white text-3xl">electric_moped</span>
                    </div>
                    <div className="mt-2 bg-ngo-blue px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-tighter">You</div>
                  </div>
                </div>
                <div className="absolute bottom-8 right-8 flex flex-col gap-3">
                  <button
                    type="button"
                    className="size-12 bg-white dark:bg-[#1c2a1d] rounded-full shadow-2xl flex items-center justify-center text-gray-700 dark:text-gray-200 border border-black/5"
                    aria-label="My location"
                  >
                    <span className="material-symbols-outlined">my_location</span>
                  </button>
                  <div className="flex flex-col bg-white dark:bg-[#1c2a1d] rounded-2xl shadow-2xl border border-black/5 overflow-hidden">
                    <button type="button" className="size-12 flex items-center justify-center text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-white/5">
                      <span className="material-symbols-outlined">add</span>
                    </button>
                    <div className="h-px bg-gray-100 dark:bg-white/5 mx-2" />
                    <button type="button" className="size-12 flex items-center justify-center text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-white/5">
                      <span className="material-symbols-outlined">remove</span>
                    </button>
                  </div>
                </div>
                <div className="absolute top-8 left-1/2 -translate-x-1/2">
                  <div className="bg-black/80 backdrop-blur-md text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4 min-w-[280px] max-w-[90vw]">
                    <div className="size-10 bg-ngo-blue rounded-lg flex items-center justify-center">
                      <span className="material-symbols-outlined text-white">turn_slight_right</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold">Turn right onto Central Mall Road</p>
                      <p className="text-xs text-gray-400">Then 400m straight</p>
                    </div>
                    <div className="ml-auto pl-4 border-l border-white/20">
                      <p className="text-xl font-black">400<span className="text-xs ml-0.5">m</span></p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </main>

          <NgoFooter />
        </div>
      </div>
    </div>
  );
}

export default NgoPickupTracking;
