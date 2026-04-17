import React, { useState, useEffect } from 'react';
import './PasswordGate.css';
import sunLogo from '../assets/images/sun_logo.png';

const CORRECT_PASSWORD = 'SuryaNamah';
const SESSION_KEY = 'surya_access_granted';

const PasswordGate = ({ children }) => {
  const [granted, setGranted] = useState(false);
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(SESSION_KEY) === 'true') {
      setGranted(true);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input === CORRECT_PASSWORD) {
      localStorage.setItem(SESSION_KEY, 'true');
      setGranted(true);
    } else {
      setError(true);
      setShake(true);
      setInput('');
      setTimeout(() => setShake(false), 600);
      setTimeout(() => setError(false), 3000);
    }
  };

  if (granted) return children;

  return (
    <div className="pg-screen">
      <div className="pg-inner">
        <img src={sunLogo} alt="Surya" className="pg-logo" />
        <p className="pg-eyebrow">The First Light Studio</p>
        <h1 className="pg-title">SURYA</h1>
        <p className="pg-subtitle">Enter your password to begin</p>
        <form onSubmit={handleSubmit} className={`pg-form${shake ? ' pg-shake' : ''}`}>
          <div className="pg-input-wrap">
            <input
              type={showPassword ? 'text' : 'password'}
              className="pg-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Password"
              autoFocus
              autoComplete="current-password"
            />
            <button
              type="button"
              className="pg-show-btn"
              onClick={() => setShowPassword(prev => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                  <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>
          <button type="submit" className="pg-button">Enter</button>
        </form>
        {error && (
          <p className="pg-error">That password is not correct. Please try again.</p>
        )}
        <p className="pg-help">
          Your password is in the confirmation email you received after purchase.<br />
          If you need help, write to <a href="mailto:info@thefirstlight.studio">info@thefirstlight.studio</a>
        </p>
      </div>
    </div>
  );
};

export default PasswordGate;
