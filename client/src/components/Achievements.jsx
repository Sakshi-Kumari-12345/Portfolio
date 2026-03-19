import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, Star } from 'lucide-react';
import Reveal from './Reveal';

const achievements = [
  { text: "Solved 250+ problems on LeetCode", icon: <Trophy size={24} color="#f59e0b" /> },
  { text: "Professional Enhancement Award", icon: <Award size={24} color="#6366f1" /> },
  { text: "4 Achiever Badges from Coding Ninjas", icon: <Star size={24} color="#a855f7" /> }
];

function Achievements() {
  return (
    <section id="achievements" className="container">
      <Reveal>
        <div style={{ maxWidth: '1000px', margin: '0 auto', marginBottom: '2rem', width: '100%' }}>
          <h2 className="section-title" style={{ width: '100%', textAlign: 'left', margin: '0 0 4rem 0', display: 'block' }}>Achievements</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%' }}>
            {achievements.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.02, backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.5rem',
                  padding: '1.5rem 2rem',
                  width: '100%',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  borderRadius: '12px',
                  cursor: 'default',
                  transition: 'background-color 0.3s ease'
                }}
              >
                <div style={{
                  background: 'rgba(0, 0, 0, 0.2)',
                  padding: '1rem',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {item.icon}
                </div>
                <p style={{ fontSize: '1.3rem', color: 'var(--text-primary)', margin: 0, fontWeight: 500 }}>
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default Achievements;