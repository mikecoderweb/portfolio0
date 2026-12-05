import React from 'react';

const groups = [
  ['Security', ['Penetration testing', 'SOC', 'Nmap', 'Burp Suite', 'Metasploit', 'Wireshark', 'Kali Linux']],
  ['Frontend', ['HTML5', 'CSS3', 'JavaScript', 'React', 'Next.js', 'Redux', 'Tailwind CSS']],
  ['Backend', ['Node.js', 'Express', 'NestJS', 'PostgreSQL', 'MongoDB', 'Testing', 'CI/CD', 'Deploy']],
  ['Tools', ['Git', 'Linux', 'Figma']],
];

const Skills = () => (
  <section id="skills" className="container section">
    <h2>Skills</h2>
    <div className="skills">
      {groups.map(([title, items]) => (
        <div key={title} className="card">
          <h3>{title}</h3>
          <ul className="tags">
            {items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
