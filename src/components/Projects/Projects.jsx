import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'Ichki Kompas',
      description: 'Self-discovery platform with interest and personality tests, available as a website and a Telegram bot.',
      tech: ['React', 'Node.js + Express.js', 'MongoDB + Mongoose', 'Telegram Bot'],
      link: 'https://ichki-kompas.vercel.app/'
    },
    {
      title: 'Teacher Maruf',
      description: 'Bilingual (EN / UZ) website for an English speaking and IELTS course, built for a client.',
      tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
      link: 'https://teachermaruf.uz/'
    },
    {
      title: 'To Do List',
      description: 'A robust task management application. Handles CRUD operations with optimized re-renders.',
      tech: ['React', 'CSS', 'LocalStorage'],
      link: 'https://todo-list-omega-olive.vercel.app/'
    },
    {
      title: 'Calendar',
      description: 'A dynamic calendar for scheduling. Implements complex date logic and seamless navigation.',
      tech: ['JavaScript', 'HTML5', 'CSS3'],
      link: 'https://calendar-gules-five.vercel.app/'
    },
    {
      title: 'Food Shop',
      description: 'An interactive online food marketplace featuring a modern interface and cart management.',
      tech: ['React', 'Context API', 'CSS Modules'],
      link: 'https://shopping-orpin-three.vercel.app/'
    },
    {
      title: 'Greenshop',
      description: 'E-commerce platform for eco-friendly products. Implements product filtering and seamless checkout UI.',
      tech: ['React', 'Redux', 'REST API'],
      link: 'https://api-shop-three.vercel.app/'
    },  {
      title: 'Fullstack',
      description: 'Fullstack e-commerce app with a Node.js/Express API, MongoDB, JWT authentication and Telegram bot integration.',
      tech: ['React', 'Redux', 'Zustand','REST API', 'Telegraf.js library', 'JWT + bcrypt', 'MongoDB + Mongoose','Node.js + Express.js'],
      link: 'https://fullstack-coral-mu.vercel.app/'
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="title-container">
          <h2 className="section-title">deployments</h2>
        </div>
        
        <div className="projects-list">
          {projects.map((project, index) => (
            <div key={index} className="bento-card project-item">
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((t, i) => (
                    <span key={i} className="tech-badge mono-text">{t}</span>
                  ))}
                </div>
              </div>
              <div className="project-action">
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  EXECUTE
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
