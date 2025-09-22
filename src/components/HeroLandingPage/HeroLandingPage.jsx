// Enhanced HeroLandingPage.jsx
import React, { useState, useRef } from 'react';
import './HeroLandingPage.css';
import landpageImg from '../../assets/landing-page-images/abyss-image.webp'
import abyssMapImg from '../../assets/landing-page-images/made-in-abyss-map.jpg'

const HeroLandingPage = ({ scrollToFirstLayer }) => {
  const [isMapVisible, setIsMapVisible] = useState(false);
  const bgImageRef = useRef(null);

  const toggleMap = () => {
    setIsMapVisible(!isMapVisible);
  };

  // Enhanced scroll function with natural scrolling effect
  const scrollToLayer = () => {
    const element = document.getElementById('layer1');
    if (!element) return;
    
    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - 100; // Adjust for any fixed headers
    
    // Create a more natural scrolling effect
    let startPosition = window.pageYOffset;
    let distance = offsetPosition - startPosition;
    let startTime = null;
    let duration = Math.min(1500, Math.abs(distance) * 2); // Duration based on distance
    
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
  };

  // Mouse move effect for background image (same as FirstLayer)
  const handleMouseMove = (e) => {
    if (bgImageRef.current) {
      const x = (e.clientX - window.innerWidth / 2) / 25;
      const y = (e.clientY - window.innerHeight / 2) / 25;
      
      // Apply the transform to the background image
      bgImageRef.current.style.transform = `scale(1.05) translate(${x * 0.2}px, ${y * 0.2}px)`;
    }
  };

  return (
    <section 
      className="landing" 
      id="landing"
      onMouseMove={handleMouseMove}
    >
      {/* Background container - same structure as FirstLayer */}
      <div className="background-container">
        <img 
          ref={bgImageRef}
          src={landpageImg}
          alt="Abyss Background" 
          className="background-image"
        />
        <div className="overlay"></div>
      </div>
      
      <div className="landing-content">
        <div className="parchment-texture"></div>
        <div className="map-stains"></div>
        
        <h1 className="landing-title">MADE IN ABYSS</h1>
        <p className="landing-subtitle">Descend Into The Unknown</p>
        <p className="landing-description">
          The Abyss—a massive, mysterious chasm that plunges deep into the earth, filled with ancient relics 
          and strange creatures. Those who venture into its depths are known as Cave Raiders. But beware: 
          the deeper you go, the more severe the Curse of the Abyss becomes. Your journey into this enigmatic 
          world begins.
        </p>
        
        <div className="expedition-checklist">
          <h3 className="checklist-title">Essential Expedition Gear</h3>
          <div className="checklist-item">
            <span className="checklist-icon"><i className="fas fa-compass"></i></span>
            <span>Whistle & navigation tools</span>
          </div>
          <div className="checklist-item">
            <span className="checklist-icon"><i className="fas fa-axe"></i></span>
            <span>Pickaxe & excavation equipment</span>
          </div>
          <div className="checklist-item">
            <span className="checklist-icon"><i className="fas fa-shield-alt"></i></span>
            <span>Protection against the Curse</span>
          </div>
          <div className="checklist-item">
            <span className="checklist-icon"><i className="fas fa-book"></i></span>
            <span>Artifact identification manual</span>
          </div>
          <div className="checklist-item">
            <span className="checklist-icon"><i className="fas fa-first-aid"></i></span>
            <span>Medical supplies & antidotes</span>
          </div>
          <div className="checklist-item">
            <span className="checklist-icon"><i className="fas fa-utensils"></i></span>
            <span>Rations & water purification</span>
          </div>
        </div>
        
        <div className="button-group">
          <a className="expedition-button" href="#layer1" onClick={(e) => {
            e.preventDefault();
            scrollToLayer();
          }}>
            <span className="button-icon"><i className="fas fa-arrow-down"></i></span>
            Begin Descent
          </a>
          <button className="expedition-button map" onClick={toggleMap}>
            <span className="button-icon"><i className="fas fa-map"></i></span>
            View Abyss Map
          </button>
        </div>
      </div>

      <div className="scroll-down">
        <i className="fas fa-chevron-down"></i>
      </div>

      {/* Map Modal */}
      <div className={`map-modal ${isMapVisible ? 'active' : ''}`}>
        <div className="map-content">
          <span className="close-map" onClick={toggleMap}>&times;</span>
          <img 
            src={abyssMapImg} 
            alt="Detailed Map of The Abyss" 
            className="map-image" 
          />
        </div>
      </div>
    </section>
  );
};

export default HeroLandingPage;