import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

function NgoHeader({ onLogout, onLogoClick, onBack, hideDashboardLink, notifications = [], onNotificationClick }) {
  const navigate = useNavigate();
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

  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-ngo-blue/10 bg-white dark:bg-background-dark px-10 py-3 sticky top-0 z-50">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => { if (onBack) onBack(); else onLogoClick?.(); }}
          className="flex flex-col gap-0 items-start text-left cursor-pointer hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-ngo-blue/30 rounded-lg -m-1 p-1"
          aria-label={onBack ? 'Go back' : 'SecondServe – show notification'}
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
      </div>
      <div className="flex flex-1 justify-end gap-4 md:gap-8 items-center">
        {!hideDashboardLink && (
          <nav className="hidden md:flex items-center gap-9">
            <button
              type="button"
              onClick={() => navigate('/ngo/dashboard')}
              className="text-ngo-blue text-sm font-semibold leading-normal border-b-2 border-ngo-blue bg-transparent cursor-pointer hover:opacity-90"
            >
              Dashboard
            </button>
          </nav>
        )}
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
              <div className="absolute right-0 mt-2 w-[320px] sm:w-[360px] bg-white dark:bg-[#1c2a1d] rounded-2xl shadow-xl border border-ngo-blue/10 z-50 overflow-hidden">
                <div className="px-4 py-3.5 border-b border-ngo-blue/10 bg-ngo-blue/5">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-ngo-blue text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>notifications</span>
                    <h3 className="text-sm font-bold text-[#131613] dark:text-white">Notifications</h3>
                  </div>
                </div>
                <div className="max-h-80 overflow-y-auto p-2">
                  {notifications.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-10 px-4 text-center">
                      <span className="material-symbols-outlined text-4xl text-gray-300 dark:text-gray-600 mb-2">notifications_off</span>
                      <p className="text-sm text-gray-500 dark:text-gray-400">No new notifications</p>
                      <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">We&apos;ll notify you when something happens</p>
                    </div>
                  ) : (
                    <ul className="space-y-1">
                      {notifications.map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => {
                              if (onNotificationClick) onNotificationClick(item);
                              setShowNotificationsDropdown(false);
                            }}
                            className="w-full flex gap-3 p-3 rounded-xl bg-ngo-blue/5 dark:bg-ngo-blue/10 border border-ngo-blue/10 hover:bg-ngo-blue/10 dark:hover:bg-ngo-blue/15 transition-colors text-left"
                          >
                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-ngo-blue/20 flex items-center justify-center">
                              <span className="material-symbols-outlined text-ngo-blue text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>{item.icon || 'notifications'}</span>
                            </div>
                            <div className="flex-1 min-w-0 overflow-hidden">
                              <p className="text-sm font-medium text-[#131613] dark:text-white leading-snug break-words">
                                {item.title ?? 'Notification'}
                              </p>
                              {item.time && (
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{item.time}</p>
                              )}
                              {item.description && (
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 leading-snug break-words">{item.description}</p>
                              )}
                            </div>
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
