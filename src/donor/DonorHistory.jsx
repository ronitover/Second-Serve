import { useState } from 'react';
import '../App.css';
import DonorHeader from './DonorHeader';
import DonorFooter from './DonorFooter';

// Placeholder history data – Indian NGOs, dates in January 2026 (yyyy/mm/dd)
const PAST_CONTRIBUTIONS = [
  { id: 1, date: '2026/01/30', ngoName: 'Akshaya Patra Foundation', foodType: 'Dal, rice, roti (meals)', quantity: '80 plates', status: 'Delivered' },
  { id: 2, date: '2026/01/27', ngoName: 'Robin Hood Army', foodType: 'Prepared meals (thali)', quantity: '45 plates', status: 'Delivered' },
  { id: 3, date: '2026/01/24', ngoName: 'Feeding India', foodType: 'Biryani, raita', quantity: '60 plates', status: 'Delivered' },
  { id: 4, date: '2026/01/20', ngoName: 'No Food Waste', foodType: 'South Indian meals', quantity: '55 plates', status: 'Delivered' },
  { id: 5, date: '2026/01/15', ngoName: 'Akshaya Patra Foundation', foodType: 'Pulao, chole, salad', quantity: '70 plates', status: 'Delivered' },
  { id: 6, date: '2026/01/10', ngoName: 'Annapurna Trust', foodType: 'Idli, sambar, chutney', quantity: '90 plates', status: 'Delivered' },
  { id: 7, date: '2026/01/05', ngoName: 'Robin Hood Army', foodType: 'Paratha, curd, pickle', quantity: '50 plates', status: 'Delivered' },
];

const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const CHART_BARS = [40, 55, 45, 70, 60, 85, 75, 90, 80, 95, 88, 100];

