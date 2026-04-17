import React, { useState, useEffect } from 'react';
import './App.css';
import SplashScreen from './components/SplashScreen';
import WelcomeScreen from './components/WelcomeScreen';
import SuryaNamaskar from './components/SuryaNamaskar';
import NamesOfSurya from './components/NamesOfSurya';
import PatanjaliYogaSutras from './components/PatanjaliYogaSutras';
import Philosophy from './components/Philosophy';
import Invocations from './components/Invocations';

function App() {
  const [showSplash, setShowSplash] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('welcome');

  useEffect(() => {
    setShowSplash(true);
  }, []);

  const handleSplashComplete = () => setShowSplash(false);
  const handleSelectSection  = (section) => setCurrentScreen(section);
  const handleBackToHome     = () => setCurrentScreen('welcome');

return (
  <div>
    {showSplash ? (
        <SplashScreen onComplete={handleSplashComplete} />
      ) : (
        <div className="app">
          {currentScreen === 'welcome' && (
            <WelcomeScreen onSelectSection={handleSelectSection} />
          )}
          {currentScreen === 'practice' && (
            <SuryaNamaskar onBack={handleBackToHome} />
          )}
          {currentScreen === 'names' && (
            <NamesOfSurya onBack={handleBackToHome} />
          )}
          {currentScreen === 'patanjali' && (
            <PatanjaliYogaSutras onBack={handleBackToHome} />
          )}
          {currentScreen === 'philosophy' && (
            <Philosophy onBack={handleBackToHome} />
          )}
          {currentScreen === 'invocations' && (
            <Invocations onBack={handleBackToHome} />
          )}
        </div>
      )}
    </div>
  );
}

export default App;
