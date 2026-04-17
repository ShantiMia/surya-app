import React, { useState, useEffect, useRef } from 'react';
import './SuryaNamaskar.css';

// Posture images
import pose01  from '../assets/images/postures/pose_01_pranamasana.png';
import pose02  from '../assets/images/postures/pose_02_hasta_uttanasana.png';
import pose03  from '../assets/images/postures/pose_03_pada_hastasana.png';
import pose04  from '../assets/images/postures/pose_04_ashwa_sanchalanasana_right.png';
import pose05a from '../assets/images/postures/pose_05a_parvatasana.png';
import pose05b from '../assets/images/postures/pose_05b_dandasana.png';
import pose06  from '../assets/images/postures/pose_06_ashtanga_namaskara.png';
import pose07  from '../assets/images/postures/pose_07_bhujangasana.png';
import pose08  from '../assets/images/postures/pose_08_parvatasana.png';
import pose09  from '../assets/images/postures/pose_09_ashwa_sanchalanasana_left.png';
import pose10  from '../assets/images/postures/pose_10_pada_hastasana.png';
import pose11  from '../assets/images/postures/pose_11_hasta_uttanasana.png';
import pose12  from '../assets/images/postures/pose_12_pranamasana.png';

// Surya name audio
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
import mutedIcon  from '../assets/images/volume-muted-icon.svg';

// Invocation audio
import invocationOpeningAudio from '../assets/audio/invocation_opening.mp3';
import invocationClosingAudio from '../assets/audio/invocation_closing.mp3';

const nameAudioFiles = [
  audio_01, audio_02, audio_03, audio_04,
  audio_05, audio_06, audio_07, audio_08,
  audio_09, audio_10, audio_11, audio_12,
];




// ---------------------------------------------------------------------------
// Posture sequence — 13 poses per half, 26 per round
// Dandâsana (noChant: true) sits between Parvatāsana and Ashtānga Namaskāra.
// nameIndex maps each pose to the 12-name cycle; null = no chant.
// ---------------------------------------------------------------------------
const postureData = [
  { id: 1,    sanskritName: 'Prāṇāmasana',            imagePath: pose01,  noChant: false, nameIndex: 0  },
  { id: 2,    sanskritName: 'Hasta Uttānāsana',        imagePath: pose02,  noChant: false, nameIndex: 1  },
  { id: 3,    sanskritName: 'Hastapādāsana',           imagePath: pose03,  noChant: false, nameIndex: 2  },
  { id: 4,    sanskritName: 'Aśva Sañcālanāsana',     imagePath: pose04,  noChant: false, nameIndex: 3  },
  { id: 5,    sanskritName: 'Parvatāsana',             imagePath: pose05a, noChant: false, nameIndex: 4  },
  { id: '5b', sanskritName: 'Daṇḍāsana',              imagePath: pose05b, noChant: true,  nameIndex: null },
  { id: 6,    sanskritName: 'Aṣṭāṅga Namaskāra',     imagePath: pose06,  noChant: false, nameIndex: 5  },
  { id: 7,    sanskritName: 'Bhujaṅgāsana',           imagePath: pose07,  noChant: false, nameIndex: 6  },
  { id: 8,    sanskritName: 'Parvatāsana',             imagePath: pose08,  noChant: false, nameIndex: 7  },
  { id: 9,    sanskritName: 'Aśva Sañcālanāsana',     imagePath: pose09,  noChant: false, nameIndex: 8  },
  { id: 10,   sanskritName: 'Hastapādāsana',           imagePath: pose10,  noChant: false, nameIndex: 9  },
  { id: 11,   sanskritName: 'Hasta Uttānāsana',        imagePath: pose11,  noChant: false, nameIndex: 10 },
  { id: 12,   sanskritName: 'Praṇāmāsana / Tāḍāsana', imagePath: pose12,  noChant: false, nameIndex: 11 },
];

const POSES_PER_HALF  = postureData.length; // 13
const POSES_PER_ROUND = POSES_PER_HALF * 2; // 26

const suryaNames = [
  { sanskrit: 'Mitrāya',          devanagari: 'मित्राय',       meaning: 'Friend to All' },
  { sanskrit: 'Ravayē',           devanagari: 'रवये',           meaning: 'Radiant One' },
  { sanskrit: 'Sūryāya',         devanagari: 'सूर्याय',       meaning: 'Bestower of Light' },
  { sanskrit: 'Bhānave',         devanagari: 'भानवे',          meaning: 'Illuminator' },
  { sanskrit: 'Khagāya',         devanagari: 'खगाय',           meaning: 'Sky Wanderer' },
  { sanskrit: 'Pūṣṇe',          devanagari: 'पूष्णे',         meaning: 'Nourisher' },
  { sanskrit: 'Hiraṇyagarbhāya', devanagari: 'हिरण्यगर्भाय', meaning: 'Golden Womb' },
  { sanskrit: 'Marīcaye',        devanagari: 'मरीचये',         meaning: 'Ray of Light' },
  { sanskrit: 'Ādityāya',        devanagari: 'आदित्याय',      meaning: 'Son of Aditi' },
  { sanskrit: 'Savitrē',         devanagari: 'सवित्रे',        meaning: 'Stimulator' },
  { sanskrit: 'Arkāya',          devanagari: 'अर्काय',         meaning: 'Worthy of Praise' },
  { sanskrit: 'Bhāskarāya',      devanagari: 'भास्कराय',      meaning: 'Light Maker' },
];

