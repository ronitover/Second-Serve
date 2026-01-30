import '../App.css';
import DonorHeader from './DonorHeader';
import DonorFooter from './DonorFooter';

function DonorDeliverySuccess({ onBack, onDonateAgain, onViewHistory, onLogout }) {
  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen transition-colors duration-300">
      <div className="relative flex h-full min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <DonorHeader onLogout={onLogout} onBack={onBack} />

          {/* Main Content Container */}
          <main className="flex-1 flex flex-col items-center justify-center px-4 py-12 relative">
            {/* Decorative background elements */}
            <div className="absolute inset-0 celebration-gradient pointer-events-none"></div>
            <div className="layout-content-container flex flex-col max-w-[640px] w-full text-center relative z-10">
              {/* Success Animation Placeholder */}
              <div className="flex justify-center mb-8">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-150 animate-pulse"></div>
                  <div className="size-32 bg-primary rounded-full flex items-center justify-center text-white shadow-xl shadow-primary/30 relative">
                    <span className="material-symbols-outlined text-6xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                      favorite
                    </span>
                  </div>
                </div>
              </div>

              {/* Headline Text */}
              <div className="px-4">
                <h1 className="text-[#131613] dark:text-white tracking-tight text-[40px] font-extrabold leading-tight pb-3 font-display">
                  Food delivered successfully.
                </h1>
              </div>

              {/* Body Text */}
              <div className="px-8 mb-8">
                <p className="text-gray-600 dark:text-gray-400 text-lg font-medium leading-relaxed">
                  Thank you for making a difference. Your contribution helps reduce waste and feed those in need. Every meal shared
                  is a step toward a better world.
                </p>
              </div>

              {/* Impact Badge */}
              <div className="mx-auto mb-10 bg-white dark:bg-background-dark/50 border border-primary/10 rounded-2xl p-6 flex items-center gap-6 shadow-sm">
                <div className="flex flex-col items-center border-r border-primary/10 pr-6">
                  <span className="text-primary font-extrabold text-2xl">42</span>
                  <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Meals Saved</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-primary font-extrabold text-2xl">~18 plates</span>
                  <span className="text-xs font-bold uppercase tracking-widest text-gray-400">CO2 Reduced</span>
                </div>
              </div>

              {/* Button Group */}
              <div className="flex justify-center">
                <div className="flex flex-col sm:flex-row flex-1 gap-4 px-4 py-3 max-w-[480px] justify-center w-full">
                  <button
                    className="flex min-w-[180px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-8 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                    onClick={onDonateAgain}
                  >
                    <span className="material-symbols-outlined mr-2">volunteer_activism</span>
                    <span className="truncate">Donate Again</span>
                  </button>
                  <button
                    className="flex min-w-[180px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-8 bg-white dark:bg-transparent border-2 border-primary/20 dark:border-primary/40 text-[#131613] dark:text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/5 transition-all"
                    onClick={onViewHistory}
                  >
                    <span className="material-symbols-outlined mr-2">history</span>
                    <span className="truncate">View History</span>
                  </button>
                </div>
              </div>

              {/* Secondary Visual Content */}
              <div className="mt-16 w-full max-w-[500px] mx-auto opacity-90">
                <div className="flex w-full grow bg-white/50 dark:bg-white/5 @container p-4 rounded-3xl shadow-sm overflow-hidden">
                  <div className="w-full gap-2 overflow-hidden bg-transparent aspect-[16/9] rounded-2xl flex">
                    <div
                      className="w-full bg-center bg-no-repeat bg-cover aspect-auto rounded-none flex-1 transition-transform hover:scale-105 duration-700"
                      data-alt="Happy community receiving food donation"
                      style={{
                        backgroundImage:
                          'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDflT2-k9TOAVKHBsU2tlD3q4rCt9BtEUx5TTVvnwMpvCIzNJteLrh6ABeRtNDS7fPrMMilV8GLy0pRjqgJgSpkcipJEIPPkZbof3DKhRZmtdCKUeAPCosU1raUnCjCjwTo1yjy54VwmtsBRRcObTN4RP2Szs9EL_Xoxkz3gHKC3oBnVdEuSRK4cd4X4QtwlUfpThTni1r21qcsnKDt4eaxbZa6uFtyzeKaf6Ky9XgEKCQnbsMSRq39XFshZ0zH0tNfxxYLACWEHdei")',
                      }}
                    ></div>
                  </div>
                </div>
                <p className="text-xs text-gray-400 mt-4 font-medium uppercase tracking-widest">Global Impact Community</p>
              </div>
            </div>
          </main>

          <DonorFooter />
        </div>
      </div>
    </div>
  );
}

export default DonorDeliverySuccess;
