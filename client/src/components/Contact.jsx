import React, { useState } from 'react';
import Reveal from './Reveal';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin } from 'lucide-react';

function Contact() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  return (
    <section id="contact" className="container" style={{ paddingBottom: '2rem' }}>
      <Reveal>
        <div
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            setMousePos({
              x: e.clientX - rect.left,
              y: e.clientY - rect.top
            });
          }}
          style={{
            maxWidth: '650px',
            margin: '0 auto',
            textAlign: 'center',
            padding: '3rem 2rem',
            borderRadius: '20px',
            position: 'relative',
            overflow: 'hidden',
            background: 'rgba(10, 10, 20, 0.6)',
            backdropFilter: 'blur(15px)',
            border: '1px solid rgba(139,92,246,0.5)',

            /* 🔥 Animated Glow */
            boxShadow: `
              0 0 20px rgba(99,102,241,0.5),
              0 0 40px rgba(168,85,247,0.3)
            `
          }}
        >

          {/* 💡 Mouse Glow Effect */}
          <div
            style={{
              position: 'absolute',
              top: mousePos.y - 100,
              left: mousePos.x - 100,
              width: '200px',
              height: '200px',
              background: 'radial-gradient(circle, rgba(139,92,246,0.25), transparent 70%)',
              pointerEvents: 'none',
              transition: '0.1s ease'
            }}
          />

          {/* ✨ Heading */}
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            style={{
              fontSize: '3rem',
              marginBottom: '1rem',
              color: 'white',
              fontWeight: 700
            }}
          >
            Let's Connect
          </motion.h2>

          <p style={{
            color: '#aaa',
            marginBottom: '2.5rem',
            fontSize: '1.1rem'
          }}>
            I'm currently seeking new opportunities where I can contribute to exciting projects and grow as a developer.
          </p>

          {/* 🚀 CTA BUTTON */}
          <motion.a
            href="mailto:sakhshi.kumari5202@gmail.com"
            whileHover={{
              scale: 1.08,
              boxShadow: '0 0 25px rgba(99,102,241,0.8)'
            }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: [
                '0 0 10px rgba(99,102,241,0.5)',
                '0 0 25px rgba(168,85,247,0.8)',
                '0 0 10px rgba(99,102,241,0.5)'
              ]
            }}
            transition={{
              duration: 2,
              repeat: Infinity
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              background: 'linear-gradient(135deg, #6366f1, #a855f7)',
              color: 'white',
              padding: '1rem 2.2rem',
              borderRadius: '10px',
              fontWeight: 600,
              fontSize: '1.1rem',
              marginBottom: '3rem'
            }}
          >
            <Mail size={20} /> Say Hello
          </motion.a>

          {/* 🌐 SOCIAL ICONS */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2.5rem' }}>

            {/* GitHub */}
            <motion.a
              href="https://github.com/sakshi-kumari-12345"
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{
                y: -8,
                scale: 1.1,
                color: '#a855f7',
                filter: 'drop-shadow(0 0 10px #a855f7)'
              }}
              transition={{ delay: 0.2 }}
              style={{
                color: '#aaa',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.5rem',
                cursor: 'pointer'
              }}
            >
              <Github size={30} />
              <span style={{ fontSize: '0.85rem' }}>GitHub</span>
            </motion.a>

            {/* LinkedIn */}
            <motion.a
              href="https://linkedin.com/in/sakshikumari005"
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{
                y: -8,
                scale: 1.1,
                color: '#0077b5',
                filter: 'drop-shadow(0 0 10px #0077b5)'
              }}
              transition={{ delay: 0.3 }}
              style={{
                color: '#aaa',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.5rem',
                cursor: 'pointer'
              }}
            >
              <Linkedin size={30} />
              <span style={{ fontSize: '0.85rem' }}>LinkedIn</span>
            </motion.a>

          </div>

        </div>
      </Reveal>
    </section>
  );
}

export default Contact;