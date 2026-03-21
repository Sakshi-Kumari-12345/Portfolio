import React from 'react';
import { motion } from 'framer-motion';
import Reveal from './Reveal';
import { GraduationCap, Calendar } from 'lucide-react';

const education = [
  {
    degree: "B.Tech Computer Science",
    institution: "Lovely Professional University",
    score: "CGPA: 7.86",
    year: "2020 - 2024"
  },
  {
    degree: "Intermediate",
    institution: "Bhagwat Vidyapeeth",
    score: "Percentage: 86%",
    year: "2018 - 2020"
  },
  {
    degree: "Matriculation",
    institution: "Bhagwat Vidyapeeth",
    score: "Percentage: 90%",
    year: "2018"
  }
];

function Education() {
  return (
    <section id="education" className="container">
      <Reveal>
        <div style={{ maxWidth: '1000px', margin: '0 auto', marginBottom: '10rem' }}>

          {/* HEADING (UNCHANGED) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '4rem' }}>
            <span className="font-mono" style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              padding: '0.3rem 0.8rem',
              borderRadius: '4px',
              color: 'var(--accent-pink)'
            }}>
              07
            </span>

            <div style={{
              width: '2px',
              height: '40px',
              background: 'linear-gradient(to bottom, var(--accent-pink), var(--accent-purple))'
            }} />

            <h2 className="section-title" style={{
              margin: 0,
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              background: 'linear-gradient(90deg, var(--text-primary), var(--text-secondary))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Education
            </h2>
          </div>

          {/* TIMELINE */}
          <div style={{ position: 'relative', paddingLeft: '2.5rem' }}>

            {/* Vertical Line */}
            <div style={{
              position: 'absolute',
              left: '10px',
              top: 0,
              bottom: 0,
              width: '2px',
              background: 'var(--glass-border)'
            }} />

            {/* STACKED CARDS */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>

              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2 }}
                  style={{ position: 'relative' }}
                >

                  {/* Timeline Dot */}
                  <div style={{
                    position: 'absolute',
                    left: '-2.1rem',
                    top: '1.8rem',
                    width: '14px',
                    height: '14px',
                    borderRadius: '50%',
                    background: 'var(--accent-color)',
                    boxShadow: '0 0 10px var(--accent-color)',
                    border: '3px solid var(--bg-color)'
                  }} />

                  {/* CARD (ALWAYS GLOWING) */}
                  <motion.div
                    style={{
                      padding: '1.8rem',
                      borderRadius: '18px',
                      background: 'rgba(10, 10, 20, 0.6)',
                      border: '1px solid rgba(139,92,246,0.6)',

                      /* 🔥 PERMANENT GLOW */
                      boxShadow: `
                        0 0 15px rgba(99,102,241,0.6),
                        0 0 30px rgba(168,85,247,0.4),
                        inset 0 0 10px rgba(139,92,246,0.2)
                      `,

                      backdropFilter: 'blur(12px)',
                      WebkitBackdropFilter: 'blur(12px)',
                      color: 'white',
                      transition: 'all 0.3s ease'
                    }}
                  >

                    {/* Title */}
                    <h3 style={{
                      fontSize: '1.5rem',
                      fontWeight: 600,
                      marginBottom: '0.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem'
                    }}>
                      <GraduationCap size={20} /> {edu.degree}
                    </h3>

                    {/* Institution */}
                    <p style={{
                      color: '#aaa',
                      marginBottom: '1rem'
                    }}>
                      {edu.institution}
                    </p>

                    {/* Divider */}
                    <div style={{
                      height: '1px',
                      background: 'rgba(255,255,255,0.1)',
                      margin: '1rem 0'
                    }} />

                    {/* Bottom */}
                    <div style={{
                      display: 'flex',
                      gap: '1rem',
                      flexWrap: 'wrap',
                      alignItems: 'center'
                    }}>

                      <span style={{
                        fontSize: '0.9rem',
                        color: '#aaa',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        background: 'rgba(255,255,255,0.05)',
                        padding: '0.3rem 0.7rem',
                        borderRadius: '20px'
                      }}>
                        <Calendar size={14} /> {edu.year}
                      </span>

                      <span style={{
                        fontSize: '0.9rem',
                        color: '#10b981',
                        fontWeight: 600,
                        background: 'rgba(16,185,129,0.15)',
                        padding: '0.3rem 0.7rem',
                        borderRadius: '20px'
                      }}>
                        {edu.score}
                      </span>

                    </div>

                  </motion.div>

                </motion.div>
              ))}

            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default Education;