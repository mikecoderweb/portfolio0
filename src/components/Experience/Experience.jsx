import React from 'react';
import './Experience.css';

const jobs = [
  {
    role: 'Main Teacher',
    place: 'CoddyCamp IT Academy',
    period: 'Jul 2025 - Present',
    city: 'Tashkent',
  },
  {
    role: 'Teacher',
    place: 'Al Beruniy International School',
    period: 'Dec 2024 · 3+ months',
    city: 'Tashkent',
    description: 'Taught Computer Science to grades 5-11: HTML, CSS, JavaScript, React, Node.js and Python.',
  },
  {
    role: 'Main Mentor',
    place: 'Fanlar Dunyosi',
    period: 'Aug 2024 - Feb 2026',
    city: 'Tashkent',
    description: 'Organized a frontend mentorship program from scratch.',
  },
  {
    role: 'Support Mentor',
    place: 'Fastech IT Academy',
    period: 'Jul 2024 · 3 months',
    city: 'Tashkent',
    description: 'One-on-one mentorship for junior frontend developers.',
  },
  {
    role: 'Support Mentor',
    place: 'IT School',
    period: 'May 2024 · 1 month',
    city: 'Namangan',
    description: 'Training sessions on React and JavaScript best practices.',
  },
  {
    role: 'Support Mentor',
    place: 'IT School',
    period: 'Jul 2023 - Sep 2023',
    city: 'Namangan',
  },
];

const Experience = () => (
  <section id="experience" className="experience">
    <div className="container">
      <div className="title-container">
        <h2 className="section-title">experience</h2>
      </div>

      <div className="experience-list">
        {jobs.map((job) => (
          <div key={`${job.place}-${job.period}`} className="bento-card experience-item">
            <span className="mono-text experience-period">{job.period}</span>
            <div>
              <h3>{job.role}</h3>
              <p className="experience-place">{job.place} · {job.city}</p>
              {job.description && <p className="experience-desc">{job.description}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
