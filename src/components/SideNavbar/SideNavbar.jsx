import React, { useState } from 'react';
import './SideNavbar.css';

const SideNavbar = ({ isExpanded, toggleNavbar }) => {
  const [showUnknownCard, setShowUnknownCard] = useState(false);
  const [unknownLayerName, setUnknownLayerName] = useState('');

  const layerData = [
    { id: 'layer1', name: 'The Edge of the Abyss' },
    { id: 'layer2', name: 'Sea of Corpses' },
    { id: 'layer3', name: 'The Capital of the Unreturned' },
    { id: 'layer4', name: 'The Goblets of Giants (Unknown)' },
    { id: 'layer5', name: 'Forest of Temptation (Unknown)' },
    { id: 'layer6', name: 'The Great Fault (Unknown)' }
  ];

  const handleLayerClick = (layer) => {
    if (layer.name.includes('(Unknown)')) {
      // Show the unknown card instead of scrolling
      setUnknownLayerName(layer.name.replace(' (Unknown)', ''));
      setShowUnknownCard(true);
    } else {
      // Close the navbar and scroll to the layer
      toggleNavbar();
      
      // Wait for the navbar to close before scrolling
      setTimeout(() => {
        const element = document.getElementById(layer.id);
        if (!element) return;
        
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - 100; // Adjust for any fixed headers
        
        // Create a more natural scrolling effect
        let startPosition = window.pageYOffset;
        let distance = offsetPosition - startPosition;
        let startTime = null;
        let duration = Math.min(2000, Math.abs(distance) * 1.2); // Duration based on distance
        
        function animation(currentTime) {
          if (startTime === null) startTime = currentTime;
          let timeElapsed = currentTime - startTime;
          let progress = Math.min(timeElapsed / duration, 1);
          
          // Ease function for more natural acceleration/deceleration
          progress = progress < 0.5 
            ? 2 * progress * progress 
            : -1 + (4 - 2 * progress) * progress;
          
          window.scrollTo(0, startPosition + distance * progress);
          
          if (timeElapsed < duration) {
            requestAnimationFrame(animation);
          }
        }
        
        requestAnimationFrame(animation);
      }, 400); // Match the navbar closing animation time
    }
  };

  const closeUnknownCard = () => {
    setShowUnknownCard(false);
  };

  return (
    <>
      <div className={`side-navbar ${isExpanded ? 'open' : ''}`}>
        <div className="parchment-texture"></div>
        <div className="map-stains"></div>
        <div className="map-wear"></div>
        
        <div className="nav-header">
          <h3 className="nav-title">Abyss Map</h3>
          <div className="title-underline"></div>
        </div>
        
        <div className="layers-list">
          {layerData.map((layer) => (
            <div 
              key={layer.id}
              className="layer-link"
              onClick={() => handleLayerClick(layer)}
            >
              <span className="link-marker">•</span>
              {layer.name}
            </div>
          ))}
        </div>
        
        <div className="map-creases"></div>
        <div className="compass-rose">♁</div>
      </div>
      
      <button 
        className={`nav-toggle ${isExpanded ? 'open' : ''}`}
        onClick={toggleNavbar}
      >
        <span className="toggle-icon">{isExpanded ? '✕' : '🔎'}</span>
      </button>
      
      {isExpanded && <div className="nav-overlay" onClick={toggleNavbar}></div>}
      
      {/* Unknown Layer Card */}
      {showUnknownCard && (
        <div className="unknown-card-overlay" onClick={closeUnknownCard}>
          <div className="unknown-card" onClick={(e) => e.stopPropagation()}>
            <div className="unknown-card-content">
              <h3>{unknownLayerName}</h3>
              <p>This area has not yet been explored.</p>
              <button className="unknown-card-close" onClick={closeUnknownCard}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SideNavbar;