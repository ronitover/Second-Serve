import { useState } from 'react';
import '../App.css';

function DonorRegistrationStep2({ onBack, onSubmit }) {
  const [formData, setFormData] = useState({
    foodLicenseNumber: '',
    licenseType: '',
    expiryDate: '',
    safetyDeclaration: false
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Step 2 form submitted:', formData);
    if (onSubmit) {
      onSubmit(formData);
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
                className="flex items-center gap-2 text-[#131613] dark:text-gray-300 hover:text-primary transition-colors font-medium text-sm"
                aria-label="Go back"
              >
                <span className="material-symbols-outlined text-xl">arrow_back</span>
                <span>Back</span>
              </button>
            )}
            <div className="flex items-center gap-4 text-primary">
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
              <a className="text-[#131613] dark:text-[#a0b3a1] text-sm font-medium leading-normal hover:text-primary transition-colors" href="#">Support</a>
            </div>
            <button className="flex min-w-[84px] cursor-pointer items-center justify-center rounded-full h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-opacity-90 transition-all">
              <span className="truncate">Sign In</span>
            </button>
          </div>
        </header>
        <main className="flex-1 flex flex-col items-center py-12 px-4">
          <div className="w-full max-w-[640px] bg-white dark:bg-[#1c261d] rounded-xl shadow-sm border border-[#dee3de] dark:border-[#2a352b] p-8 md:p-12">
            {/* Progress Bar Component */}
            <div className="flex flex-col gap-3 mb-8">
              <div className="flex gap-6 justify-between items-center">
                <p className="text-[#131613] dark:text-white text-base font-semibold leading-normal">Step 2 of 3</p>
                <p className="text-primary text-sm font-bold leading-normal">66% Complete</p>
              </div>
              <div className="h-2.5 w-full rounded-full bg-[#dee3de] dark:bg-[#2a352b] overflow-hidden">
                <div className="h-full rounded-full bg-primary" style={{width: '66%'}}></div>
              </div>
              <p className="text-[#6b806c] dark:text-[#a0b3a1] text-sm font-medium leading-normal">Compliance & Verification</p>
            </div>
            {/* Headline Component */}
            <div className="text-center mb-8">
              <h1 className="text-[#131613] dark:text-white tracking-tight text-[32px] font-bold leading-tight pb-2">Legal & Compliance</h1>
              <p className="text-[#6b806c] dark:text-[#a0b3a1] text-base font-normal leading-relaxed">
                Please provide your food safety credentials to ensure a safe redistribution network for all beneficiaries.
              </p>
            </div>
            {/* Form Content */}
            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
              {/* Food License Number Field */}
              <div className="flex flex-col gap-2">
                <label className="flex flex-col w-full">
                  <div className="flex items-center justify-between pb-2">
                    <p className="text-[#131613] dark:text-white text-sm font-semibold leading-normal">Food License Number</p>
                    <span className="material-symbols-outlined text-primary text-sm cursor-help" title="Found on your official permit document">info</span>
                  </div>
                  <input 
                    className="form-input flex w-full rounded-full text-[#131613] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-[#dee3de] dark:border-[#2a352b] bg-white dark:bg-[#141e15] focus:border-primary h-14 placeholder:text-[#6b806c] dark:placeholder:text-[#4a5a4b] px-6 text-base font-normal leading-normal transition-all" 
                    placeholder="e.g. 12345678901234" 
                    type="text"
                    name="foodLicenseNumber"
                    value={formData.foodLicenseNumber}
                    onChange={handleInputChange}
                    required
                  />
                </label>
              </div>
              {/* Grid for License Type and Expiry */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* License Type Dropdown */}
                <div className="flex flex-col gap-2">
                  <label className="flex flex-col w-full">
                    <p className="text-[#131613] dark:text-white text-sm font-semibold leading-normal pb-2">License Type</p>
                    <select 
                      className="form-select flex w-full rounded-full text-[#131613] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-[#dee3de] dark:border-[#2a352b] bg-white dark:bg-[#141e15] focus:border-primary h-14 px-6 text-base font-normal leading-normal transition-all appearance-none"
                      name="licenseType"
                      value={formData.licenseType}
                      onChange={handleInputChange}
                      required
                    >
                      <option disabled value="">Select permit type</option>
                      <option value="fssai">FSSAI License</option>
                      <option value="health">Local Health Permit</option>
                      <option value="iso">ISO 22000 (FSMS)</option>
                      <option value="other">Other State License</option>
                    </select>
                  </label>
                </div>
                {/* Expiry Date Picker */}
                <div className="flex flex-col gap-2">
                  <label className="flex flex-col w-full">
                    <p className="text-[#131613] dark:text-white text-sm font-semibold leading-normal pb-2">Expiry Date</p>
                    <div className="relative">
                      <input 
                        className="form-input flex w-full rounded-full text-[#131613] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-[#dee3de] dark:border-[#2a352b] bg-white dark:bg-[#141e15] focus:border-primary h-14 px-6 text-base font-normal leading-normal transition-all" 
                        type="date"
                        name="expiryDate"
                        value={formData.expiryDate}
                        onChange={handleInputChange}
                        required
                      />
                      <span className="material-symbols-outlined absolute right-5 top-4 text-[#6b806c] pointer-events-none">calendar_month</span>
                    </div>
                  </label>
                </div>
              </div>
              {/* Self-Declaration Checkbox */}
              <div className="bg-background-light dark:bg-[#141e15] p-5 rounded-xl border border-[#dee3de] dark:border-[#2a352b] mt-2">
                <label className="flex gap-4 cursor-pointer group">
                  <div className="relative flex items-start pt-0.5">
                    <input 
                      className="size-5 rounded border-[#dee3de] text-primary focus:ring-primary focus:ring-offset-0 bg-white dark:bg-[#1c261d]" 
                      type="checkbox"
                      name="safetyDeclaration"
                      checked={formData.safetyDeclaration}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <p className="text-[#131613] dark:text-white text-sm font-semibold leading-tight group-hover:text-primary transition-colors">Safety Declaration</p>
                    <p className="text-[#6b806c] dark:text-[#a0b3a1] text-xs leading-normal">
                      I hereby declare that all food donated through this platform adheres to the national food safety and hygiene standards. I understand that maintaining these standards is critical for the welfare of beneficiaries.
                    </p>
                  </div>
                </label>
              </div>
              {/* Action Buttons */}
              <div className="flex flex-col gap-4 mt-4">
                <button 
                  className="flex w-full items-center justify-center rounded-full h-14 bg-primary text-white text-lg font-bold leading-normal tracking-[0.015em] shadow-lg shadow-primary/20 hover:bg-[#286a2b] transition-all" 
                  type="submit"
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
              {/* Trust Badge */}
              <div className="flex items-center justify-center gap-2 pt-4">
                <span className="material-symbols-outlined text-[#6b806c] text-sm">lock</span>
                <p className="text-[#6b806c] dark:text-[#a0b3a1] text-xs font-medium">Your compliance data is encrypted and securely stored.</p>
              </div>
            </form>
          </div>
        </main>
        {/* Page Footer Decorative */}
        <footer className="py-6 text-center">
          <p className="text-xs text-gray-400 dark:text-gray-600 font-display">
            © 2026 SecondServe. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default DonorRegistrationStep2;
