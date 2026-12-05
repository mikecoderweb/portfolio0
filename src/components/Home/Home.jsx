import React from 'react';
import { FaGithub, FaInstagram, FaTelegramPlane, FaEnvelope } from 'react-icons/fa';
import Typed from './Typed';

const socials = [
  ['GitHub', 'https://github.com/mikecoderweb', FaGithub],
  ['Telegram', 'https://t.me/Muyd1nkhon', FaTelegramPlane],
  ['Instagram', 'https://www.instagram.com/muydinkhon1/', FaInstagram],
  ['Email', 'mailto:muydinkhon.abduvaliev04@gmail.com', FaEnvelope],
];

function Home() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="status">Open to opportunities</p>
          <h1>
            <span>Abduvaliev</span>
            <span className="accent">Muydinkhon</span>
          </h1>
          <p className="role">Cybersecurity (Pentest &amp; SOC) · Full-Stack Developer</p>
          <Typed />
          <p className="lead">
            I work in cybersecurity (penetration testing and SOC) and build web applications from
            frontend to backend. I also mentor programming students at CoddyCamp IT Academy.
          </p>
          <div className="actions">
            <a href="#projects" className="btn btn-primary">View projects</a>
            <a href="/Muydinkhon_CV.docx" download="Muydinkhon_CV.docx" className="btn">Download CV</a>
          </div>
          <div className="socials">
            {socials.map(([label, href, Icon]) => (
              <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
                <Icon />
              </a>
            ))}
          </div>
        </div>
        <div className="portrait">
          <img src="/portrait.jpg" alt="Abduvaliev Muydinkhon" width="1254" height="1254" />
        </div>
      </div>
    </section>
  );
}

export default Home;
