import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../App.css';
import { getApiUrl } from '../config/api';
import { isValidPhone, normalizePhoneInput, PHONE_ERROR_MESSAGE, PHONE_LENGTH } from '../utils/phoneValidation';

const VOLUNTEER_COUNT_OPTIONS = [1, 2, 3, 4, 5, 6];

function NgoRegistrationStep2({ onBack, onSubmit, onGoToLogin }) {
  const navigate = useNavigate();
  const [numberOfVolunteers, setNumberOfVolunteers] = useState(1);
  const [volunteers, setVolunteers] = useState([
    { name: '', number: '' }
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const count = Math.max(1, Math.min(6, Number(numberOfVolunteers) || 1));
    setVolunteers(prev => {
      const next = [...prev];
      while (next.length < count) {
        next.push({ name: '', number: '' });
      }
      return next.slice(0, count);
    });
  }, [numberOfVolunteers]);

  const handleVolunteerChange = (index, field, value) => {
    if (field === 'number') {
      value = normalizePhoneInput(value);
    }
    setVolunteers(prev => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  };
  const isVolunteerDetailsComplete = volunteers.every(
    (v) => v.name.trim() !== '' && v.number.trim() !== '' && isValidPhone(v.number)
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isVolunteerDetailsComplete) return;
    setError('');
    setLoading(true);
    const token = localStorage.getItem('ngoToken');
    if (!token) {
      setError('Session expired. Please complete Step 1 again.');
      setLoading(false);
      return;
    }
    try {
      await axios.post(
        getApiUrl('/api/ngo/volunteers'),
        { volunteers: volunteers.map(v => ({ name: v.name, phone: v.number })) },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (onSubmit) onSubmit({ numberOfVolunteers, volunteers });
      navigate('/ngo/login');
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Failed to add volunteers';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        {/* Top Navigation Bar */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-200 dark:border-gray-800 bg-white dark:bg-background-dark px-6 md:px-10 py-3 z-10">
          <div className="flex items-center gap-4">
            {onBack ? (
              <button type="button" onClick={onBack} className="flex flex-col gap-0 text-left text-primary cursor-pointer hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-ngo-blue/30 rounded-lg -m-1 p-1" aria-label="Go back">
                <div className="flex items-center gap-3">
                  <div className="size-8 flex items-center justify-center bg-primary/10 rounded-lg">
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
                  </div>
                  <h2 className="text-[#131613] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] font-display">SecondServe</h2>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-tight ml-11">Where food deserves a second chance</p>
              </button>
            ) : (
              <div className="flex flex-col gap-0 text-primary">
                <div className="flex items-center gap-3">
                  <div className="size-8 flex items-center justify-center bg-primary/10 rounded-lg">
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
                  </div>
                  <h2 className="text-[#131613] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] font-display">SecondServe</h2>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-tight ml-11">Where food deserves a second chance</p>
              </div>
            )}
          </div>
          <div className="flex flex-1 justify-end">
            <button
              type="button"
              className="flex min-w-[84px] cursor-pointer items-center justify-center rounded-full h-10 px-4 bg-ngo-blue text-white text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-all"
              onClick={onGoToLogin}
            >
              <span className="truncate">Sign In</span>
            </button>
          </div>
        </header>
        <main className="flex-1 flex flex-col items-center py-12 px-4">
          <div className="w-full max-w-[640px] bg-white dark:bg-[#1c261d] rounded-xl shadow-sm border border-[#dee3de] dark:border-[#2a352b] p-8 md:p-12">
            {/* Progress */}
            <div className="flex flex-col gap-3 mb-8">
              <div className="flex gap-6 justify-between items-center">
                <p className="text-[#131613] dark:text-white text-base font-semibold leading-normal">Step 2 of 2</p>
                <p className="text-ngo-blue text-sm font-bold leading-normal">100% Complete</p>
              </div>
              <div className="h-2.5 w-full rounded-full bg-[#dee3de] dark:bg-[#2a352b] overflow-hidden">
                <div className="h-full rounded-full bg-ngo-blue" style={{ width: '100%' }}></div>
              </div>
            </div>
            {/* Title & description */}
            <div className="mb-8">
              <h1 className="text-[#131613] dark:text-white tracking-tight text-[32px] font-bold leading-tight pb-2">
                Volunteer Details
              </h1>
              <p className="text-[#6b806c] dark:text-[#a0b3a1] text-base font-normal leading-relaxed">
                Volunteers registered and associated with the NGO.
              </p>
            </div>
            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
              {/* Number of volunteers dropdown */}
              <div className="flex flex-col gap-2">
                <label className="text-[#131613] dark:text-white text-sm font-semibold leading-normal">
                  Number of volunteers
                </label>
                <select
                  className="form-select flex w-full rounded-full text-[#131613] dark:text-white focus:outline-0 focus:ring-2 focus:ring-ngo-blue/20 border border-[#dee3de] dark:border-[#2a352b] bg-white dark:bg-[#141e15] focus:border-ngo-blue h-14 px-6 text-base font-normal leading-normal transition-all appearance-none"
                  value={numberOfVolunteers}
                  onChange={(e) => setNumberOfVolunteers(Number(e.target.value))}
                >
                  {VOLUNTEER_COUNT_OPTIONS.map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
              {/* Volunteer fields */}
              <div className="flex flex-col gap-6">
                {volunteers.map((vol, index) => (
                  <div key={index} className="flex flex-col gap-4 p-4 rounded-xl border border-[#dee3de] dark:border-[#2a352b] bg-white dark:bg-[#1c261d]">
                    <p className="text-ngo-blue text-sm font-bold">Volunteer {index + 1}</p>
                    <div className="flex flex-col gap-2">
                      <label className="text-[#131613] dark:text-white text-sm font-semibold">Volunteer Name</label>
                      <input
                        className="form-input flex w-full rounded-full text-[#131613] dark:text-white focus:outline-0 focus:ring-2 focus:ring-ngo-blue/20 border border-[#dee3de] dark:border-[#2a352b] bg-white dark:bg-[#141e15] focus:border-ngo-blue h-12 placeholder:text-[#6b806c] dark:placeholder:text-[#4a5a4b] px-4 text-base font-normal leading-normal transition-all"
                        placeholder="Full name"
                        type="text"
                        value={vol.name}
                        onChange={(e) => handleVolunteerChange(index, 'name', e.target.value)}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[#131613] dark:text-white text-sm font-semibold">Phone Number</label>
                      <input
                        className="form-input flex w-full rounded-full text-[#131613] dark:text-white focus:outline-0 focus:ring-2 focus:ring-ngo-blue/20 border border-[#dee3de] dark:border-[#2a352b] bg-white dark:bg-[#141e15] focus:border-ngo-blue h-12 placeholder:text-[#6b806c] dark:placeholder:text-[#4a5a4b] px-4 text-base font-normal leading-normal transition-all"
                        placeholder="10-digit mobile number"
                        type="tel"
                        inputMode="numeric"
                        pattern="[0-9]{10}"
                        maxLength={PHONE_LENGTH}
                        value={vol.number}
                        onChange={(e) => handleVolunteerChange(index, 'number', e.target.value)}
                        title="10 digits only"
                      />
                      {vol.number.trim() !== '' && !isValidPhone(vol.number) && (
                        <p className="text-red-500 text-xs font-medium">{PHONE_ERROR_MESSAGE}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              {error && (
                <p className="text-red-500 text-sm font-medium">{error}</p>
              )}
              {/* Create Account & Back */}
              <div className="flex flex-col gap-4 mt-4">
                <button
                  type="submit"
                  disabled={!isVolunteerDetailsComplete || loading}
                  className={`flex w-full items-center justify-center rounded-full h-14 text-lg font-bold leading-normal tracking-[0.015em] transition-all ${
                    isVolunteerDetailsComplete && !loading
                      ? 'bg-ngo-blue text-white shadow-lg shadow-ngo-blue/20 hover:bg-ngo-blue/90 cursor-pointer'
                      : 'bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {loading ? 'Saving…' : 'Create Account'}
                </button>
                <button
                  className="flex w-full items-center justify-center rounded-full h-14 bg-transparent text-[#131613] dark:text-white text-base font-semibold leading-normal hover:bg-background-light dark:hover:bg-[#2a352b] transition-all"
                  type="button"
                  onClick={onBack}
                >
                  <span className="material-symbols-outlined mr-2">arrow_back</span>
                  Back to Step 1
                </button>
              </div>
            </form>
          </div>
        </main>
        <footer className="py-6 text-center">
          <p className="text-xs text-gray-400 dark:text-gray-600 font-display">
            © 2026 SecondServe. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default NgoRegistrationStep2;
