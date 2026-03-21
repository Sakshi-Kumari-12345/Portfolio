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
          <p className="font-mono" style={{
            color: 'var(--accent-cyan)',
            fontSize: '1rem',
            marginBottom: '1.5rem',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.8rem',
            padding: '0.5rem 1.5rem',
            background: 'rgba(0, 242, 255, 0.05)',
            border: '1px solid rgba(0, 242, 255, 0.2)',
            boxShadow: '0 0 15px rgba(0, 242, 255, 0.1)',
            borderRadius: '4px'
          }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-cyan)', boxShadow: '0 0 10px var(--accent-cyan)' }} />
            AVAILABLE FOR OPPORTUNITIES
          </p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ fontSize: 'clamp(4rem, 8vw, 7rem)', fontWeight: 900, marginBottom: '1.5rem', lineHeight: 0.9, textTransform: 'uppercase', letterSpacing: '-2px' }}
          >
            Sakshi<br/>
            <motion.span 
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              style={{
                backgroundImage: "linear-gradient(270deg, var(--accent-purple), var(--accent-pink), var(--accent-cyan), var(--accent-purple))",
                backgroundSize: "300% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                color: "transparent",
                display: "inline-block"
              }}
            >
              Kumari.
            </motion.span>
          </motion.h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <p className="font-mono" style={{ fontSize: '1.2rem', color: 'var(--text-primary)', margin: 0 }}>
              MERN Stack Developer <span style={{ color: 'var(--text-secondary)' }}>_</span>
            </p>
          </div>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '540px', lineHeight: 1.8 }}>
            Computer Science student specializing in building scalable MERN applications. Passionate about crafting elegant solutions to complex real-world problems.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a
              href="/Sakshi_CV3.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="secondary font-mono"
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', border: '1px solid var(--accent-cyan)', color: 'var(--accent-cyan)' }}
              onMouseOver={(e) => e.currentTarget.style.boxShadow = '0 0 15px rgba(0, 242, 255, 0.3)'}
              onMouseOut={(e) => e.currentTarget.style.boxShadow = 'none'}
            >
              <FileText size={18} /> OPEN TO WORK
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
              style={{
                width: '320px',
                height: '440px',
                borderRadius: '24px',
                background: 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                boxShadow: '0 20px 50px rgba(0, 242, 255, 0.15), 0 0 0 1px rgba(255,255,255,0.05)',
                transition: 'transform 0.4s ease, box-shadow 0.4s ease'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.boxShadow = '0 30px 60px rgba(168, 85, 247, 0.25), 0 0 0 1px rgba(255,255,255,0.1)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 20px 50px rgba(0, 242, 255, 0.15), 0 0 0 1px rgba(255,255,255,0.05)';
              }}
            >
              {/* Animated glowing border backdrop */}
              <div style={{
                position: 'absolute', width: '200%', height: '200%',
                background: 'conic-gradient(from 0deg, transparent, var(--accent-cyan), var(--accent-pink), var(--accent-purple), transparent 40%)',
                animation: 'spin 5s linear infinite', opacity: 1, filter: 'blur(20px)'
              }} />

              {/* Profile Image Box */}
              <div style={{
                position: 'absolute', inset: '3px', background: 'transparent',
                borderRadius: '22px', zIndex: 1, overflow: 'hidden'
              }}>
                <img
                  src="/my photo.jpeg"
                  alt="Sakshi Kumari"
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover', 
                    objectPosition: 'center 10%', 
                    transition: 'transform 0.5s ease',
                    WebkitMaskImage: 'radial-gradient(circle at center, black 65%, transparent 100%)',
                    maskImage: 'radial-gradient(circle at center, black 65%, transparent 100%)'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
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
