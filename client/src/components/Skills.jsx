import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import {
  SiC,
  SiCplusplus,
  SiJavascript,
  SiPhp,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPycharm,
  SiGit,
  SiGithub,
  SiPostman,
  SiFigma,
  SiCanva
} from 'react-icons/si';

import { VscVscode } from 'react-icons/vsc';

import Reveal from './Reveal';

const skillIcons = {
  C: SiC,
  "C++": SiCplusplus,
  JavaScript: SiJavascript,
  PHP: SiPhp,
  React: SiReact,
  'Node.js': SiNodedotjs,
  'Express.js': SiExpress,
  MongoDB: SiMongodb,
  MySQL: SiMysql,
  "VS Code": VscVscode,
  PyCharm: SiPycharm,
  Git: SiGit,
  GitHub: SiGithub,
  Postman: SiPostman,
  Figma: SiFigma,
  Canva: SiCanva
};

const skillsData = {
  "Languages": ["C", "C++", "JavaScript", "PHP"],
  "Frameworks & Libraries": ["React", "Node.js", "Express.js"],
  "Databases": ["MongoDB", "MySQL"],
  "Tools": ["VS Code", "PyCharm", "Git", "GitHub", "Postman", "Figma", "Canva"]
};

const categoryColors = {
  "Languages": "var(--accent-cyan)",
  "Frameworks & Libraries": "var(--accent-salmon)",
  "Databases": "var(--accent-yellow)",
  "Tools": "var(--accent-purple)"
};

function Skills() {
  return (
    <section className="container">

     {/* TRAINING SECTION */}
<div id="training" style={{ minHeight: '100vh', paddingTop: '100px', margin: '0 auto', paddingBottom: '10rem', width: '100%' }}>
  <Reveal>

    {/* Header */}
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', width: '100%', maxWidth: '1100px', margin: '0 auto 4rem auto' }}>
      <span className="font-mono" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.3rem 0.8rem', borderRadius: '4px', color: 'var(--accent-cyan)' }}>
        01
      </span>

      <div style={{ width: '2px', height: '40px', background: 'linear-gradient(to bottom, var(--accent-cyan), var(--accent-purple))' }} />

      <h2 className="section-title" style={{
        margin: 0,
        fontSize: 'clamp(2rem, 5vw, 3rem)',
        background: 'linear-gradient(90deg, var(--text-primary), var(--text-secondary))',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
      }}>
        Training
      </h2>
    </div>

    {/* Timeline */}
    <div style={{ position: 'relative', maxWidth: '1100px', margin: '0 auto', width: '100%', paddingLeft: '2rem' }}>

      {/* Vertical line */}
      <div style={{
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: '2px',
        background: 'linear-gradient(to bottom, var(--accent-color), transparent)'
      }} />

      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        style={{ position: 'relative' }}
      >

        {/* Timeline dot */}
        <motion.div
          whileHover={{ scale: 1.5, boxShadow: '0 0 20px var(--accent-color)' }}
          style={{
            position: 'absolute',
            left: '-2.55rem',
            top: '0.2rem',
            width: '18px',
            height: '18px',
            borderRadius: '50%',
            background: 'var(--accent-color)',
            boxShadow: '0 0 15px var(--accent-color)',
            border: '3px solid var(--bg-color)'
          }}
        />

        {/* 🔥 MAIN CARD */}
        <div
          style={{
            display: 'flex',
            gap: '2rem',
            alignItems: 'center',
            flexWrap: 'wrap',
            padding: '2.5rem',
            minHeight: '300px',
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '20px',
            border: '1px solid rgba(255,255,255,0.1)',
            boxShadow: `
              0 0 10px rgba(139,92,246,0.4),
              0 0 30px rgba(139,92,246,0.3),
              0 0 80px rgba(139,92,246,0.2)
            `,
            backdropFilter: 'blur(15px)',
            transition: 'all 0.3s ease'
          }}
        >

          {/* Image */}
          <img
            src="/Summer_Training.png"
            alt="Summer Training"
            style={{
              width: '280px',
              borderRadius: '14px',
              objectFit: 'cover',
              boxShadow: '0 0 30px rgba(139,92,246,0.5)'
            }}
          />

          {/* Content */}
          <div style={{ flex: 1 }}>
            <h3 style={{
              fontSize: '1.9rem',
              color: 'var(--text-primary)',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.8rem'
            }}>
              <BookOpen size={26} color="var(--accent-color)" />
              Data Structure and Algorithm
            </h3>

            <p style={{
              color: 'var(--text-secondary)',
              lineHeight: 1.7,
              fontSize: '1.25rem',
              whiteSpace: 'pre-line'
            }}>
              Learned core concepts of Data Structures and Algorithms, including arrays, recursion, dynamic programming, graphs, stacks, and queues.

              Strengthened problem-solving skills by implementing complex algorithms and optimizing solutions for better efficiency.

              Developed an interactive Stack and Queue Visualizer to demonstrate practical understanding of fundamental data structures.
            </p>
          </div>
        </div>

      </motion.div>
    </div>
  </Reveal>
</div>
      {/* SKILLS SECTION */}
      <div id="skills" style={{ minHeight: '100vh', paddingTop: '100px', marginTop: '-100px', paddingBottom: '10rem', width: '100%' }}>
        <Reveal>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', width: '100%', maxWidth: '1000px', margin: '0 auto 4rem auto' }}>
            <span className="font-mono" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.3rem 0.8rem', borderRadius: '4px', color: 'var(--accent-cyan)' }}>02</span>
            <div style={{ width: '2px', height: '40px', background: 'linear-gradient(to bottom, var(--accent-cyan), var(--accent-purple))' }} />
            <h2 className="section-title" style={{ margin: 0, fontSize: 'clamp(2rem, 5vw, 3rem)', background: 'linear-gradient(90deg, var(--text-primary), var(--text-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Technical Skills
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', width: '100%', maxWidth: '1000px', margin: '0 auto' }}>
            {Object.entries(skillsData).map(([category, skills]) => (
              <motion.div 
                key={category} 
                className="glass-card" 
                style={{ 
                  textAlign: 'left', 
                  padding: '2rem',
                  borderTop: `2px solid ${categoryColors[category] || 'var(--glass-border)'}`,
                  background: 'rgba(10, 10, 10, 0.5)'
                }}
              >

                <h3 className="font-mono" style={{
                  color: categoryColors[category] || 'var(--text-secondary)',
                  fontSize: '1rem',
                  marginBottom: '1.5rem',
                  textTransform: 'uppercase',
                  letterSpacing: '2px'
                }}>
                  {category}
                </h3>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                  {skills.map((skill, index) => {
                    const Icon = skillIcons[skill];

                    return (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        whileHover={{ scale: 1.05, borderColor: categoryColors[category] || 'var(--accent-cyan)', color: 'var(--text-primary)' }}
                        className="font-mono"
                        style={{
                          background: 'rgba(255, 255, 255, 0.02)',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                          color: 'var(--text-secondary)',
                          padding: '0.6rem 1.2rem',
                          borderRadius: '4px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          fontSize: '0.95rem',
                          cursor: 'default',
                        }}
                      >
                        {skill}
                      </motion.div>
                    );
                  })}
                </div>

              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>

    </section>
  );
}

export default Skills;