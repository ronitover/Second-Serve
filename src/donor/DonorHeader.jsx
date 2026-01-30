import { useState, useRef, useEffect } from 'react';
import '../App.css';

function DonorHeader({ onLogout, onBack }) {
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const profileDropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target)) {
        setShowProfileDropdown(false);
      }
    };
    if (showProfileDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showProfileDropdown]);

  const handleProfileClick = () => setShowProfileDropdown(!showProfileDropdown);
  const handleLogout = () => {
    setShowProfileDropdown(false);
    if (onLogout) onLogout();
  };

  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-primary/10 bg-white dark:bg-background-dark px-10 py-3 sticky top-0 z-50">
      <div className="flex items-center gap-4 text-primary">
        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            className="flex flex-col gap-0 text-left cursor-pointer hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-primary/30 rounded-lg -m-1 p-1"
            aria-label="Go back"
          >
            <div className="flex items-center gap-3">
              <div className="size-8 flex items-center justify-center bg-primary/10 rounded-lg">
                <span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
              </div>
              <h2 className="text-[#131613] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] font-display">
                SecondServe
              </h2>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-tight ml-11">Where food deserves a second chance</p>
          </button>
        ) : (
          <div className="flex flex-col gap-0">
            <div className="flex items-center gap-3">
              <div className="size-8 flex items-center justify-center bg-primary/10 rounded-lg">
                <span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
              </div>
              <h2 className="text-[#131613] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] font-display">
                SecondServe
              </h2>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-tight ml-11">Where food deserves a second chance</p>
          </div>
        )}
      </div>
      <div className="flex flex-1 justify-end gap-4 md:gap-8 items-center">
        <nav className="hidden md:flex items-center gap-9">
          {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
          <a className="text-primary text-sm font-semibold leading-normal border-b-2 border-primary" href="#">
            Dashboard
          </a>
          {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
          <a className="text-[#131613] dark:text-gray-300 text-sm font-medium leading-normal hover:text-primary transition-colors" href="#">
            NGO Partners
          </a>
        </nav>
        <div className="flex gap-2 md:gap-3">
          <button className="flex size-8 md:size-10 cursor-pointer items-center justify-center rounded-full bg-primary/10 text-primary transition-all hover:bg-primary hover:text-white">
            <span className="material-symbols-outlined text-lg md:text-xl">notifications</span>
          </button>
          <div className="relative" ref={profileDropdownRef}>
            <button
              onClick={handleProfileClick}
              className="flex size-8 md:size-10 cursor-pointer items-center justify-center rounded-full bg-primary/10 text-primary transition-all hover:bg-primary hover:text-white"
            >
              <span className="material-symbols-outlined text-lg md:text-xl">account_circle</span>
            </button>
            {showProfileDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-[#1c2a1d] rounded-lg shadow-lg border border-primary/10 py-2 z-50">
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2 text-left text-sm text-[#131613] dark:text-white hover:bg-primary/10 transition-colors flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-base">logout</span>
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default DonorHeader;
