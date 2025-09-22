// FirstLayerHangingBoard.jsx
import React, { useState } from 'react';
import './FirstLayerHangingBoard.css';

const FirstLayerHangingBoard = () => {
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
        className="first-layer-hanging-board-btn" 
        onClick={() => setIsOpen(true)}
      >
        <span className="first-layer-hanging-btn-symbol">🌿</span>
        <span className="first-layer-hanging-btn-glow"></span>
      </button>
      
      <div className={`first-layer-hanging-board-container ${isOpen ? 'first-layer-hanging-visible' : ''} ${isClosing ? 'first-layer-hanging-closing' : ''}`}>
        <div className="first-layer-hanging-map-board" id="first-layer-hanging-board">
          <div className="first-layer-hanging-ceiling-hook"></div>
          <div className="first-layer-hanging-strings"></div>
          
          {/* Decorative elements */}
          <div className="first-layer-hanging-map-corner first-layer-hanging-tl"></div>
          <div className="first-layer-hanging-map-corner first-layer-hanging-tr"></div>
          <div className="first-layer-hanging-map-corner first-layer-hanging-bl"></div>
          <div className="first-layer-hanging-map-corner first-layer-hanging-br"></div>
          
          <div className="first-layer-hanging-map-stain first-layer-hanging-s1"></div>
          <div className="first-layer-hanging-map-stain first-layer-hanging-s2"></div>
          <div className="first-layer-hanging-map-stain first-layer-hanging-s3"></div>
          
          <button 
            className="first-layer-hanging-close-btn" 
            onClick={handleClose}
          >
            ×
          </button>
          
          <h2 className="first-layer-hanging-map-title">THE EDGE OF THE ABYSS</h2>
          <div className="first-layer-hanging-map-content">
            <div className="first-layer-hanging-layer-info">
              <h3>First Layer - Depth: 0-1,350 meters</h3>
              <p className="first-layer-hanging-layer-description">The Edge of the Abyss is where all adventures begin, a beautiful yet dangerous frontier filled with strange flora and fauna.</p>
              
              <div className="first-layer-hanging-info-grid">
                <div className="first-layer-hanging-info-item">
                  <h4>Environment</h4>
                  <p>A lush forest with giant flowers, towering trees, and glowing vegetation. The air is clean and breathable, with occasional updrafts from the Abyss below.</p>
                </div>
                
                <div className="first-layer-hanging-info-item">
                  <h4>Flora & Fauna</h4>
                  <p>Fluffy-tailed Hanezeve, Crimson Splitjaws, Inbyo Narehate, and various exotic plants like the Sunwheel Flower and Curse-warding Plants.</p>
                </div>
                
                <div className="first-layer-hanging-info-item">
                  <h4>Curse Effects</h4>
                  <p>Mild dizziness and nausea when ascending. The effects are reversible if one returns to the surface quickly enough.</p>
                </div>
                
                <div className="first-layer-hanging-info-item">
                  <h4>Notable Locations</h4>
                  <p>Orth - the town built around the Abyss, the Seeker Camp, and the Bell of the Beginning that rings when delvers depart on expeditions.</p>
                </div>
              </div>
            
              
              <div className="first-layer-hanging-warning-note">
                <h4>🌿 Delver's Note</h4>
                <p>While the First Layer is relatively safe compared to deeper levels, novice delvers should still exercise caution. The environment can be unpredictable, and the curse effects become more severe the longer one stays.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FirstLayerHangingBoard;