import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="abyss-footer">
      
      <div className="footer-content">
        <div className="footer-section">
          <h3 className="footer-title">The Abyss Expedition</h3>
          <p className="footer-description">
            A fan-made interactive experience exploring the world of Made in Abyss.
          </p>
        </div>

         <div className="footer-content">
        <div className="footer-section">
          <h3 className="footer-title">Copyright</h3>
          <p className="footer-description">
             <p className="copyright">
          © {new Date().getFullYear()} Fan-made Project. Made in Abyss is the property of 
          Akihito Tsukushi, Takeshobo, and Kinema Citrus. 
          This site is not officially affiliated with the copyright holders.
        </p>
          </p>
        </div>
        
      </div>

       <div className="footer-content">
        <div className="footer-section">
          <h3 className="footer-title">Attribution</h3>
           <p className="attribution">
          All images and references are used for educational and fan purposes only. 
          No copyright infringement intended.
        </p>
        </div>
        
      </div>
        
      </div>
    
      
      <div className="compass-rose">♁</div>
    </footer>
  );
};

export default Footer;