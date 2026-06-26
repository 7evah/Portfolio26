import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project inquiry from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`);
    window.location.href = `mailto:hamzaelbadaoui000@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section" style={{ paddingBottom: '10vh' }}>
      <div className="container">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="contact-hero text-gradient-accent"
        >
          Let's Talk.
        </motion.h2>

        <div className="contact-layout">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h3 style={{ fontSize: '2rem', marginBottom: '1rem', fontWeight: 600 }}>Ready to build something amazing?</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginBottom: '3rem' }}>
              Drop me a line and let's discuss your next massive project. I'm currently taking on new clients for 2026.
            </p>
            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
              <a href="mailto:hamzaelbadaoui000@gmail.com" className="magnetic-btn" style={{ padding: '0.8rem 1.5rem', fontSize: '1rem' }}><span>Email Me</span></a>
              <a href="https://calendly.com" target="_blank" rel="noopener noreferrer" className="magnetic-btn" style={{ padding: '0.8rem 1.5rem', fontSize: '1rem' }}><span>Book a Call</span></a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            {submitted ? (
              <p style={{ fontSize: '1.3rem', color: 'var(--accent-light)' }}>Thanks! Your email client should have opened. If not, email me directly at hamzaelbadaoui000@gmail.com</p>
            ) : (
              <form onSubmit={handleSubmit}>
                <label htmlFor="contact-name" className="sr-only">Name</label>
                <input id="contact-name" name="name" type="text" placeholder="What's your name?" className="minimal-input" required value={formData.name} onChange={handleChange} />
                <label htmlFor="contact-email" className="sr-only">Email</label>
                <input id="contact-email" name="email" type="email" placeholder="Your email address?" className="minimal-input" required value={formData.email} onChange={handleChange} />
                <label htmlFor="contact-message" className="sr-only">Message</label>
                <textarea id="contact-message" name="message" placeholder="Tell me about your project..." className="minimal-input" style={{ minHeight: '100px', resize: 'none' }} required value={formData.message} onChange={handleChange}></textarea>
                <button type="submit" className="magnetic-btn" style={{ background: 'var(--text-primary)', color: 'var(--bg-color)', width: '100%' }}>
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
