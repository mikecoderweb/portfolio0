import React from 'react';

const projects = [
  {
    title: 'KitobShop',
    description: 'Online book store and rental platform with e-books, audiobooks, an in-browser reader, reading streaks and shelves, an admin panel, and layered security hardening. Over 500 books, free to read.',
    tech: ['React', 'NestJS', 'TypeScript', 'PostgreSQL', 'Docker', 'Vercel'],
    link: 'https://kitobshop-tau.vercel.app/',
    image: '/projects/kitobshop.jpg',
  },
  {
    title: 'CyberTerminal',
    description: 'Hands-on cybersecurity and command-line learning platform: 20 tracks (Linux, PowerShell, SOC, web security, cryptography, forensics, cloud, Python and more) with a browser terminal simulator, certificates, quizzes, live cyber news and personal notes.',
    tech: ['React', 'TypeScript', 'Express', 'MongoDB', 'xterm.js'],
    link: 'https://cyberterminal.onrender.com/',
    image: '/projects/cyberterminal.jpg',
  },
  {
    title: 'Içki Kompas',
    description: 'Self-discovery platform with interest and personality tests, available as a website and a Telegram bot.',
    tech: ['React', 'Express', 'MongoDB', 'Telegram Bot'],
    link: 'https://ichki-kompas.vercel.app/',
    image: '/projects/ichki-kompas.jpg',
  },
  {
    title: 'Video Yuklovchi Bot',
    description: 'Telegram bot that downloads video and MP3 from YouTube, Instagram, TikTok and other sites, recognizes songs, and works in Uzbek, Russian and English with an admin panel.',
    tech: ['Python', 'aiogram', 'yt-dlp', 'FFmpeg', 'PostgreSQL', 'Docker'],
    link: 'https://t.me/yuklovchi1bot',
    image: '/projects/video-bot.jpg',
  },
  {
    title: 'Marufxon Speaking Bot',
    description: 'Telegram bot for a speaking club: registers participants, announces mock tests in the channel and picks a random speaker, with a button-based admin panel.',
    tech: ['Python', 'aiogram', 'PostgreSQL', 'Render'],
    link: 'https://t.me/Marufxon_randbot',
    image: '/projects/speaking-bot.jpg',
  },
  {
    title: 'Teacher Maruf',
    description: 'Multilingual website for an English speaking and IELTS course, built for a client.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    link: 'https://teachermaruf.uz/',
    image: '/projects/teacher-maruf.jpg',
  },
  {
    title: 'MERN Store',
    description: 'Full-stack store with a Node.js/Express API, MongoDB, JWT authentication and Telegram bot integration.',
    tech: ['React', 'Redux', 'Zustand', 'Express', 'MongoDB', 'JWT'],
    link: 'https://fullstack-coral-mu.vercel.app/',
    image: '/projects/mern-store-cover.jpg',
  },
];

const Projects = () => (
  <section id="projects" className="container section">
    <h2>Projects</h2>
    <div className="projects">
      {projects.map((p) => (
        <a key={p.title} href={p.link} target="_blank" rel="noopener noreferrer" className="card project">
          <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" width="960" height="600" />
          <div className="project-body">
            <h3>{p.title} <span aria-hidden="true">↗</span></h3>
            <p>{p.description}</p>
            <ul className="tags">
              {p.tech.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
        </a>
      ))}
    </div>
  </section>
);

export default Projects;
