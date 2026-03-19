import React from 'react';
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
        <div style={{ maxWidth: '1000px', margin: '0 auto', marginBottom: '10rem', width: '100%' }}>
          <h2 className="section-title" style={{ width: '100%', textAlign: 'left', margin: '0 0 2rem 0', display: 'block' }}>Education</h2>

          <div style={{ position: 'relative', width: '100%', paddingLeft: '2rem' }}>
            {/* Vertical line */}
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '2px', background: 'var(--glass-border)' }} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
              {education.map((edu, index) => (
                <div key={index} style={{ position: 'relative', textAlign: 'left' }}>
                  {/* Timeline dot */}
                  <div style={{
                    position: 'absolute', left: '-2.55rem', top: '0.2rem',
                    width: '18px', height: '18px', borderRadius: '50%',
                    background: 'var(--accent-color)',
                    boxShadow: '0 0 10px var(--accent-color)',
                    border: '3px solid var(--bg-color)'
                  }} />

                  <h3 style={{ fontSize: '1.8rem', color: 'var(--text-primary)', marginTop: 0, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                    <GraduationCap size={24} color="var(--accent-color)" /> {edu.degree}
                  </h3>
                  <h4 style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', fontWeight: 400, marginBottom: '0.8rem' }}>
                    {edu.institution}
                  </h4>

                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <span style={{
                      fontSize: '1rem', color: 'var(--text-secondary)',
                      display: 'flex', alignItems: 'center', gap: '0.4rem',
                      background: 'rgba(255, 255, 255, 0.05)', padding: '0.4rem 0.9rem', borderRadius: '20px'
                    }}>
                      <Calendar size={14} /> {edu.year}
                    </span>
                    <span style={{
                      fontSize: '1rem', color: '#10b981',
                      fontWeight: 600, background: 'rgba(16, 185, 129, 0.1)',
                      padding: '0.4rem 0.9rem', borderRadius: '20px'
                    }}>
                      {edu.score}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default Education;