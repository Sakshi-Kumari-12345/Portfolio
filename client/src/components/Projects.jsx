import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Bot, Brain, Cpu } from 'lucide-react';
import { SiReact, SiExpress, SiMongodb, SiJavascript, SiNodedotjs, SiMysql, SiPython } from 'react-icons/si';
import Reveal from './Reveal';

const techIcons = {
  "React": SiReact,
  "Express": SiExpress,
  "MongoDB": SiMongodb,
  "AI": Bot,
  "JavaScript": SiJavascript,
  "Node.js": SiNodedotjs,
  "MySQL": SiMysql,
  "Python": SiPython,
  "Machine Learning": Brain,
  "IoT": Cpu
};

const projects = [
  {
    title: "AI-Based Fitness Tracker",
    description: "Generates personalized workout plans considering BMI and user injury constraints for safer and optimized exercise.",
    tech: ["React", "Express", "MongoDB", "AI"],
    github: "https://github.com/Sakshi-Kumari-12345/AI-Project",
    externalLink: "https://github.com/Sakshi-Kumari-12345/AI-Project",
  },
  {
    title: "MindWell – Mental Health Platform",
    description: "AI-powered mental health platform featuring mood tracking, analytics dashboards, and personalized wellness suggestions.",
    tech: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/Sakshi-Kumari-12345/Node_React_Try",
    externalLink: "https://github.com/Sakshi-Kumari-12345/Node_React_Try",
  },
  {
    title: "AI Based Calling Agent",
    description: "Designed an AI based calling agent that can resolve the issues regarding the problems in the laptop or any other electronic gadgets.",
    tech: ["React", "Node.js", "Twilio"],
    github: "https://github.com/Sakshi-Kumari-12345/AI-Agent-calling-system",
    externalLink: "https://github.com/Sakshi-Kumari-12345/AI-Agent-calling-system",
  }
];

const researchPapers = [
  {
    title: "AI-Based Neuro Refrigerator",
    description: `1. The Neuro-Fridge is an intelligent refrigerator that uses AI, IoT, and advanced sensors (camera, gas, and weight sensors) to monitor food freshness, detect spoilage, and track expiry dates, reducing food and energy wastage.

2. It dynamically adjusts temperature and ventilation based on environmental conditions and uses features like ethylene gas sensing to extend food lifespan and ensure optimal storage.

3. The system also provides personalized cooking recommendations and real-time tutorials based on available ingredients, while addressing issues like poor food tracking, inefficient storage, and unoptimized grocery management.`,
    tech: ["Python", "Machine Learning", "IoT"],
  }
];

const ProjectCard = ({ project, index }) => (
  <motion.div
    key={index}
    className="glass-card"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    whileHover={{ y: -10 }}
    style={{ display: 'flex', flexDirection: 'column', height: '100%', textAlign: 'left', width: '100%' }}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
      <h3 style={{ fontSize: '1.8rem', color: 'var(--text-primary)', margin: 0 }}>{project.title}</h3>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        {project.github ? (
          <a href={project.github} target="_blank" rel="noopener noreferrer">
            <Github size={20} color="var(--text-secondary)" style={{ cursor: 'pointer' }} />
          </a>
        ) : (
          <Github size={20} color="var(--text-secondary)" style={{ cursor: 'pointer' }} />
        )}
        {project.externalLink ? (
          <a href={project.externalLink} target="_blank" rel="noopener noreferrer">
            <ExternalLink size={20} color="var(--text-secondary)" style={{ cursor: 'pointer' }} />
          </a>
        ) : (
          <ExternalLink size={20} color="var(--text-secondary)" style={{ cursor: 'pointer' }} />
        )}
      </div>
    </div>

    <p style={{ color: 'var(--text-secondary)', flexGrow: 1, marginBottom: '1.5rem', lineHeight: 1.5, fontSize: '1.1rem', whiteSpace: 'pre-line' }}>
      {project.description}
    </p>

    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
      {project.tech.map(tech => {
        const Icon = techIcons[tech];
        return (
          <span key={tech} style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            fontSize: '0.9rem',
            fontWeight: 500,
            color: 'var(--accent-color)',
            background: 'rgba(99, 102, 241, 0.1)',
            border: '1px solid rgba(99, 102, 241, 0.2)',
            padding: '0.4rem 0.8rem',
            borderRadius: '20px',
            boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
          }}>
            {Icon && <Icon size={14} />}
            {tech}
          </span>
        )
      })}
    </div>
  </motion.div>
);

function Projects() {
  return (
    <section id="projects" className="container">
      <Reveal>
        <div style={{ minHeight: '100vh', maxWidth: '1000px', margin: '0 auto', paddingBottom: '10rem', width: '100%' }}>
          <h2 className="section-title" style={{ width: '100%', textAlign: 'left', margin: '0 0 4rem 0', display: 'block' }}>Featured Projects</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%' }}>
            {projects.map((project, index) => (
              <ProjectCard key={index} project={project} index={index} />
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div id="research" style={{ minHeight: '100vh', maxWidth: '1000px', margin: '0 auto', paddingBottom: '10rem', scrollMarginTop: '180px', width: '100%' }}>
          <h2 className="section-title" style={{ width: '100%', textAlign: 'left', margin: '0 0 4rem 0', display: 'block' }}>Research Papers</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%' }}>
            {researchPapers.map((paper, index) => (
              <ProjectCard key={index} project={paper} index={index} />
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default Projects;