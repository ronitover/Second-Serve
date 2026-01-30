import { useState } from 'react';
import axios from 'axios';
import '../App.css';
import { isValidPhone, normalizePhoneInput, PHONE_ERROR_MESSAGE, PHONE_LENGTH } from '../utils/phoneValidation';
import { getApiUrl } from '../config/api';

function DonorRegistration({ onBack, onNext, onGoToLogin }) {
  const [formData, setFormData] = useState({
    businessName: '',
    phone: '',
    email: '',
    password: '',
    address: '',
    closingTime: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [phoneError, setPhoneError] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      setFormData(prev => ({ ...prev, [name]: normalizePhoneInput(value) }));
      setPhoneError('');
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValidPhone(formData.phone)) {
      setPhoneError(PHONE_ERROR_MESSAGE);
      return;
    }
    setPhoneError('');
    setError('');
    setLoading(true);

    try {
      // Register donor and get JWT token
      const payload = {
        name: formData.businessName,
        phno: formData.phone,
        email: formData.email,
        pass: formData.password,
        add: formData.address,
        closeat: formData.closingTime
      };

      const response = await axios.post(getApiUrl('/api/donor/register'), payload);
      
      if (response.data.success && response.data.token) {
        // Store JWT token in localStorage
        localStorage.setItem('donorToken', response.data.token);
        
        console.log('Step 1 completed successfully:', response.data);
        
        // Move to Step 2
        if (onNext) {
          onNext(formData);
        }
      } else {
        setError('Registration failed. Please try again.');
      }
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Registration failed';
      setError(msg);
      console.error('Registration error:', err);
    } finally {
      setLoading(false);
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
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-200 dark:border-gray-800 bg-white dark:bg-background-dark px-6 md:px-10 py-3 z-10">
          <div className="flex items-center gap-4">
            {onBack ? (
              <button type="button" onClick={onBack} className="flex flex-col gap-0 text-left text-primary cursor-pointer hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-primary/30 rounded-lg -m-1 p-1" aria-label="Go back">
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
              className="flex min-w-[84px] cursor-pointer items-center justify-center rounded-full h-10 px-4 bg-primary text-white text-sm font-bold transition-all hover:opacity-90"
              onClick={onGoToLogin}
            >
              Log In
            </button>
          </div>
        </header>
        <main className="flex flex-1 flex-col items-center justify-center py-12 px-4">
          <div className="w-full max-w-[600px] bg-white dark:bg-zinc-900 shadow-xl rounded-lg p-8 border border-slate-100 dark:border-slate-800">
            {/* Progress Section */}
            <div className="flex flex-col gap-3 mb-8">
              <div className="flex gap-6 justify-between items-end">
                <h1 className="text-zinc-900 dark:text-white text-3xl font-black leading-tight tracking-tight">Donor Registration</h1>
                <p className="text-primary text-sm font-bold">Step 1 of 2</p>
              </div>
              <div className="flex justify-between items-center mb-1">
                <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium uppercase tracking-wider">Business Details</p>
                <p className="text-zinc-900 dark:text-white text-sm font-bold">50%</p>
              </div>
              <div className="rounded-full bg-slate-100 dark:bg-zinc-800 h-2.5 overflow-hidden">
                <div className="h-full rounded-full bg-primary" style={{width: '50%'}}></div>
              </div>
            </div>
            <p className="text-zinc-600 dark:text-zinc-400 text-base mb-8">Connect with local NGOs to redistribute surplus food. Start by telling us about your business.</p>
            {/* Form Section */}
            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
              {/* Business Name */}
              <div className="flex flex-col gap-2">
                <label className="text-zinc-900 dark:text-white text-sm font-bold">Business Name</label>
                <div className="relative flex items-center">
                  <span className="material-symbols-outlined absolute left-4">apartment</span>
                  <input 
                    className="flex w-full rounded-xl border-2 border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white pl-12 pr-4 py-3.5 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-zinc-400" 
                    placeholder="e.g. Souza Caterers" 
                    type="text"
                    name="businessName"
                    value={formData.businessName}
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
                      className={`flex w-full rounded-xl border-2 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white pl-12 pr-4 py-3.5 focus:ring-1 outline-none transition-all placeholder:text-zinc-400 ${phoneError ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-slate-200 dark:border-zinc-700 focus:border-primary focus:ring-primary'}`}
                      placeholder="10-digit mobile number" 
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]{10}"
                      maxLength={PHONE_LENGTH}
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
                  <label className="text-zinc-900 dark:text-white text-sm font-bold">Business Email</label>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined absolute left-4">mail</span>
                    <input 
                      className="flex w-full rounded-xl border-2 border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white pl-12 pr-4 py-3.5 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-zinc-400" 
                      placeholder="manager@souza.com" 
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
                    className="flex w-full rounded-xl border-2 border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white pl-12 pr-12 py-3.5 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-zinc-400" 
                    placeholder="••••••••" 
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                  />
                  <span 
                    className="material-symbols-outlined absolute right-4 cursor-pointer hover:text-primary transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </div>
              </div>
              {/* Address */}
              <div className="flex flex-col gap-2">
                <label className="text-zinc-900 dark:text-white text-sm font-bold">Business Address</label>
                <div className="relative flex items-center">
                  <span className="material-symbols-outlined absolute left-4">location_on</span>
                  <input 
                    className="flex w-full rounded-xl border-2 border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white pl-12 pr-4 py-3.5 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-zinc-400" 
                    placeholder="Tiger Circle, Manipal, Udupi" 
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              {/* Daily Closing Time */}
              <div className="flex flex-col gap-2">
                <label className="text-zinc-900 dark:text-white text-sm font-bold">Daily Closing Time</label>
                <div className="relative flex items-center">
                  <span className="material-symbols-outlined absolute left-4">schedule</span>
                  <input 
                    className="flex w-full rounded-xl border-2 border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white pl-12 pr-4 py-3.5 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" 
                    type="time"
                    name="closingTime"
                    value={formData.closingTime}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs italic mt-1">We use this to coordinate timely pick-ups.</p>
              </div>
              {error && (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                  <p className="text-red-600 dark:text-red-400 text-sm font-medium">{error}</p>
                </div>
              )}
              {/* Action Button */}
              <div className="pt-6">
                <button 
                  className="w-full flex items-center justify-center gap-2 rounded-full h-14 bg-primary text-white text-lg font-bold transition-all hover:bg-primary/90 hover:shadow-lg active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed" 
                  type="submit"
                  disabled={loading}
                >
                  {loading ? 'Registering...' : 'Next Step'}
                  {!loading && <span className="material-symbols-outlined !text-white">arrow_forward</span>}
                </button>
              </div>
              {/* Login Link */}
              <div className="text-center pt-4">
                <p className="text-zinc-500 dark:text-zinc-400 text-sm">
                  Already have an account? 
                  <button 
                    type="button"
                    className="text-primary font-bold hover:underline ml-1 bg-transparent border-none p-0 cursor-pointer"
                    onClick={handleLogin}
                  >
                    Log in
                  </button>
                </p>
              </div>
            </form>
          </div>
          {/* Subtle Decorative Background (Visual interest) */}
          <div className="fixed -bottom-24 -right-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10"></div>
          <div className="fixed -top-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10"></div>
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

export default DonorRegistration;
