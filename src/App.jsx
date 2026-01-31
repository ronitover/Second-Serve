import { useNavigate, Routes, Route } from 'react-router-dom';
import './App.css';
import RoleSelection from './RoleSelection';
import DonorAuth from './donor/DonorAuth';
import DonorRegistration from './donor/DonorRegistration';
import DonorRegistrationStep2 from './donor/DonorRegistrationStep2';
import DonorLogin from './donor/DonorLogin';
import DonorDashboard from './donor/DonorDashboard';
import DonorDonate from './donor/DonorDonate';
import DonorSearch from './donor/DonorSearch';
import DonorMatch from './donor/DonorMatch';
import DonorDeliverySuccess from './donor/DonorDeliverySuccess';
import DonorHistory from './donor/DonorHistory';
import NgoAuth from './ngo/NgoAuth';
import NgoRegistration from './ngo/NgoRegistration';
import NgoRegistrationStep2 from './ngo/NgoRegistrationStep2';
import NgoLogin from './ngo/NgoLogin';
import NgoDashboard from './ngo/NgoDashboard';
import NgoDonate from './ngo/NgoDonate';
import NgoSearch from './ngo/NgoSearch';
import NgoMatch from './ngo/NgoMatch';
import NgoDeliverySuccess from './ngo/NgoDeliverySuccess';
import NgoRouteApproval from './ngo/NgoRouteApproval';
import NgoPickupTracking from './ngo/NgoPickupTracking';
import NgoPickupSuccess from './ngo/NgoPickupSuccess';

