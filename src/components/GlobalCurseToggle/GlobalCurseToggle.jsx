import React, { useState, useEffect } from 'react';
import './GlobalCurseToggle.css';

const GlobalCurseToggle = () => {
  const [isCursed, setIsCursed] = useState(false);

  useEffect(() => {
    // Apply or remove curse class from all layers
    const applyCurseToLayers = () => {
      const layers = document.querySelectorAll('[class*="layer-section"]');
      layers.forEach(layer => {
        if (isCursed) {
          layer.classList.add('global-curse-active');
        } else {
          layer.classList.remove('global-curse-active');
        }
      });
    };

    applyCurseToLayers();
  }, [isCursed]);

  const toggleCurse = () => {
    setIsCursed(!isCursed);
  };

  return (
    <div className="global-curse-toggle-container">
      <button 
        className={`global-curse-toggle ${isCursed ? 'active' : ''}`}
        onClick={toggleCurse}
        aria-label={isCursed ? 'Heal the Abyss curse' : 'Activate the Abyss curse'}
      >
        <div className="abyss-runes">⟁ ⏣ ⍜ ⎐ ⌇ ⎑</div>
        <div className="heal-energy"></div>
        <div className="curse-energy"></div>
        <div className="toggle-switch">
          <span className="toggle-icon">{isCursed ? '☠️' : '🛡️'}</span>
        </div>
        <div className="toggle-labels">
          <span className="toggle-label heal">HEAL</span>
          <span className="toggle-label curse">CURSE</span>
        </div>
      </button>
    </div>
  );
};

export default GlobalCurseToggle;