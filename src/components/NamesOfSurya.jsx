import React, { useState, useRef, useEffect } from 'react';
import './NamesOfSurya.css';
import { suryaNames } from '../data/suryaNames';

// Audio imports - slow version with full Om [name] Namah chant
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

const audioFiles = [
  audio_01, audio_02, audio_03, audio_04,
  audio_05, audio_06, audio_07, audio_08,
  audio_09, audio_10, audio_11, audio_12
];

const NamesOfSurya = ({ onBack }) => {
  const getCurrentDay = () => {
    const savedDay = localStorage.getItem('currentSuryaDay');
    return savedDay ? parseInt(savedDay) : 0;
  };

  const [currentIndex, setCurrentIndex] = useState(getCurrentDay());
  const [isFlipped, setIsFlipped] = useState(false);
  const [showCompleteButton, setShowCompleteButton] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const currentName = suryaNames[currentIndex];

  // Stop audio when navigating to a different name
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  }, [currentIndex]);

  const handlePlayAudio = (e) => {
    e.stopPropagation(); // Don't flip card when tapping play
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleAudioEnded = () => {
    setIsPlaying(false);
  };

  const handleNext = () => {
    setIsFlipped(false);
    setShowCompleteButton(true);
    setCurrentIndex((prev) => (prev + 1) % suryaNames.length);
  };

  const handlePrevious = () => {
    setIsFlipped(false);
    setShowCompleteButton(true);
    setCurrentIndex((prev) => (prev - 1 + suryaNames.length) % suryaNames.length);
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
    setShowCompleteButton(!isFlipped);
  };

  const handleMarkComplete = () => {
    const nextDay = (currentIndex + 1) % suryaNames.length;
    localStorage.setItem('currentSuryaDay', nextDay.toString());

    const completedDays = JSON.parse(localStorage.getItem('completedSuryaDays') || '[]');
    if (!completedDays.includes(currentIndex)) {
      completedDays.push(currentIndex);
      localStorage.setItem('completedSuryaDays', JSON.stringify(completedDays));
    }

    setCurrentIndex(nextDay);
    setIsFlipped(false);
    setShowCompleteButton(true);
  };

  return (
    <div className="names-of-surya">
      {/* Hidden audio element */}
      <audio
        ref={audioRef}
        src={audioFiles[currentIndex]}
        onEnded={handleAudioEnded}
        preload="none"
      />

      {/* Header */}
      <header className="names-header">
        <button className="back-button-names" onClick={onBack}>
          ←
        </button>
        <h1 className="names-title">NAMES OF SURYA</h1>
      </header>

      {/* Progress Dots */}
      <div className="progress-dots">
        {suryaNames.map((_, index) => (
          <button
            key={index}
            className={`progress-dot ${index === currentIndex ? 'active' : ''} ${index < currentIndex ? 'completed' : ''}`}
            onClick={() => {
              setCurrentIndex(index);
              setIsFlipped(false);
            }}
            aria-label={`Go to name ${index + 1}`}
          />
        ))}
      </div>

      {/* Main Card */}
      <div className="card-container">
        <div className={`name-card ${isFlipped ? 'flipped' : ''}`} onClick={handleFlip}>
          {!isFlipped ? (
            <div className="card-front">
              {/* Mantra in Devanagari - full Om [name] Namah */}
              <p className="card-mantra-devanagari">{currentName.mantra}</p>

              {/* Transliteration */}
              <p className="card-transliteration">{currentName.iast}</p>

              {/* Meaning */}
              <p className="card-meaning">{currentName.etymology.meaning}</p>

              {/* Play button */}
              <button
                className={`audio-play-button ${isPlaying ? 'playing' : ''}`}
                onClick={handlePlayAudio}
                aria-label={isPlaying ? 'Stop chant' : 'Play chant'}
              >
                {isPlaying ? '◼' : '♪'}
              </button>

              <div className="tap-hint">Tap to reveal deeper meaning &rarr;</div>
            </div>
          ) : (
            <div className="card-back">
              <div className="card-back-content">
                <h4 className="section-title">Etymology</h4>
                <div className="etymology-box">
                  <p><strong>Root:</strong> {currentName.etymology.root}</p>
                  <p><strong>Meaning:</strong> {currentName.etymology.meaning}</p>
                  <p className="construction">{currentName.etymology.construction}</p>
                </div>

                <h4 className="section-title">Full Meaning</h4>
                <p className="full-meaning">{currentName.fullMeaning}</p>

                <h4 className="section-title">Contemplation</h4>
                <p className="contemplation">{currentName.contemplation}</p>

                {currentName.scripturalReferences && currentName.scripturalReferences.length > 0 && (
                  <>
                    <h4 className="section-title">Scriptural References</h4>
                    <ul className="references-list">
                      {currentName.scripturalReferences.map((ref, idx) => (
                        <li key={idx}>
                          <strong>{ref.text}</strong>
                          {ref.verses && <span> ({ref.verses})</span>}
                          {ref.description && <p>{ref.description}</p>}
                          {ref.quote && <p className="quote">"{ref.quote}"</p>}
                          {ref.translation && <p className="translation">— {ref.translation}</p>}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
              <div className="tap-hint">Tap to return →</div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="navigation-buttons">
        <button className="nav-button nav-previous" onClick={handlePrevious}>
          ← Previous
        </button>

        {showCompleteButton && (
          <button className="complete-button" onClick={handleMarkComplete}>
            ✓ Mark Complete & Continue
          </button>
        )}

        <button className="nav-button nav-next" onClick={handleNext}>
          Next →
        </button>
      </div>
    </div>
  );
};

export default NamesOfSurya;
