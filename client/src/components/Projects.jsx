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
    category: "HEALTH / AI",
    image: "/AI-Fitness.png",
    description: "Generates personalized workout plans based on BMI, user preferences, and injury constraints to ensure safe and effective exercise routines. Upon registration, users select workout frequency, type of training, and goals such as muscle gain or weight loss. The platform offers both general workout plans and specialized routines tailored for injury recovery. It also includes an AI-powered chatbot that provides real-time guidance, suggests workouts, and resolves user queries. The system is designed to adapt to individual fitness levels and goals. This ensures a more optimized and user-centric fitness experience.",
    tech: ["React", "Express", "MongoDB", "AI"],
    github: "https://github.com/Sakshi-Kumari-12345/AI-Project",
    externalLink: "https://github.com/Sakshi-Kumari-12345/AI-Project",
  },
  {
    title: "MindWell – Platform",
    category: "WELLNESS / WEB",
    image: "/MINDWELL.png",
    description: "An AI-powered mental health platform designed to support higher study students through personalized care and guidance. The system includes mood tracking, analytics dashboards, and tailored wellness suggestions based on user inputs. Students can share their concerns related to studies, exams, family, or relationships with a counselor through the platform. If the issue is not resolved at the counselor level, it is escalated to an admin or doctor for further assistance. The admin/doctor can directly connect with the student to provide deeper support and resolution. The platform aims to create a safe, structured, and responsive mental health support system.",
    tech: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/Sakshi-Kumari-12345/Node_React_Try",
    externalLink: "https://github.com/Sakshi-Kumari-12345/Node_React_Try",
  },
  {
    title: "AI Calling Agent",
    category: "COMMUNICATIONS / AI",
    image: "/Calling-Agent.png",
    description: "Designed an AI-based calling agent capable of resolving issues related to laptops and other electronic devices in real time. The system was built using React for the frontend and Node.js for handling backend logic and communication. Integrated Twilio APIs to fetch phone numbers and enable seamless voice calling functionality. The agent interacts with users, understands their problems, and provides guided solutions during the call. It is a fully functional real-time system aimed at improving technical support efficiency. This project demonstrates practical implementation of AI-driven assistance in customer support systems.",
    tech: ["React", "Node.js", "Twilio"],
    github: "https://github.com/Sakshi-Kumari-12345/AI-Agent-calling-system",
    externalLink: "https://github.com/Sakshi-Kumari-12345/AI-Agent-calling-system",
  },
  {
    title: "Movie Recommender System",
    category: "ENTERTAINMENT / AI",
    image: "/Movie-Recommender.png",
    description: "An intelligent movie recommendation system that suggests personalized films based on user preferences and viewing history. The system was developed using Streamlit to create an interactive and user-friendly web interface for real-time recommendations. Jupyter Notebook was used for data preprocessing, analysis, and model building. The dataset was collected from the IMDb platform to ensure high-quality and relevant movie data. It leverages similarity-based techniques to recommend movies efficiently. The application is fully functional and designed to enhance the overall user experience with quick and accurate suggestions.",
    tech: ["Python", "Machine Learning", "AI","Jupyter Notebook"],
    github: "",
    externalLink: "",
  },
  {
    title: "Clone Project",
    category: "WEB DEVELOPMENT",
    image: "/Clone.png",
    description: "A functional front-end clone of the Amazon website built using only HTML and CSS. The project features a responsive user interface that mimics the original platform’s layout and design. It includes a navigation bar, static location display, product sections, and order-related UI components. The focus was on replicating the visual structure and user experience of a real-world e-commerce site. This project helped strengthen my understanding of layout design, styling, and responsiveness. It serves as a foundational step toward full-stack development.",
    tech: ["HTML", "CSS"],
    github: "",
    externalLink: "",
  }
];

