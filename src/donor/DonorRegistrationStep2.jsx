import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import '../App.css';
import { getApiUrl } from '../config/api';

function DonorRegistrationStep2({ onBack, onSubmit, onGoToLogin }) {
  const navigate = useNavigate();
  const location = useLocation();
  const step1 = location.state?.step1;
  const [formData, setFormData] = useState({
    foodLicenseNumber: '',
    licenseType: '',
    expiryDate: '',
    safetyDeclaration: false
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!step1) {
      navigate('/donor/register', { replace: true });
    }
  }, [step1, navigate]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Get JWT token from localStorage
    const token = localStorage.getItem('donorToken');
    if (!token) {
      setError('Session expired. Please complete Step 1 again.');
      navigate('/donor/register', { replace: true });
      return;
    }

    setError('');
    setLoading(true);
    
    try {
      // Submit license verification with JWT token
      const payload = {
        licno: formData.foodLicenseNumber,
        lictype: formData.licenseType,
        expire: formData.expiryDate
      };

      const response = await axios.post(
        getApiUrl('/api/donor/verify'),
        payload,
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );

      if (response.data.success) {
        // Clear token from localStorage (optional - keep it for auto-login)
        // localStorage.removeItem('donorToken');
        
        console.log('License verification completed:', response.data);
        
        if (onSubmit) onSubmit({ ...step1, ...formData });
        
        // Navigate to login
        navigate('/donor/login', { 
          state: { message: 'Registration complete! Please log in to continue.' }
        });
      } else {
        setError('License verification failed. Please try again.');
      }
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Verification failed';
      setError(msg);
      console.error('Verification error:', err);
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
              className="flex min-w-[84px] cursor-pointer items-center justify-center rounded-full h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-all"
              onClick={onGoToLogin}
            >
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
              {error && (
                <p className="text-red-500 text-sm font-medium">{error}</p>
              )}
              {/* Action Buttons */}
              <div className="flex flex-col gap-4 mt-4">
                <button 
                  className="flex w-full items-center justify-center rounded-full h-14 bg-primary text-white text-lg font-bold leading-normal tracking-[0.015em] shadow-lg shadow-primary/20 hover:bg-[#286a2b] transition-all disabled:opacity-70 disabled:cursor-not-allowed" 
                  type="submit"
                  disabled={loading}
                >
                  {loading ? 'Creating account…' : 'Create Account'}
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
