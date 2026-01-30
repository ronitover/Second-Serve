import { useState } from 'react';
import '../App.css';

function NgoLogin({ onBack, onSignUp, onLoginSuccess }) {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login form submitted:', formData);
    // In a real app, you'd validate credentials here.
    if (onLoginSuccess) {
      onLoginSuccess();
    }
  };

  const handleSignUp = () => {
    if (onSignUp) {
      onSignUp();
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col">
      {/* Top Navigation Bar */}
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-200 dark:border-gray-800 bg-white dark:bg-background-dark px-6 md:px-10 py-3 z-10">
        <div className="flex items-center gap-4">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="flex items-center gap-2 text-[#131613] dark:text-white hover:text-ngo-blue transition-colors font-medium text-sm"
              aria-label="Go back"
            >
              <span className="material-symbols-outlined text-xl">arrow_back</span>
              <span>Back</span>
            </button>
          )}
          <div className="flex items-center gap-3 text-primary">
            <div className="size-8 flex items-center justify-center bg-primary/10 rounded-lg">
              <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
            </div>
            <h2 className="text-[#131613] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] font-display">SecondServe</h2>
          </div>
        </div>
        <div className="flex flex-1 justify-end gap-8">
          <div className="flex items-center gap-9">
            {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
            <a className="text-[#131613] dark:text-white/80 text-sm font-medium leading-normal hover:text-ngo-blue transition-colors" href="#">How it works</a>
            {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
            <a className="text-[#131613] dark:text-white/80 text-sm font-medium leading-normal hover:text-ngo-blue transition-colors" href="#">About Us</a>
          </div>
          <button 
            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-4 bg-ngo-blue text-white text-sm font-bold leading-normal tracking-[0.015em]"
            onClick={handleSignUp}
          >
            <span className="truncate">Sign Up</span>
          </button>
        </div>
      </header>
      <main className="flex-1 flex items-center justify-center p-6 md:p-12">
        <div className="max-w-[1200px] w-full bg-white dark:bg-zinc-900 rounded-lg overflow-hidden flex shadow-xl border border-[#dee3de] dark:border-white/5">
          {/* Left Side: Login Form */}
          <div className="w-full lg:w-1/2 p-8 md:p-16 flex flex-col justify-center">
            <div className="mb-8">
              <h1 className="text-[#131613] dark:text-white tracking-light text-[32px] font-bold leading-tight pb-2">Welcome back, NGO</h1>
              <p className="text-[#6b806c] dark:text-white/60 text-base font-normal leading-normal">Sign in to manage your food donations and track your impact.</p>
            </div>
            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* Email Field */}
              <div className="flex flex-col gap-2">
                <label className="text-[#131613] dark:text-white/90 text-sm font-semibold leading-normal">Email Address</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#6b806c]">mail</span>
                  <input 
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-full text-[#131613] dark:text-white focus:outline-0 focus:ring-0 border border-[#dee3de] dark:border-white/10 bg-white dark:bg-white/5 focus:border-ngo-blue h-14 placeholder:text-[#6b806c] pl-12 pr-4 text-base font-normal leading-normal" 
                    placeholder="hr@serudsindia.com" 
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              {/* Password Field */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <label className="text-[#131613] dark:text-white/90 text-sm font-semibold leading-normal">Password</label>
                  {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
                  <a className="text-ngo-blue text-xs font-bold hover:underline" href="#">Forgot password?</a>
                </div>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#6b806c]">lock</span>
                  <input 
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-full text-[#131613] dark:text-white focus:outline-0 focus:ring-0 border border-[#dee3de] dark:border-white/10 bg-white dark:bg-white/5 focus:border-ngo-blue h-14 placeholder:text-[#6b806c] pl-12 pr-12 text-base font-normal leading-normal" 
                    placeholder="••••••••" 
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                  />
                  <button 
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6b806c] hover:text-ngo-blue"
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <span className="material-symbols-outlined">{showPassword ? 'visibility_off' : 'visibility'}</span>
                  </button>
                </div>
              </div>
              {/* Remember Me */}
              <div className="flex items-center gap-2 px-1">
                <input 
                  className="rounded text-ngo-blue focus:ring-ngo-blue h-4 w-4 border-[#dee3de] dark:bg-white/5" 
                  id="remember" 
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleInputChange}
                />
                <label className="text-sm text-[#6b806c] dark:text-white/60" htmlFor="remember">Keep me signed in</label>
              </div>
              {/* Login Button */}
              <button 
                className="w-full flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-5 bg-ngo-blue text-white text-base font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity" 
                type="submit"
              >
                <span className="truncate">Login to Dashboard</span>
              </button>
            </form>
            {/* Signup Prompt */}
            <div className="mt-10 text-center">
              <p className="text-[#6b806c] dark:text-white/60 text-sm">
                Don't have an NGO account? 
                <button 
                  className="text-ngo-blue font-bold hover:underline ml-1 bg-transparent border-none p-0 cursor-pointer"
                  onClick={handleSignUp}
                >
                  Join the network
                </button>
              </p>
            </div>
          </div>
          {/* Right Side: Illustration / Visual */}
          <div className="hidden lg:block lg:w-1/2 relative bg-ngo-blue/10 overflow-hidden">
            <div 
              className="absolute inset-0 z-0 bg-cover bg-center opacity-90" 
              data-alt="Illustration of helping hands sharing a bowl of fresh vegetables" 
              style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDyT4dIyoh5zSrGbipAhyyMZPpif-t-iJOl4wB7VFNWSP4Jvz6uoeiCdlBIVF3SzcgMykw_plmq5y1Z60ERfDUy9E5wQJ1o5FHya5tIWevgdduRjLFGQ-OgBvt9gHKvi3I6HBwAay_D89VfFvIVkzITiVLkgDqPYaIKuzjO8tPPD1Ywhbv-F1gkNu55458JS9jMil1nd9IqTn9d00HYTYgVDgLHhHUTN0DbOjmD9KN1z2_1xgLYgcoN5xG-XCbR9-wDvBdz1jg4z77J")'}}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-ngo-blue/80 to-transparent z-10"></div>
            <div className="relative z-20 h-full flex flex-col justify-end p-16 text-white">
              <h2 className="text-4xl font-bold mb-4">Make a difference with every surplus meal.</h2>
              <p className="text-lg text-white/90">Join 500+ local businesses connecting surplus food to neighbors in need.</p>
              <div className="mt-8 flex gap-6">
                <div className="flex flex-col">
                  <span className="text-2xl font-bold">1.2M</span>
                  <span className="text-sm text-white/70 uppercase tracking-widest">Meals Saved</span>
                </div>
                <div className="w-px h-10 bg-white/20"></div>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold">850+</span>
                  <span className="text-sm text-white/70 uppercase tracking-widest">Active NGOs</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Footer */}
      <footer className="p-8 text-center text-[#6b806c] dark:text-white/40 text-xs">
        <p>© 2026 SecondServe Redistribution Platform. All rights reserved.</p>
        <div className="flex justify-center gap-4 mt-2">
          {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
          <a className="hover:text-ngo-blue" href="#">Privacy Policy</a>
          {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
          <a className="hover:text-ngo-blue" href="#">Terms of Service</a>
          {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
          <a className="hover:text-ngo-blue" href="#">Support</a>
        </div>
      </footer>
    </div>
  );
}

export default NgoLogin;