// ---------------------------------------------------------------------------
// localStorage helpers
// ---------------------------------------------------------------------------
const LS = {
  get:     (key, fb) => { const v = localStorage.getItem(key); return v === null ? fb : v; },
  getInt:  (key, fb) => parseInt(LS.get(key, fb), 10),
  getBool: (key, fb) => { const v = localStorage.getItem(key); return v === null ? fb : v === 'true'; },
  set:     (key, val) => localStorage.setItem(key, val),
};

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------
const BackArrow = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
    xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M19 12H5M5 12L11 6M5 12L11 18"
      stroke="currentColor" strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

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
    <img src={imagePath} alt={name}
      onError={() => setImageError(true)}
      className="posture-image" />
  );
};

const Toggle = ({ checked, onChange, label }) => (
  <button
    className={`toggle-switch ${checked ? 'toggle-on' : ''}`}
    onClick={() => onChange(!checked)}
    aria-pressed={checked}
    aria-label={label}
    type="button"
  >
    <span className="toggle-thumb" />
  </button>
);

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------
const SuryaNamaskar = ({ onBack }) => {

  const [screen,              setScreen]              = useState('config');
  const [secondsPerPose,      setSecondsPerPose]      = useState(() => LS.getInt('surya_seconds', 5));
  const [totalRounds,         setTotalRounds]         = useState(() => LS.getInt('surya_rounds',  3));
  // 'perAsana' | 'perCycle'
  const [nameMode,            setNameMode]            = useState(() => LS.get('surya_nameMode', 'perAsana'));
  const [openingInvocation,   setOpeningInvocation]   = useState(() => LS.getBool('surya_openingInvocation', false));
  const [closingInvocation,   setClosingInvocation]   = useState(() => LS.getBool('surya_closingInvocation', false));
  const [currentPosture,      setCurrentPosture]      = useState(0);
  const [currentRound,        setCurrentRound]        = useState(1);
  const [isPaused,            setIsPaused]            = useState(false);
  const [isMuted,             setIsMuted]             = useState(false);
  const [timeRemaining,       setTimeRemaining]       = useState(secondsPerPose);

  const audioRef            = useRef(null);
  const invocationAudioRef  = useRef(null);

  // Derived
  const poseWithinHalf     = currentPosture % POSES_PER_HALF;
  const halfIndex          = Math.floor(currentPosture / POSES_PER_HALF);
  const currentPostureData = postureData[poseWithinHalf];
  const isNoChant          = currentPostureData.noChant;
  const nameIndexForPose   = currentPostureData.nameIndex;
  const leadingFoot        = halfIndex === 0 ? 'RIGHT' : 'LEFT';

  // perAsana: name follows the pose's own nameIndex
  // perCycle: one name held for the entire round (round 1 = name 0, round 2 = name 1, ...)
  const getNameIndex = () => {
    if (nameMode === 'perCycle') return (currentRound - 1) % 12;
    return nameIndexForPose ?? 0;
  };

  const nameIndex        = getNameIndex();
  const currentSuryaName = suryaNames[nameIndex];

  const getAudioFile = () => {
    if (isNoChant) return null;
    if (nameMode === 'perCycle') return nameAudioFiles[(currentRound - 1) % 12];
    return nameIndexForPose !== null ? nameAudioFiles[nameIndexForPose] : null;
  };

  // Play pose audio - but not on pose 0/round 1 if opening invocation is playing
  useEffect(() => {
    if (screen !== 'practice' || isMuted) return;
    if (currentPosture === 0 && currentRound === 1 && openingInvocation && invocationOpeningAudio) return;
    const file = getAudioFile();
    if (file && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = file;
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }
  }, [currentPosture, currentRound, screen, isMuted]);

  // Opening invocation - plays on separate audio element, pauses timer until done
  useEffect(() => {
    if (screen !== 'practice' || !openingInvocation || isMuted || !invocationOpeningAudio) return;
    if (currentPosture === 0 && currentRound === 1) {
      setIsPaused(true);
      if (invocationAudioRef.current) {
        invocationAudioRef.current.src = invocationOpeningAudio;
        invocationAudioRef.current.currentTime = 0;
        invocationAudioRef.current.play().catch(() => {});
        invocationAudioRef.current.onended = () => {
          setIsPaused(false);
          const file = getAudioFile();
          if (file && audioRef.current && !isMuted) {
            audioRef.current.src = file;
            audioRef.current.currentTime = 0;
            audioRef.current.play().catch(() => {});
          }
        };
      }
    }
  }, [screen]);

  // Closing invocation - plays on separate audio element
  useEffect(() => {
    if (screen !== 'complete' || !closingInvocation || isMuted || !invocationClosingAudio) return;
    if (invocationAudioRef.current) {
      invocationAudioRef.current.src = invocationClosingAudio;
      invocationAudioRef.current.currentTime = 0;
      invocationAudioRef.current.play().catch(() => {});
    }
  }, [screen]);

  // Stop audio when not practising
  useEffect(() => {
    if (screen !== 'practice' && screen !== 'complete') {
      if (audioRef.current) audioRef.current.pause();
      if (invocationAudioRef.current) invocationAudioRef.current.pause();
    }
  }, [screen]);

  // Timer
  useEffect(() => {
    if (screen === 'practice' && !isPaused && timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) { handleNext(); return secondsPerPose; }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [screen, isPaused, timeRemaining, secondsPerPose]);

  const handleNext = () => {
    if (currentPosture < POSES_PER_ROUND - 1) {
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
      setCurrentPosture(POSES_PER_ROUND - 1);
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
    LS.set('surya_seconds',           secondsPerPose);
    LS.set('surya_rounds',            totalRounds);
    LS.set('surya_nameMode',          nameMode);
    LS.set('surya_openingInvocation', openingInvocation);
    LS.set('surya_closingInvocation', closingInvocation);
    setCurrentPosture(0);
    setCurrentRound(1);
    setTimeRemaining(secondsPerPose);
    setIsPaused(false);
    setScreen('practice');
  };

  const handlePracticeAgain = () => {
    if (audioRef.current) audioRef.current.pause();
    setCurrentPosture(0);
    setCurrentRound(1);
    setIsPaused(false);
    setScreen('config');
  };

  const handleReturnHome = () => {
    if (audioRef.current) audioRef.current.pause();
    if (onBack) onBack();
  };

  const changeSeconds = (d) => setSecondsPerPose(prev => Math.min(300, Math.max(1, prev + d)));
  const changeRounds  = (d) => setTotalRounds(prev => Math.min(108, Math.max(1, prev + d)));

  const secondsPresets = [5, 7, 10, 15];
  const roundsPresets  = [1, 3, 6, 12, 27, 54, 108];

  // ============================================================
  // CONFIG SCREEN
  // ============================================================
  if (screen === 'config') {
    return (
      <div className="surya-namaskar-container">
        <audio ref={audioRef} preload="none" />
      <audio ref={invocationAudioRef} preload="none" />
        <button className="back-button-practice" onClick={handleReturnHome}>
          <BackArrow />
        </button>

        <div className="config-screen">
          <h1 className="config-title embossed-text">Choose Your Practice</h1>

          {/* Invocations */}
          <div className="config-section">
            <h2 className="config-label">Invocations</h2>
            <div className="mantra-toggles">
              <div className="mantra-toggle-row">
                <div className="mantra-toggle-text">
                  <span className="mantra-toggle-label">Opening invocation</span>
                  <span className="mantra-toggle-desc">Chanted before practice begins</span>
                </div>
                <Toggle checked={openingInvocation} onChange={setOpeningInvocation} label="Opening invocation" />
              </div>
              <div className="mantra-toggle-row">
                <div className="mantra-toggle-text">
                  <span className="mantra-toggle-label">Closing invocation</span>
                  <span className="mantra-toggle-desc">Chanted after practice completes</span>
                </div>
                <Toggle checked={closingInvocation} onChange={setClosingInvocation} label="Closing invocation" />
              </div>
            </div>
          </div>

          {/* Chanting mode */}
          <div className="config-section">
            <h2 className="config-label">Chanting Mode</h2>
            <div className="name-mode-options">
              {[
                { value: 'perAsana', label: 'One per Āsana',  desc: 'Name changes with each posture' },
                { value: 'perCycle', label: 'One per Cycle',  desc: 'One name held for all 26 postures' },
              ].map(({ value, label, desc }) => (
                <button
                  key={value}
                  className={`name-mode-btn ${nameMode === value ? 'selected' : ''}`}
                  onClick={() => setNameMode(value)}
                >
                  <span className="name-mode-label">{label}</span>
                  <span className="name-mode-desc">{desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Seconds per posture */}
          <div className="config-section">
            <h2 className="config-label">Seconds per Posture</h2>
            <div className="stepper-row">
              <button className="stepper-btn" onClick={() => changeSeconds(-1)}>−</button>
              <div className="stepper-value-wrap">
                <span className="stepper-value">{secondsPerPose}</span>
                <span className="stepper-unit">seconds</span>
              </div>
              <button className="stepper-btn" onClick={() => changeSeconds(1)}>+</button>
            </div>
            <div className="preset-pills">
              {secondsPresets.map(s => (
                <button key={s}
                  className={`preset-pill ${secondsPerPose === s ? 'selected' : ''}`}
                  onClick={() => setSecondsPerPose(s)}
                >{s}</button>
              ))}
            </div>
          </div>

          {/* Number of rounds */}
          <div className="config-section">
            <h2 className="config-label">Number of Rounds</h2>
            <div className="stepper-row">
              <button className="stepper-btn" onClick={() => changeRounds(-1)}>−</button>
              <div className="stepper-value-wrap">
                <span className="stepper-value">{totalRounds}</span>
                <span className="stepper-unit">rounds</span>
              </div>
              <button className="stepper-btn" onClick={() => changeRounds(1)}>+</button>
            </div>
            <div className="preset-pills">
              {roundsPresets.map(r => (
                <button key={r}
                  className={`preset-pill ${totalRounds === r ? 'selected' : ''}`}
                  onClick={() => setTotalRounds(r)}
                >{r}</button>
              ))}
            </div>
          </div>

          <button className="begin-button embossed-button" onClick={handleBeginPractice}>
            Begin Practice
          </button>
        </div>
      </div>
    );
  }

  // ============================================================
  // COMPLETION SCREEN
  // ============================================================
  if (screen === 'complete') {
    return (
      <div className="surya-namaskar-container">
        <audio ref={audioRef} preload="none" />
      <audio ref={invocationAudioRef} preload="none" />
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

  // ============================================================
  // PRACTICE SCREEN
  // ============================================================
  return (
    <div className="practice-root">
      <audio ref={audioRef} preload="none" />
      <audio ref={invocationAudioRef} preload="none" />

      {/* Top bar — foot + round only, no pose counter */}
      <div className="practice-top-bar">
        <button className="practice-back-btn" onClick={handleReturnHome}>
          <BackArrow />
        </button>

        <div className="practice-top-info">
          <span className="practice-foot-indicator">{leadingFoot} foot</span>
          <span className="practice-top-divider">·</span>
          <span className="practice-round-indicator">Round {currentRound} of {totalRounds}</span>
        </div>

        <button
          className="practice-mute-btn"
          onClick={() => setIsMuted(prev => {
            if (!prev && audioRef.current) audioRef.current.pause();
            return !prev;
          })}
          title={isMuted ? 'Unmute chanting' : 'Mute chanting'}
        >
          <img
            src={isMuted ? mutedIcon : volumeIcon}
            alt={isMuted ? 'Muted' : 'Sound on'}
            className="mute-icon"
          />
        </button>
      </div>

      {/* Posture image */}
      <div className="practice-image-wrapper">
        <div className="practice-image-square">
          <PostureImage imagePath={currentPostureData.imagePath} name={currentPostureData.sanskritName} />
        </div>
      </div>

      {/* Right column */}
      <div className="practice-right-column">

        {/* Status info — desktop only, no pose counter */}
        <div className="practice-status-info">
          <span className="practice-foot-indicator">{leadingFoot} foot</span>
          <span className="practice-top-divider">·</span>
          <span>Round {currentRound} of {totalRounds}</span>
        </div>

        {/* Name display */}
        {isNoChant ? (
          <div className="practice-no-chant">
            <span className="practice-iast">{currentPostureData.sanskritName}</span>
          </div>
        ) : (
          <>
            <div className="practice-surya-name">
              <span className="practice-devanagari">{currentSuryaName.devanagari}</span>
              <span className="practice-pipe">|</span>
              <span className="practice-iast">{currentSuryaName.sanskrit}</span>
            </div>
            <div className="practice-name-meaning">{currentSuryaName.meaning}</div>
          </>
        )}

        {/* Controls */}
        <div className="practice-controls">
          <button className="ctrl-btn" onClick={handlePrevious}
            disabled={currentPosture === 0 && currentRound === 1}>←</button>
          <button className="ctrl-btn" onClick={handlePauseResume}>{isPaused ? '▶' : '||'}</button>
          <button className="ctrl-btn" onClick={handleNext}>→</button>
          <button className="ctrl-btn" onClick={handleRestart}>↺</button>
          <button className="ctrl-btn ctrl-exit" onClick={handleReturnHome}>✕</button>
        </div>
      </div>
    </div>
  );
};

export default SuryaNamaskar;
