import { useState } from 'react';
import '../App.css';

function NgoRegistration({ onBack, onNext, onGoToLogin }) {
  const [formData, setFormData] = useState({
    businessName: '',
    registrationId: '',
    phone: '',
    email: '',
    password: '',
    address: '',
    openingTime: '',
    closingTime: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [phoneError, setPhoneError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      const digitsOnly = value.replace(/\D/g, '').slice(0, 10);
      setFormData(prev => ({ ...prev, [name]: digitsOnly }));
      setPhoneError('');
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const isValidPhone = (phone) => /^\d{10}$/.test((phone || '').trim());

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValidPhone(formData.phone)) {
      setPhoneError('Enter a valid 10-digit mobile number');
      return;
    }
    setPhoneError('');
    console.log('Form submitted:', formData);
    if (onNext) {
      onNext(formData);
    }
  };

  const handleLogin = () => {
    if (onGoToLogin) {
      onGoToLogin();
    } else if (onBack) {
      onBack();
    }
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        {/* Navigation */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 px-10 py-3 bg-white dark:bg-zinc-900">
          <div className="flex items-center gap-4">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300 hover:text-ngo-blue transition-colors font-medium text-sm"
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
            <h2 className="text-zinc-900 dark:text-white text-lg font-bold leading-tight tracking-tight">SecondServe</h2>
            </div>
          </div>
          <div className="flex flex-1 justify-end">
            <button className="flex min-w-[84px] cursor-pointer items-center justify-center rounded-full h-10 px-4 bg-ngo-blue text-white text-sm font-bold transition-all hover:opacity-90">
              Log In
            </button>
          </div>
        </header>
        <main className="flex flex-1 flex-col items-center justify-center py-12 px-4">
          <div className="w-full max-w-[600px] bg-white dark:bg-zinc-900 shadow-xl rounded-lg p-8 border border-slate-100 dark:border-slate-800">
            {/* Progress Section */}
            <div className="flex flex-col gap-3 mb-8">
              <div className="flex gap-6 justify-between items-end">
                <h1 className="text-zinc-900 dark:text-white text-3xl font-black leading-tight tracking-tight">NGO Registration</h1>
                <p className="text-ngo-blue text-sm font-bold">Step 1 of 2</p>
              </div>
              <div className="flex justify-between items-center mb-1">
                <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium uppercase tracking-wider">Business Details</p>
                <p className="text-zinc-900 dark:text-white text-sm font-bold">50%</p>
              </div>
              <div className="rounded-full bg-slate-100 dark:bg-zinc-800 h-2.5 overflow-hidden">
                <div className="h-full rounded-full bg-ngo-blue" style={{width: '50%'}}></div>
              </div>
            </div>
            <p className="text-zinc-600 dark:text-zinc-400 text-base mb-8">Connect with local NGOs to redistribute surplus food. Start by telling us about your business.</p>
            {/* Form Section */}
            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
              {/* Business Name */}
              <div className="flex flex-col gap-2">
                <label className="text-zinc-900 dark:text-white text-sm font-bold">NGO Name</label>
                <div className="relative flex items-center">
                  <span className="material-symbols-outlined absolute left-4">apartment</span>
                  <input 
                    className="flex w-full rounded-xl border-2 border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white pl-12 pr-4 py-3.5 focus:border-ngo-blue focus:ring-1 focus:ring-ngo-blue outline-none transition-all placeholder:text-zinc-400" 
                    placeholder="e.g. Seruds India" 
                    type="text"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              {/* NGO Registration ID */}
              <div className="flex flex-col gap-2">
                <label className="text-zinc-900 dark:text-white text-sm font-bold">NGO Registration ID</label>
                <div className="relative flex items-center">
                  <span className="material-symbols-outlined absolute left-4">badge</span>
                  <input 
                    className="flex w-full rounded-xl border-2 border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white pl-12 pr-4 py-3.5 focus:border-ngo-blue focus:ring-1 focus:ring-ngo-blue outline-none transition-all placeholder:text-zinc-400" 
                    placeholder="e.g. 12A / 80G registration number" 
                    type="text"
                    name="registrationId"
                    value={formData.registrationId}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Phone – 10 digits only */}
                <div className="flex flex-col gap-2">
                  <label className="text-zinc-900 dark:text-white text-sm font-bold">Phone Number</label>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined absolute left-4">call</span>
                    <input 
                      className={`flex w-full rounded-xl border-2 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white pl-12 pr-4 py-3.5 focus:ring-1 outline-none transition-all placeholder:text-zinc-400 ${phoneError ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-slate-200 dark:border-zinc-700 focus:border-ngo-blue focus:ring-ngo-blue'}`}
                      placeholder="10-digit mobile number" 
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]{10}"
                      maxLength={10}
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      title="10 digits only"
                    />
                  </div>
                  {phoneError && <p className="text-red-500 text-xs font-medium">{phoneError}</p>}
                </div>
                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label className="text-zinc-900 dark:text-white text-sm font-bold">NGO Email</label>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined absolute left-4">mail</span>
                    <input 
                      className="flex w-full rounded-xl border-2 border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white pl-12 pr-4 py-3.5 focus:border-ngo-blue focus:ring-1 focus:ring-ngo-blue outline-none transition-all placeholder:text-zinc-400" 
                      placeholder="hr@serudsindia.com" 
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
              </div>
              {/* Password */}
              <div className="flex flex-col gap-2">
                <label className="text-zinc-900 dark:text-white text-sm font-bold">Create Password</label>
                <div className="relative flex items-center">
                  <span className="material-symbols-outlined absolute left-4">lock</span>
                  <input 
                    className="flex w-full rounded-xl border-2 border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white pl-12 pr-12 py-3.5 focus:border-ngo-blue focus:ring-1 focus:ring-ngo-blue outline-none transition-all placeholder:text-zinc-400" 
                    placeholder="••••••••" 
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                  />
                  <span 
                    className="material-symbols-outlined absolute right-4 cursor-pointer hover:text-ngo-blue transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </div>
              </div>
              {/* Address */}
              <div className="flex flex-col gap-2">
                <label className="text-zinc-900 dark:text-white text-sm font-bold">Registered Address</label>
                <div className="relative flex items-center">
                  <span className="material-symbols-outlined absolute left-4">location_on</span>
                  <input 
                    className="flex w-full rounded-xl border-2 border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white pl-12 pr-4 py-3.5 focus:border-ngo-blue focus:ring-1 focus:ring-ngo-blue outline-none transition-all placeholder:text-zinc-400" 
                    placeholder="Bandra, Mumbai, Maharashtra" 
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              {/* Timings */}
              <div className="flex flex-col gap-4">
                <p className="text-zinc-900 dark:text-white text-sm font-bold">Timings</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-zinc-900 dark:text-white text-sm font-semibold">Daily opening time</label>
                    <div className="relative flex items-center">
                      <span className="material-symbols-outlined absolute left-4 text-zinc-500">schedule</span>
                      <input 
                        className="flex w-full rounded-xl border-2 border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white pl-12 pr-4 py-3.5 focus:border-ngo-blue focus:ring-1 focus:ring-ngo-blue outline-none transition-all" 
                        type="time"
                        name="openingTime"
                        value={formData.openingTime}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-zinc-900 dark:text-white text-sm font-semibold">Daily closing time</label>
                    <div className="relative flex items-center">
                      <span className="material-symbols-outlined absolute left-4 text-zinc-500">schedule</span>
                      <input 
                        className="flex w-full rounded-xl border-2 border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white pl-12 pr-4 py-3.5 focus:border-ngo-blue focus:ring-1 focus:ring-ngo-blue outline-none transition-all" 
                        type="time"
                        name="closingTime"
                        value={formData.closingTime}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                </div>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs italic mt-1">We use this to coordinate timely pick-ups.</p>
              </div>
              {/* Action Button */}
              <div className="pt-6">
                <button 
                  className="w-full flex items-center justify-center gap-2 rounded-full h-14 bg-ngo-blue text-white text-lg font-bold transition-all hover:bg-ngo-blue/90 hover:shadow-lg active:scale-[0.98]" 
                  type="submit"
                >
                  Next Step
                  <span className="material-symbols-outlined !text-white">arrow_forward</span>
                </button>
              </div>
              {/* Login Link */}
              <div className="text-center pt-4">
                <p className="text-zinc-500 dark:text-zinc-400 text-sm">
                  Already have an account? 
                  <button 
                    type="button"
                    className="text-ngo-blue font-bold hover:underline ml-1 bg-transparent border-none p-0 cursor-pointer"
                    onClick={handleLogin}
                  >
                    Log in
                  </button>
                </p>
              </div>
            </form>
          </div>
          {/* Subtle Decorative Background (Visual interest) */}
          <div className="fixed -bottom-24 -right-24 w-96 h-96 bg-ngo-blue/5 rounded-full blur-3xl -z-10"></div>
          <div className="fixed -top-24 -left-24 w-96 h-96 bg-ngo-blue/5 rounded-full blur-3xl -z-10"></div>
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

export default NgoRegistration;
