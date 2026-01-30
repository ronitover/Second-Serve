import { useState, useEffect } from 'react';
import '../App.css';

const VOLUNTEER_COUNT_OPTIONS = [1, 2, 3, 4, 5, 6];

function NgoRegistrationStep2({ onBack, onSubmit }) {
  const [numberOfVolunteers, setNumberOfVolunteers] = useState(1);
  const [volunteers, setVolunteers] = useState([
    { name: '', number: '' }
  ]);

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
      value = value.replace(/\D/g, '').slice(0, 10);
    }
    setVolunteers(prev => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  };

  const isValidPhone = (num) => /^\d{10}$/.test((num || '').trim());
  const isVolunteerDetailsComplete = volunteers.every(
    (v) => v.name.trim() !== '' && v.number.trim() !== '' && isValidPhone(v.number)
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isVolunteerDetailsComplete) return;
    const payload = { numberOfVolunteers, volunteers };
    console.log('Step 2 form submitted:', payload);
    if (onSubmit) {
      onSubmit(payload);
    }
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        {/* Top Navigation Bar */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#dee3de] dark:border-[#2a352b] px-10 py-3 bg-white dark:bg-[#1c261d]">
          <div className="flex items-center gap-4">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="flex items-center gap-2 text-[#131613] dark:text-gray-300 hover:text-ngo-blue transition-colors font-medium text-sm"
                aria-label="Go back"
              >
                <span className="material-symbols-outlined text-xl">arrow_back</span>
                <span>Back</span>
              </button>
            )}
            <div className="flex items-center gap-4 text-ngo-blue">
            <div className="size-6">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path clipRule="evenodd" d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z" fill="currentColor" fillRule="evenodd"></path>
              </svg>
            </div>
            <h2 className="text-[#131613] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">SecondServe</h2>
            </div>
          </div>
          <div className="flex flex-1 justify-end gap-8">
            <div className="flex items-center gap-9">
              {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
              <a className="text-[#131613] dark:text-[#a0b3a1] text-sm font-medium leading-normal hover:text-ngo-blue transition-colors" href="#">Support</a>
            </div>
            <button className="flex min-w-[84px] cursor-pointer items-center justify-center rounded-full h-10 px-4 bg-ngo-blue text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-opacity-90 transition-all">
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
                        maxLength={10}
                        value={vol.number}
                        onChange={(e) => handleVolunteerChange(index, 'number', e.target.value)}
                        title="10 digits only"
                      />
                      {vol.number.trim() !== '' && !isValidPhone(vol.number) && (
                        <p className="text-red-500 text-xs font-medium">Enter a valid 10-digit mobile number</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              {/* Create Account & Back */}
              <div className="flex flex-col gap-4 mt-4">
                <button
                  type="submit"
                  disabled={!isVolunteerDetailsComplete}
                  className={`flex w-full items-center justify-center rounded-full h-14 text-lg font-bold leading-normal tracking-[0.015em] transition-all ${
                    isVolunteerDetailsComplete
                      ? 'bg-ngo-blue text-white shadow-lg shadow-ngo-blue/20 hover:bg-ngo-blue/90 cursor-pointer'
                      : 'bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                  }`}
                >
                  Create Account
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
