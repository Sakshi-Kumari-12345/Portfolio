import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award } from 'lucide-react';
import Reveal from './Reveal';

const achievements = [
  { text: "Solved 300+ questions on LeetCode", image: "/leetcode.png", icon: <Trophy size={24} color="#f59e0b" /> },
  { text: "2nd runner up in centre for professional enhancment", image: "/enchancment.png", icon: <Award size={24} color="#6366f1" /> },
  { text: "4 achiever badges in Coding Ninjas", image: "/codingNinja.png", icon: <Award size={24} color="#6366f1" /> },
  { text: "4 badges in hackerrank", image: "/hackerrank.png", icon: <Award size={24} color="#6366f1" /> },
  { text: "450+ contributions on Github", image: "/github.png", icon: <Award size={24} color="#6366f1" /> }
];

function Achievements() {
  return (
    <section id="achievements" className="container">
      <Reveal>
        <div style={{ maxWidth: '1000px', margin: '0 auto', marginBottom: '2rem' }}>

          {/* HEADING (UNCHANGED) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '4rem' }}>
            <span className="font-mono" style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              padding: '0.3rem 0.8rem',
              borderRadius: '4px',
              color: 'var(--accent-salmon)'
            }}>
              05
            </span>

            <div style={{
              width: '2px',
              height: '40px',
              background: 'linear-gradient(to bottom, var(--accent-salmon), var(--accent-yellow))'
            }} />

            <h2 className="section-title" style={{
              margin: 0,
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              background: 'linear-gradient(90deg, var(--text-primary), var(--text-secondary))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Achievements
            </h2>
          </div>

          {/* 🔥 HIGHLIGHTED CARDS */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

            {achievements.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ scale: 1.02 }}
                style={{
                  padding: '1.5rem',
                  borderRadius: '18px',
                  background: 'rgba(10, 10, 20, 0.6)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',

                  /* 🔥 ALWAYS GLOW */
                  border: '1px solid rgba(139,92,246,0.6)',
                  boxShadow: `
                    0 0 15px rgba(99,102,241,0.6),
                    0 0 30px rgba(168,85,247,0.4),
                    inset 0 0 10px rgba(139,92,246,0.15)
                  `,

                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.2rem',
                  transition: 'all 0.3s ease'
                }}
              >

                {/* IMAGE */}
                {item.image && (
                  <div style={{
                    borderRadius: '12px',
                    overflow: 'hidden',
                    border: '1px solid rgba(255,255,255,0.08)'
                  }}>
                    <img
                      src={item.image}
                      alt={item.text}
                      style={{
                        width: '100%',
                        height: 'auto',
                        display: 'block'
                      }}
                    />
                  </div>
                )}

                {/* CONTENT */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.2rem'
                }}>

                  {/* ICON */}
                  <div style={{
                    background: 'rgba(255,255,255,0.05)',
                    padding: '0.9rem',
                    borderRadius: '50%',
                    boxShadow: '0 0 10px rgba(139,92,246,0.4)'
                  }}>
                    {item.icon}
                  </div>

                  {/* TEXT */}
                  <p style={{
                    fontSize: '1.2rem',
                    color: 'white',
                    margin: 0,
                    fontWeight: 500
                  }}>
                    {item.text}
                  </p>

                </div>

              </motion.div>
            ))}

          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default Achievements;