import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import '../App.css';
import DonorHeader from './DonorHeader';
import DonorFooter from './DonorFooter';
import { getApiUrl } from '../config/api';

function DonorSearch({ onBack, onCancelSearch, onMatchFound, onLogout }) {
  const location = useLocation();
  const donationData = location.state?.donationData;
  const [matchingResults, setMatchingResults] = useState(null);
  const pollingRef = useRef(false);

  useEffect(() => {
    if (donationData?.matchingResults) {
      setMatchingResults(donationData.matchingResults);
      console.log('🎯 Matching results:', donationData.matchingResults);
    }
  }, [donationData]);

  useEffect(() => {
    const donationId = donationData?.donationIds?.[0] || donationData?.donations?.[0]?.id;
    if (!donationId) return;
    const token = localStorage.getItem('donorToken');
    if (!token) return;

    let intervalId = null;
    const pollStatus = async () => {
      if (pollingRef.current) return;
      pollingRef.current = true;
      try {
        const res = await axios.get(
          getApiUrl(`/api/matching/status/${donationId}`),
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (res.data?.success && res.data.data?.status === 'accepted') {
          if (onMatchFound) onMatchFound(res.data.data);
        }
      } catch (e) {
        // Silent retry
      } finally {
        pollingRef.current = false;
      }
    };

    pollStatus();
    intervalId = setInterval(pollStatus, 5000);
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [donationData, onMatchFound]);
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
              {matchingResults ? 'Found Nearby NGOs!' : 'Looking for nearby NGOs to accept your donation...'}
            </h1>
            <p className="text-[#6b806c] dark:text-[#a1b0a1] text-lg font-normal leading-relaxed max-w-xl mx-auto">
              {matchingResults 
                ? `Found ${matchingResults.matchedCount} NGO(s) nearby. Food expires in ${matchingResults.expiryInfo.remainingHours}h ${matchingResults.expiryInfo.remainingMins}m.`
                : 'Your contribution makes a difference. We are currently notifying verified partners within a 5-mile radius of your location.'}
            </p>
          </div>

          {/* Show matched NGOs if available */}
          {matchingResults && matchingResults.matchedNgos && matchingResults.matchedNgos.length > 0 && (
            <div className="w-full max-w-3xl mb-8">
              <h2 className="text-xl font-bold text-[#131613] dark:text-white mb-4">Nearby NGOs</h2>
              <div className="space-y-4">
                {matchingResults.matchedNgos.map((ngo) => (
                  <div key={ngo.ngo_reg_id} className="bg-white dark:bg-zinc-900 rounded-lg p-6 border border-primary/20 shadow-sm">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-lg font-bold text-[#131613] dark:text-white">{ngo.ngo_name}</h3>
                        <p className="text-sm text-[#6b806c] dark:text-[#a1b0a1]">{ngo.address}</p>
                      </div>
                      {ngo.distance && (
                        <div className="text-right">
                          <p className="text-2xl font-bold text-primary">{ngo.distance.distanceKm} km</p>
                          <p className="text-xs text-[#6b806c]">{ngo.distance.durationText} away</p>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="flex items-center gap-1 text-[#6b806c]">
                        <span className="material-symbols-outlined text-sm">schedule</span>
                        {ngo.opening_time} - {ngo.closing_time}
                      </span>
                      <span className="flex items-center gap-1 text-[#6b806c]">
                        <span className="material-symbols-outlined text-sm">phone</span>
                        {ngo.phone}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Expiry Warning */}
          {matchingResults && matchingResults.expiryInfo && matchingResults.expiryInfo.urgencyLevel === 'high' && (
            <div className="w-full max-w-3xl mb-8 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-red-600 dark:text-red-400 text-2xl">warning</span>
                <div>
                  <p className="font-bold text-red-900 dark:text-red-200">Urgent Pickup Required!</p>
                  <p className="text-sm text-red-700 dark:text-red-300">
                    Food expires in less than 1 hour. Please contact NGO immediately.
                  </p>
                </div>
              </div>
            </div>
          )}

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
