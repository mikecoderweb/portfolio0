import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('transmitting');
    
    const BOT_TOKEN = '8992848555:AAG7srmhC9vX38_pr0InhYQ4voUt5hGFxy0';
    const CHAT_ID = '5720304844'; // User's Telegram Chat ID
    
    const text = `🚀 Yangi xabar (Portfolio):\n\n👤 Ism: ${formData.name}\n📧 Email: ${formData.email}\n💬 Xabar: ${formData.message}`;
    
    try {
      const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: text,
        }),
      });
      
      if (response.ok) {
        setStatus('delivered');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 3000);
      } else {
        setStatus('idle');
        alert('Botga yuborishda xatolik yuz berdi. Chat ID kiritilganligini tekshiring.');
      }
    } catch (error) {
      console.error(error);
      setStatus('idle');
      alert('Tarmoq xatosi.');
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="title-container">
          <h2 className="section-title">ping_me</h2>
        </div>
        
        <div className="contact-grid">
          <div className="bento-card contact-info">
            <h3 className="mono-text mb-4">connection.status</h3>
            <div className="info-block">
              <span className="mono-text label">EMAIL</span>
              <a href="mailto:muydinkhon.abduvaliev04@gmail.com" className="value highlight">
                muydinkhon.abduvaliev04@gmail.com
              </a>
            </div>
            
            <div className="info-block">
              <span className="mono-text label">LOCATION</span>
              <p className="value">Uzbekistan</p>
            </div>
            
            <div className="info-block">
              <span className="mono-text label">AVAILABILITY</span>
              <p className="value status-green">Open to opportunities</p>
            </div>
          </div>
          
          <div className="bento-card contact-form-wrapper">
            <h3 className="mono-text mb-4">secure_transmission</h3>
            <form onSubmit={handleSubmit} className="minimal-form">
              <div className="input-group">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="ID / NAME"
                  className="mono-input"
                />
              </div>
              <div className="input-group">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="RETURN_ADDRESS / EMAIL"
                  className="mono-input"
                />
              </div>
              <div className="input-group">
                <textarea
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="PAYLOAD / MESSAGE"
                  className="mono-input"
                ></textarea>
              </div>
              <button type="submit" className="btn-outline submit-btn" disabled={status !== 'idle'}>
                {status === 'idle' && 'TRANSMIT'}
                {status === 'transmitting' && 'ENCRYPTING...'}
                {status === 'delivered' && 'ACKNOWLEDGED'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
