// SixthLayerHangingBoard.jsx
import React, { useState } from 'react';
import './SixthLayerHangingBoard.css';

const SixthLayerHangingBoard = () => {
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
        className="sixth-layer-hanging-board-btn" 
        onClick={() => setIsOpen(true)}
      >
        <span className="sixth-layer-hanging-btn-symbol">⚰️</span>
        <span className="sixth-layer-hanging-btn-glow"></span>
      </button>
      
      <div className={`sixth-layer-hanging-board-container ${isOpen ? 'sixth-layer-hanging-visible' : ''} ${isClosing ? 'sixth-layer-hanging-closing' : ''}`}>
        <div className="sixth-layer-hanging-map-board" id="sixth-layer-hanging-board">
          <div className="sixth-layer-hanging-ceiling-hook"></div>
          <div className="sixth-layer-hanging-strings"></div>
          
          {/* Decorative elements */}
          <div className="sixth-layer-hanging-map-corner sixth-layer-hanging-tl"></div>
          <div className="sixth-layer-hanging-map-corner sixth-layer-hanging-tr"></div>
          <div className="sixth-layer-hanging-map-corner sixth-layer-hanging-bl"></div>
          <div className="sixth-layer-hanging-map-corner sixth-layer-hanging-br"></div>
          
          <div className="sixth-layer-hanging-map-stain sixth-layer-hanging-s1"></div>
          <div className="sixth-layer-hanging-map-stain sixth-layer-hanging-s2"></div>
          <div className="sixth-layer-hanging-map-stain sixth-layer-hanging-s3"></div>
          
          <button 
            className="sixth-layer-hanging-close-btn" 
            onClick={handleClose}
          >
            ×
          </button>
          
          <h2 className="sixth-layer-hanging-map-title">THE CAPITAL OF THE UNRETURNED</h2>
          <div className="sixth-layer-hanging-map-content">
            <div className="sixth-layer-hanging-layer-info">
              <h3>Sixth Layer - Depth: 12,000-15,500 meters</h3>
              <p className="sixth-layer-hanging-layer-description">The Capital of the Unreturned is the final known layer of the Abyss, a place of unimaginable danger where no one has returned from alive.</p>
              
              <div className="sixth-layer-hanging-info-grid">
                <div className="sixth-layer-hanging-info-item">
                  <h4>Environment</h4>
                  <p>A surreal landscape of impossible geometry. An eerie silence hangs thick, broken only by whispers. The very environment fights against intruders.</p>
                </div>
                
                <div className="sixth-layer-hanging-info-item">
                  <h4>Flora & Fauna</h4>
                  <p>Incomprehensible creatures, twisted Narehate, and flora defying classification—all permanently warped by the curse.</p>
                </div>
                
                <div className="sixth-layer-hanging-info-item">
                  <h4>Curse Effects</h4>
                  <p>Irreversible and instantaneous loss of humanity. The body twists into a horrific form as the mind is completely erased upon ascent.</p>
                </div>
                
                <div className="sixth-layer-hanging-info-item">
                  <h4>Notable Locations</h4>
                  <p>The Capital - a city of twisted structures, the Altar of the Absolute Boundary, and the rumored Final Maelstrom leading deeper into the Abyss.</p>
                </div>
              </div>
            
              
              <div className="sixth-layer-hanging-warning-note">
                <h4>⚰️ White Whistle's Warning</h4>
                <p>The Sixth Layer represents the absolute limit of human exploration. Beyond this point lies only certain death or worse - complete loss of one's humanity. Only the most determined White Whistles dare venture here, and none have ever returned to tell their tale.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SixthLayerHangingBoard;