import React from 'react';
import './Footer.css';
import { motion } from 'framer-motion';
import { FaInstagram, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth' // Smooth scroll
    });
  };

  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="footer-container">
        {/* Logo / About */}
        <div className="footer-about">
          <h2>naresh.creates</h2>
          <p>
            Crafting clean and professional brand identities to help your business
            stand out with confidence.
          </p>
          {/* Social Media Icons */}
          <div className="social-icons">
            <a
              href="https://instagram.com/naresh.creates"
              target="_blank"
              rel="noreferrer"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.linkedin.com/in/naresh-tippani-?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li>
              <Link to="/" onClick={scrollToTop}>Home</Link>
            </li>
            <li>
              <Link to="/services" onClick={scrollToTop}>Services</Link>
            </li>
            <li>
              <Link to="/about" onClick={scrollToTop}>About</Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-contact">
          <h3>Contact</h3>
          <p>Email: <a href="mailto:nareshtippani70@gmail.com">nareshtippani70@gmail.com</a></p>
          <p>Phone: <a href="tel:+919014903571">+91 9014903571</a></p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2025 naresh.creates — All Rights Reserved.</p>
      </div>
    </motion.footer>
  );
};

export default Footer;
