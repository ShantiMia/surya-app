import React, { useState, useEffect } from 'react';
import './App.css';
import SplashScreen from './components/SplashScreen';
import WelcomeScreen from './components/WelcomeScreen';
import SuryaNamaskar from './components/SuryaNamaskar';
import NamesOfSurya from './components/NamesOfSurya';
import PatanjaliYogaSutras from './components/PatanjaliYogaSutras';
import Philosophy from './components/Philosophy';

function App() {
  // Splash screen state
  const [showSplash, setShowSplash] = useState(false);

  // Navigation state
  const [currentScreen, setCurrentScreen] = useState('welcome');

  // Check if user has seen splash screen
  useEffect(() => {
    // Always show splash screen on app load
    setShowSplash(true);
  }, []);

  const handleSplashComplete = () => {
    setShowSplash(false);
    // Removed localStorage - splash plays every time now
  };

  // Show splash screen on first launch
  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  // Handle navigation
  const handleSelectSection = (section) => {
    setCurrentScreen(section);
  };

  const handleBackToHome = () => {
    setCurrentScreen('welcome');
  };

  // Render appropriate screen
  return (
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
    </div>
  );
}

export default App;
