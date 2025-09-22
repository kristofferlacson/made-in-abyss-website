// SixthLayer.jsx
import React, { useState, useEffect, useRef } from 'react';
import './SixthLayer.css';
import sixthLayerBgImg from '../../assets/sixth-layer-images/layer-6.webp';
import sixth1 from '../../assets/sixth-layer-images/sixth-layer-1.svg';
import sixth2 from '../../assets/sixth-layer-images/sixth-layer-2.svg';
import sixth3 from '../../assets/sixth-layer-images/sixth-layer-3.svg';
import SixthLayerHangingBoard from './SixthLayerHangingBoard';

const SixthLayer = () => {
  const [isCursed, setIsCursed] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const parallaxRefs = useRef([]);
  const bgImageRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Add scroll-based parallax effect
            if (entry.target.classList.contains('parallax-element')) {
              entry.target.classList.add('scroll-parallax');
            }
          } else if (entry.target.classList.contains('parallax-element')) {
            // Fade out when leaving viewport
            entry.target.classList.remove('visible');
            entry.target.classList.remove('scroll-parallax');
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    // Observe all parallax elements
    parallaxRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    // Observe content wrapper
    if (contentRef.current) observer.observe(contentRef.current);

    // Scroll-based parallax effect
    const handleScroll = () => {
      parallaxRefs.current.forEach((element, index) => {
        if (element && element.classList.contains('visible')) {
          const scrollY = window.scrollY;
          const elementTop = element.getBoundingClientRect().top;
          const speed = 0.1 + (index * 0.05); // Different speed for each element
          const rotate = scrollY * 0.01;
          
          element.style.setProperty('--scroll-y', `${scrollY * speed}px`);
          element.style.setProperty('--scroll-rotate', `${rotate}deg`);
        }
      });
    };

    // Mouse move effect for background image
    const handleMouseMove = (e) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        // Only apply effect when section is in view
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const x = (e.clientX - window.innerWidth / 2) / 25;
          const y = (e.clientY - window.innerHeight / 2) / 25;
          setMousePosition({ x, y });
          
          // Apply the transform to the background image
          if (bgImageRef.current) {
            bgImageRef.current.style.transform = `scale(1.05) translate(${x * 0.2}px, ${y * 0.2}px)`;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Function to add ref to parallax elements
  const addToParallaxRefs = (el, index) => {
    parallaxRefs.current[index] = el;
  };

  return (
    <section className="sixth-layer-section" id="layer3" ref={sectionRef}>
      
      {/* Background elements */}
      <div className="background-container">
        <img 
          ref={bgImageRef}
          src={sixthLayerBgImg}
          alt="Sixth Layer Abyss Background" 
          className="background-image"
        />
        <div className="sixth-overlay"></div>
      </div>
      
      {/* Content - NOT inside the background container */}
      <div className="sixth-layer-content">
        {/* Parallax elements with scroll effects */}
        <img 
          ref={(el) => addToParallaxRefs(el, 0)}
          src={sixth1} 
          alt="Sixth Layer Structure" 
          className="parallax-element sixth-parallax-1" 
        />
        <img 
          ref={(el) => addToParallaxRefs(el, 1)}
          src={sixth2} 
          alt="Sixth Layer Formation" 
          className="parallax-element sixth-parallax-2" 
        />
        <img 
          ref={(el) => addToParallaxRefs(el, 2)}
          src={sixth3} 
          alt="Sixth Layer Atmosphere" 
          className="parallax-element sixth-parallax-3" 
        />
      </div>
      <SixthLayerHangingBoard/>
      
    </section>
  );
};

export default SixthLayer;