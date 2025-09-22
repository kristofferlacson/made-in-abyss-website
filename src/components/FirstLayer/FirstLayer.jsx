// FirstLayer.jsx
import React, { useState, useEffect, useRef } from 'react';
import './FirstLayer.css';
import firstLayerBgImg from '../../assets/first-layer-images/first-layer-bg-img.webp';
import relic1 from '../../assets/first-layer-images/building.svg';
import relic2 from '../../assets/first-layer-images/first-layer-cliff.svg';
import relic3 from '../../assets/first-layer-images/clouds.svg';
import relic4 from '../../assets/first-layer-images/creatures.svg';
import FirstLayerHangingBoard from './FirstLayerHangingBoard';

const FirstLayer = () => {
  const [isCursed, setIsCursed] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const parallaxRefs = useRef([]);
  const bgImageRef = useRef(null);

  // Function to scroll to the next section (layer2)
  const scrollToNextLayer = () => {
    const element = document.getElementById('layer2');
    if (!element) return;
    
    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - 100; // Adjust for any fixed headers
    
    // Create a natural scrolling effect
    let startPosition = window.pageYOffset;
    let distance = offsetPosition - startPosition;
    let startTime = null;
    let duration = Math.min(1800, Math.abs(distance) * 2.5); // Slower scrolling
    
    function animation(currentTime) {
      if (startTime === null) startTime = currentTime;
      let timeElapsed = currentTime - startTime;
      let progress = Math.min(timeElapsed / duration, 1);
      
      // Ease function for natural acceleration/deceleration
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
    <section className="first-layer-section" id="layer1" ref={sectionRef}>
      
      {/* Background elements */}
      <div className="background-container">
        <img 
          ref={bgImageRef}
          src={firstLayerBgImg}
          alt="Abyss Background" 
          className="background-image"
        />
        <div className="first-overlay"></div>
      </div>
      
      {/* Content - NOT inside the background container */}
      <div className="first-layer-content">
        {/* Parallax elements with scroll effects */}
        <img 
          ref={(el) => addToParallaxRefs(el, 0)}
          src={relic1} 
          alt="Abyss Building" 
          className="parallax-element parallax-1" 
        />
        <img 
          ref={(el) => addToParallaxRefs(el, 1)}
          src={relic2} 
          alt="Abyss Cliff" 
          className="parallax-element parallax-2" 
        />
        <img 
          ref={(el) => addToParallaxRefs(el, 2)}
          src={relic3} 
          alt="Abyss Cloud" 
          className="parallax-element parallax-3" 
        />
        <img 
          ref={(el) => addToParallaxRefs(el, 3)}
          src={relic3} 
          alt="Abyss Cloud" 
          className="parallax-element parallax-4" 
        />
        <img 
          ref={(el) => addToParallaxRefs(el, 4)}
          src={relic4} 
          alt="Abyss Creature" 
          className="parallax-element parallax-5" 
        />
      </div>
      <FirstLayerHangingBoard />
      
     {/* Down arrow button */}
<div className="scroll-down-arrow" onClick={scrollToNextLayer}>
  ⮟
</div>
    </section>
  );
};

export default FirstLayer;