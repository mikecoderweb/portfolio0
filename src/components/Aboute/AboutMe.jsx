import React from 'react';
import './AboutMe.css';

const AboutMe = () => {
    const calculateAge = () => {
        const birthDate = new Date('2004-10-17');
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    };

    return (
        <section id="aboutme" className="aboutme">
            <div className="container">
                <div className="title-container">
                    <h2 className="section-title">About Me</h2>
                </div>
                
                <div className="about-container">
                    <div className="about-image-wrapper">
                        <img src="/about.jpg" alt="About Muydinkhon" className="about-img" />
                    </div>
                    
                    <div className="about-content">
                        <div className="bento-card about-text-panel">
                            <p>
                                Hello! I'm <span className="highlight-text">Abduvaliev Muydinkhon</span>, focused on cybersecurity (penetration testing and SOC) and full-stack development, with a keen interest in creating secure and scalable web experiences.
                            </p>
                            <p>
                                I am fluent in multiple languages and always eager to learn from diverse perspectives. Engaging in forums, Telegram discussions, and deep technical dives has enriched my knowledge and expanded my network.
                            </p>
                            <p>
                                In my spare time, I delve into browser principles, backend architectures, and system security, striving to understand how the web works at its core.
                            </p>
                        </div>
                        
                        <div className="info-cards">
                            <div className="info-card bento-card">
                                <div>
                                    <h4 className="mono-text">Age</h4>
                                    <p className="stat-value">{calculateAge()}</p>
                                </div>
                            </div>
                            <div className="info-card bento-card">
                                <div>
                                    <h4 className="mono-text">Work</h4>
                                    <p className="stat-value" style={{fontSize: "1.2rem"}}>Pentest / SOC / Full-Stack</p>
                                </div>
                            </div>
                            <div className="info-card bento-card">
                                <div>
                                    <h4 className="mono-text">Location</h4>
                                    <p className="stat-value">UZB</p>
                                </div>
                            </div>
                            <div className="info-card bento-card">
                                <div>
                                    <h4 className="mono-text">Languages</h4>
                                    <p className="stat-value">EN / UZ / RU</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutMe;
