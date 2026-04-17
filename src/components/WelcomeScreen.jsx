import React, { useState } from 'react';
import './WelcomeScreen.css';
import AboutModal from './AboutModal';

import sunLogo           from '../assets/images/sun_logo.png';
import suryaTitle        from '../assets/images/surya_title.png';
import philosophyButton  from '../assets/images/button_illuminating_surya.png';
import namesButton       from '../assets/images/button_names_of_surya.png';
import invocationsButton from '../assets/images/button_invocations.png';
import namaskarButton    from '../assets/images/button_surya_namaskar.png';
import infoButtonImg     from '../assets/images/info_button.png';

const WelcomeScreen = ({ onSelectSection }) => {
  const [showAbout, setShowAbout] = useState(false);

  return (
    <div className="welcome-screen">

      <div className="logo-container">
        <img src={sunLogo} alt="Surya" className="sun-logo" />
      </div>

      <div className="title-container">
        <img src={suryaTitle} alt="SURYA" className="surya-title" />
      </div>

      <div className="buttons-container">
        <button className="nav-button" onClick={() => onSelectSection('philosophy')} aria-label="Illuminating Surya">
          <img src={philosophyButton} alt="Illuminating Surya" />
        </button>
        <button className="nav-button" onClick={() => onSelectSection('names')} aria-label="Names of Surya">
          <img src={namesButton} alt="Names of Surya" />
        </button>
        <button className="nav-button" onClick={() => onSelectSection('invocations')} aria-label="Invocations">
          <img src={invocationsButton} alt="Invocations" />
        </button>
        <button className="nav-button" onClick={() => onSelectSection('practice')} aria-label="Surya Namaskar">
          <img src={namaskarButton} alt="Surya Namaskar" />
        </button>
      </div>

      <button
        className="info-button-image"
        onClick={() => setShowAbout(true)}
        aria-label="About this app"
      >
        <img src={infoButtonImg} alt="About" />
      </button>

      <AboutModal isOpen={showAbout} onClose={() => setShowAbout(false)} />
    </div>
  );
};

export default WelcomeScreen;
