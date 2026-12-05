import React from 'react';
import './Home.css';
import { FaGithub, FaInstagram, FaTelegramPlane, FaEnvelope } from 'react-icons/fa';

function Home() {
  return (
    <section id="home" className="home">
      <div className="container home-container">
        <div className="home-content">
          <p className="greeting mono-text">Hello, I am</p>
          <h1 className="name">Abduvaliev Muydinkhon</h1>
          <h2 className="role">Cybersecurity (Pentest & SOC) · Full-Stack Developer</h2>
          <p className="description">
            I work in cybersecurity (penetration testing and SOC) and build web applications from frontend to backend. I also teach programming at CoddyCamp IT Academy.
          </p>
          <div className="button-group">
            <a href="/Muydinkhon_CV.docx" download="Muydinkhon_CV.docx" className="btn-outline">Download CV</a>
            <a href="#projects" className="btn-outline">View Projects</a>
            <a href="#contact" className="btn-outline">Contact Me</a>
          </div>
          <div className="social-links">
            <a href="https://github.com/mikecoderweb" target="_blank" rel="noopener noreferrer" className="social-icon">
              <FaGithub />
            </a>
            <a href="https://www.instagram.com/muydinkhon1/" target="_blank" rel="noopener noreferrer" className="social-icon">
              <FaInstagram />
            </a>
            <a href="https://t.me/Muyd1nkhon" target="_blank" rel="noopener noreferrer" className="social-icon">
              <FaTelegramPlane />
            </a>
            <a href="mailto:muydinkhon.abduvaliev04@gmail.com" className="social-icon">
              <FaEnvelope />
            </a>
          </div>
        </div>
        
        <div className="home-image-wrapper">
          <div className="profile-glow"></div>
          <img 
            src="/IMG_1820_nobg.png" 
            alt="Muydinkhon" 
            className="hero-img"
            onError={(e) => { e.target.onerror = null; e.target.src="/IMG_1820.jpg"; e.target.classList.add('has-bg'); }}
          />
        </div>
      </div>
    </section>
  );
}

export default Home;
