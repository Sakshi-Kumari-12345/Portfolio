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

function Skills() {
  return (
    <section className="container">

      {/* TRAINING SECTION */}
      <div id="training" style={{ minHeight: '100vh', paddingTop: '100px', margin: '0 auto', paddingBottom: '10rem', width: '100%' }}>
        <Reveal>
          <h2 className="section-title" style={{ width: '100%', maxWidth: '1000px', margin: '0 auto 4rem auto', textAlign: 'left', display: 'block' }}>Training</h2>

          <div style={{ position: 'relative', maxWidth: '1000px', margin: '0 auto', width: '100%', paddingLeft: '2rem' }}>
            {/* Vertical line */}
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '2px', background: 'linear-gradient(to bottom, var(--accent-color), transparent)' }} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
              <div style={{ position: 'relative', textAlign: 'left' }}>
                {/* Timeline dot */}
                <div style={{
                  position: 'absolute', left: '-2.55rem', top: '0.2rem',
                  width: '18px', height: '18px', borderRadius: '50%',
                  background: 'var(--accent-color)',
                  boxShadow: '0 0 10px var(--accent-color)',
                  border: '3px solid var(--bg-color)'
                }} />

                <h3 style={{ fontSize: '1.8rem', color: 'var(--text-primary)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.8rem', margin: '0 0 1rem 0' }}>
                  <BookOpen size={24} color="var(--accent-color)" /> Data Structure and Algorithm
                </h3>

                <p style={{ color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6, fontSize: '1.25rem', whiteSpace: 'pre-line' }}>
                  Learned core concepts of Data Structures and Algorithms, including arrays, recursion, dynamic programming, graphs, stacks, and queues.

                  Strengthened problem-solving skills by implementing complex algorithms and optimizing solutions for better efficiency.

                  Developed an interactive Stack and Queue Visualizer to demonstrate practical understanding of fundamental data structures.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* SKILLS SECTION */}
      <div id="skills" style={{ minHeight: '100vh', paddingTop: '100px', marginTop: '-100px', paddingBottom: '10rem', width: '100%' }}>
        <Reveal>
          <h2 className="section-title" style={{ width: '100%', maxWidth: '1000px', margin: '0 auto 4rem auto', textAlign: 'left', display: 'block' }}>Technical Skills</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem', width: '100%', maxWidth: '800px', margin: '0 auto' }}>
            {Object.entries(skillsData).map(([category, skills]) => (
              <div key={category} className="glass-card" style={{ textAlign: 'left', padding: '1.5rem 2rem' }}>

                <h3 style={{
                  color: 'var(--text-secondary)',
                  fontSize: '1.5rem',
                  marginBottom: '1.5rem',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}>
                  {category}
                </h3>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                  {skills.map((skill, index) => {
                    const Icon = skillIcons[skill];

                    return (
                      <motion.div
                        key={skill}
                        title={skill}
                        whileHover={{ scale: 1.1, y: -4 }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        style={{
                          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(168, 85, 247, 0.1) 100%)',
                          border: '1px solid rgba(99, 102, 241, 0.2)',
                          color: 'var(--text-primary)',
                          padding: '1.5rem',
                          borderRadius: '20px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'
                        }}
                      >
                        {Icon && <Icon size={45} />}
                      </motion.div>
                    );
                  })}
                </div>

              </div>
            ))}
          </div>
        </Reveal>
      </div>

    </section>
  );
}

export default Skills;