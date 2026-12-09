import { useState } from 'react';
import { faqs } from '../data/events';
import './Contact.css';

function Contact() {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <main className="contact-page">
      <section className="page-header">
        <div className="container">
          <h1 className="page-title">Contact Us</h1>
          <p className="page-subtitle">
            Have questions? We're here to help!
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Info */}
            <div className="contact-info">
              <h2>Get in Touch</h2>
              <p>
                Reach out to us for any queries about events, registration, or sponsorship opportunities.
              </p>

              <div className="contact-cards">
                <div className="contact-card card">
                  <span className="contact-icon">📧</span>
                  <h3>Email</h3>
                  <p>info@robofiesta.com</p>
                  <p className="contact-note">[PLACEHOLDER: Add actual email]</p>
                </div>

                <div className="contact-card card">
                  <span className="contact-icon">📞</span>
                  <h3>Phone</h3>
                  <p>+91 XXXXX XXXXX</p>
                  <p className="contact-note">[PLACEHOLDER: Add phone numbers]</p>
                </div>

                <div className="contact-card card">
                  <span className="contact-icon">📍</span>
                  <h3>Venue</h3>
                  <p>[PLACEHOLDER: Venue Name]</p>
                  <p>[PLACEHOLDER: Full Address]</p>
                </div>

                <div className="contact-card card">
                  <span className="contact-icon">🕐</span>
                  <h3>Event Dates</h3>
                  <p>March 15-16, 2027</p>
                  <p>9:00 AM - 7:00 PM</p>
                </div>
              </div>

              <div className="social-section">
                <h3>Follow Us</h3>
                <div className="social-links">
                  <a href="#" className="social-btn" aria-label="Instagram">
                    📷 Instagram
                  </a>
                  <a href="#" className="social-btn" aria-label="Twitter">
                    🐦 Twitter
                  </a>
                  <a href="#" className="social-btn" aria-label="LinkedIn">
                    💼 LinkedIn
                  </a>
                  <a href="#" className="social-btn" aria-label="YouTube">
                    🎬 YouTube
                  </a>
                </div>
              </div>
            </div>

            {/* FAQ Section */}
            <div className="faq-section">
              <h2>Frequently Asked Questions</h2>
              <div className="faq-list">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className={`faq-item card ${openFaq === index ? 'open' : ''}`}
                  >
                    <button
                      className="faq-question"
                      onClick={() => toggleFaq(index)}
                      aria-expanded={openFaq === index}
                    >
                      <span>{faq.question}</span>
                      <span className="faq-toggle">
                        {openFaq === index ? '−' : '+'}
                      </span>
                    </button>
                    <div className="faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="section map-section">
        <div className="container">
          <div className="map-placeholder card">
            <span className="map-icon">🗺️</span>
            <h3>Location Map</h3>
            <p>[PLACEHOLDER: Embed Google Maps here with venue location]</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
