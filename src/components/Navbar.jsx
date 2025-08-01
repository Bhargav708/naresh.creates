import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(prev => !prev);
  const closeMenu = () => setIsOpen(false);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth', // Smooth scroll to top
    });
  };

  // Combined function: scroll + close mobile menu
  const handleLinkClick = () => {
    scrollToTop();
    closeMenu();
  };

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="navbar-container">
        <Link to="/" className="logo" onClick={handleLinkClick}>
          naresh.creates
        </Link>

        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? <FiX size={26} /> : <FiMenu size={26} />}
        </div>

        {/* Desktop Menu */}
        <ul className="nav-links-desktop">
          <li><NavLink to="/" onClick={handleLinkClick}>Home</NavLink></li>
          <li><NavLink to="/services" onClick={handleLinkClick}>Services</NavLink></li>
          <li><NavLink to="/about" onClick={handleLinkClick}>About</NavLink></li>
        </ul>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="mobile-menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
            >
              <ul>
                <li><NavLink to="/" onClick={handleLinkClick}>Home</NavLink></li>
                <li><NavLink to="/services" onClick={handleLinkClick}>Services</NavLink></li>
                <li><NavLink to="/about" onClick={handleLinkClick}>About</NavLink></li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;
