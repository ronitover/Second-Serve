import '../App.css';

function NgoAuth({ onBack, onCreateAccount, onLogin }) {
  const handleCreateAccount = () => {
    if (onCreateAccount) {
      onCreateAccount();
    }
  };

  const handleLogin = () => {
    if (onLogin) {
      onLogin();
    }
  };

  const handleChangeRole = () => {
    if (onBack) {
      onBack();
    }
  };

  return (
    <div className="relative flex h-screen w-full flex-col group/design-root overflow-x-hidden">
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
      </header>
      {/* Main Content Area */}
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-12">
        <div className="layout-content-container flex flex-col w-full max-w-[440px] bg-white dark:bg-gray-900 shadow-xl rounded-xl p-8 border border-gray-100 dark:border-gray-800">
          {/* Icon/Branding */}
          <div className="flex justify-center mb-6">
            <div className="size-16 flex items-center justify-center bg-ngo-blue rounded-full text-white shadow-lg shadow-ngo-blue/20">
              <span className="material-symbols-outlined text-3xl">volunteer_activism</span>
            </div>
          </div>
          {/* Headline */}
          <h1 className="text-[#131613] dark:text-white tracking-tight text-[32px] font-bold leading-tight text-center pb-2 font-display">
            Continue as NGO
          </h1>
          {/* Body Text */}
          <p className="text-gray-600 dark:text-gray-400 text-base font-normal leading-relaxed pb-8 text-center font-display">
            Join the mission to reduce food waste and support local communities. Connect directly with food donors in your area.
          </p>
          {/* Button Group */}
          <div className="flex flex-col gap-4 w-full">
            <button 
              className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-5 bg-ngo-blue text-white text-lg font-bold leading-normal tracking-[0.015em] w-full hover:bg-ngo-blue/90 transition-all shadow-md active:scale-[0.98]"
              onClick={handleCreateAccount}
            >
              <span className="truncate">Create Account</span>
            </button>
            <button 
              className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-5 bg-white dark:bg-transparent border-2 border-ngo-blue text-ngo-blue text-lg font-bold leading-normal tracking-[0.015em] w-full hover:bg-ngo-blue/5 transition-all active:scale-[0.98]"
              onClick={handleLogin}
            >
              <span className="truncate">Login</span>
            </button>
          </div>
          {/* Role Switcher / Meta Text */}
          <div className="pt-8 text-center">
            <p className="text-gray-500 dark:text-gray-400 text-sm font-normal">
              Not an NGO? 
              <button 
                className="text-ngo-blue font-semibold hover:underline decoration-ngo-blue underline-offset-4 ml-1 cursor-pointer bg-transparent border-none p-0"
                onClick={handleChangeRole}
              >
                Change role
              </button>
            </p>
          </div>
        </div>
      </main>
      {/* Page Footer Decorative */}
      <footer className="py-6 text-center">
        <p className="text-xs text-gray-400 dark:text-gray-600 font-display">
          © 2026 SecondServe. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default NgoAuth;
