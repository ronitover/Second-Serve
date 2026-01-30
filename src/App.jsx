import { useNavigate, Routes, Route } from 'react-router-dom';
import './App.css';
import RoleSelection from './RoleSelection';
import DonorAuth from './DonorAuth';
import DonorRegistration from './DonorRegistration';
import DonorRegistrationStep2 from './DonorRegistrationStep2';
import DonorLogin from './DonorLogin';
import DonorDashboard from './DonorDashboard';
import DonorDonate from './DonorDonate';
import DonorSearch from './DonorSearch';
import DonorMatch from './DonorMatch';
import DonorDeliverySuccess from './DonorDeliverySuccess';

function App() {
  const navigate = useNavigate();

  return (
    <Routes>
      <Route path="/" element={<RoleSelection />} />

      <Route path="/donor/auth" element={
        <DonorAuth
          onBack={() => navigate('/')}
          onCreateAccount={() => navigate('/donor/login')}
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
            console.log('Registration Step 1 completed:', formData);
            navigate('/donor/register/step2');
          }}
          onGoToLogin={() => navigate('/donor/login')}
        />
      } />

      <Route path="/donor/register/step2" element={
        <DonorRegistrationStep2
          onBack={() => navigate('/donor/register')}
          onSubmit={(formData) => {
            console.log('Registration Step 2 completed:', formData);
            navigate('/donor/login');
          }}
        />
      } />

      <Route path="/donor/dashboard" element={
        <DonorDashboard
          onStartDonation={() => navigate('/donor/donate')}
          onLogout={() => navigate('/donor/login')}
        />
      } />

      <Route path="/donor/donate" element={
        <DonorDonate
          onSearchStart={(formData) => {
            console.log('Donation form submitted:', formData);
            navigate('/donor/search');
          }}
          onLogout={() => navigate('/donor/login')}
        />
      } />

      <Route path="/donor/search" element={
        <DonorSearch
          onMatchFound={() => navigate('/donor/match')}
          onLogout={() => navigate('/donor/login')}
        />
      } />

      <Route path="/donor/match" element={
        <DonorMatch
          onDeliveryComplete={() => navigate('/donor/success')}
          onLogout={() => navigate('/donor/login')}
        />
      } />

      <Route path="/donor/success" element={
        <DonorDeliverySuccess
          onDonateAgain={() => navigate('/donor/donate')}
          onViewHistory={() => navigate('/donor/dashboard')}
          onLogout={() => navigate('/donor/login')}
        />
      } />
    </Routes>
  );
}

export default App;
