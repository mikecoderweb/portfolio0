import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  // If the server cannot deliver, the visitor can send the same text themselves.
  const draft = `Salom! Ismim ${formData.name} (${formData.email}).\n\n${formData.message}`;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('transmitting');
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('delivered');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 3000);
      } else {
        setStatus('failed');
      }
    } catch (error) {
      console.error(error);
      setStatus('failed');
    }
  };

  return (
    <section id="contact" className="container section">
      <h2>Contact</h2>
      <div className="contact">
        <div>
          <p>Have a project or an opportunity? Send a message or write to me directly.</p>
          <p><a className="link" href="mailto:muydinkhon.abduvaliev04@gmail.com">muydinkhon.abduvaliev04@gmail.com</a></p>
          <p><a className="link" href="https://t.me/Muyd1nkhon" target="_blank" rel="noopener noreferrer">Telegram: @Muyd1nkhon</a></p>
        </div>
        <form onSubmit={handleSubmit} className="card form">
          <label>
            Name
            <input name="name" type="text" maxLength="100" value={formData.name} onChange={handleChange} required />
          </label>
          <label>
            Email
            <input name="email" type="email" maxLength="150" value={formData.email} onChange={handleChange} required />
          </label>
          <label>
            Message
            <textarea name="message" rows="4" maxLength="2000" value={formData.message} onChange={handleChange} required />
          </label>
          <button type="submit" className="btn btn-primary" disabled={status === 'transmitting'}>
            {status === 'transmitting' ? 'Sending...' : 'Send message'}
          </button>
          <p className="form-note" role="status">
            {status === 'delivered' && 'Message sent. Thank you!'}
            {status === 'failed' && 'Could not send from here. Your text is ready, send it directly:'}
          </p>
          {status === 'failed' && (
            <div className="fallback">
              <a className="btn" href={`https://t.me/Muyd1nkhon?text=${encodeURIComponent(draft)}`} target="_blank" rel="noopener noreferrer">
                Send via Telegram
              </a>
              <a className="btn" href={`mailto:muydinkhon.abduvaliev04@gmail.com?subject=${encodeURIComponent('Portfolio: ' + formData.name)}&body=${encodeURIComponent(draft)}`}>
                Send via email
              </a>
            </div>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;
