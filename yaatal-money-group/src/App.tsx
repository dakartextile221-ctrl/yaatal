import { useState } from 'react';
import { ScreenId, RegisterFormData } from './types';
import Splash from './components/Splash';
import ModulesCarousel from './components/ModulesCarousel';
import RegisterForm from './components/RegisterForm';
import KycVerification from './components/KycVerification';
import LoginForm from './components/LoginForm';
import Dashboard from './components/Dashboard';

export default function App() {
  // Navigation history to handle the simulated back button
  const [navHistory, setNavHistory] = useState<ScreenId[]>(['splash']);
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('splash');
  
  // Registration data to persist across screen steps (and prefill login)
  const [registerData, setRegisterData] = useState<RegisterFormData>({
    firstName: '',
    lastName: '',
    phone: '',
    countryCode: '+221',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false
  });

  const [loggedInUserPhone, setLoggedInUserPhone] = useState('');

  // Function to navigate to a new screen and push to history
  const navigateTo = (screenId: ScreenId) => {
    setCurrentScreen(screenId);
    setNavHistory(prev => [...prev, screenId]);
  };

  // Function to go back based on history
  const navigateBack = () => {
    if (navHistory.length > 1) {
      const updatedHistory = [...navHistory];
      updatedHistory.pop(); // remove current
      const previousScreen = updatedHistory[updatedHistory.length - 1];
      setNavHistory(updatedHistory);
      setCurrentScreen(previousScreen);
    } else {
      // Fallback
      navigateTo('modules');
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#000000] flex justify-center items-center">
      {/* Smartphone emulator shell */}
      <div 
        id="phone-wrapper"
        aria-label="Conteneur Application Mobile"
        className="w-full max-w-[430px] min-h-[100vh] sm:min-h-[85vh] h-full sm:h-[93vh] max-h-[900px] bg-black text-white flex flex-col sm:rounded-[36px] sm:border-[8px] sm:border-[#1E1E1E] sm:shadow-[0_0_80px_rgba(255,255,255,0.06)] relative overflow-hidden sm:my-4"
      >
        {/* Dynamic Screen routing with smooth styling */}
        <div className="flex-1 w-full h-full relative">
          
          {currentScreen === 'splash' && (
            <Splash onComplete={() => navigateTo('modules')} />
          )}

          {currentScreen === 'modules' && (
            <ModulesCarousel 
              onRegister={() => navigateTo('register')} 
              onLogin={() => navigateTo('login')} 
            />
          )}

          {currentScreen === 'register' && (
            <RegisterForm 
              initialData={registerData}
              onBack={navigateBack} 
              onNext={(data) => {
                setRegisterData(data);
                navigateTo('kyc');
              }} 
              onLogin={() => navigateTo('login')}
            />
          )}

          {currentScreen === 'kyc' && (
            <KycVerification 
              onBack={navigateBack} 
              onSubmitSuccess={() => {
                // Pre-fill the login email/phone if possible
                navigateTo('login');
              }} 
            />
          )}

          {currentScreen === 'login' && (
            <LoginForm 
              onLoginSuccess={(phone) => {
                setLoggedInUserPhone(phone);
                navigateTo('dashboard');
              }}
              onRegister={() => navigateTo('register')}
            />
          )}

          {currentScreen === 'dashboard' && (
            <Dashboard 
              phone={loggedInUserPhone || registerData.phone || '+221 77 485 75 00'} 
              onLogout={() => {
                // Redirection directly to modules slide
                navigateTo('modules');
                setNavHistory(['modules']);
              }}
            />
          )}

        </div>

        {/* Smartphone Home Indicator Bar on screens supporting it (subtle visual accent) */}
        {currentScreen !== 'splash' && currentScreen !== 'dashboard' && (
          <div className="hidden sm:block absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-neutral-900 rounded-full" aria-hidden="true" />
        )}
      </div>
    </div>
  );
}
