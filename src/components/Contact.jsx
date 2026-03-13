import React, { useState, useRef, useEffect } from 'react';
import './Contact.css';

const CONTACT_EMAIL = 'anilsjadhav353@gmail.com';

// ─── EmailJS Setup ────────────────────────────────────────────────────────────
// 1. Sign up at https://www.emailjs.com (free tier: 200 emails/month)
// 2. Create an Email Service and note the SERVICE_ID
// 3. Create an Email Template with these variables:
//      {{from_name}}, {{from_email}}, {{phone}}, {{subject}}, {{message}}, {{to_email}}
// 4. Note the TEMPLATE_ID and PUBLIC_KEY
// 5. Replace the placeholders below:
// const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';   // e.g. 'service_abc123'
// const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // e.g. 'template_xyz789'
// const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';   // e.g. 'user_xxxxxxxxxxxxxxx'
// ─────────────────────────────────────────────────────────────────────────────

const INFO_ITEMS = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" stroke="var(--teal)" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    label: "Phone",
    value: "9665124471 / 9665224821",
    link: "tel:9665124471",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="var(--teal)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: "Email",
    value: CONTACT_EMAIL,
    link: `mailto:${CONTACT_EMAIL}`,
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" stroke="var(--teal)" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    label: "Address",
    value: "Shop No.34, Amar Samruddhi, Opp. Mulchand Mill, Ravi Darshan Chowk, Hadapsar, Pune – 411028",
    link: "https://maps.google.com/?q=Hadapsar+Pune+411028",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="var(--teal)" strokeWidth="1.8"/>
        <path d="M12 6v6l4 2" stroke="var(--teal)" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    label: "Hours",
    value: "Mon – Sat: 9:00 AM – 8:00 PM",
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    // // Load EmailJS dynamically
    // try {
    //   const emailjs = await import('emailjs-com');
    //   await emailjs.send(
    //     EMAILJS_SERVICE_ID,
    //     EMAILJS_TEMPLATE_ID,
    //     {
    //       from_name: form.name,
    //       from_email: form.email,
    //       phone: form.phone,
    //       subject: form.subject,
    //       message: form.message,
    //       to_email: CONTACT_EMAIL,
    //     },
    //     EMAILJS_PUBLIC_KEY
    //   );
    //   setStatus('success');
    //   setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    // } catch (err) {
    //   console.error('EmailJS error:', err);
    //   setStatus('error');
    // }
  };

  return (
    <section id="contact" className={`contact ${visible ? 'contact--visible' : ''}`} ref={ref}>
      <div className="container">
        {/* Header */}
        <div className="contact__header">
          <span className="contact__eyebrow">Get In Touch</span>
          <h2 className="contact__title">Let's <em>Talk Care</em></h2>
          <p className="contact__sub">Ask about products, pricing, rental terms, or anything else. We're here to help.</p>
        </div>

        <div className="contact__grid">
          {/* Info Side */}
          <div className="contact__info">
            <div className="contact__info-items">
              {INFO_ITEMS.map((item, i) => (
                <div className="contact__info-item" key={i} style={{ animationDelay: `${i * 80}ms` }}>
                  <div className="contact__info-icon">{item.icon}</div>
                  <div>
                    <span className="contact__info-label">{item.label}</span>
                    {item.link ? (
                      <a href={item.link} className="contact__info-value" target={item.link.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                        {item.value}
                      </a>
                    ) : (
                      <p className="contact__info-value">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Map Embed Placeholder */}
            <div className="contact__map">
              <iframe
                title="Newlife Healthcare Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.6!2d73.934!3d18.506!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDMwJzIyLjAiTiA3M8KwNTYnMDIuNCJF!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="200"
                style={{ border: 0, borderRadius: 14 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Form Side */}
          <div className="contact__form-wrap">
            {status === 'success' ? (
              <div className="contact__success">
                <div className="contact__success-icon">✅</div>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. We'll get back to you shortly.</p>
                <button className="contact__success-btn" onClick={() => setStatus('idle')}>
                  Send Another
                </button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit} noValidate>
                <div className="contact__form-row">
                  <div className="contact__field">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      id="name" name="name" type="text" required
                      placeholder="Your name"
                      value={form.name} onChange={handleChange}
                    />
                  </div>
                  <div className="contact__field">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      id="email" name="email" type="email" required
                      placeholder="your@email.com"
                      value={form.email} onChange={handleChange}
                    />
                  </div>
                </div>
                <div className="contact__form-row">
                  <div className="contact__field">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      id="phone" name="phone" type="tel"
                      placeholder="10-digit mobile"
                      value={form.phone} onChange={handleChange}
                    />
                  </div>
                  <div className="contact__field">
                    <label htmlFor="subject">Subject *</label>
                    <select
                      id="subject" name="subject" required
                      value={form.subject} onChange={handleChange}
                    >
                      <option value="">Select a subject</option>
                      <option value="Product Inquiry">Product Inquiry</option>
                      <option value="Rental Request">Rental Request</option>
                      <option value="Purchase">Purchase</option>
                      <option value="Pricing">Pricing</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
                <div className="contact__field">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message" name="message" rows="5" required
                    placeholder="Describe what you're looking for, equipment needed, duration of rental, etc."
                    value={form.message} onChange={handleChange}
                  />
                </div>

                {status === 'error' && (
                  <p className="contact__error">
                    ⚠️ Something went wrong. Please try again or call us directly.
                    {EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID' && (
                      <span> (EmailJS not configured — see Contact.jsx for setup)</span>
                    )}
                  </p>
                )}

                <button
                  type="submit"
                  className="contact__submit"
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? (
                    <>
                      <span className="contact__spinner" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
