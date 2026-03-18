import React, { useState, useEffect, useRef } from 'react';
import './SuryaNamaskar.css';

// Posture images
import pose01 from '../assets/images/postures/pose_01_pranamasana.png';
import pose02 from '../assets/images/postures/pose_02_hasta_uttanasana.png';
import pose03 from '../assets/images/postures/pose_03_pada_hastasana.png';
import pose04 from '../assets/images/postures/pose_04_ashwa_sanchalanasana_right.png';
import pose05 from '../assets/images/postures/pose_05_dandasana.png';
import pose06 from '../assets/images/postures/pose_06_ashtanga_namaskara.png';
import pose07 from '../assets/images/postures/pose_07_bhujangasana.png';
import pose08 from '../assets/images/postures/pose_08_parvatasana.png';
import pose09 from '../assets/images/postures/pose_09_ashwa_sanchalanasana_left.png';
import pose10 from '../assets/images/postures/pose_10_pada_hastasana.png';
import pose11 from '../assets/images/postures/pose_11_hasta_uttanasana.png';
import pose12 from '../assets/images/postures/pose_12_pranamasana.png';

// Audio imports - slow version
import audio_01 from '../assets/audio/01_om_mitraya.mp3';
import audio_02 from '../assets/audio/02_om_ravaye.mp3';
import audio_03 from '../assets/audio/03_om_suryaya.mp3';
import audio_04 from '../assets/audio/04_om_bhanave.mp3';
import audio_05 from '../assets/audio/05_om_khagaya.mp3';
import audio_06 from '../assets/audio/06_om_pusne.mp3';
import audio_07 from '../assets/audio/07_om_hiranyagarbhaya.mp3';
import audio_08 from '../assets/audio/08_om_maricaye.mp3';
import audio_09 from '../assets/audio/09_om_adityaya.mp3';
import audio_10 from '../assets/audio/10_om_savitre.mp3';
import audio_11 from '../assets/audio/11_om_arkaya.mp3';
import audio_12 from '../assets/audio/12_om_bhaskaraya.mp3';
import volumeIcon from '../assets/images/volume-icon.svg';
import mutedIcon from '../assets/images/volume-muted-icon.svg';

const audioFiles = [
  audio_01, audio_02, audio_03, audio_04,
  audio_05, audio_06, audio_07, audio_08,
  audio_09, audio_10, audio_11, audio_12
];


const suryaNames = [
  { sanskrit: "Mitrāya", devanagari: "मित्राय", meaning: "Friend to All" },
  { sanskrit: "Ravaye", devanagari: "रवये", meaning: "Radiant One" },
  { sanskrit: "Sūryāya", devanagari: "सूर्याय", meaning: "Bestower of Light" },
  { sanskrit: "Bhānave", devanagari: "भानवे", meaning: "Illuminator" },
  { sanskrit: "Khagāya", devanagari: "खगाय", meaning: "Sky Wanderer" },
  { sanskrit: "Pūṣṇe", devanagari: "पूष्णे", meaning: "Nourisher" },
  { sanskrit: "Hiraṇyagarbhāya", devanagari: "हिरण्यगर्भाय", meaning: "Golden Womb" },
  { sanskrit: "Marīcaye", devanagari: "मरीचये", meaning: "Ray of Light" },
  { sanskrit: "Ādityāya", devanagari: "आदित्याय", meaning: "Son of Aditi" },
  { sanskrit: "Savitre", devanagari: "सवित्रे", meaning: "Stimulator" },
  { sanskrit: "Arkāya", devanagari: "अर्काय", meaning: "Worthy of Praise" },
  { sanskrit: "Bhāskarāya", devanagari: "भास्कराय", meaning: "Light Maker" }
];

const postureData = [
  { id: 1, sanskritName: "Pranamasana", englishName: "Prayer Pose", imagePath: pose01 },
  { id: 2, sanskritName: "Hasta Uttanasana", englishName: "Raised Arms Pose", imagePath: pose02 },
  { id: 3, sanskritName: "Pada Hastasana", englishName: "Hand to Foot Pose", imagePath: pose03 },
  { id: 4, sanskritName: "Ashwa Sanchalanasana", englishName: "Equestrian Pose", imagePath: pose04 },
  { id: 5, sanskritName: "Dandasana", englishName: "Stick Pose", imagePath: pose05 },
  { id: 6, sanskritName: "Ashtanga Namaskara", englishName: "Eight-Limbed Salutation", imagePath: pose06 },
  { id: 7, sanskritName: "Bhujangasana", englishName: "Cobra Pose", imagePath: pose07 },
  { id: 8, sanskritName: "Parvatasana", englishName: "Mountain Pose", imagePath: pose08 },
  { id: 9, sanskritName: "Ashwa Sanchalanasana", englishName: "Equestrian Pose (Left)", imagePath: pose09 },
  { id: 10, sanskritName: "Pada Hastasana", englishName: "Hand to Foot Pose", imagePath: pose10 },
  { id: 11, sanskritName: "Hasta Uttanasana", englishName: "Raised Arms Pose", imagePath: pose11 },
  { id: 12, sanskritName: "Pranamasana", englishName: "Prayer Pose", imagePath: pose12 }
];

