import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, Calendar } from 'lucide-react';
import Reveal from './Reveal';

const certifications = [
  {
    title: "Certificate for Problem Solving (Basic)",
    issuer: "Hackerrank",
    date: "Feb 2026",
    link: "https://www.hackerrank.com/certificates/1c5242de038e"
  },
  {
    title: "Privacy and Security in Online Social Media",
    issuer: "NPTEL",
    date: "Oct 2025",
    link: "https://archive.nptel.ac.in/noc/B2C/candidate_login/main.php"
  },
  {
    title: "Completed 140 hours training of DSA",
    issuer: "Hitbullseye",
    date: "Jul 2025",
    link: "#"
  },
  {
    title: "Introduction to Contemporary Operating Systems and Hardware 1b",
    issuer: "Coursera",
    date: "Aug 2024",
    link: "https://www.coursera.org/account/accomplishments/verify/R157SUCWRQ8P"
  }
];

function Certifications() {
  return (
    <section id="certifications" className="container">
      <Reveal>
        <div style={{ maxWidth: '1000px', margin: '0 auto', marginBottom: '8rem', marginTop: '1rem', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', width: '100%', margin: '0 0 4rem 0' }}>
            <span className="font-mono" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.3rem 0.8rem', borderRadius: '4px', color: 'var(--accent-yellow)' }}>06</span>
            <div style={{ width: '2px', height: '40px', background: 'linear-gradient(to bottom, var(--accent-yellow), var(--accent-cyan))' }} />
            <h2 className="section-title" style={{ margin: 0, fontSize: 'clamp(2rem, 5vw, 3rem)', background: 'linear-gradient(90deg, var(--text-primary), var(--text-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Certifications
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', width: '100%' }}>
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                className="glass-card"
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ type: "spring", stiffness: 100, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.03 }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                  textAlign: 'left',
                  position: 'relative',
                  width: '100%',
                  border: '2px solid rgba(99,102,241,0.4)', // 🔥 Highlight border
                  borderRadius: '16px',
                  boxShadow: '0 0 15px rgba(99,102,241,0.3)' // Glow effect
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem', width: '100%' }}>
                  <div style={{
                    background: 'rgba(99, 102, 241, 0.1)',
                    padding: '0.8rem',
                    borderRadius: '12px',
                    color: 'var(--accent-color)'
                  }}>
                    <Award size={24} />
                  </div>
                  <div style={{ flexGrow: 1 }}>
                    <h3 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', margin: 0, lineHeight: 1.4 }}>
                      {cert.title}
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginTop: '0.3rem', fontWeight: 500 }}>
                      {cert.issuer}
                    </p>
                  </div>
                </div>

                <div style={{ marginTop: 'auto', display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.05)', width: '100%' }}>
                  <span style={{
                    fontSize: '0.95rem', color: 'var(--text-secondary)',
                    display: 'flex', alignItems: 'center', gap: '0.4rem',
                    whiteSpace: 'nowrap'
                  }}>
                    <Calendar size={14} /> {cert.date}
                  </span>

                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'flex', alignItems: 'center', gap: '0.4rem',
                      fontSize: '0.95rem', color: 'var(--accent-color)', fontWeight: 500,
                      whiteSpace: 'nowrap'
                    }}
                  >
                    View Credential <ExternalLink size={16} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default Certifications;