const researchPapers = [
  {
    title: "AI-Based Neuro Refrigerator",
    category: "RESEARCH / IOT",
    description: `**Conclusion:**
The Neuro-Fridge presents an innovative approach to reducing food wastage and improving household food management through the integration of AI, IoT, and advanced sensor technologies. By enabling real-time monitoring of food freshness, expiry dates, and storage conditions, the system ensures more efficient utilization of resources. Its ability to detect spoiled food using gas sensors and provide accurate alerts enhances safety and hygiene. The intelligent recipe recommendation feature promotes better meal planning by utilizing available ingredients effectively. Automated temperature and ventilation control further extend the shelf life of stored items. Additionally, the grocery management system helps users make informed purchasing decisions and avoid overbuying. The inclusion of ethylene gas sensing adds another layer of preservation for fruits and vegetables. Overall, the Neuro-Fridge offers a smart, sustainable, and user-centric solution for modern kitchens. It not only minimizes waste but also improves convenience and lifestyle quality. This invention has the potential to significantly impact both domestic and commercial food storage systems.
`,
    tech: ["Python", "Machine Learning", "IoT"],
  }
];

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      key={index}
      className="glass-card project-card-layout"
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ type: "spring", stiffness: 100, delay: index * 0.1 }}
      whileHover={{ y: -5, scale: 1.02 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        textAlign: 'left',
        width: '100%',
        padding: 0,
        overflow: 'hidden',
        borderRadius: '16px',

        /* 🔥 GLASS BACKGROUND */
        background: 'rgba(10, 10, 20, 0.6)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',

        /* 🔥 ALWAYS HIGHLIGHTED */
        border: '1px solid rgba(139,92,246,0.6)',

        /* 🔥 GLOW */
        boxShadow: `
          0 0 15px rgba(99,102,241,0.6),
          0 0 30px rgba(168,85,247,0.4),
          inset 0 0 10px rgba(139,92,246,0.15)
        `,

        transition: 'all 0.3s ease'
      }}
    >

      {/* IMAGE */}
      {project.image && (
        <div style={{ position: 'relative', width: '100%', backgroundColor: 'rgba(255,255,255,0.02)' }}>
          <img src={project.image} alt={project.title} style={{ width: '100%' }} />
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '150px',
            background: 'linear-gradient(to bottom, transparent, rgba(10,10,10,0.8))'
          }} />
        </div>
      )}

      {/* CONTENT */}
      <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>

        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '2rem', fontWeight: 700, color: 'white' }}>
            {project.title}
          </h3>

          {project.category && (
            <span style={{ fontSize: '0.85rem', color: '#aaa' }}>
              {project.category}
            </span>
          )}
        </div>

        <p style={{ color: '#aaa', marginBottom: '2rem', lineHeight: 1.6 }}>
          {project.description}
        </p>

        {/* TECH */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '2rem' }}>
          {project.tech.map((tech, i) => (
            <span key={i} style={{
              padding: '0.4rem 1rem',
              borderRadius: '20px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'white',
              fontSize: '0.8rem'
            }}>
              {tech}
            </span>
          ))}
        </div>

        {/* LINKS */}
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" style={{ color: '#aaa', display: 'flex', gap: '0.4rem' }}>
              <Github size={18} /> GitHub
            </a>
          )}
          
        </div>

      </div>
    </motion.div>
  );
};

function Projects() {
  return (
    <section id="projects" className="container">

      <Reveal>
        <div style={{ minHeight: '100vh', maxWidth: '1000px', margin: '0 auto', paddingBottom: '10rem' }}>

          {/* HEADER (UNCHANGED) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '4rem' }}>
            <span className="font-mono" style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              padding: '0.3rem 0.8rem',
              borderRadius: '4px',
              color: 'var(--accent-cyan)'
            }}>
              03
            </span>

            <div style={{
              width: '2px',
              height: '40px',
              background: 'linear-gradient(to bottom, var(--accent-cyan), var(--accent-purple))'
            }} />

            <h2 className="section-title" style={{
              margin: 0,
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              background: 'linear-gradient(90deg, var(--text-primary), var(--text-secondary))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Projects
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {projects.map((p, i) => <ProjectCard key={i} project={p} index={i} />)}
          </div>

        </div>
      </Reveal>

      {/* RESEARCH SAME STYLE */}
      <Reveal>
        <div style={{ maxWidth: '1000px', margin: '0 auto', paddingBottom: '10rem' }}>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '4rem' }}>
            <span className="font-mono" style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              padding: '0.3rem 0.8rem',
              borderRadius: '4px',
              color: 'var(--accent-purple)'
            }}>
              04
            </span>

            <div style={{
              width: '2px',
              height: '40px',
              background: 'linear-gradient(to bottom, var(--accent-purple), var(--accent-pink))'
            }} />

            <h2 className="section-title" style={{
              margin: 0,
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              background: 'linear-gradient(90deg, var(--text-primary), var(--text-secondary))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Research Papers
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {researchPapers.map((p, i) => <ProjectCard key={i} project={p} index={i} />)}
          </div>

        </div>
      </Reveal>

    </section>
  );
}

export default Projects;