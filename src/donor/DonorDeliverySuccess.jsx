import '../App.css';
import DonorHeader from './DonorHeader';
import DonorFooter from './DonorFooter';

function DonorDeliverySuccess({ onBackToDashboard, onLogout }) {
  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen transition-colors duration-300">
      <div className="relative flex h-full min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <DonorHeader onLogout={onLogout} onBack={onBackToDashboard} />

          {/* Main Content Container */}
          <main className="flex-1 flex flex-col items-center justify-center px-4 py-12 relative">
            <div className="absolute inset-0 celebration-gradient pointer-events-none" />
            <div className="layout-content-container flex flex-col max-w-[640px] w-full text-center relative z-10">
              {/* Success icon: tick mark drawn inside circle */}
              <div className="flex justify-center mb-8">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-150 animate-pulse" />
                  <div className="size-32 bg-primary rounded-full flex items-center justify-center text-white shadow-xl shadow-primary/30 relative">
                    <svg
                      className="w-16 h-16 text-white"
                      viewBox="0 0 100 100"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      <path
                        className="checkmark-draw"
                        d="M 22 52 L 42 72 L 78 28"
                        style={{ stroke: 'currentColor' }}
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="px-4">
                <h1 className="text-[#131613] dark:text-white tracking-tight text-[40px] font-extrabold leading-tight pb-3 font-display">
                  Food delivered successfully.
                </h1>
              </div>

              <div className="px-8 mb-8">
                <p className="text-gray-600 dark:text-gray-400 text-lg font-medium leading-relaxed">
                  Thank you for making a difference. Your contribution helps reduce waste and feed those in need. Every plate shared is a step toward a better world.
                </p>
              </div>

              {/* Impact: plates only, no carbon */}
              <div className="mx-auto mb-10 bg-white dark:bg-background-dark/50 border border-primary/10 rounded-2xl p-6 flex items-center justify-center shadow-sm">
                <div className="flex flex-col items-center">
                  <span className="text-primary font-extrabold text-2xl">42</span>
                  <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Plates Shared</span>
                </div>
              </div>

              {/* Single CTA: Return to Dashboard */}
              <div className="flex justify-center">
                <button
                  type="button"
                  className="flex min-w-[200px] cursor-pointer items-center justify-center rounded-full h-14 px-8 bg-primary text-white text-base font-bold tracking-[0.015em] shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                  onClick={onBackToDashboard}
                >
                  <span className="material-symbols-outlined mr-2">dashboard</span>
                  <span>Return to Dashboard</span>
                </button>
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
