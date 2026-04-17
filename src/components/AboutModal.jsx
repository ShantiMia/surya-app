import React, { useEffect } from 'react';
import './AboutModal.css';
import pratyabhijnaLogo from '../assets/images/pratyabhijna-logo.png';

const AboutModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          &#x2715;
        </button>

        {/* ── Branding ── */}
        <div className="modal-logo">
          <img
            src={pratyabhijnaLogo}
            alt="Pratyabhijna"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.parentElement.innerHTML = '<div class="logo-placeholder-modal">प्र</div>';
            }}
          />
        </div>

        <p className="modal-devanagari">प्रत्यभिज्ञा</p>
        <p className="modal-brand-name">First Light Studio</p>
        <a
          href="https://www.thefirstlight.studio"
          target="_blank"
          rel="noopener noreferrer"
          className="pratyabhijna-link"
        >
          www.thefirstlight.studio
        </a>

        <div className="dedication-text">

          <div className="dedication-divider"><span>* * *</span></div>

          {/* ── Dedication ── */}
          <p className="dedication-title">
            Dedicated to<br />
            <strong>DrJi</strong>
          </p>

          <p className="dedication-body">
            Inspired by DrJi's love for the twelve names of Surya. Built in devotion to the living transmission from which they come. This app exists because of his reverence for Surya, his devotion to the tradition, and his willingness to share both freely.
          </p>

          <p className="dedication-closing">
            May this illuminate all who inquire into Truth.
          </p>

          <p className="modal-om-devanagari">ॐ तत्सत्</p>
          <p className="dedication-om">Om Tat Sat</p>

          <div className="dedication-divider"><span>* * *</span></div>

          {/* ── First Light Studio intro ── */}
          <div className="first-light-intro">
            <p className="first-light-body">
              First Light Studio offers a growing range of tools for those who want to know themselves a little more truly.
            </p>
            <p className="first-light-body">
              There is a quiet misconception at the heart of most seeking - that something is missing, that we need to learn more, become more, acquire something we do not yet have. What we offer here rests on a different understanding: one that is very old, and very simple.
            </p>
            <p className="first-light-body first-light-italic">
              You are not on your way to something. You are already it.
            </p>
            <p className="first-light-body">
              Every practice here is not a ladder toward arrival but a doorway into what is already present - a moment of stillness, a quality of attention, a recognition that was always available, waiting only to be noticed. Like remembering something you never actually forgot.
            </p>
          </div>

          <div className="dedication-divider"><span>* * *</span></div>

          {/* ── With thanks ── */}
          <p className="with-thanks">with thanks to</p>

          <div className="profiles-section">

            {/* Swamiji */}
            <div className="profile">
              <h3 className="profile-name">Swami Prabodh Chaithanya</h3>
              <p className="profile-role">Vedic Philosophy · Chanting · Meditation</p>
              <p className="profile-bio">
                Swamiji is a Vedanta teacher of rare depth and precision, trained in an unbroken lineage that runs through Swami Chinmayananda and Swami Dayananda Saraswati of Arsha Vidya Gurukulam. He teaches in India and abroad with{' '}
                <a href="https://yogasatyaswarupa.org" target="_blank" rel="noopener noreferrer" className="bio-link">Yoga Satya Swarupa</a>
                , and has served as a guest lecturer in Vedic Philosophy at AyurYoga Eco‑Ashram, Mysore, since 2013. His book{' '}
                <a href="https://www.amazon.com.au/ZERO-GRAVITY-LIVING-cook-enlightenment-ebook/dp/B09PZ9116V" target="_blank" rel="noopener noreferrer" className="bio-link">Zero Gravity Living</a>
                {' '}distils what three decades of study and service have made available: a clear, practical meeting with non‑dual awareness - not as a goal to attain, but as what has quietly been true all along.
              </p>
              <p className="profile-bio profile-gratitude">
                Heartfelt thanks to Swamiji for the gift of his voice, chanting the invocations and each of the names that brings this app to life.
              </p>
            </div>

            <div className="profile-divider" />

            {/* DrJi */}
            <div className="profile">
              <h3 className="profile-name">DrJi</h3>
              <p className="profile-role">Yoga · Therapist · Co-founder of First Light Studio</p>
              <p className="profile-bio">
                Born in southwestern France, DrJi brings a rare breadth to his teaching - philosophy, linguistics, and semiology woven together with decades of embodied practice in Yoga, Ayurveda, Martial Arts, Qi Gong, Tibetan Yoga, and deep meditation, with Patanjali's Yoga Sutras as its living core. Trained for twelve years in the Iyengar tradition before moving into a Yoga-Ayurveda integrative practice, his teaching carries a quiet rigour and transmission that sets it apart from much contemporary Yoga. Co-founder of the First Light Studio, he also offers relationship therapy via{' '}
                <a href="https://stillheart.space" target="_blank" rel="noopener noreferrer" className="bio-link">Still Heart Psychology</a>
                ,{' '}
                <a href="https://yogasatyaswarupa.org" target="_blank" rel="noopener noreferrer" className="bio-link">co-facilitates</a>
                {' '}retreats and workshops on Yoga and Vedic Philosophy in Australia and abroad, and shares Tantric Poetry transmissions with each new and full moon through his Substack,{' '}
                <a href="https://templedusilence.substack.com" target="_blank" rel="noopener noreferrer" className="bio-link">Temple Du Silence</a>
                .
              </p>
              <p className="profile-bio profile-gratitude">
                Deep gratitude to DrJi for being a living bearer of Yoga in its fullness - a rare and luminous presence in the modern world. He lends his form to the asana images and his wisdom to its words, supporting this app to transmit truth.
              </p>
            </div>

          </div>

          <div className="dedication-divider"><span>* * *</span></div>

          <p className="version-note">Version 1.0</p>

        </div>
      </div>
    </div>
  );
};

export default AboutModal;
