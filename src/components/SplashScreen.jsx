import React, { useEffect } from 'react';
import './SplashScreen.css';

// Import images from assets folder
import sunLogo from '../assets/images/sun_logo.png';
import suryaTitle from '../assets/images/surya_title.png';
import pratyabhijnaLogo from '../assets/images/pratyabhijna-logo.png';

const SplashScreen = ({ onComplete }) => {
  const handleComplete = () => {
    if (onComplete) {
      onComplete();
    }
  };

  // Auto-complete after 15 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      handleComplete();
    }, 9000);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSkip = () => {
    handleComplete();
  };

  return (
    <div className="splash-screen">
      {/* Phase 1-2: Sun + Glow rising together (0-5s) */}
      <div className="sun-glow-container">
        <div className="sun-glow"></div>
        <div className="sun-logo-wrapper">
          <img
            src={sunLogo}
            alt="Sun"
            className="sun-logo"
          />
        </div>
      </div>

      {/* Phase 3: Revelation - Title, Credit (12-15s) */}
      <div className="reveal-container">
        <img
          src={suryaTitle}
          alt="SURYA"
          className="splash-title-img"
        />

        <div className="logo-container">
          <img
            src={pratyabhijnaLogo}
            alt="Pratyabhijna"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        </div>

        <p className="splash-credit">
          by <span className="company-name">Pratyabhijna</span>
        </p>
        <p className="splash-tagline">tools for the recognition of what was never lost</p>
        <a
          href="https://www.pratyabhijna.com"
          target="_blank"
          rel="noopener noreferrer"
          className="splash-website"
        >
          pratyabhijna.com
        </a>
      </div>

      {/* Skip button */}
      <button className="skip-button" onClick={handleSkip}>
        Tap to skip
      </button>
    </div>
  );
};

export default SplashScreen;
