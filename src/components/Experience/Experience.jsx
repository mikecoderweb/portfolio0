import React from 'react';

const jobs = [
  {
    role: 'Mentor',
    place: 'CoddyCamp IT Academy',
    period: 'Jul 2025 - Present',
    city: 'Tashkent',
    description: "As a mentor, I explain programming topics in simple language, guide students through practice and help them build their own projects.",
  },
  {
    role: 'Teacher',
    place: 'Al Beruniy International School',
    period: 'Dec 2024 · 3+ months',
    city: 'Tashkent',
    description: "I taught Computer Science to students in grades 5 to 11. Lessons covered websites (HTML, CSS, JavaScript, React) and server-side programming (Node.js, Python).",
  },
  {
    role: 'Main Mentor',
    place: 'Fanlar Dunyosi',
    period: 'Aug 2024 - Feb 2026',
    city: 'Tashkent',
    description: "I built a frontend mentorship program from scratch and led it as the main mentor, guiding beginners as they learned to become developers.",
  },
  {
    role: 'Support Mentor',
    place: 'Fastech IT Academy',
    period: 'Jul 2024 · 3 months',
    city: 'Tashkent',
    description: "I mentored junior frontend developers one-on-one, which led to a 25% improvement in project delivery speed and code quality.",
  },
  {
    role: 'Support Mentor',
    place: 'IT School',
    period: 'May 2024 · 1 month',
    city: 'Namangan',
    description: "I prepared and ran training sessions on React and JavaScript best practices, helping the team work faster and with more confidence.",
  },
];

const Experience = () => (
  <section id="experience" className="container section">
    <h2>Experience</h2>
    <ol className="timeline">
      {jobs.map((job) => (
        <li key={`${job.place}-${job.period}`}>
          <span className="period">{job.period}</span>
          <div>
            <h3>{job.role}</h3>
            <p className="place">{job.place} · {job.city}</p>
            {job.description && <p>{job.description}</p>}
          </div>
        </li>
      ))}
    </ol>
  </section>
);

export default Experience;
