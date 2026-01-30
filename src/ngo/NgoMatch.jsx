import { useMemo } from 'react';
import '../App.css';
import NgoHeader from './NgoHeader';
import NgoFooter from './NgoFooter';

function generateOtp() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

function NgoMatch({ onBack, onDeliveryComplete, onLogout }) {
  const otp = useMemo(() => generateOtp(), []);

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#131613] dark:text-white min-h-screen">
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <NgoHeader onLogout={onLogout} onBack={onBack} />

          <main className="flex flex-1 justify-center py-8">
            <div className="layout-content-container flex flex-col max-w-[1200px] w-full px-6 lg:px-10 gap-6">
              {/* Breadcrumbs */}
              <nav className="flex flex-wrap gap-2 text-sm font-medium">
                {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
                <a className="text-ngo-blue hover:underline" href="#">
                  Active Donations
                </a>
                <span className="text-gray-400">/</span>
                <span className="text-gray-600 dark:text-gray-400">NGO Tracking #DN-2094</span>
              </nav>

              {/* Main Heading */}
              <div className="flex flex-wrap justify-between items-end gap-4">
                <div className="flex flex-col gap-2">
                  <h1 className="text-[#131613] dark:text-white text-4xl font-black tracking-tight">NGO Partner Found!</h1>
                  <p className="text-gray-600 dark:text-gray-400 text-lg">
                    Helping Hearts NGO is on the way to collect your surplus food.
                  </p>
                </div>
                <div className="bg-ngo-blue/10 border border-ngo-blue/20 px-6 py-3 rounded-xl flex items-center gap-3">
                  <span className="material-symbols-outlined text-ngo-blue text-3xl">schedule</span>
                  <div>
                    <p className="text-xs uppercase font-bold text-ngo-blue tracking-widest">Estimated Arrival</p>
                    <p className="text-2xl font-black text-ngo-blue leading-none">12 mins</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: NGO & Volunteer Details */}
                <div className="lg:col-span-1 flex flex-col gap-6">
                  {/* NGO Card */}
                  <div className="bg-white dark:bg-background-dark p-6 rounded-xl border border-ngo-blue/10 shadow-sm flex flex-col gap-6">
                    <div className="flex items-center gap-4">
                      <div className="size-16 rounded-full bg-ngo-blue/10 flex items-center justify-center text-ngo-blue overflow-hidden border border-ngo-blue/20">
                        <div
                          className="w-full h-full bg-cover bg-center"
                          data-alt="NGO Organization Logo"
                          style={{
                            backgroundImage:
                              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAi6GN9Ysc2Pn7hDi8fLbah8rkaFqlRAJCCNP12EuzEtdZCbiL3ulCHqH5-FGX8OajhfX9SZ4okuWIrzV3CWUXQxb8cCs_oaVKUOAQnDuuW2zcebcdY5piWNlb5CDeo3iRiO7Ba8CB-n9iEf3J3cLTLfKY3w-o9IEZ1U0Uc9KdXyGjl-AuAZGJQclhLgapdzqLYgTZ4liq142tpnodhPk5SXjnXE1VrKR5U5ewlI8XdovpIeDUpQcp6uNJBFDSB6rT9h-1rpK-_WD8Q')",
                          }}
                        ></div>
                      </div>
                      <div>
                        <div className="flex items-center gap-1">
                          <h3 className="text-lg font-bold">Helping Hearts</h3>
                          <span className="material-symbols-outlined text-blue-500 text-sm">verified</span>
                        </div>
                        <p className="text-sm text-gray-500">Verified Partner since 2021</p>
                      </div>
                    </div>

                    <div className="border-t border-gray-100 dark:border-white/10 pt-6">
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Assigned Volunteer</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            className="size-12 rounded-full bg-gray-200"
                            data-alt="Volunteer portrait"
                            style={{
                              backgroundImage:
                                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCHY3K0DYMlCMkCEriS3uHhPCoy0viks4bp4fDswA3T4TOOMnWMNG8lofOyXNlNHSORYMl_iYIMBMT24QENtWfE2A3sMg6PBP7aX0cMaXGnnjVxGqjoZU8mM8s9QMp2nEfPluo6G6J5lapo00XvNUhIWnr74lMLrlNhxQpv_FRltAyvTMOpWsEZO5P-6Zp8KWiWayI5QdLnfNAgz68SwnqTwzj56Qc_uAd1VfEArG46TGcDJ4aTNlMiWVraYRqMs6Srnj_9o3jMIvem')",
                              backgroundSize: 'cover',
                            }}
                          ></div>
                          <div>
                            <p className="font-bold">Rahul Sharma</p>
                            <p className="text-sm text-gray-500">4.9 ★ (120+ pick-ups)</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button className="size-10 rounded-full bg-ngo-blue text-white flex items-center justify-center hover:bg-ngo-blue/90 transition-all">
                            <span className="material-symbols-outlined">call</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* OTP Section */}
                    <div className="bg-ngo-blue/5 border-2 border-dashed border-ngo-blue/30 rounded-xl p-6 text-center">
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
                        Share this OTP with the volunteer
                      </p>
                      <div className="flex justify-center gap-2 mb-3">
                        {otp.split('').map((digit, index) => (
                          <span
                            // eslint-disable-next-line react/no-array-index-key
                            key={index}
                            className="w-10 h-14 bg-white dark:bg-background-dark border border-ngo-blue/30 rounded-lg flex items-center justify-center text-2xl font-black text-ngo-blue"
                          >
                            {digit}
                          </span>
                        ))}
                      </div>
                      <p className="text-[10px] text-gray-400 uppercase tracking-tighter">Verify only after handover</p>
                    </div>
                  </div>

                  {/* Donation Summary Tray */}
                  <div className="bg-white dark:bg-background-dark p-6 rounded-xl border border-ngo-blue/10">
                    <h4 className="font-bold mb-4">Donation Details</h4>
                    <ul className="space-y-3">
                      <li className="flex justify-between text-sm">
                        <span className="text-gray-500 italic">50x Meal Boxes</span>
                        <span className="font-medium">Steamed Rice &amp; Veg</span>
                      </li>
                      <li className="flex justify-between text-sm">
                        <span className="text-gray-500 italic">5 plates</span>
                        <span className="font-medium">Fresh Fruits</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Right Column: Map and Timeline */}
                <div className="lg:col-span-2 flex flex-col gap-6">
                  {/* Timeline / status indicators */}
                  <div className="bg-white dark:bg-background-dark p-6 rounded-xl border border-ngo-blue/10 flex items-center justify-between">
                    <div className="flex flex-1 flex-col items-center">
                      <div className="size-10 rounded-full bg-ngo-blue/20 text-ngo-blue flex items-center justify-center mb-2">
                        <span className="material-symbols-outlined fill-[1]">check_circle</span>
                      </div>
                      <p className="text-xs font-bold text-ngo-blue">Accepted</p>
                      <p className="text-[10px] text-gray-400">10:30 AM</p>
                    </div>
                    <div className="h-[2px] grow bg-ngo-blue mx-2"></div>
                    <div className="flex flex-1 flex-col items-center">
                      <div className="size-10 rounded-full bg-ngo-blue text-white flex items-center justify-center mb-2 shadow-lg shadow-ngo-blue/20">
                        <span className="material-symbols-outlined">local_shipping</span>
                      </div>
                      <p className="text-xs font-bold text-ngo-blue">On the way</p>
                      <p className="text-[10px] text-gray-400">ETA 12 mins</p>
                    </div>
                    <div className="h-[2px] grow bg-gray-200 dark:bg-white/10 mx-2"></div>
                    <div className="flex flex-1 flex-col items-center opacity-40">
                      <div className="size-10 rounded-full bg-gray-200 dark:bg-white/10 text-gray-500 flex items-center justify-center mb-2">
                        <span className="material-symbols-outlined">location_on</span>
                      </div>
                      <p className="text-xs font-bold">Reached</p>
                      <p className="text-[10px] text-gray-400">Soon</p>
                    </div>
                  </div>

                  {/* Map Widget */}
                  <div className="relative bg-white dark:bg-background-dark rounded-xl border border-ngo-blue/10 overflow-hidden shadow-sm grow min-h-[400px]">
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      data-alt="Interactive city map with delivery route"
                      data-location="New Delhi, India"
                      style={{
                        backgroundImage:
                          "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCxwbz5ZN7nq016Y4ORAI2rOobJjuXl_LFwOUFeFQ7GwHv3JU5vIL2gWidKhiFRu3HwT9JFZtpuSMTVf75IccpzIKr_SlmT-HysWkF4tXzfyexPKkWzvAFdQpRbXEoaDIpTkf0Mj9GmML72IkhtdHs0u2ZhBMPuH4ac7NRM0-2NZjS9NpjLlel08bGrnXWlAOCMyPHgJfw7m4cfE7CEynuxLpGz3Cr4evsa9f8_btMfvvG6aDkkXax-hNYuIV1lPiycxsmi1J-z_3LR')",
                      }}
                    >
                      {/* Overlay / Dummy Markers */}
                      <div className="absolute inset-0 bg-ngo-blue/5"></div>

                      {/* Restaurant Marker */}
                      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                        <div className="bg-white px-3 py-1 rounded-full shadow-lg text-[10px] font-bold mb-1">
                          Grand Plaza Hotel
                        </div>
                        <span className="material-symbols-outlined text-ngo-blue text-4xl fill-[1]">location_on</span>
                      </div>

                      {/* Volunteer Marker */}
                      <div className="absolute bottom-1/4 left-1/3 flex flex-col items-center transition-all duration-1000">
                        <div className="bg-ngo-blue px-3 py-1 rounded-full shadow-lg text-[10px] font-bold text-white mb-1 flex items-center gap-1">
                          Rahul is here
                          <span className="size-1.5 bg-white rounded-full animate-pulse"></span>
                        </div>
                        <div className="size-10 bg-white rounded-full flex items-center justify-center border-2 border-ngo-blue shadow-xl">
                          <span className="material-symbols-outlined text-ngo-blue">electric_moped</span>
                        </div>
                      </div>
                    </div>

                    {/* Floating Controls */}
                    <div className="absolute bottom-4 right-4 flex flex-col gap-2">
                      <button className="size-10 bg-white dark:bg-background-dark rounded-full shadow-lg flex items-center justify-center text-gray-600">
                        <span className="material-symbols-outlined">my_location</span>
                      </button>
                      <button className="size-10 bg-white dark:bg-background-dark rounded-full shadow-lg flex items-center justify-center text-gray-600">
                        <span className="material-symbols-outlined">add</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer Help */}
              <div className="flex flex-col items-center gap-6 py-6">
                <button
                  className="flex items-center justify-center gap-2 rounded-full h-12 px-8 bg-ngo-blue text-white text-base font-bold shadow-lg shadow-ngo-blue/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                  onClick={onDeliveryComplete}
                >
                  <span className="material-symbols-outlined">check_circle</span>
                  <span>Mark Delivery Complete</span>
                </button>
                <div className="flex items-center gap-6">
                  <button className="text-sm font-bold text-gray-500 flex items-center gap-2 hover:text-red-500 transition-colors">
                    <span className="material-symbols-outlined text-lg">flag</span>
                    Report an Issue
                  </button>
                  <span className="w-[1px] h-4 bg-gray-300"></span>
                  <button className="text-sm font-bold text-gray-500 flex items-center gap-2 hover:text-ngo-blue transition-colors">
                    <span className="material-symbols-outlined text-lg">help</span>
                    Help Center
                  </button>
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

export default NgoMatch;

