import React from 'react';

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
        <section id="aboutme" className="container section">
            <h2>About</h2>
            <div className="about">
                <div>
                    <p>
                        I'm Muydinkhon, a developer from Uzbekistan with more than three years of programming experience. My focus is cybersecurity (penetration testing and SOC) together with full-stack development.
                    </p>
                    <p>
                        On the development side I build the whole product: the interface in React, the server in Node.js and the database behind it. On the security side I study how systems can be attacked, so that I can protect them better.
                    </p>
                    <p>
                        I work as a mentor at CoddyCamp IT Academy. Mentoring has shown me how to break a complex topic into simple steps and how to work patiently with people.
                    </p>
                    <p>
                        In my spare time I dig into browser principles, backend architectures and system security, to understand how the web works at its core.
                    </p>
                </div>
                <dl className="facts">
                    <div><dt>Age</dt><dd>{calculateAge()}</dd></div>
                    <div><dt>Location</dt><dd>Uzbekistan</dd></div>
                    <div><dt>Languages</dt><dd>UZ / EN / RU</dd></div>
                </dl>
            </div>
        </section>
    );
};

export default AboutMe;
