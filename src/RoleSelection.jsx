import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './App.css';

function RoleSelection() {
  const [selectedRole, setSelectedRole] = useState(null);
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
  };

  const handleContinue = () => {
    if (selectedRole === 'donor') {
      navigate('/donor/auth');
    } else if (selectedRole === 'ngo') {
      navigate('/ngo/auth');
    }
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <div className="px-4 md:px-40 flex justify-center py-5">
          <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
            <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-200 dark:border-gray-800 bg-white dark:bg-background-dark px-6 md:px-10 py-3 z-10">
              <div className="flex items-center gap-3 text-primary">
                <div className="size-8 flex items-center justify-center bg-primary/10 rounded-lg">
                  <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
                </div>
                <h2 className="text-[#131613] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] font-display">SecondServe</h2>
              </div>
              <button type="button" className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-4 bg-gray-100 dark:bg-gray-800 text-[#131613] dark:text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                <span className="truncate">Help</span>
              </button>
            </header>
          </div>
        </div>
        <main className="px-4 md:px-40 flex flex-1 justify-center py-10">
          <div className="layout-content-container flex flex-col max-w-[640px] flex-1">
            <div className="flex flex-col gap-2 pb-8">
              <h1 className="text-[#131613] dark:text-white tracking-light text-[32px] md:text-[40px] font-extrabold leading-tight text-center">How would you like to continue?</h1>
              <p className="text-gray-600 dark:text-gray-400 text-center text-base">Select the role that best describes your involvement in the food redistribution network.</p>
            </div>
            <div className="flex flex-col gap-6 p-4">
              <div
                className={`group relative flex items-stretch justify-between gap-6 rounded-xl bg-white dark:bg-[#1c2a1d] p-6 shadow-[0_4px_20px_rgba(0,0,0,0.05)] border-2 ${selectedRole === 'donor' ? 'border-donor-green' : 'border-transparent'} hover:border-donor-green cursor-pointer transition-all duration-300 transform hover:-translate-y-1`}
                onClick={() => handleRoleSelect('donor')}
              >
                <div className="flex flex-[2_2_0px] flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-donor-green/10 rounded-lg text-donor-green">
                      <span className="material-symbols-outlined text-3xl">restaurant</span>
                    </div>
                    <p className="text-[#131613] dark:text-white text-xl font-bold leading-tight">I'm a Food Donor</p>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-base font-normal leading-normal">
                    I want to donate surplus food to those in need. Perfect for restaurants, supermarkets, catering services, or private events.
                  </p>
                  <button
                    className="flex min-w-[140px] items-center justify-center rounded-lg h-10 px-4 bg-donor-green text-white text-sm font-bold leading-normal transition-opacity group-hover:opacity-90"
                    onClick={(e) => { e.stopPropagation(); handleRoleSelect('donor'); }}
                  >
                    <span className="truncate">Select Donor Role</span>
                  </button>
                </div>
                <div className="hidden sm:block w-32 md:w-48 bg-center bg-no-repeat bg-cover rounded-lg overflow-hidden shrink-0" data-alt="Fresh vegetables" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD9xLIdbFCvldXHIoX6CQLWZAe8DVohOfCO1v3IPYPxYJ9IPAZ7Yb5sUdVLYi9bPLYbKJMdPlM30DDP__J-dk9K4RLuQgaQ4_mg-82w1jnaokfoAxwP3qfR0R7Hv4xzz5ND78wuR8GvMnzgESgsRqy-fVeZ2NEPolhrijuSqzZaDAvwPR6KbARb_5SNvIqE8wksStCB82IGUJEa8T7PxPgS1pWRd68aGtMAn0c0zpX_56ns1Sky40pnYaccxNj5wUfd62Zvq1QDoR1z")' }}>
                  <div className="w-full h-full bg-donor-green/10"></div>
                </div>
              </div>
              <div
                className={`group relative flex items-stretch justify-between gap-6 rounded-xl bg-white dark:bg-[#1c2a1d] p-6 shadow-[0_4px_20px_rgba(0,0,0,0.05)] border-2 ${selectedRole === 'ngo' ? 'border-ngo-blue' : 'border-transparent'} hover:border-ngo-blue cursor-pointer transition-all duration-300 transform hover:-translate-y-1`}
                onClick={() => handleRoleSelect('ngo')}
              >
                <div className="flex flex-[2_2_0px] flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-ngo-blue/10 rounded-lg text-ngo-blue">
                      <span className="material-symbols-outlined text-3xl">groups</span>
                    </div>
                    <p className="text-[#131613] dark:text-white text-xl font-bold leading-tight">I'm an NGO</p>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-base font-normal leading-normal">
                    I want to collect food donations for my community or organization. Ideal for food banks, shelters, and local community kitchens.
                  </p>
                  <button
                    className="flex min-w-[140px] items-center justify-center rounded-lg h-10 px-4 bg-ngo-blue text-white text-sm font-bold leading-normal transition-opacity group-hover:opacity-90"
                    onClick={(e) => { e.stopPropagation(); handleRoleSelect('ngo'); }}
                  >
                    <span className="truncate">Select NGO Role</span>
                  </button>
                </div>
                <div className="hidden sm:block w-32 md:w-48 bg-center bg-no-repeat bg-cover rounded-lg overflow-hidden shrink-0" data-alt="Volunteers" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDP7XCvMEXlD-GBZGZaaS6Rq_40SR3BBS4CN8Y7DMlEZC4oYDlE5lCaAOUTbILbpK95N4h_0L0UstDLlIBCCndP8vnUj-yJ8Ezj1JlbuK4bHBYBaMRGHJR7ipCwiZtxq_VjbhCHqou6olfDwUD-6V2XjCymXu8D10W1-XsZF7J5DLfiBPRdcJAgHst3Eg7htI7kER_3WglT-o7myU-ZSwZoe7eGSaZ781zOYVbgfzLu5v8cYG2FcyJYaTpXihElkDLm_N3IhFdCrlS_")' }}>
                  <div className="w-full h-full bg-ngo-blue/10"></div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-4 px-4 py-8 items-center">
              <button
                className={`flex min-w-[240px] max-w-[480px] items-center justify-center overflow-hidden rounded-lg h-12 px-5 text-base font-bold leading-normal tracking-[0.015em] transition-colors ${selectedRole ? 'cursor-pointer bg-primary text-white hover:bg-[#256329] dark:hover:bg-[#256329]' : 'cursor-not-allowed bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400'}`}
                disabled={!selectedRole}
                onClick={handleContinue}
              >
                <span className="truncate">Continue</span>
              </button>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {/* Don't worry, you can change this setting later.{' '} */}
                {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
                <a className="text-primary font-semibold hover:underline" href="#">Learn more about roles</a>
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default RoleSelection;
