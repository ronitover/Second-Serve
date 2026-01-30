import { useEffect } from 'react';
import '../App.css';
import DonorHeader from './DonorHeader';
import DonorFooter from './DonorFooter';

function DonorSearch({ onBack, onCancelSearch, onMatchFound, onLogout }) {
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
      <DonorHeader onLogout={onLogout} onBack={onBack} />

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="max-w-[800px] w-full flex flex-col items-center">
          {/* Central Animation Area – radar-style expanding rings */}
          <div className="relative flex items-center justify-center mb-12 h-64 w-64">
            <div className="absolute inset-0 rounded-full bg-primary/25 animate-search-radius origin-center" style={{ animationDelay: '0ms' }} />
            <div className="absolute inset-0 rounded-full bg-primary/20 animate-search-radius origin-center" style={{ animationDelay: '730ms' }} />
            <div className="absolute inset-0 rounded-full bg-primary/15 animate-search-radius origin-center" style={{ animationDelay: '1460ms' }} />
            <div className="relative z-10 bg-white dark:bg-background-dark shadow-2xl rounded-full p-8 border border-primary/10">
              <span
                className="material-symbols-outlined text-primary text-6xl select-none"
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

          {/* Actions: Edit details (back to donate) and Cancel search */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            <button
              type="button"
              onClick={onBack}
              className="flex items-center justify-center rounded-full h-10 px-6 bg-background-light dark:bg-white/10 text-[#131613] dark:text-white text-sm font-medium transition-all hover:bg-primary/10 border border-primary/20"
            >
              <span className="material-symbols-outlined text-lg mr-2">edit</span>
              <span>Edit your details</span>
            </button>
            <button
              type="button"
              onClick={onCancelSearch}
              className="flex items-center justify-center rounded-full h-10 px-6 text-red-600 dark:text-red-400 text-sm font-medium transition-all hover:bg-red-50 dark:hover:bg-red-950/30 border border-red-200 dark:border-red-900/50"
            >
              <span className="material-symbols-outlined text-lg mr-2">close</span>
              <span>Cancel Search</span>
            </button>
          </div>
        </div>
      </main>

      <DonorFooter />
    </div>
  );
}

export default DonorSearch;

