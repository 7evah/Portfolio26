import React, { useState } from 'react';
import useMousePosition from '../hooks/useMousePosition';
import AnimatedSectionTitle from './AnimatedSectionTitle';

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

const Projects = () => {
  const [activeProject, setActiveProject] = useState(null);
  const mousePos = useMousePosition();

  return (
    <section id="projects" className="section">
      {/* Floating Image Cursor */}
      <div 
        className={`project-preview-img ${activeProject !== null ? 'active' : ''}`}
        style={{ left: mousePos.x, top: mousePos.y }}
      >
        {activeProject !== null && (
          <img src={projects[activeProject].img} alt="Project Preview" />
        )}
      </div>

      <div className="container">
        <AnimatedSectionTitle>Selected Works</AnimatedSectionTitle>

        <div className="projects-list">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="project-row"
              onMouseEnter={() => setActiveProject(index)}
              onMouseLeave={() => setActiveProject(null)}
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
