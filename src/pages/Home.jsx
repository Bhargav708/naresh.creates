import React from 'react';
import '../styles/Home.css';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  const handleViewPackages = () => {
    navigate('/services');
  };

  return (
    <motion.section
      className="home gradient-theme"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="home-content">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Building Visual Identities for Real Businesses
        </motion.h1>

        {/* First Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          I'm Naresh, a brand and logo designer helping startups and local
          businesses create clean, confident, and memorable brand identities
          that work.
        </motion.p>

        {/* Second & Third Paragraphs inside a motion.div */}
        <motion.div
          className="paragraph"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
        >
          <p>Real communication. Clean design. Honest work.
            Whether you're just starting your business or rebranding, I’ll guide you
            through the process — step by step — with care and clarity.
          </p>
        </motion.div>

        {/* Button */}
        <motion.div
          className="home-buttons"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <button className="btn primary" onClick={handleViewPackages}>
            View Packages
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default Home;
