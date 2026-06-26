import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: 'Aura E-Commerce',
    category: 'Full Stack • WebGL',
    img: 'https://images.unsplash.com/photo-1661956602116-aa6865609028?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
  },
  {
    title: 'Nova Dashboard',
    category: 'React • TypeScript',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
  },
  {
    title: 'Nexus AI Studio',
    category: 'OpenAI • Next.js',
    img: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
  }
];

const isTouchDevice = () =>
  typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

const Projects = () => {
  const [activeProject, setActiveProject] = useState(null);
  const previewRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    if (isTouchDevice()) return;

    const handleMouseMove = (e) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        if (previewRef.current) {
          previewRef.current.style.left = `${e.clientX}px`;
          previewRef.current.style.top = `${e.clientY}px`;
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseEnter = useCallback((index) => {
    setActiveProject(index);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setActiveProject(null);
  }, []);

  return (
    <section id="projects" className="section">
      {!isTouchDevice() && (
        <div
          ref={previewRef}
          className={`project-preview-img ${activeProject !== null ? 'active' : ''}`}
        >
          {activeProject !== null && (
            <img src={projects[activeProject].img} alt="Project Preview" />
          )}
        </div>
      )}

      <div className="container">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="section-title text-gradient"
        >
          Selected Works
        </motion.h2>

        <div className="projects-list">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="project-row"
              onMouseEnter={() => handleMouseEnter(index)}
              onMouseLeave={handleMouseLeave}
            >
              <h3 className="project-title">{project.title}</h3>
              <span className="project-category">{project.category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
