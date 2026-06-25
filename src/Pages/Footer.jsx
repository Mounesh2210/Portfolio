import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="custom-footer">
      <div className="footer-container">
        
        <div className="footer-column brand-column">
          <h2 className="footer-logo">
            MOU<span>NESH</span>
          </h2>
          <p className="footer-description">
            Professional Full Stack Django Developer specializing in Python, Django, 
            React JS, MySQL, REST APIs, and modern responsive web applications. I 
            help businesses build secure, scalable, and SEO-friendly digital solutions.
          </p>
        </div>

        <div className="footer-column links-column">
          <h3 className="column-title">Quick Links</h3>
          <ul className="footer-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About Me</a></li>
            <li><a href="#skills">Technical Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            {/* <li><a href="#hire">Hire Me</a></li> */}
          </ul>
        </div>

        <div className="footer-column contact-column">
          <h3 className="column-title">Contact Information</h3>
          <ul className="contact-info-list">
            <li><i className="ri-phone-fill"></i>+91 9791731075</li>
            <li><i className="ri-mail-fill"></i>mouneshvaiyapurisamy@gmail.com</li>
            <li><i className="ri-map-pin-2-fill"></i>Karumathampatti, Coimbatore, Tamil Nadu</li>
          </ul>
        </div>

      </div>

      <div className="footer-social-row">
        <a href="https://github.com/Mounesh2210" target="_blank" rel="noreferrer" className="social-circle">
          <i className="ri-github-fill"></i>
        </a>
        <a href="https://www.linkedin.com/in/mounesh-vaiyapurisamy-417871282/" target="_blank" rel="noreferrer" className="social-circle">
          <i className="ri-linkedin-fill"></i>
        </a>
        <a href="https://wa.me/919791731075" target="_blank" rel="noopener noreferrer" className="social-circle">
            <i className="ri-whatsapp-line"></i>
        </a>
        <a href="https://mail.google.com/mail/?view=cm&fs=1&to=mouneshvaiyapurisamy@gmail.com" target="_blank" rel="noopener noreferrer" className="social-circle">
            <i className="ri-mail-fill"></i>
        </a>
      </div>

      <hr className="footer-divider" />

      <div className="footer-bottom">
        <p>© 2026 Mounesh Vaiyapurisamy | Professional Full Stack Python Developer | All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;