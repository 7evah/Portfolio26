import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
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
            <div style={{ display: 'flex', gap: '2rem' }}>
              <a href="#" className="magnetic-btn" style={{ padding: '0.8rem 1.5rem', fontSize: '1rem' }}><span>Email Me</span></a>
              <a href="#" className="magnetic-btn" style={{ padding: '0.8rem 1.5rem', fontSize: '1rem' }}><span>Book a Call</span></a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <form onSubmit={(e) => e.preventDefault()}>
              <input type="text" placeholder="What's your name?" className="minimal-input" required />
              <input type="email" placeholder="Your email address?" className="minimal-input" required />
              <textarea placeholder="Tell me about your project..." className="minimal-input" style={{ minHeight: '100px', resize: 'none' }} required></textarea>
              <button type="submit" className="magnetic-btn" style={{ background: 'var(--text-primary)', color: 'var(--bg-color)', width: '100%' }}>
                <span>Send Message</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
