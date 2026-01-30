import '../App.css';
import DonorHeader from './DonorHeader';
import DonorFooter from './DonorFooter';

function DonorDashboard({ onStartDonation, onViewHistory, onLogout }) {
  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen">
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <DonorHeader onLogout={onLogout} />

          {/* Main Content Container */}
          <main className="flex flex-1 justify-center py-8">
            <div className="layout-content-container flex flex-col max-w-[1200px] flex-1 px-4 md:px-10">
              {/* Welcome Header Section */}
              <div className="flex flex-col gap-2 pb-8">
                <h1 className="text-[#131613] dark:text-white tracking-tight text-[36px] font-extrabold leading-tight">
                  Welcome back, Grand Plaza Hotel
                </h1>
                <div className="flex items-center gap-2 text-primary font-medium italic text-lg px-1">
                  <span className="material-symbols-outlined text-primary/60">format_quote</span>
                  <p>"Your surplus can feed someone today."</p>
                </div>
              </div>

              {/* Primary Action Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-10">
                {/* Action Card 1: Donate Food */}
                <div
                  className="group relative flex flex-col gap-6 p-8 bg-white dark:bg-[#1c2a1d] rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-primary/10 hover:border-primary/40 hover:shadow-lg transition-all cursor-pointer"
                  onClick={onStartDonation}
                >
                  <div className="flex size-20 items-center justify-center rounded-2xl bg-primary text-white shadow-lg group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined !text-4xl">restaurant</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-[#131613] dark:text-white text-2xl font-bold">Donate Food</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed">
                      Ready to make a difference? Schedule a new pickup for your surplus food and we'll connect you with nearby
                      NGOs.
                    </p>
                  </div>
                  <div className="mt-4 flex items-center text-primary font-bold gap-2">
                    <span>Start Donation</span>
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </div>
                </div>

                {/* Action Card 2: Donation History */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={onViewHistory}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onViewHistory?.(); } }}
                  className="group relative flex flex-col gap-6 p-8 bg-white dark:bg-[#1c2a1d] rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-primary/10 hover:border-primary/40 hover:shadow-lg transition-all cursor-pointer"
                >
                  <div className="flex size-20 items-center justify-center rounded-2xl bg-primary/20 text-primary shadow-sm group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined !text-4xl">history_edu</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-[#131613] dark:text-white text-2xl font-bold">Donation History</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed">
                      Review your past contributions, download tax receipts, and see your real-time impact reports.
                    </p>
                  </div>
                  <div className="mt-4 flex items-center text-primary font-bold gap-2">
                    <span>View History</span>
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </div>
                </div>
              </div>

              {/* Impact Summary Header */}
              <div className="border-t border-primary/10 pt-10">
                <div className="flex justify-between items-end pb-6">
                  <div>
                    <h2 className="text-[#131613] dark:text-white text-[24px] font-bold leading-tight tracking-tight">
                      Your Impact Snapshot
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Since joining in January 2026</p>
                  </div>
                  <button className="text-primary text-sm font-bold flex items-center gap-1 hover:underline">
                    Full Report <span className="material-symbols-outlined text-sm">open_in_new</span>
                  </button>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-12">
                  <div className="bg-white dark:bg-[#1c2a1d] p-6 rounded-lg border border-primary/5 flex flex-col gap-2">
                    <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Meals Shared</p>
                    <p className="text-3xl font-extrabold text-primary">1,284</p>
                  </div>
                  <div className="bg-white dark:bg-[#1c2a1d] p-6 rounded-lg border border-primary/5 flex flex-col gap-2">
                    <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">CO2 Saved (kg)</p>
                    <p className="text-3xl font-extrabold text-[#131613] dark:text-white">452</p>
                  </div>
                  <div className="bg-white dark:bg-[#1c2a1d] p-6 rounded-lg border border-primary/5 flex flex-col gap-2">
                    <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">NGO Partners</p>
                    <p className="text-3xl font-extrabold text-[#131613] dark:text-white">12</p>
                  </div>
                  <div className="bg-white dark:bg-[#1c2a1d] p-6 rounded-lg border border-primary/5 flex flex-col gap-2">
                    <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Last Donation</p>
                    <p className="text-xl font-bold text-[#131613] dark:text-white mt-2">2 days ago</p>
                  </div>
                </div>
              </div>

              {/* Partner NGOs Nearby */}
              <h2 className="text-[#131613] dark:text-white text-[22px] font-bold leading-tight tracking-tight px-0 pb-6">
                Partner NGOs Nearby
              </h2>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6 pb-12">
                <div className="flex flex-col gap-3 group bg-white dark:bg-[#1c2a1d] rounded-xl p-3 border border-transparent hover:border-primary/20 transition-all">
                  <div
                    className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg"
                    data-alt="Food bank volunteers sorting donations"
                    style={{
                      backgroundImage:
                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAsuDJ5BXAfzfkxmVvX58lvH-ReMggT_5Gss_jVIsExj5Pu7phKa6yRWIuXyCJYyVXMj3CbkbF5gLDzd_HoA5-gBa73DsL-M8yzBo-XU3mVM5zzMCYdWhPMJftJBIz4-WoMmpbR_ppj_P5oMQUkX0-e5lAUVAQfeEV6FmYq_14UIv7p-srhCf7up9bbSrRjVXVxrHvVbiyA8RgRK2zdcFRFWUuUNYyGvce4PKVoj3_lq9XZ286z_nA_Li0YeFKT2IDJYoVx1s4lYLkd")',
                    }}
                  ></div>
                  <div className="px-2 pb-2">
                    <p className="text-primary text-xs font-bold uppercase tracking-wider">Active Now</p>
                    <p className="text-[#131613] dark:text-white text-lg font-bold leading-tight mt-1">
                      Downtown Community Kitchen
                    </p>
                    <p className="text-gray-600 dark:text-gray-400 text-sm font-normal leading-normal mt-1">
                      Collecting prepared meals until 9:00 PM today.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-3 group bg-white dark:bg-[#1c2a1d] rounded-xl p-3 border border-transparent hover:border-primary/20 transition-all">
                  <div
                    className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg"
                    data-alt="People receiving meals at a shelter"
                    style={{
                      backgroundImage:
                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC9FTHdjRQ-wvE87i2EzFjaAUqR98hEn0Uzyapj8_qIc2yQQPmwvaOfoY8rKoeymUvBohGtD7Ace9QK9FX27eOuTpMIszBXSqaAL0DQym09VcTEVfW3GYGtZsA4RKmu7rulU1JU5EvBZIiQR4PBa2YoThMEzQh6cGRSB1JdOhR7Xj6ULkWf6aYCDUM0OwtIYy2ujErH0bCc1C1-8NElxzOgr2anbcJsUTmivPu7yrDDil7XzYgfJ2yYKUZ64FtK2nGAfOke090zMVTh")',
                    }}
                  ></div>
                  <div className="px-2 pb-2">
                    <p className="text-primary text-xs font-bold uppercase tracking-wider">Top Partner</p>
                    <p className="text-[#131613] dark:text-white text-lg font-bold leading-tight mt-1">
                      Harbor Shelter Services
                    </p>
                    <p className="text-gray-600 dark:text-gray-400 text-sm font-normal leading-normal mt-1">
                      Specializes in fresh produce and bakery redistribution.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-3 group bg-white dark:bg-[#1c2a1d] rounded-xl p-3 border border-transparent hover:border-primary/20 transition-all">
                  <div
                    className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg"
                    data-alt="A clean kitchen pantry ready for food storage"
                    style={{
                      backgroundImage:
                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC4qe4S18yyrgOeVSH7s2Sz1Y26KqrmnSg-lZEqO5Sx6HjVhiwfCKlJilyB-4n17UPjSSokTbFeblAK_-_H5A03bBsIsC0SrRNrmhbhX9EeNOq_pOzafLyckaxsHco1MO5Ng0JmZ_TPBU3GplplnUEvgiXkKjp0pZ48GU2XhipR_Nup4jnYvtYLhGBoC0lZlAqIQMw7SBjskW8P2rJmmsyeEoi2FcOOUxTaMQAEaT6Ln-2MPGuFxHR7zde79mzmh2JH4UW6lRQRUThC")',
                    }}
                  ></div>
                  <div className="px-2 pb-2">
                    <p className="text-primary text-xs font-bold uppercase tracking-wider">Available 24/7</p>
                    <p className="text-[#131613] dark:text-white text-lg font-bold leading-tight mt-1">City Outreach Hub</p>
                    <p className="text-gray-600 dark:text-gray-400 text-sm font-normal leading-normal mt-1">
                      Accepting canned and non-perishable surplus items.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </main>

          <DonorFooter />
        </div>
      </div>
    </div>
  );
}

export default DonorDashboard;