function DonorHistory({ onLogout, onBack }) {
  const [chartRange, setChartRange] = useState('1 Year');
  const [searchNgo, setSearchNgo] = useState('');

  const filteredContributions = PAST_CONTRIBUTIONS.filter(
    (row) => !searchNgo.trim() || row.ngoName.toLowerCase().includes(searchNgo.toLowerCase())
  );

  // Chart data: 6 Months = last 6 months (Jul–Dec), 1 Year = all 12 months
  const isSixMonths = chartRange === '6 Months';
  const chartMonths = isSixMonths ? MONTH_LABELS.slice(6, 12) : MONTH_LABELS;
  const chartValues = isSixMonths ? CHART_BARS.slice(6, 12) : CHART_BARS;

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen">
      <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <DonorHeader onLogout={onLogout} onBack={onBack} />

          <main className="flex-1 max-w-[1200px] mx-auto w-full px-4 md:px-6 py-8 md:py-10">
            <div className="mb-8 md:mb-10">
              <h1 className="text-[#131613] dark:text-white text-2xl md:text-3xl font-bold leading-tight tracking-tight">
                Your Impact Journey
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mt-2 font-medium">
                Tracking your contribution to a zero-hunger world since January 2026.
              </p>
            </div>

            {/* Stats cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 md:mb-10">
              <div className="bg-white dark:bg-[#1c2a1d] p-6 md:p-8 rounded-xl shadow-sm border border-primary/10 flex items-center gap-4 md:gap-6">
                <div className="size-12 md:size-14 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-2xl md:text-3xl">restaurant</span>
                </div>
                <div>
                  <p className="text-gray-500 dark:text-gray-400 text-xs md:text-sm font-medium uppercase tracking-wider">Total Meals Shared</p>
                  <p className="text-[#131613] dark:text-white text-2xl md:text-3xl font-bold mt-1">12,482</p>
                </div>
              </div>
              <div className="bg-white dark:bg-[#1c2a1d] p-6 md:p-8 rounded-xl shadow-sm border border-primary/10 flex items-center gap-4 md:gap-6">
                <div className="size-12 md:size-14 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-2xl md:text-3xl">co2</span>
                </div>
                <div>
                  <p className="text-gray-500 dark:text-gray-400 text-xs md:text-sm font-medium uppercase tracking-wider">CO2 Saved (kg)</p>
                  <p className="text-[#131613] dark:text-white text-2xl md:text-3xl font-bold mt-1">4,215</p>
                </div>
              </div>
              <div className="bg-white dark:bg-[#1c2a1d] p-6 md:p-8 rounded-xl shadow-sm border border-primary/10 flex items-center gap-4 md:gap-6">
                <div className="size-12 md:size-14 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-2xl md:text-3xl">groups</span>
                </div>
                <div>
                  <p className="text-gray-500 dark:text-gray-400 text-xs md:text-sm font-medium uppercase tracking-wider">People Fed</p>
                  <p className="text-[#131613] dark:text-white text-2xl md:text-3xl font-bold mt-1">3,120</p>
                </div>
              </div>
            </div>

            {/* Monthly Contributions chart */}
            <div className="bg-white dark:bg-[#1c2a1d] rounded-xl md:rounded-2xl shadow-sm border border-primary/10 p-6 md:p-8 mb-8 md:mb-10">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6 md:mb-8">
                <div>
                  <h3 className="text-[#131613] dark:text-white text-lg md:text-xl font-bold">Monthly Contributions</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">Volume of food donated (plates)</p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setChartRange('6 Months')}
                    className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-colors ${chartRange === '6 Months' ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
                  >
                    6 Months
                  </button>
                  <button
                    type="button"
                    onClick={() => setChartRange('1 Year')}
                    className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-colors ${chartRange === '1 Year' ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
                  >
                    1 Year
                  </button>
                </div>
              </div>
              <div className="relative h-48 md:h-64 w-full">
                <div className="absolute inset-0 flex items-end justify-between gap-0.5 md:gap-1 px-0 md:px-2 pb-8">
                  {chartValues.map((pct, i) => (
                    <div
                      key={`${chartRange}-${i}`}
                      className="flex-1 min-w-0 bg-primary/20 hover:bg-primary/30 rounded-t transition-colors relative group"
                      style={{ height: `${pct}%` }}
                      title={`${pct} plates`}
                    >
                      <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-gray-800 dark:bg-gray-700 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                        {pct} plates
                      </span>
                    </div>
                  ))}
                </div>
                <svg className="absolute inset-0 h-full w-full pointer-events-none" preserveAspectRatio="none" viewBox="0 0 1000 100" aria-hidden>
                  <path
                    d={isSixMonths ? 'M0,70 Q166,50 333,60 T666,35 T1000,15' : 'M0,80 Q83,60 166,70 T332,40 T498,60 T664,30 T830,45 T1000,10'}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    vectorEffect="non-scaling-stroke"
                    className="text-primary"
                  />
                </svg>
                <div className="absolute bottom-0 w-full flex justify-between text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-tighter pt-4">
                  {chartMonths.map((m) => (
                    <span key={m}>{m}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Past Contributions table */}
            <div className="bg-white dark:bg-[#1c2a1d] rounded-xl md:rounded-2xl shadow-sm border border-primary/10 overflow-hidden">
              <div className="p-4 md:p-8 border-b border-primary/10 dark:border-gray-700 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                <h3 className="text-[#131613] dark:text-white text-lg md:text-xl font-bold">Past Contributions</h3>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl pointer-events-none">search</span>
                    <input
                      type="text"
                      value={searchNgo}
                      onChange={(e) => setSearchNgo(e.target.value)}
                      placeholder="Search NGO..."
                      className="pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-[#131613] dark:text-white focus:ring-2 focus:ring-primary/20 w-full sm:w-64"
                    />
                  </div>
                  <button
                    type="button"
                    className="flex items-center justify-center gap-2 px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-semibold text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <span className="material-symbols-outlined text-lg">filter_list</span>
                    Filter
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-primary/5 dark:bg-gray-800/50">
                      <th className="px-4 md:px-8 py-3 md:py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Date</th>
                      <th className="px-4 md:px-8 py-3 md:py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">NGO Name</th>
                      <th className="px-4 md:px-8 py-3 md:py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Food Type</th>
                      <th className="px-4 md:px-8 py-3 md:py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Quantity (plates)</th>
                      <th className="px-4 md:px-8 py-3 md:py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                    {filteredContributions.map((row) => (
                      <tr key={row.id} className="hover:bg-primary/5 dark:hover:bg-gray-800/30 transition-colors">
                        <td className="px-4 md:px-8 py-4 md:py-5 text-sm font-medium text-gray-600 dark:text-gray-400">{row.date}</td>
                        <td className="px-4 md:px-8 py-4 md:py-5 text-sm font-bold text-[#131613] dark:text-white">{row.ngoName}</td>
                        <td className="px-4 md:px-8 py-4 md:py-5 text-sm text-gray-600 dark:text-gray-400">{row.foodType}</td>
                        <td className="px-4 md:px-8 py-4 md:py-5 text-sm font-bold text-right text-[#131613] dark:text-white">{row.quantity}</td>
                        <td className="px-4 md:px-8 py-4 md:py-5 text-center">
                          <span className="inline-block px-2.5 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-[10px] font-bold uppercase">
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="p-4 md:p-6 bg-gray-50/50 dark:bg-gray-800/30 flex justify-center">
                <button type="button" className="text-sm font-bold text-primary hover:underline">
                  View All Historical Data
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

export default DonorHistory;
