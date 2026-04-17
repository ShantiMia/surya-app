import React, { useEffect } from 'react';
import './SplashScreen.css';

import drjiImage from '../assets/images/drji_tadasana.png';
import firstLightLogo from '../assets/images/icon-512-transparent-1.png';

const SplashScreen = ({ onComplete }) => {

  useEffect(() => {
    const timer = setTimeout(() => {
      if (onComplete) onComplete();
    }, 9500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="splash-screen">

      {/* ── Phase 1-2: DrJi + SURYA (0–3s) ── */}
      <div className="splash-phase-one">

        <div className="drji-wrap">
          <img src={drjiImage} alt="DrJi in Tadasana" className="drji-image" />
        </div>

        <h1 className="splash-surya-text">SURYA</h1>

      </div>

      {/* ── Phase 2: Dissolution overlay — logo ignites as DrJi dissolves (3–5s) ── */}
      <div className="splash-phase-two">

        <div className="first-light-logo-wrap">
          <img src={firstLightLogo} alt="First Light Studio" className="first-light-logo" />
        </div>

        <p className="splash-credit">A First Light Studio offering</p>

      </div>

      {/* ── Skip ── */}
      <button className="skip-button" onClick={() => onComplete && onComplete()}>
        Tap to begin
      </button>

    </div>
  );
};

export default SplashScreen;
