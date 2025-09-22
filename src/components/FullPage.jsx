// FullPage.jsx
import React, { useState, useRef } from "react";
import HeroLandingPage from "./HeroLandingPage/HeroLandingPage";
import "./HeroLandingPage/HeroLandingPage.css";
import FirstLayer from "./FirstLayer/FirstLayer";
import SecondLayer from "./SecondLayer/SecondLayer";
import SideNavbar from './SideNavbar/SideNavbar';
import SixthLayer from "./SixthLayer/SixthLayer";
import GlobalCurseToggle from './GlobalCurseToggle/GlobalCurseToggle';
import './FullPage.css';
import SpaceLayer from "./SpaceLayer/SpaceLayer";
import Footer from "./Footer/Footer";

const FullPage = () => {
  const [isNavbarExpanded, setIsNavbarExpanded] = useState(false);
  const firstLayerRef = useRef(null);
  const sectionsContainerRef = useRef(null);
  
  const toggleNavbar = () => {
    setIsNavbarExpanded(!isNavbarExpanded);
  };

  const scrollToFirstLayer = (e) => {
    if (e) e.preventDefault();
    
    if (firstLayerRef.current && sectionsContainerRef.current) {
      // Get the position of the FirstLayer component relative to the sections container
      const firstLayerPosition = firstLayerRef.current.offsetTop;
      
      // Smooth scroll to the FirstLayer
      sectionsContainerRef.current.scrollTo({
        top: firstLayerPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className={`fullpage-container ${isNavbarExpanded ? 'navbar-expanded' : 'navbar-collapsed'}`}>
      <div className="navbar-section">
        <SideNavbar isExpanded={isNavbarExpanded} toggleNavbar={toggleNavbar} />
      </div>
      
      <div className="sections-container" ref={sectionsContainerRef}>
        <GlobalCurseToggle />
        
        <section className="landing-page">
          <div className="background-overlay">
            <div className="bottom-gradient"></div>
          </div>
          <HeroLandingPage scrollToFirstLayer={scrollToFirstLayer} />
        </section>
        
        <section className="first-layer-section" id="layer1" ref={firstLayerRef}>
          <div className="background-overlay">
            <div className="top-gradient"></div>
            <div className="bottom-gradient"></div>
          </div>
          <FirstLayer />
        </section>

        <SpaceLayer />

        <section className="second-layer-section" id="layer2">
          <div className="background-overlay">
            <div className="top-gradient"></div>
            <div className="bottom-gradient"></div>
          </div>
          <SecondLayer />
        </section>

        <SpaceLayer />

         <section className="sixth-layer-section" id="layer3">
          <div className="background-overlay">
            <div className="top-gradient"></div>
            <div className="bottom-gradient"></div>
          </div>
          <SixthLayer />
        </section>

         <SpaceLayer />
          <SpaceLayer />


        <section className="footer-section">
          <Footer/>
        </section>

      </div>
    </div>
  );
};

export default FullPage;