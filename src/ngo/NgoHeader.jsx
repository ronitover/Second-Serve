import { useState, useRef, useEffect } from 'react';
import '../App.css';

function NgoHeader({ onLogout, onLogoClick, onBack }) {
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showNotificationsDropdown, setShowNotificationsDropdown] = useState(false);
  const profileDropdownRef = useRef(null);
  const notificationsDropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target)) {
        setShowProfileDropdown(false);
      }
      if (notificationsDropdownRef.current && !notificationsDropdownRef.current.contains(event.target)) {
        setShowNotificationsDropdown(false);
      }
    };
    if (showProfileDropdown || showNotificationsDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showProfileDropdown, showNotificationsDropdown]);

  const handleProfileClick = () => {
    setShowNotificationsDropdown(false);
    setShowProfileDropdown(!showProfileDropdown);
  };
  const handleNotificationsClick = () => {
    setShowProfileDropdown(false);
    setShowNotificationsDropdown(!showNotificationsDropdown);
  };
  const handleLogout = () => {
    setShowProfileDropdown(false);
    if (onLogout) onLogout();
  };

  // Placeholder: later replace with API/context notifications (e.g. donation requests)
  const notifications = [];

  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-ngo-blue/10 bg-white dark:bg-background-dark px-10 py-3 sticky top-0 z-50">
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
        <button
          type="button"
          onClick={onLogoClick}
          className="flex items-center gap-4 text-ngo-blue cursor-pointer hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-ngo-blue/30 rounded-lg"
          aria-label="SecondServe – show notification"
        >
        <div className="size-8 flex items-center justify-center bg-primary/10 rounded-lg">
          <span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
        </div>
        <h2 className="text-[#131613] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] font-display">
          SecondServe
        </h2>
        </button>
      </div>
      <div className="flex flex-1 justify-end gap-4 md:gap-8 items-center">
        <nav className="hidden md:flex items-center gap-9">
          {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
          <a className="text-ngo-blue text-sm font-semibold leading-normal border-b-2 border-ngo-blue" href="#">
            Dashboard
          </a>
          {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
          <a className="text-[#131613] dark:text-gray-300 text-sm font-medium leading-normal hover:text-ngo-blue transition-colors" href="#">
            NGO Partners
          </a>
        </nav>
        <div className="flex gap-2 md:gap-3">
          <div className="relative" ref={notificationsDropdownRef}>
            <button
              type="button"
              onClick={handleNotificationsClick}
              className="flex size-8 md:size-10 cursor-pointer items-center justify-center rounded-full bg-ngo-blue/10 text-ngo-blue transition-all hover:bg-ngo-blue hover:text-white"
              aria-label="Notifications"
              aria-expanded={showNotificationsDropdown}
            >
              <span className="material-symbols-outlined text-lg md:text-xl">notifications</span>
            </button>
            {showNotificationsDropdown && (
              <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-white dark:bg-[#1c2a1d] rounded-xl shadow-lg border border-ngo-blue/10 py-2 z-50 overflow-hidden">
                <div className="px-4 py-2 border-b border-ngo-blue/10">
                  <h3 className="text-sm font-bold text-[#131613] dark:text-white">Notifications</h3>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <p className="px-4 py-6 text-sm text-gray-500 dark:text-gray-400 text-center">
                      No new notifications
                    </p>
                  ) : (
                    <ul className="py-1">
                      {notifications.map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            className="w-full px-4 py-3 text-left text-sm text-[#131613] dark:text-white hover:bg-ngo-blue/10 transition-colors border-b border-ngo-blue/5 last:border-0"
                          >
                            {item.title ?? 'Notification'}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}
          </div>
          <div className="relative" ref={profileDropdownRef}>
            <button
              onClick={handleProfileClick}
              className="flex size-8 md:size-10 cursor-pointer items-center justify-center rounded-full bg-ngo-blue/10 text-ngo-blue transition-all hover:bg-ngo-blue hover:text-white"
            >
              <span className="material-symbols-outlined text-lg md:text-xl">account_circle</span>
            </button>
            {showProfileDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-[#1c2a1d] rounded-lg shadow-lg border border-ngo-blue/10 py-2 z-50">
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2 text-left text-sm text-[#131613] dark:text-white hover:bg-ngo-blue/10 transition-colors flex items-center gap-2"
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

export default NgoHeader;
