import Navbar from "./components/Navbar";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import { motion } from "framer-motion";
import './App.css';

function App() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh', background: 'var(--bg-color)', overflowX: 'hidden' }}>
      {/* Vibrant Moving Background Lights */}
      <motion.div
        animate={{
          y: [0, -150, 0, 100, 0],
          x: [0, 100, -50, -100, 0],
          scale: [1, 1.4, 0.8, 1.2, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: 'fixed', top: '5%', left: '-5%', width: '700px', height: '700px',
          background: 'radial-gradient(circle, rgba(0,242,255,0.4) 0%, transparent 65%)',
          borderRadius: '50%', zIndex: 0, filter: 'blur(90px)', pointerEvents: 'none'
        }}
      />
      
      <motion.div
        animate={{
          y: [0, 150, -100, 50, 0],
          x: [0, -100, 150, 100, 0],
          scale: [1, 1.5, 0.9, 1.3, 1],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        style={{
          position: 'fixed', bottom: '-5%', right: '-5%', width: '800px', height: '800px',
          background: 'radial-gradient(circle, rgba(168,85,247,0.35) 0%, transparent 65%)',
          borderRadius: '50%', zIndex: 0, filter: 'blur(100px)', pointerEvents: 'none'
        }}
      />

      <motion.div
        animate={{
          y: [0, -100, 150, -50, 0],
          x: [0, 150, 100, -150, 0],
          scale: [1, 1.2, 1.5, 0.8, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        style={{
          position: 'fixed', top: '35%', left: '30%', width: '600px', height: '600px',
          background: 'radial-gradient(circle, rgba(236,72,153,0.3) 0%, transparent 65%)',
          borderRadius: '50%', zIndex: 0, filter: 'blur(110px)', pointerEvents: 'none'
        }}
      />

      {/* Starry Space Background */}
      <div className="stars-bg" style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <Navbar />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Certifications />
        <Education />
        <Contact />
      </div>
    </div>
  );
}

export default App;