// HangingBoard.jsx
import React, { useState } from 'react';
import './HangingBoard.css';

const HangingBoard = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
    }, 300);
  };

  return (
    <>
      <button 
        className="hanging-board-btn" 
        onClick={() => setIsOpen(true)}
      >
        <span className="hanging-btn-symbol">⚔</span>
        <span className="hanging-btn-glow"></span>
      </button>
      
      <div className={`hanging-board-container ${isOpen ? 'hanging-visible' : ''} ${isClosing ? 'hanging-closing' : ''}`}>
        <div className="hanging-map-board" id="hanging-board">
          <div className="hanging-ceiling-hook"></div>
          <div className="hanging-strings"></div>
          
          {/* Decorative elements */}
          <div className="hanging-map-corner hanging-tl"></div>
          <div className="hanging-map-corner hanging-tr"></div>
          <div className="hanging-map-corner hanging-bl"></div>
          <div className="hanging-map-corner hanging-br"></div>
          
          <div className="hanging-map-stain hanging-s1"></div>
          <div className="hanging-map-stain hanging-s2"></div>
          <div className="hanging-map-stain hanging-s3"></div>
          
          <button 
            className="hanging-close-btn" 
            onClick={handleClose}
          >
            ×
          </button>
          
          <h2 className="hanging-map-title">THE SEA OF CORPSES</h2>
          <div className="hanging-map-content">
            <div className="hanging-layer-info">
              <h3>Fifth Layer - Depth: 12,000-13,000 meters</h3>
              <p className="hanging-layer-description">The Foretold Sea of Corpses is a treacherous layer filled with the remains of countless explorers and creatures, where the curse manifests as complete sensory deprivation.</p>
              
              <div className="hanging-info-grid">
                <div className="hanging-info-item">
                  <h4>Environment</h4>
                  <p>A vast ocean surrounded by icy walls, filled with strange fluid and littered with ancient beasts' and explorers' remains.</p>
                </div>
                
                <div className="hanging-info-item">
                  <h4>Flora & Fauna</h4>
                  <p>Corpse-Covered Sea Serpents, Amakagame (Tortoise-Tanks), and other bizarre creatures adapted to the extreme pressure.</p>
                </div>
                
                <div className="hanging-info-item">
                  <h4>Curse Effects</h4>
                  <p>Complete sensory deprivation, loss of all senses, intense confusion, vivid hallucinations, and unbearable pain when ascending.</p>
                </div>
                
                <div className="hanging-info-item">
                  <h4>Notable Locations</h4>
                  <p>Ido Front (last outpost), the Altar of the Absolute Boundary, and the Sunken City of Amalgam where ancient relics can be found.</p>
                </div>
              </div>
            
              
              <div className="hanging-warning-note">
                <h4>⚡ Delver's Warning</h4>
                <p>The Sea of Corpses marks the true point of no return. Few who venture beyond this layer ever return to tell the tale. The curse here is irreversible and transforms delvers into part of the sea itself.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HangingBoard;