import React from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowRight, X } from 'lucide-react';

function About() {
  return (
    <section id="about" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: '80px', paddingBottom: '40px' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center', width: '100%' }}>

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          style={{ marginTop: '5rem' }}
        >
          <p style={{
            color: '#ffffff',
            fontWeight: 700,
            marginBottom: '1rem',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            display: 'inline-block',
            padding: '0.4rem 1.2rem',
            background: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '20px',
            border: '1px solid rgba(255, 255, 255, 0.15)'
          }}>
            Hi There, I'm
          </p>
          <h1 style={{ fontSize: '4rem', marginBottom: '1rem', lineHeight: 1.1 }}>
            Sakshi{' '}
            <span className="hero-name">
              Kumari.
            </span>
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: '500px', lineHeight: 1.8 }}>
            Aspiring <span style={{ color: '#fff', fontWeight: 600 }}>Full Stack Developer</span> specializing in the <span style={{ color: '#fff', fontWeight: 600 }}>MERN stack</span>, with a strong foundation in developing dynamic, scalable, and responsive <span style={{ color: '#fff', fontWeight: 600 }}>web applications</span>. I bring hands-on project experience in crafting intuitive <span style={{ color: '#fff', fontWeight: 600 }}>user interfaces</span>, building efficient <span style={{ color: '#fff', fontWeight: 600 }}>backend systems</span>, and managing <span style={{ color: '#fff', fontWeight: 600 }}>data-driven applications</span>.
            <br /><br />
            Driven by curiosity and a commitment to excellence, I continuously refine my skills in modern web technologies and best practices. My goal is to build innovative, high-performance solutions that deliver real value and exceptional user experiences.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a
              href="/Sakshi_CV3.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="secondary"
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}
            >
              <FileText size={18} /> Resume
            </a>
          </div>
        </motion.div>

        <div style={{ flex: '1', minWidth: '400px', display: 'flex', justifyContent: 'center', position: 'relative' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}
          >
            <div
              className="glass"
              style={{
                width: '400px',
                height: '400px',
                borderRadius: '50%',
                background: 'linear-gradient(145deg, rgba(99,102,241,0.2) 0%, rgba(168,85,247,0.2) 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                boxShadow: '0 20px 40px rgba(0,0,0,0.3), 0 0 40px rgba(168,85,247,0.2)'
              }}
            >
              {/* Abstract decorative elements acting as a beautiful backdrop for the image */}
              <div style={{
                position: 'absolute', width: '200%', height: '200%',
                background: 'conic-gradient(from 0deg, transparent, var(--accent-color), #a855f7, transparent 40%)',
                animation: 'spin 6s linear infinite', opacity: 0.8
              }} />

              {/* Profile Image (Looks for public/my photo.png) */}
              <div style={{
                position: 'absolute', inset: '4px', background: 'var(--bg-secondary)',
                borderRadius: 'inherit', zIndex: 1, overflow: 'hidden'
              }}>
                <img
                  src="/my photo.png"
                  alt="Sakshi Kumari"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 10%' }}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://ui-avatars.com/api/?name=Sakshi+Kumari&background=random&color=fff&size=400";
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Inline styles for the spin animation */}
      <style>{`
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `}</style>
    </section>
  );
}

export default About;
