import React, { useState, useRef, useEffect, useCallback } from 'react';
import './NamesOfSurya.css';
import { suryaNames } from '../data/suryaNames';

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



const BackArrow = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M19 12H5M5 12L11 6M5 12L11 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const SunIcon = ({ color = '#d4af37', size = 20 }) => (
  <svg fill={color} width={size} height={size} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M8.031 16.5c0 4.143 3.358 7.5 7.5 7.5s7.5-3.357 7.5-7.5-3.357-7.5-7.5-7.5c-4.142 0-7.5 3.357-7.5 7.5zM15.531 3.75l-2.109 4.219h4.219l-2.11-4.219zM24.543 7.457l-4.475 1.491 2.982 2.983 1.493-4.474zM10.994 8.948l-4.474-1.491 1.491 4.475 2.983-2.984zM6.969 14.359l-4.219 2.11 4.219 2.109v-4.219zM24.031 18.641l4.219-2.109-4.219-2.109v4.218zM15.531 29.25l2.109-4.219h-4.219l2.11 4.219zM20.068 24.052l4.475 1.491-1.492-4.475-2.983 2.984zM6.52 25.543l4.475-1.491-2.983-2.983-1.492 4.474z" />
  </svg>
);

const NamesOfSurya = ({ onBack }) => {
  const getCurrentDay = () => {
    const savedDay = localStorage.getItem('currentSuryaDay');
    return savedDay ? parseInt(savedDay) : 0;
  };

  const [currentIndex, setCurrentIndex] = useState(getCurrentDay());
  const [isFlipped, setIsFlipped] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrollable, setIsScrollable] = useState(false);
  const audioRef = useRef(null);
  const contentRef = useRef(null);

  const currentName = suryaNames[currentIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  }, [currentIndex]);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const timer = setTimeout(() => {
      const scrollable = el.scrollHeight - el.clientHeight;
      setIsScrollable(scrollable > 10);
      setScrollProgress(0);
      el.scrollTop = 0;
    }, 50);
    return () => clearTimeout(timer);
  }, [isFlipped, currentIndex]);

  const handleScroll = useCallback(() => {
    const el = contentRef.current;
    if (!el) return;
    const scrollable = el.scrollHeight - el.clientHeight;
    if (scrollable <= 0) { setIsScrollable(false); return; }
    setIsScrollable(true);
    setScrollProgress(el.scrollTop / scrollable);
  }, []);

  const handlePlayAudio = (e) => {
    e.stopPropagation();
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

  const handleAudioEnded = () => setIsPlaying(false);
  const handleNext = () => { setIsFlipped(false); setCurrentIndex((prev) => (prev + 1) % suryaNames.length); };
  const handlePrevious = () => { setIsFlipped(false); setCurrentIndex((prev) => (prev - 1 + suryaNames.length) % suryaNames.length); };
  const handleFlip = () => setIsFlipped(!isFlipped);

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
  };

  const renderParagraphs = (text) => {
    if (!text) return null;
    return text.split('\n\n').map((para, i) => (
      <p key={i} className="card-paragraph">{para}</p>
    ));
  };

  return (
    <div className="names-of-surya">
      <audio ref={audioRef} src={audioFiles[currentIndex]} onEnded={handleAudioEnded} preload="none" />

      <header className="names-header">
        <button className="back-button-names" onClick={onBack} aria-label="Go back">
          <BackArrow />
        </button>
        <h1 className="names-title">Names of Sūrya</h1>
      </header>

      <div className="progress-dots">
        {suryaNames.map((_, index) => (
          <button
            key={index}
            className={`progress-dot ${index === currentIndex ? 'active' : ''} ${index < currentIndex ? 'completed' : ''}`}
            onClick={() => { setCurrentIndex(index); setIsFlipped(false); }}
            aria-label={`Go to name ${index + 1}`}
          />
        ))}
      </div>

      <div className="card-container">
        <div className={`name-card ${isFlipped ? 'flipped' : ''}`} onClick={handleFlip}>

          {!isFlipped ? (
            <div className="card-front">
              <p className="card-mantra-devanagari">{currentName.mantra}</p>
              <p className="card-iast">{currentName.iast}</p>
              <p className="card-pronunciation">{currentName.pronunciation}</p>
              <p className="card-mantra-translation">{currentName.mantraTranslation}</p>
              <div className="front-divider" />
              <p className="card-essence">{currentName.essence}</p>
              <button
                className={`audio-play-button ${isPlaying ? 'playing' : ''}`}
                onClick={handlePlayAudio}
                aria-label={isPlaying ? 'Stop chant' : 'Play chant'}
              >
                <img src={isPlaying ? mutedIcon : volumeIcon} alt="" className="volume-icon" />
                <span className="audio-label">{isPlaying ? 'Stop' : 'Hear the mantra'}</span>
              </button>
            </div>

          ) : (
            <div className="card-back">
              <div className="card-back-inner">
                <div className="card-back-content" ref={contentRef} onScroll={handleScroll}>

                  <div className="back-header">
                    <p className="back-devanagari">{currentName.mantra}</p>
                    <p className="back-iast">{currentName.iast}</p>
                  </div>

                  <h4 className="section-title">Etymology</h4>
                  <div className="etymology-box">
                    <p className="etymology-root"><strong>{currentName.etymology.root}</strong> - {currentName.etymology.meaning}</p>
                    <p className="etymology-construction">{currentName.etymology.construction}</p>
                  </div>

                  {currentName.vedicMeaning && (<><h4 className="section-title">Vedic Meaning</h4><div className="section-content">{renderParagraphs(currentName.vedicMeaning)}</div></>)}

                  {currentName.gitaVerse && (
                    <div className="scripture-verse-block">
                      <p className="verse-devanagari">{currentName.gitaVerse.devanagari}</p>
                      <p className="verse-transliteration">{currentName.gitaVerse.transliteration}</p>
                      <p className="verse-translation">{currentName.gitaVerse.translation}</p>
                      <p className="verse-source">- {currentName.gitaVerse.source}</p>
                      {currentName.gitaContext && <p className="verse-context">{currentName.gitaContext}</p>}
                    </div>
                  )}

                  {currentName.principle && (<><h4 className="section-title">The Principle</h4><div className="section-content">{renderParagraphs(currentName.principle)}</div></>)}

                  {currentName.pose && (
                    <>
                      <h4 className="section-title">
                        In the Pose
                        <span className="pose-name-inline"> - {currentName.pose.name}</span>
                      </h4>
                      <div className="section-content">{renderParagraphs(currentName.pose.guidance)}</div>
                    </>
                  )}

                  {currentName.contemplation && (<><h4 className="section-title">Contemplation</h4><p className="contemplation-text">{currentName.contemplation}</p></>)}
                  {currentName.sankalpa && (<><h4 className="section-title">Saṅkalpa</h4><p className="sankalpa-text">{currentName.sankalpa}</p></>)}

                  {currentName.scripturalReferences && currentName.scripturalReferences.length > 0 && (
                    <>
                      <h4 className="section-title">Scriptural References</h4>
                      <ul className="references-list">
                        {currentName.scripturalReferences.map((ref, idx) => (
                          <li key={idx} className="reference-item">
                            <span className="reference-text">{ref.text}</span>
                            {ref.verses && <span className="reference-verses"> {ref.verses}</span>}
                            {ref.description && <p className="reference-description">{ref.description}</p>}
                            {ref.quote && <p className="reference-quote">"{ref.quote}"</p>}
                            {ref.translation && <p className="reference-translation">- {ref.translation}</p>}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>

                {isScrollable && (
                  <div className="card-back-scrollbar-track" aria-hidden="true">
                    <div className="card-back-scrollbar-thumb" style={{ top: `${scrollProgress * 100}%` }}>
                      <SunIcon color="#d4af37" size={20} />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <p className="tap-hint">{isFlipped ? 'Tap card to return' : 'Tap card to explore'}</p>

      <div className="navigation-buttons">
        <button className="nav-button nav-previous" onClick={handlePrevious}>
          <BackArrow /> Previous
        </button>
        <button className="complete-button" onClick={handleMarkComplete}>
          Mark Complete &amp; Continue
        </button>
        <button className="nav-button nav-next" onClick={handleNext}>
          Next
        </button>
      </div>
    </div>
  );
};

export default NamesOfSurya;