const PostureImage = ({ imagePath, name }) => {
  const [imageError, setImageError] = useState(false);
  if (imageError) {
    return (
      <div className="posture-placeholder">
        <p>Posture image coming soon</p>
        <p className="placeholder-name">{name}</p>
      </div>
    );
  }
  return (
    <img
      src={imagePath}
      alt={name}
      onError={() => setImageError(true)}
      className="posture-image"
    />
  );
};

const SuryaNamaskar = ({ onBack }) => {
  const [screen, setScreen] = useState('config');
  const [currentPosture, setCurrentPosture] = useState(0);
  const [currentRound, setCurrentRound] = useState(1);
  const [totalRounds, setTotalRounds] = useState(3);
  const [customRounds, setCustomRounds] = useState('');
  const [secondsPerPose, setSecondsPerPose] = useState(5);
  const [timeRemaining, setTimeRemaining] = useState(5);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);

  // Play the chant for the current pose when it changes
  useEffect(() => {
    if (screen !== 'practice' || isMuted) return;
    const poseIndex = currentPosture % 12;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = audioFiles[poseIndex];
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {
        // Autoplay blocked - user will need to interact first
      });
    }
  }, [currentPosture, screen, isMuted]);

  // Stop audio when leaving practice
  useEffect(() => {
    if (screen !== 'practice' && audioRef.current) {
      audioRef.current.pause();
    }
  }, [screen]);

  // Timer
  useEffect(() => {
    if (screen === 'practice' && !isPaused && timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            handleNext();
            return secondsPerPose;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [screen, isPaused, timeRemaining, secondsPerPose]);

  const handleNext = () => {
    if (currentPosture < 23) {
      setCurrentPosture(prev => prev + 1);
      setTimeRemaining(secondsPerPose);
    } else {
      if (currentRound < totalRounds) {
        setCurrentRound(prev => prev + 1);
        setCurrentPosture(0);
        setTimeRemaining(secondsPerPose);
      } else {
        setScreen('complete');
      }
    }
  };

  const handlePrevious = () => {
    if (currentPosture > 0) {
      setCurrentPosture(prev => prev - 1);
      setTimeRemaining(secondsPerPose);
    } else if (currentRound > 1) {
      setCurrentRound(prev => prev - 1);
      setCurrentPosture(23);
      setTimeRemaining(secondsPerPose);
    }
  };

  const handlePauseResume = () => setIsPaused(prev => !prev);

  const handleRestart = () => {
    setCurrentPosture(0);
    setCurrentRound(1);
    setTimeRemaining(secondsPerPose);
    setIsPaused(false);
  };

  const handleBeginPractice = () => {
    setScreen('practice');
    setCurrentPosture(0);
    setCurrentRound(1);
    setTimeRemaining(secondsPerPose);
    setIsPaused(false);
  };

  const handlePracticeAgain = () => {
    setScreen('config');
    setCurrentPosture(0);
    setCurrentRound(1);
    setTimeRemaining(secondsPerPose);
    setIsPaused(false);
  };

  const handleReturnHome = () => {
    if (onBack) onBack();
  };

  const handleCustomRoundsChange = (e) => {
    const value = e.target.value;
    setCustomRounds(value);
    const numValue = parseInt(value, 10);
    if (numValue >= 1 && numValue <= 108) setTotalRounds(numValue);
  };

  const handleRoundButtonClick = (rounds) => {
    setTotalRounds(rounds);
    setCustomRounds('');
  };

  // Config screen
  if (screen === 'config') {
    return (
      <div className="surya-namaskar-container">
        <button className="back-button-practice" onClick={handleReturnHome}>←</button>
        <div className="config-screen">
          <h1 className="config-title embossed-text">Configure Your Practice</h1>

          <div className="config-section">
            <h2 className="config-label">Seconds per Posture</h2>
            <div className="config-options">
              {[5, 7, 10, 15].map(seconds => (
                <button
                  key={seconds}
                  className={`config-option embossed-button ${secondsPerPose === seconds ? 'selected' : ''}`}
                  onClick={() => setSecondsPerPose(seconds)}
                >
                  {seconds}
                </button>
              ))}
              <input
                type="number"
                min="1"
                max="300"
                value={secondsPerPose}
                onChange={(e) => {
                  const v = parseInt(e.target.value, 10);
                  if (v >= 1 && v <= 300) setSecondsPerPose(v);
                }}
                className="custom-input-inline"
                placeholder="custom"
              />
            </div>
          </div>

          <div className="config-section">
            <h2 className="config-label">Number of Rounds</h2>
            <div className="config-options">
              {[1, 3, 6, 12, 27, 54, 108].map(rounds => (
                <button
                  key={rounds}
                  className={`config-option embossed-button ${totalRounds === rounds && !customRounds ? 'selected' : ''}`}
                  onClick={() => handleRoundButtonClick(rounds)}
                >
                  {rounds}
                </button>
              ))}
              <input
                type="number"
                min="1"
                max="108"
                value={customRounds}
                onChange={handleCustomRoundsChange}
                placeholder="custom"
                className="custom-input-inline"
              />
            </div>
          </div>

          <button className="begin-button embossed-button" onClick={handleBeginPractice}>
            Begin Practice
          </button>
        </div>
      </div>
    );
  }

  // Completion screen
  if (screen === 'complete') {
    const totalPostures = totalRounds * 24;
    return (
      <div className="surya-namaskar-container">
        <div className="completion-screen">
          <h1 className="completion-title embossed-text">Om Tat Sat</h1>
          <p className="completion-subtitle">Surya Namaskar complete</p>
          <p className="completion-message">
            The practice is the fruit.<br />
            The Sun has witnessed your offering.<br />
            Carry the light inward.
          </p>
          <div className="completion-buttons">
            <button className="embossed-button" onClick={handleReturnHome}>Return Home</button>
            <button className="embossed-button" onClick={handlePracticeAgain}>Practice Again</button>
          </div>
        </div>
      </div>
    );
  }

  // Practice screen
  const poseIndex = currentPosture % 12;
  const currentPostureData = postureData[poseIndex];
  const currentSuryaName = suryaNames[poseIndex];
  const leadingFoot = currentPosture < 12 ? "RIGHT" : "LEFT";

  return (
    <div className="practice-root">
      <audio ref={audioRef} preload="none" />

      {/* Top bar: back | round + foot info | mute */}
      <div className="practice-top-bar">
        <button className="practice-back-btn" onClick={handleReturnHome}>←</button>

        <div className="practice-top-info">
          <span className="practice-foot-indicator">{leadingFoot} foot</span>
          <span className="practice-top-divider">·</span>
          <span className="practice-round-indicator">Round {currentRound} of {totalRounds}</span>
          <span className="practice-top-divider">·</span>
          <span className="practice-posture-indicator">{currentPosture + 1} / 24</span>
        </div>

        <button
          className="practice-mute-btn"
          onClick={() => {
            setIsMuted(prev => {
              if (!prev && audioRef.current) audioRef.current.pause();
              return !prev;
            });
          }}
          title={isMuted ? 'Unmute chanting' : 'Mute chanting'}
        >
          <img
            src={isMuted ? mutedIcon : volumeIcon}
            alt={isMuted ? 'Muted' : 'Sound on'}
            className="mute-icon"
          />
        </button>
      </div>

      {/* Main: posture image square */}
      <div className="practice-image-wrapper">
        <div className="practice-image-square">
          <PostureImage
            imagePath={currentPostureData.imagePath}
            name={currentPostureData.sanskritName}
          />
        </div>
      </div>

      {/* Right column: name + timer + controls (stacks on mobile, sits beside image on desktop) */}
      <div
        className="practice-right-column"
        data-info={`${leadingFoot} foot  |  Round ${currentRound} of ${totalRounds}  |  ${currentPosture + 1} / 24`}
      >
        {/* Status info - visible in right column on desktop only */}
        <div className="practice-status-info">
          <span className="practice-foot-indicator">{leadingFoot} foot</span>
          <span className="practice-top-divider">·</span>
          <span>Round {currentRound} of {totalRounds}</span>
          <span className="practice-top-divider">·</span>
          <span>{currentPosture + 1} / 24</span>
        </div>
        {/* Surya name: Devanagari | IAST + meaning */}
        <div className="practice-surya-name">
          <span className="practice-devanagari">{currentSuryaName.devanagari}</span>
          <span className="practice-pipe">|</span>
          <span className="practice-iast">{currentSuryaName.sanskrit}</span>
        </div>
        <div className="practice-name-meaning">{currentSuryaName.meaning}</div>

        {/* Controls */}
        <div className="practice-controls">
          <button
            className="ctrl-btn"
            onClick={handlePrevious}
            disabled={currentPosture === 0 && currentRound === 1}
          >←</button>
          <button className="ctrl-btn" onClick={handlePauseResume}>
            {isPaused ? '▶' : '||'}
          </button>
          <button className="ctrl-btn" onClick={handleNext}>→</button>
          <button className="ctrl-btn" onClick={handleRestart}>↺</button>
          <button className="ctrl-btn ctrl-exit" onClick={handleReturnHome}>✕</button>
        </div>
      </div>
    </div>
  );
};

export default SuryaNamaskar;
