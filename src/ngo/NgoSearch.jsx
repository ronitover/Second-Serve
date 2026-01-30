import { useEffect } from 'react';
import '../App.css';
import NgoHeader from './NgoHeader';
import NgoFooter from './NgoFooter';

function NgoSearch({ onBack, onMatchFound, onLogout }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onMatchFound) {
        onMatchFound();
      }
    }, 4000);
    return () => clearTimeout(timer);
  }, [onMatchFound]);
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-[#131613] dark:text-[#f1f3f1] min-h-screen flex flex-col">
      <NgoHeader onLogout={onLogout} onBack={onBack} />

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="max-w-[800px] w-full flex flex-col items-center">
          {/* Central Animation Area – radar-style expanding rings */}
          <div className="relative flex items-center justify-center mb-12 h-64 w-64">
            <div className="absolute inset-0 rounded-full bg-ngo-blue/25 animate-search-radius origin-center" style={{ animationDelay: '0ms' }} />
            <div className="absolute inset-0 rounded-full bg-ngo-blue/20 animate-search-radius origin-center" style={{ animationDelay: '730ms' }} />
            <div className="absolute inset-0 rounded-full bg-ngo-blue/15 animate-search-radius origin-center" style={{ animationDelay: '1460ms' }} />
            <div className="relative z-10 bg-white dark:bg-background-dark shadow-2xl rounded-full p-8 border border-ngo-blue/10">
              <span
                className="material-symbols-outlined text-ngo-blue text-6xl select-none"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                volunteer_activism
              </span>
            </div>
          </div>

          {/* Status Text */}
          <div className="text-center mb-10">
            <h1 className="text-[#131613] dark:text-white tracking-tight text-[32px] font-bold leading-tight pb-3">
              Looking for nearby NGOs to accept your donation...
            </h1>
            <p className="text-[#6b806c] dark:text-[#a1b0a1] text-lg font-normal leading-relaxed max-w-xl mx-auto">
              Your contribution makes a difference. We are currently notifying verified partners within a 5-mile radius of your
              location.
            </p>
          </div>

          {/* Donation Summary Card */}
          <div className="w-full max-w-[540px] bg-white dark:bg-background-dark/30 border border-ngo-blue/10 rounded-xl overflow-hidden shadow-sm mb-12">
            <div className="flex items-center gap-6 p-6">
              <div className="flex-[2_2_0px] flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="size-2 bg-amber-500 rounded-full animate-pulse"></span>
                    <p className="text-ngo-blue font-bold text-xs tracking-widest uppercase">Pending Match</p>
                  </div>
                  <p className="text-[#131613] dark:text-white text-xl font-bold leading-tight">15 plates Prepared Meals</p>
                  <p className="text-[#6b806c] dark:text-[#a1b0a1] text-sm font-normal">
                    Donation from The Grand Plaza Hotel
                  </p>
                </div>
                <div className="flex gap-3">
                  <button className="flex items-center justify-center rounded-full h-9 px-5 bg-background-light dark:bg-white/10 text-[#131613] dark:text-white text-sm font-medium transition-all hover:bg-ngo-blue/10">
                    <span className="truncate">Edit Details</span>
                  </button>
                  <button className="flex items-center justify-center rounded-full h-9 px-5 text-red-600 dark:text-red-400 text-sm font-medium transition-all hover:bg-red-50 dark:hover:bg-red-950/30">
                    <span className="truncate">Cancel Search</span>
                  </button>
                </div>
              </div>
              <div
                className="w-40 aspect-square bg-center bg-no-repeat bg-cover rounded-xl"
                data-alt="Close up of fresh prepared food in containers"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBXyOA_Cj7RVDIysqO0BWRwepPtYz3Q-Ylg6RB4-1lIXFhGMEqgXdtROZIwT7xKmborLsEa6jKoqf93B6KCCxuJrmhqwHKujvanghAYi_3kwx3ndR7cah4DjqLNjQngsFQafbqY_Rlbcec7To_CpLK8qLQH3o8YcgYxAhHFIG1ptkjasgSPoWqXUuNJ7alCsu7KSe3ToBjO-ZsZBtab-MtCbhlTZJoUgsfoMZWaobdcC1mxYYWZfrmY-DPExepX5RNXomABgoMuXvAT")',
                }}
              ></div>
            </div>
          </div>

          {/* Map Context */}
          <div className="w-full max-w-[800px] @container">
            <div className="@[480px]:px-4">
              <div
                className="w-full relative h-[180px] bg-center bg-no-repeat bg-cover flex flex-col justify-end overflow-hidden rounded-xl border border-ngo-blue/10 grayscale opacity-60"
                data-alt="Abstract map view of a city area"
                data-location="San Francisco"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDK83N57V3xioXAgIAElLHWbg5AfVRXyO5a77ejwjSFjDW2rErVo47TAjq_t59ak-WbzpG4g-avU2gRhZn6E_yThejAEPI4riZsIK6T_qoeRuiLDYWvyHHbrBSeMebXMXpEhe53i_QhCmaSniQD-73-rvl-KblYB8Tmgsl_NyCExU1gKIVtzarTzn84E-l7NFgnqWul1GHGyHvRMXe9QG239-398LAELfJV7FrXquev8Qmsr2gQxNzxMMjTSrNwqwz-4WmizohdXgel")',
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-background-light/80 dark:from-background-dark/80 to-transparent"></div>
                <div className="relative p-4 flex items-center justify-center">
                  <div className="flex items-center gap-2 bg-white/90 dark:bg-background-dark/90 px-4 py-2 rounded-full shadow-sm">
                    <span className="material-symbols-outlined text-ngo-blue text-sm">location_on</span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-ngo-blue">
                      Scanning area: Downtown District
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <NgoFooter />
    </div>
  );
}

export default NgoSearch;

