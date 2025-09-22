// SecondLayer.jsx
import React, { useState, useEffect, useRef } from 'react';
import './SecondLayer.css';
import secondLayerBgImg from '../../assets/second-layer-images/sea-of-corpses.webp';
import rock1 from '../../assets/second-layer-images/l5-rock.svg';
import rock2 from '../../assets/second-layer-images/l5-rock-1.svg';
import rock3 from '../../assets/second-layer-images/l5-rock-2.svg';
import HangingBoard from './HangingBoard.';

const SecondLayer = () => {
  const [isCursed, setIsCursed] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const parallaxRefs = useRef([]);
  const bgImageRef = useRef(null);

  const scrollToNextLayer = () => {
  const element = document.getElementById('layer3'); // Or the next layer ID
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

   // Snowflake generation effect
  useEffect(() => {
    const generateSnowflakes = () => {
      const snowContainer = document.querySelector('.second-layer-snow');
      if (!snowContainer) return;
      
      // Clear existing snowflakes
      snowContainer.innerHTML = '';
      
      // Create 30 snowflakes (increased for denser effect)
      for (let i = 0; i < 30; i++) {
        const snowflake = document.createElement('div');
        snowflake.classList.add('second-layer-snowflake');
        
        // Random properties for each snowflake
        const size = Math.random() * 15 + 10; // Larger size: 10px to 25px
        const left = Math.random() * 120; // Random horizontal position
        const duration = Math.random() * 15 + 10; // 10 to 25 seconds
        const delay = Math.random() * 3; // 0 to 5 seconds delay
        const blur = Math.random() * 2 + 1; // 1 to 3px blur
        const opacity = Math.random() * 0.4 + 0.6; // 0.6 to 1.0 opacity
        
        // Apply the random properties
        snowflake.style.width = `${size}px`;
        snowflake.style.height = `${size}px`;
        snowflake.style.left = `${left}%`;
        snowflake.style.animationDuration = `${duration}s`;
        snowflake.style.animationDelay = `${delay}s`;
        snowflake.style.filter = `blur(${blur}px)`;
        snowflake.style.opacity = opacity;
        
        // Add to container
        snowContainer.appendChild(snowflake);
      }
    };
    
    // Generate snowflakes on component mount
    generateSnowflakes();
    
    // Regenerate on window resize for responsiveness
    window.addEventListener('resize', generateSnowflakes);
    
    return () => {
      window.removeEventListener('resize', generateSnowflakes);
    };
  }, []);

  // Function to add ref to parallax elements
  const addToParallaxRefs = (el, index) => {
    parallaxRefs.current[index] = el;
  };

  return (
    <section className="second-layer-section" id="layer2" ref={sectionRef}>
      
      {/* Background elements */}
      <div className="background-container">
        <img 
          ref={bgImageRef}
          src={secondLayerBgImg}
          alt="Abyss Background" 
          className="background-image"
        />
        <div className="second-overlay"></div>
      </div>

       <div className="second-layer-snow"></div>

      {/* Glowing purple snow effect */}
      <div className="second-layer-snow">
        <div className="second-layer-snowflake"></div>
        <div className="second-layer-snowflake"></div>
        <div className="second-layer-snowflake"></div>
        <div className="second-layer-snowflake"></div>
        <div className="second-layer-snowflake"></div>
        <div className="second-layer-snowflake"></div>
        <div className="second-layer-snowflake"></div>
        <div className="second-layer-snowflake"></div>
        <div className="second-layer-snowflake"></div>
        <div className="second-layer-snowflake"></div>
        <div className="second-layer-snowflake"></div>
        <div className="second-layer-snowflake"></div>
        <div className="second-layer-snowflake"></div>
        <div className="second-layer-snowflake"></div>
        <div className="second-layer-snowflake"></div>
        <div className="second-layer-snowflake"></div>
        <div className="second-layer-snowflake"></div>
        <div className="second-layer-snowflake"></div>
        <div className="second-layer-snowflake"></div>
        <div className="second-layer-snowflake"></div>
      </div>
      
      {/* Content - NOT inside the background container */}
      <div className="second-layer-content">
        {/* Parallax elements with scroll effects */}
        
        <img 
          ref={(el) => addToParallaxRefs(el, 0)}
          src={rock1} 
          alt="Abyss Cliff" 
          className="parallax-element second-parallax-2" 
        />
        <img 
          ref={(el) => addToParallaxRefs(el, 1)}
          src={rock2} 
          alt="Abyss Cliff" 
          className="parallax-element second-parallax-3" 
        />
        <img 
          ref={(el) => addToParallaxRefs(el, 2)}
          src={rock3} 
          alt="Abyss Cloud" 
          className="parallax-element second-parallax-4" 
        />

        
        
        {/* Sea of Corpses particles and effects - only visible when cursed */}
        <div className="particle"></div>
<div className="particle"></div>
<div className="particle"></div>
<div className="particle"></div>
<div className="particle"></div>
<div className="static-effect"></div>
<div className="wave-distortion"></div>
<div className="ghost-apparition"></div>
<div className="ghost-apparition"></div>
<div className="blur-effect"></div>
      </div>

      <HangingBoard />

      <div className="scroll-down-arrow" onClick={scrollToNextLayer}>
  ⮟
</div>

      
    </section>
    
  );
};

export default SecondLayer;