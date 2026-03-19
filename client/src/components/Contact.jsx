import React from 'react';
import Reveal from './Reveal';
import { Mail, Github, Linkedin } from 'lucide-react';

function Contact() {
  return (
    <section id="contact" className="container" style={{ paddingBottom: '2rem' }}>
      <Reveal>
        <div
          className="glass-card"
          style={{
            maxWidth: '600px', margin: '0 auto', textAlign: 'center',
            background: 'linear-gradient(180deg, rgba(255,255,255,0.03) 0%, rgba(99,102,241,0.05) 100%)'
          }}
        >
          <h2 style={{ fontSize: '3.5rem', marginBottom: '1rem', color: 'var(--text-primary)', fontWeight: 600 }}>
            Let's Connect
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>
            I'm currently seeking new opportunities where I can contribute to exciting projects and grow as a developer. Feel free to reach out!
          </p>

          <a
            href="mailto:sakhshi.kumari5202@gmail.com"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              background: 'var(--accent-color)', color: 'white',
              padding: '1rem 2rem', borderRadius: '8px',
              fontWeight: 600, fontSize: '1.1rem', marginBottom: '3rem',
              transition: 'transform 0.2s', boxShadow: '0 4px 14px rgba(99, 102, 241, 0.4)'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <Mail size={20} /> Say Hello
          </a>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem' }}>
            <a
              href="https://github.com/sakshi-kumari-12345"
              target="_blank" rel="noreferrer"
              style={{ color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}
              onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-color)'}
              onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
            >
              <Github size={28} />
              <span style={{ fontSize: '0.85rem' }}>GitHub</span>
            </a>
            <a
              href="https://linkedin.com/in/sakshikumari005"
              target="_blank" rel="noreferrer"
              style={{ color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}
              onMouseOver={(e) => e.currentTarget.style.color = '#0077b5'} /* LinkedIn Blue */
              onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
            >
              <Linkedin size={28} />
              <span style={{ fontSize: '0.85rem' }}>LinkedIn</span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default Contact;