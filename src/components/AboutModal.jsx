import React, { useEffect } from 'react';
import './AboutModal.css';
import pratyabhijnaLogo from '../assets/images/pratyabhijna-logo.png';

const AboutModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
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
        <p className="modal-brand-name">Pratyabhijna</p>
        <a
          href="https://www.pratyabhijna.com"
          target="_blank"
          rel="noopener noreferrer"
          className="pratyabhijna-link"
        >
          www.pratyabhijna.com
        </a>

        <div className="dedication-text">
          <div className="dedication-divider">
            <span>* * *</span>
          </div>

          <p className="dedication-title">
            Dedicated to<br />
            <strong>DrJi</strong>
          </p>

          <p className="dedication-body">
            Inspired by DrJi's love for the twelve names of Surya,
            honouring the traditional teachings whilst making them
            accessible to contemporary seekers.
          </p>

          <p className="dedication-closing">
            May this illuminate all who inquire into Truth.
          </p>

          <p className="dedication-om">Om Tat Sat</p>

          <div className="dedication-divider">
            <span>* * *</span>
          </div>

          <p className="with-thanks">with thanks to</p>

          <div className="profiles-section">

            <div className="profile">
              <h3 className="profile-name">Swami Prabodh Chaithanya</h3>
              <p className="profile-role">Vedanta · chanting · meditation</p>
              <p className="profile-bio">
                Swamiji is a Vedanta teacher of rare depth and precision, trained
                in an unbroken lineage that runs through Swami Chinmayananda and
                Swami Dayananda Saraswati of Arsha Vidya Gurukulam. He teaches
                in India and internationally, and has been guest lecturer of
                Vedanta at AyurYogaEcoAshram, Mysore since 2013. Author of{' '}
                <a
                  href="https://www.amazon.com.au/ZERO-GRAVITY-LIVING-cook-enlightenment-ebook/dp/B09PZ9116V?ref_=ast_author_dp&th=1&psc=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bio-link"
                >
                  Zero Gravity Living
                </a>
                , he lives in Haripad, Kerala.
              </p>
              <p className="profile-bio profile-gratitude">
                We are deeply grateful to Swamiji for the gift of his voice,
                the chanting of each of the twelve names that brings this app
                to life, and for his patient, rigorous cross-checking of its
                content to ensure fidelity to the Vedantic tradition.
              </p>
            </div>

            <div className="profile-divider" />

            <div className="profile">
              <h3 className="profile-name">DrJi</h3>
              <p className="profile-role">Yoga · co-founder · Pratyabhijna</p>
              <p className="profile-bio">
                Born in southwestern France, DrJi brings a rare breadth to his
                teaching - philosophy, linguistics, and semiology woven together
                with decades of embodied practice in Yoga, Ayurveda, Martial Arts,
                Qi Gong, Tibetan Yoga, and deep meditation, with Patanjali's Yoga
                Sutras as its living core. Trained for twelve years in the Iyengar
                tradition before moving into a Yoga-Ayurveda integrative practice,
                his teaching carries a quiet rigour and transmission that sets it
                apart from much contemporary Yoga. He co-facilitates retreats and
                workshops with Swamiji in India, Australia, and Europe, and shares
                Tantric Poetry transmissions with each new and full moon through
                his Substack,{' '}
                <a
                  href="https://templedusilence.substack.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bio-link"
                >
                  Temple Du Silence
                </a>
                .
              </p>
              <p className="profile-bio profile-gratitude">
                Deep gratitude to DrJi for being a living bearer of Yoga in
                its fullness - a rare and luminous presence in the modern world.
                This app exists because of his reverence for Surya, his devotion
                to the tradition, and his willingness to share both freely.
              </p>
            </div>

          </div>

          <div className="dedication-divider">
            <span>* * *</span>
          </div>

          <p className="version-note">Version 1.0</p>

        </div>
      </div>
    </div>
  );
};

export default AboutModal;