function App() {
  const navigate = useNavigate();

  return (
    <Routes>
      <Route path="/" element={<RoleSelection />} />

      <Route path="/donor/auth" element={
        <DonorAuth
          onBack={() => navigate('/')}
          onCreateAccount={() => navigate('/donor/register')}
          onLogin={() => navigate('/donor/login')}
        />
      } />

      <Route path="/donor/login" element={
        <DonorLogin
          onBack={() => navigate('/donor/auth')}
          onSignUp={() => navigate('/donor/register')}
          onLoginSuccess={() => navigate('/donor/dashboard')}
        />
      } />

      <Route path="/donor/register" element={
        <DonorRegistration
          onBack={() => navigate('/donor/auth')}
          onNext={(formData) => {
            navigate('/donor/register/step2', { state: { step1: formData } });
          }}
          onGoToLogin={() => navigate('/donor/login')}
        />
      } />

      <Route path="/donor/register/step2" element={
        <DonorRegistrationStep2
          onBack={() => navigate('/donor/register')}
          onGoToLogin={() => navigate('/donor/login')}
          onSubmit={(formData) => {
            console.log('Registration Step 2 completed:', formData);
            navigate('/donor/login');
          }}
        />
      } />

      <Route path="/donor/dashboard" element={
        <DonorDashboard
          onStartDonation={() => navigate('/donor/donate')}
          onViewHistory={() => navigate('/donor/history')}
          onLogout={() => navigate('/donor/login')}
        />
      } />

      <Route path="/donor/history" element={
        <DonorHistory onLogout={() => navigate('/donor/login')} onBack={() => navigate('/donor/dashboard')} />
      } />

      <Route path="/donor/donate" element={
        <DonorDonate
          onBack={() => navigate('/donor/dashboard')}
          onSearchStart={(formData) => {
            console.log('Donation form submitted:', formData);
            // Pass matching results to search page
            navigate('/donor/search', { state: { donationData: formData } });
          }}
          onLogout={() => navigate('/donor/login')}
        />
      } />

      <Route path="/donor/search" element={
        <DonorSearch
          onBack={() => navigate('/donor/donate')}
          onCancelSearch={() => navigate('/donor/dashboard')}
          onMatchFound={(matchData) => navigate('/donor/match', { state: { matchData } })}
          onLogout={() => navigate('/donor/login')}
        />
      } />

      <Route path="/donor/match" element={
        <DonorMatch
          onBack={() => navigate('/donor/search')}
          onDeliveryComplete={() => navigate('/donor/success')}
          onLogout={() => navigate('/donor/login')}
        />
      } />

      <Route path="/donor/success" element={
        <DonorDeliverySuccess
          onBackToDashboard={() => navigate('/donor/dashboard')}
          onLogout={() => navigate('/donor/login')}
        />
      } />

      {/* NGO flow (cloned from donor – customize later) */}
      <Route path="/ngo/auth" element={
        <NgoAuth
          onBack={() => navigate('/')}
          onCreateAccount={() => navigate('/ngo/register')}
          onLogin={() => navigate('/ngo/login')}
        />
      } />
      <Route path="/ngo/login" element={
        <NgoLogin
          onBack={() => navigate('/ngo/auth')}
          onSignUp={() => navigate('/ngo/register')}
          onLoginSuccess={() => navigate('/ngo/dashboard')}
        />
      } />
      <Route path="/ngo/register" element={
        <NgoRegistration
          onBack={() => navigate('/ngo/auth')}
          onNext={(formData) => {
            console.log('NGO Registration Step 1 completed:', formData);
            navigate('/ngo/register/step2');
          }}
          onGoToLogin={() => navigate('/ngo/login')}
        />
      } />
      <Route path="/ngo/register/step2" element={
        <NgoRegistrationStep2
          onBack={() => navigate('/ngo/register')}
          onGoToLogin={() => navigate('/ngo/login')}
          onSubmit={(formData) => {
            console.log('NGO Registration Step 2 completed:', formData);
            navigate('/ngo/login');
          }}
        />
      } />
      <Route path="/ngo/dashboard" element={
        <NgoDashboard
          onStartDonation={() => navigate('/ngo/donate')}
          onLogout={() => navigate('/ngo/login')}
          onAcceptRequest={(routeData) => navigate('/ngo/route-approval', { state: { routeData } })}
        />
      } />
      <Route path="/ngo/route-approval" element={
        <NgoRouteApproval
          onLogout={() => navigate('/ngo/login')}
          onBack={() => navigate('/ngo/dashboard')}
          onBackToDashboard={() => navigate('/ngo/dashboard')}
          onApprove={() => navigate('/ngo/pickup-tracking')}
        />
      } />
      <Route path="/ngo/pickup-tracking" element={
        <NgoPickupTracking
          onBackToDashboard={() => navigate('/ngo/dashboard')}
          onLogout={() => navigate('/ngo/login')}
          onDeliverySuccess={() => navigate('/ngo/pickup-success')}
        />
      } />
      <Route path="/ngo/pickup-success" element={
        <NgoPickupSuccess
          onBackToDashboard={() => navigate('/ngo/dashboard')}
          onLogout={() => navigate('/ngo/login')}
        />
      } />
      <Route path="/ngo/donate" element={
        <NgoDonate
          onBack={() => navigate('/ngo/dashboard')}
          onSearchStart={(formData) => {
            console.log('NGO donation form submitted:', formData);
            navigate('/ngo/search');
          }}
          onLogout={() => navigate('/ngo/login')}
        />
      } />
      <Route path="/ngo/search" element={
        <NgoSearch
          onBack={() => navigate('/ngo/donate')}
          onMatchFound={() => navigate('/ngo/match')}
          onLogout={() => navigate('/ngo/login')}
        />
      } />
      <Route path="/ngo/match" element={
        <NgoMatch
          onBack={() => navigate('/ngo/search')}
          onDeliveryComplete={() => navigate('/ngo/success')}
          onLogout={() => navigate('/ngo/login')}
        />
      } />
      <Route path="/ngo/success" element={
        <NgoDeliverySuccess
          onBack={() => navigate('/ngo/dashboard')}
          onDonateAgain={() => navigate('/ngo/donate')}
          onViewHistory={() => navigate('/ngo/dashboard')}
          onLogout={() => navigate('/ngo/login')}
        />
      } />
    </Routes>
  );
}

export default App;
