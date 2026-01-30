import { useState } from 'react';
import '../App.css';
import NgoHeader from './NgoHeader';
import NgoFooter from './NgoFooter';

function NgoDonate({ onBack, onSearchStart, onLogout }) {
  const [form, setForm] = useState({
    foodName: '',
    dietaryType: '',
    timeCooked: '12:00',
    expiryWindow: '',
    quantity: '',
    storage: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleRadioChange = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Time Cooked: 24h "HH:mm" ↔ 12h hour (1-12), minute, AM/PM
  const timeToParts = (t) => {
    if (!t || !/^\d{1,2}:\d{2}$/.test(t)) return { hour12: 12, minute: '00', ampm: 'AM' };
    const [h, m] = t.split(':').map(Number);
    const h24 = Math.min(23, Math.max(0, h));
    const hour12 = h24 === 0 ? 12 : h24 > 12 ? h24 - 12 : h24;
    const ampm = h24 >= 12 ? 'PM' : 'AM';
    const minNum = Math.min(59, Math.max(0, m));
    const minuteChoices = [0, 15, 30, 45];
    const closest = minuteChoices.reduce((a, b) => Math.abs(a - minNum) <= Math.abs(b - minNum) ? a : b);
    const minute = String(closest).padStart(2, '0');
    return { hour12, minute, ampm };
  };
  const partsToTime = (hour12, minute, ampm) => {
    let h24 = Number(hour12) || 12;
    if (ampm === 'AM' && h24 === 12) h24 = 0;
    if (ampm === 'PM' && h24 !== 12) h24 += 12;
    const m = String(minute).padStart(2, '0');
    return `${String(h24).padStart(2, '0')}:${m}`;
  };
  const timeParts = timeToParts(form.timeCooked);
  const MINUTE_OPTIONS = ['00', '15', '30', '45'];

  const handleTimePartChange = (part, value) => {
    let { hour12, minute, ampm } = timeToParts(form.timeCooked);
    if (part === 'hour12') hour12 = value;
    if (part === 'minute') minute = value;
    if (part === 'ampm') ampm = value;
    setForm((prev) => ({ ...prev, timeCooked: partsToTime(hour12, minute, ampm) }));
  };

  const isFormComplete =
    form.foodName &&
    form.dietaryType &&
    form.timeCooked &&
    form.expiryWindow &&
    form.quantity &&
    form.storage;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormComplete) return;
    console.log('Donation submitted:', form);
    if (onSearchStart) {
      onSearchStart(form);
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen text-[#131613] dark:text-white">
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <NgoHeader onLogout={onLogout} onBack={onBack} />

          <main className="px-4 md:px-40 flex flex-1 justify-center py-10">
            <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
              {/* PageHeading */}
              <div className="flex flex-wrap justify-between gap-3 mb-6">
                <div className="flex min-w-72 flex-col gap-2">
                  <p className="text-[#131613] dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">
                    New Food Donation
                  </p>
                  <p className="text-zinc-600 dark:text-zinc-400 text-base font-normal leading-normal">
                    Fill in the details to connect with local NGOs for rapid food redistribution.
                  </p>
                </div>
              </div>

              {/* Form Container */}
              <form
                className="bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-ngo-blue/10 overflow-hidden"
                onSubmit={handleSubmit}
              >
                {/* SectionHeader: Food Classification */}
                <h2 className="text-[#131613] dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-8 pb-3 pt-8">
                  Donation Details
                </h2>
                <div className="p-8 space-y-8">
                  {/* Row 1: Name and Type */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2">
                      <label className="flex flex-col w-full">
                        <p className="text-[#131613] dark:text-zinc-200 text-base font-medium leading-normal pb-2">Food Name</p>
                        <input
                          name="foodName"
                          value={form.foodName}
                          onChange={handleChange}
                          className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#131613] dark:text-white focus:outline-0 focus:ring-2 focus:ring-ngo-blue/20 border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 h-14 placeholder:text-zinc-400 p-[15px] text-base font-normal leading-normal"
                          placeholder="e.g., Vegetable Biryani, Penne Pasta"
                        />
                      </label>
                    </div>
                    <div className="md:col-span-1">
                      <p className="text-[#131613] dark:text-zinc-200 text-base font-medium leading-normal pb-2">Dietary Type</p>
                      <div className="flex h-14 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-800 p-1.5">
                        <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 has-[:checked]:bg-white dark:has-[:checked]:bg-zinc-700 has-[:checked]:shadow-sm has-[:checked]:text-ngo-blue text-zinc-500 text-sm font-bold leading-normal transition-all">
                          <span className="truncate flex items-center gap-1">
                            <span className="material-symbols-outlined text-sm">energy_savings_leaf</span> Veg
                          </span>
                          <input
                            className="invisible w-0"
                            type="radio"
                            name="dietaryType"
                            value="Veg"
                            checked={form.dietaryType === 'Veg'}
                            onChange={() => handleRadioChange('dietaryType', 'Veg')}
                          />
                        </label>
                        <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 has-[:checked]:bg-white dark:has-[:checked]:bg-zinc-700 has-[:checked]:shadow-sm has-[:checked]:text-red-600 text-zinc-500 text-sm font-bold leading-normal transition-all">
                          <span className="truncate flex items-center gap-1">
                            <span className="material-symbols-outlined text-sm">kebab_dining</span> Non-Veg
                          </span>
                          <input
                            className="invisible w-0"
                            type="radio"
                            name="dietaryType"
                            value="Non-Veg"
                            checked={form.dietaryType === 'Non-Veg'}
                            onChange={() => handleRadioChange('dietaryType', 'Non-Veg')}
                          />
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Row 2: Time and Expiry */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col w-full">
                      <p className="text-[#131613] dark:text-zinc-200 text-base font-medium leading-normal pb-2">Time Cooked</p>
                      <div className="flex gap-2 flex-wrap">
                        <select
                          value={timeParts.hour12}
                          onChange={(e) => handleTimePartChange('hour12', e.target.value)}
                          className="form-select flex-1 min-w-0 rounded-xl text-[#131613] dark:text-white border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 h-14 px-3 text-base font-normal leading-normal appearance-none"
                          aria-label="Hour"
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((h) => (
                            <option key={h} value={h}>{h}</option>
                          ))}
                        </select>
                        <select
                          value={timeParts.minute}
                          onChange={(e) => handleTimePartChange('minute', e.target.value)}
                          className="form-select flex-1 min-w-0 rounded-xl text-[#131613] dark:text-white border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 h-14 px-3 text-base font-normal leading-normal appearance-none"
                          aria-label="Minute"
                        >
                          {MINUTE_OPTIONS.map((m) => (
                            <option key={m} value={m}>{m}</option>
                          ))}
                        </select>
                        <select
                          value={timeParts.ampm}
                          onChange={(e) => handleTimePartChange('ampm', e.target.value)}
                          className="form-select flex-1 min-w-0 rounded-xl text-[#131613] dark:text-white border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 h-14 px-3 text-base font-normal leading-normal appearance-none"
                          aria-label="AM/PM"
                        >
                          <option value="AM">AM</option>
                          <option value="PM">PM</option>
                        </select>
                      </div>
                    </div>
                    <label className="flex flex-col w-full">
                      <p className="text-[#131613] dark:text-zinc-200 text-base font-medium leading-normal pb-2">Expiry Window</p>
                      <select
                        name="expiryWindow"
                        value={form.expiryWindow}
                        onChange={handleChange}
                        className="form-select flex w-full min-w-0 rounded-xl text-[#131613] dark:text-white border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 h-14 px-4 text-base font-normal leading-normal appearance-none"
                      >
                        <option value="">Select window</option>
                        <option value="2 Hours">2 Hours</option>
                        <option value="4 Hours">4 Hours</option>
                        <option value="6 Hours">6 Hours</option>
                        <option value="8+ Hours">8+ Hours</option>
                      </select>
                    </label>
                  </div>

                  {/* Row 3: Quantity and Storage */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <label className="flex flex-col w-full">
                      <p className="text-[#131613] dark:text-zinc-200 text-base font-medium leading-normal pb-2">Quantity (Plates)</p>
                      <input
                        name="quantity"
                        value={form.quantity}
                        onChange={handleChange}
                        className="form-input flex w-full min-w-0 rounded-xl text-[#131613] dark:text-white border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 h-14 p-[15px] text-base font-normal leading-normal"
                        min="1"
                        placeholder="Approx number of servings"
                        type="number"
                      />
                    </label>
                    <div>
                      <p className="text-[#131613] dark:text-zinc-200 text-base font-medium leading-normal pb-2">Storage Conditions</p>
                      <div className="flex gap-4">
                        <label className="flex-1">
                          <input
                            className="peer hidden"
                            name="storage"
                            type="radio"
                            value="hot"
                            checked={form.storage === 'hot'}
                            onChange={() => handleRadioChange('storage', 'hot')}
                          />
                          <div className="flex items-center justify-center gap-2 h-14 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 peer-checked:border-orange-500 peer-checked:bg-orange-50 dark:peer-checked:bg-orange-500/10 cursor-pointer text-zinc-600 dark:text-zinc-400 peer-checked:text-orange-600 dark:peer-checked:text-orange-400 transition-all">
                            <span className="material-symbols-outlined">mode_heat</span>
                            <span className="font-bold">Requires Heating</span>
                          </div>
                        </label>
                        <label className="flex-1">
                          <input
                            className="peer hidden"
                            name="storage"
                            type="radio"
                            value="cold"
                            checked={form.storage === 'cold'}
                            onChange={() => handleRadioChange('storage', 'cold')}
                          />
                          <div className="flex items-center justify-center gap-2 h-14 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 peer-checked:border-blue-500 peer-checked:bg-blue-50 cursor-pointer text-zinc-600 dark:text-zinc-400 peer-checked:text-blue-500 transition-all">
                            <span className="material-symbols-outlined">ac_unit</span>
                            <span className="font-bold">Cold Storage</span>
                          </div>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Row 4: Allergens (Chips) */}
                  <div>
                    <p className="text-[#131613] dark:text-zinc-200 text-base font-medium leading-normal pb-3">Allergens Presence</p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        className="px-5 py-2 rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm font-medium hover:bg-zinc-100 transition-colors"
                        type="button"
                      >
                        Dairy
                      </button>
                      <button
                        className="px-5 py-2 rounded-full border border-ngo-blue/30 bg-ngo-blue/10 text-ngo-blue text-sm font-bold"
                        type="button"
                      >
                        Nuts
                      </button>
                      <button
                        className="px-5 py-2 rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm font-medium hover:bg-zinc-100 transition-colors"
                        type="button"
                      >
                        Soy
                      </button>
                      <button
                        className="px-5 py-2 rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm font-medium hover:bg-zinc-100 transition-colors"
                        type="button"
                      >
                        Gluten
                      </button>
                      <button
                        className="px-5 py-2 rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm font-medium hover:bg-zinc-100 transition-colors"
                        type="button"
                      >
                        Shellfish
                      </button>
                      <button
                        className="px-5 py-2 rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm font-medium hover:bg-zinc-100 transition-colors"
                        type="button"
                      >
                        Eggs
                      </button>
                    </div>
                  </div>

                  {/* Location Section */}
                  <div className="pt-4">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-[#131613] dark:text-zinc-200 text-base font-bold leading-normal">Pickup Location</p>
                      <span className="flex items-center gap-1 text-ngo-blue text-sm font-bold">
                        <span className="material-symbols-outlined text-base">location_on</span>
                        Auto-detected
                      </span>
                    </div>
                    <div className="relative w-full h-[300px] rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-700 bg-zinc-100" data-location="New York City">
                      <div
                        className="absolute inset-0 bg-cover bg-center opacity-80"
                        data-alt="Simplified city map for pickup location"
                        style={{
                          backgroundImage:
                            "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDXV_B2PBUVXV1T9tiRBK-ZPE9s7bmX072GVuY95tsn5TDroVaJ6oihz7WiPHyKpygQCHzlNeZdCFt8tVUktiFGzxlzVYBv8FQZdX8Su7K7bXWj0o4H7v8D2Ft_Y69nkXt0MdJzluVmhj_rayOmrbtTBq8D0h2kNXLrsXhtxe7HotbzrE3iy0EPqJo-9TSXtLCU2S-4ZS6FPttcLZ-t15QUTfkPUgx1OASpqidXw0fXYi7X9NcCTCITL_ZfwooO25FMeugxZRSGFBMm')",
                        }}
                      ></div>
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="bg-ngo-blue text-white p-3 rounded-full shadow-lg">
                          <span className="material-symbols-outlined text-3xl">location_on</span>
                        </div>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 bg-white/95 dark:bg-zinc-900/95 p-3 rounded-lg shadow-md border border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                        <p className="text-sm font-medium">123 Culinary Ave, Midtown Kitchen</p>
                        <button className="text-ngo-blue text-xs font-bold underline">Adjust Location</button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="flex flex-col md:flex-row items-center justify-end gap-4 p-8 bg-zinc-50 dark:bg-zinc-800/50 border-t border-ngo-blue/10">
                  <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
                    <button
                      type="submit"
                      disabled={!isFormComplete}
                      className={`flex min-w-[200px] items-center justify-center overflow-hidden rounded-full h-14 px-8 text-base font-black leading-normal tracking-[0.015em] shadow-lg transition-all ${
                        isFormComplete
                          ? 'bg-ngo-blue text-white cursor-pointer hover:brightness-95'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      <span className="truncate">Submit Donation</span>
                    </button>
                  </div>
                </div>
              </form>

              {/* Additional Help Info */}
              <div className="mt-8 flex items-start gap-4 p-4 rounded-xl bg-ngo-blue/5 border border-ngo-blue/20">
                <span className="material-symbols-outlined text-ngo-blue">info</span>
                <div>
                  <p className="text-sm font-bold text-ngo-blue">Need urgent pickup?</p>
                  <p className="text-xs text-ngo-blue/80">
                    Submit your request and our nearest NGO partner will be notified within 2 minutes.
                  </p>
                </div>
              </div>
            </div>
          </main>

          <NgoFooter />
        </div>
      </div>
    </div>
  );
}

export default NgoDonate;

