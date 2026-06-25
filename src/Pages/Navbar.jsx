import React, { useState, useEffect } from 'react';
import './Navbar.css';

function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  // State to manage whether the mobile menu side panel is open or closed
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const sections = document.querySelectorAll('section, main, div[id]');
    
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  // Closes the menu drawer automatically when any link is clicked on mobile
  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div>
      <header className="navbar-header">
        <div className="navbar-logo">
          MOU<span>NESH</span>
        </div>
        
        {/* CRITICAL FIX: The template literal below injects 'mobile-open' dynamically when clicked */}
        <nav className={`navbar-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <a href="#home" className={activeSection === 'home' ? 'active' : ''} onClick={handleLinkClick}>Home</a>
          <a href="#about" className={activeSection === 'about' ? 'active' : ''} onClick={handleLinkClick}>About</a>
          <a href="#skills" className={activeSection === 'skills' ? 'active' : ''} onClick={handleLinkClick}>Skills</a>
          <a href="#projects" className={activeSection === 'projects' ? 'active' : ''} onClick={handleLinkClick}>Projects</a>
          <a href="#contact" className={activeSection === 'contact' ? 'active' : ''} onClick={handleLinkClick}>Contact</a>
        </nav>

        {/* This button changes icons and toggles the true/false state when clicked */}
        <button className="mobile-menu-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Toggle navigation menu">
          <i className={isMobileMenuOpen ? "ri-close-line" : "ri-menu-line"}></i>
        </button>
      </header>
    </div>
  );
}

export default Navbar;