import React from 'react';
import '../styles/Services.css';
import { motion } from 'framer-motion';

function Services() {
  const packages = [
    {
      title: 'Logo Starter',
      price: '₹3,000',
      features: [
        '3 Logo Concepts',
        '2 Rounds of Revisions',
        'Final Files (PNG, SVG, PDF)',
        '1 Premium Logo Mockup',
      ],
      timeline: '5 Days',
      advance: '₹1,500',
      note: 'You’re not just getting a logo. You’re getting visual credibility.',
    },
    {
      title: 'Visual Identity Pack',
      price: '₹5,000',
      features: [
        'Everything from Starter',
        'Color Palette',
        'Font Pairing Suggestions',
        'Brand Moodboard',
        '2 Brand Mockups',
      ],
      timeline: '6–7 Days',
      advance: '₹2,500',
      note: 'Great brands are remembered by their vibe, not just their logo.',
    },
    {
      title: 'Full Brand Starter Kit',
      price: '₹8,500',
      features: [
        'Everything above',
        'Brand Guidelines PDF',
        'Instagram Profile Preview',
        'Typography System',
        'Bonus Templates',
      ],
      timeline: '10 Days',
      advance: '₹4,250',
      note: 'This isn’t a cost. It’s the start of your business identity.',
    },
  ];

  return (
    <motion.section
      className="services modern"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <h1 className="services-title">Our Services</h1>
      <p className="subtitle">Choose the perfect package for your brand</p>

      <div className="service-grid">
        {packages.map((pack, index) => (
          <motion.div
            className="card"
            key={index}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.8 }}
            whileHover={{ scale: 1.03 }}
          >
            <h2>{pack.title}</h2>
            <p className="price">{pack.price}</p>
            <ul>
              {pack.features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
            <p className="timeline"><strong>Timeline:</strong> {pack.timeline}</p>
            <p className="advance"><strong>Advance:</strong> {pack.advance}</p>
            <p className="note">💡 {pack.note}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

export default Services;
