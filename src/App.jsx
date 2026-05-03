import { useState } from 'react';
import { OnboardingScreen } from './components/OnboardingScreen';
import { LoadingScreen } from './components/LoadingScreen';
import { DashboardScreen } from './components/DashboardScreen';
import { Toast } from './components/Toast';
import './index.css';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('onboard'); // 'onboard' | 'loading' | 'dashboard'
  const [userName, setUserName] = useState('');
  const [toastMessages, setToastMessages] = useState([]);

  const showToast = (text, icon = '✓') => {
    const id = Date.now() + Math.random();
    setToastMessages(prev => [{ id, text, icon }, ...prev]);
    setTimeout(() => {
      setToastMessages(prev => prev.filter(msg => msg.id !== id));
    }, 3200); // 3.2s from original HTML toast logic
  };

  const handleOnboardComplete = (data) => {
    setUserName(data.name);
    setCurrentScreen('loading');
  };

  const handleLoadingComplete = () => {
    setCurrentScreen('dashboard');
  };

  return (
    <>
      {currentScreen === 'onboard' && <OnboardingScreen onComplete={handleOnboardComplete} />}
      {currentScreen === 'loading' && <LoadingScreen onComplete={handleLoadingComplete} />}
      {currentScreen === 'dashboard' && <DashboardScreen userName={userName} showToast={showToast} />}
      
      <Toast messages={toastMessages} />
    </>
  );
}
