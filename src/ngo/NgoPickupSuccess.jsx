import '../App.css';
import NgoHeader from './NgoHeader';
import NgoFooter from './NgoFooter';

function NgoPickupSuccess({ onBackToDashboard, onLogout }) {
  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen transition-colors duration-300">
      <div className="relative flex h-full min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <NgoHeader onLogout={onLogout} onBack={onBackToDashboard} />

          <main className="flex-1 flex flex-col items-center justify-center px-4 py-12 relative">
            <div className="absolute inset-0 celebration-gradient-ngo pointer-events-none" />
            <div className="layout-content-container flex flex-col max-w-[640px] w-full text-center relative z-10">
              <div className="flex justify-center mb-8">
                <div className="relative">
                  <div className="absolute inset-0 bg-ngo-blue/20 blur-3xl rounded-full scale-150 animate-pulse" />
                  <div className="size-32 bg-ngo-blue rounded-full flex items-center justify-center text-white shadow-xl shadow-ngo-blue/30 relative">
                    <span className="material-symbols-outlined text-6xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                  </div>
                </div>
              </div>
              <div className="px-4">
                <h1 className="text-[#131613] dark:text-white tracking-tight text-[40px] font-extrabold leading-tight pb-3 font-display">
                  Food delivered successfully.
                </h1>
              </div>
              <div className="px-8 mb-10">
                <p className="text-gray-600 dark:text-gray-400 text-lg font-medium leading-relaxed">
                  Thank you for making a difference. Your contribution helps reduce waste and feed those in need. Every meal shared
                  is a step toward a better world.
                </p>
              </div>
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={onBackToDashboard}
                  className="flex min-w-[180px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-8 bg-ngo-blue text-white text-base font-bold leading-normal tracking-[0.015em] shadow-lg shadow-ngo-blue/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  <span className="material-symbols-outlined mr-2">dashboard</span>
                  <span className="truncate">Back to Dashboard</span>
                </button>
              </div>
            </div>
          </main>

          <NgoFooter />
        </div>
      </div>
    </div>
  );
}

export default NgoPickupSuccess;
