import React from 'react';
import '../styles/About.css';
import { motion } from 'framer-motion';

function About() {
  return (
    <motion.section
      className="about gradient-theme"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <div className="about-content">
        <h1>✨ About Me – naresh.creates</h1>
        <p>
          Hi, I’m Naresh — a logo and brand identity designer helping startups, creators, 
          and local businesses turn their ideas into real, recognizable brands.
        </p>
        <p>
          My journey into design started not with formal training, but with curiosity — and 
          the drive to create something that feels right. Over the last few months, I’ve 
          worked with growing brands, rebranded small vendors, and explored how a simple 
          design decision can change how people see a business.
        </p>
        <p>
          But I don’t just make things look good. 
          I help brands <strong>look real, feel aligned, and stand out.</strong>
        </p>

        <h2>🎯 My Philosophy</h2>
        <ul>
          <li><strong>Research-first thinking</strong> – Understand your brand, market, and competitors before designing.</li>
          <li><strong>Adaptive style</strong> – Bold, minimal, fun, or premium — I design based on your brand, not trends.</li>
          <li><strong>Real collaboration</strong> – I work as a partner, not just a designer, to tell your story clearly and confidently.</li>
        </ul>

        <h2>🛠 What I Do</h2>
        <ul>
          <li><strong>Logo Design</strong> – Clean, confident, custom logos</li>
          <li><strong>Brand Identity Systems</strong> – Colors, typography, and visual style</li>
          <li><strong>Brand Guidelines</strong> – Keep your identity consistent</li>
        </ul>
      </div>
    </motion.section>
  );
}

export default About;
