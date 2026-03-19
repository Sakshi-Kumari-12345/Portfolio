import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Training', href: '#training' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Research Paper', href: '#research' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`glass ${isScrolled ? 'scrolled' : ''}`}
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 100,
        padding: isScrolled ? '1rem 2rem' : '1.5rem 2rem',
        transition: 'all 0.3s ease',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: isScrolled ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid transparent',
        boxShadow: isScrolled ? '0 10px 30px -10px rgba(0, 0, 0, 0.5)' : 'none'
      }}
    >
      <a href="#" style={{ display: 'flex', alignItems: 'center' }}>
        <img
          src="/my photo.png"
          alt="My Logo"
          style={{ height: '40px', width: 'auto', borderRadius: '50%' }}
        />
      </a>


      {/* Desktop Links */}
      <div style={{ display: 'none' }} className="desktop-menu">
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="nav-link"
            style={{ marginLeft: '2rem', fontSize: '1rem', fontWeight: 500, color: 'var(--text-primary)' }}
          >
            {link.name}
          </a>
        ))}
      </div>

      {/* Mobile Toggle */}
      <button
        className="mobile-toggle"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        style={{ display: 'block', background: 'transparent', border: 'none', color: 'var(--text-primary)' }}
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu Dropdown (Simplified for inline styling here, typically handled with CSS classes) */}
      {mobileMenuOpen && (
        <div
          className="glass"
          style={{
            position: 'absolute', top: '100%', left: 0, right: 0,
            padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem',
            borderTop: '1px solid var(--glass-border)'
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
