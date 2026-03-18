import React from 'react';
import './PatanjaliYogaSutras.css';

const PatanjaliYogaSutras = ({ onBack }) => {
  return (
    <div className="patanjali-container">
      <button className="back-arrow-patanjali" onClick={onBack}>
        ←
      </button>
      
      <div className="coming-soon-content">
        <h1 className="coming-soon-title">Patanjali Yoga Sutras</h1>
        <div className="coming-soon-symbol">🕉️</div>
        <p className="coming-soon-message">Coming Soon</p>
        <p className="coming-soon-description">
          We are preparing a beautiful exploration of the sacred Yoga Sutras of Patanjali. 
          This timeless wisdom will soon be available for your study and contemplation.
        </p>
      </div>
    </div>
  );
};

export default PatanjaliYogaSutras;
