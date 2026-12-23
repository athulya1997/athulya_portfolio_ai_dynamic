import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import MagneticButton from './MagneticButton';
import SplitText from './SplitText';
import TiltCard from './TiltCard';

export default function Contact({ profile }) {
  const prefersReducedMotion = useReducedMotion();
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageText, setMessageText] = useState('');
  const [submitStatus, setSubmitStatus] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const validateQuickContact = () => {
    if (!senderName.trim()) {
      setSubmitStatus({ type: 'error', text: 'Please enter your name first.' });
      return false;
    }
    if (senderEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      setSubmitStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return false;
    }
    if (!messageText.trim()) {
      setSubmitStatus({ type: 'error', text: 'Please enter your project message.' });
      return false;
    }
    return true;
  };

  const handleQuickWhatsApp = (e) => {
    e.preventDefault();
    if (!validateQuickContact()) return;
    const trimmedMsg = messageText.trim();
    const intro = `Hi Athulya, I am ${senderName.trim()}. `;
    const fullText = encodeURIComponent(`${intro}${trimmedMsg}`);
    const baseUrl = profile.whatsappUrl ? profile.whatsappUrl.split('?')[0] : 'https://wa.me/918078832859';
    setSubmitStatus({ type: 'success', text: 'Opening WhatsApp with your message...' });
    window.open(`${baseUrl}?text=${fullText}`, '_blank', 'noopener,noreferrer');
  };

  const handleQuickEmail = () => {
    if (!validateQuickContact()) return;
    const subject = encodeURIComponent(`Project Inquiry from ${senderName.trim()}`);
    const body = encodeURIComponent(messageText.trim());
    setSubmitStatus({ type: 'success', text: 'Opening your email app...' });
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const handleSaveMessage = async () => {
    if (!validateQuickContact()) return;
    setSubmitting(true);
    setSubmitStatus({ type: '', text: '' });
    try {
      const res = await fetch('/api/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: senderName.trim(),
          email: senderEmail.trim(),
          subject: 'Portfolio Quick Inquiry',
          message: messageText.trim(),
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setSubmitStatus({ type: 'error', text: json.message || 'Could not send message.' });
      } else {
        setSubmitStatus({ type: 'success', text: json.message || 'Message sent!' });
        setSenderName('');
        setSenderEmail('');
        setMessageText('');
      }
    } catch {
      setSubmitStatus({
        type: 'error',
        text: 'Database server offline. Please use WhatsApp or Email.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <div className="contact-glass-shell glass-panel">
          <div className="contact-ambient-glow" aria-hidden="true" />

          <div className="contact-grid-modern">
            {/* Left: Heading + Quick Message + Let's Talk */}
            <motion.div
              className="contact-left-col"
              initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="section-kicker-row">
                <span className="kicker-line" aria-hidden="true" />
                <span className="kicker-text">{profile.contactTagline}</span>
              </div>

              <SplitText
                text={profile.contactHeading}
                as="h2"
                className="section-display-heading"
                gradientLastWord
              />

              <p className="contact-lead-sub">
                Let&apos;s Connect &mdash; Ready to build high-performance websites, custom web
                applications, and seamless digital experiences.
              </p>

              <div className="contact-primary-actions">
                <MagneticButton
                  as="a"
                  href={profile.whatsappUrl || '#contact'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-glow"
                >
                  <span>Let&apos;s Talk</span>
                  <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
                </MagneticButton>

                <div className="social-circles">
                  {profile.linkedinUrl && (
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-circle"
                      aria-label="LinkedIn"
                    >
                      <i className="fa-brands fa-linkedin" />
                    </a>
                  )}
                  {profile.whatsappUrl && (
                    <a
                      href={profile.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-circle"
                      aria-label="WhatsApp"
                    >
                      <i className="fa-brands fa-whatsapp" />
                    </a>
                  )}
                  <a
                    href={profile.behanceUrl || undefined}
                    target={profile.behanceUrl ? '_blank' : undefined}
                    rel={profile.behanceUrl ? 'noopener noreferrer' : undefined}
                    className="social-circle"
                    aria-label="Behance"
                  >
                    <i className="fa-brands fa-behance" />
                  </a>
                  {profile.githubUrl && (
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-circle"
                      aria-label="GitHub"
                    >
                      <i className="fa-brands fa-github" />
                    </a>
                  )}
                </div>
              </div>

              <form className="contact-quick-form" onSubmit={handleQuickWhatsApp}>
                <div className="quick-form-row">
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Your Name"
                    aria-label="Your Name"
                    className="quick-input"
                  />
                  <input
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="Your Email (optional)"
                    aria-label="Your Email"
                    className="quick-input"
                  />
                </div>
                <input
                  type="text"
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Tell me about your project..."
                  aria-label="Project message"
                  className="quick-input"
                />
                {submitStatus.text && (
                  <div className={`quick-form-status ${submitStatus.type}`}>
                    {submitStatus.text}
                  </div>
                )}
                <div className="quick-form-actions">
                  <button type="submit" className="btn-glass-ghost btn-sm">
                    <i className="fa-brands fa-whatsapp" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </button>
                  <button type="button" onClick={handleQuickEmail} className="btn-glass-ghost btn-sm">
                    <i className="fa-solid fa-envelope" aria-hidden="true" />
                    <span>Compose Email</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveMessage}
                    disabled={submitting}
                    className="btn-glass-ghost btn-sm"
                  >
                    <i className="fa-solid fa-paper-plane" aria-hidden="true" />
                    <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                  </button>
                </div>
              </form>
            </motion.div>

            {/* Right: Circular Glowing Image + Contact Info Card */}
            <motion.div
              className="contact-right-col"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="contact-orbital-frame">
                <div className="contact-orbital-ring" aria-hidden="true" />
                <div className="contact-avatar-circle">
                  <img src={profile.contactWorkspaceImage} alt="Web Development Workspace" />
                </div>
              </div>

              <TiltCard className="contact-details-card glass-panel" maxTilt={5}>
                <ul className="contact-info-list">
                  <li>
                    <span className="contact-info-icon" aria-hidden="true">
                      <i className="fa-solid fa-location-dot" />
                    </span>
                    <span>{profile.locationWithDash}</span>
                  </li>
                  <li>
                    <span className="contact-info-icon" aria-hidden="true">
                      <i className="fa-solid fa-envelope" />
                    </span>
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  </li>
                  <li>
                    <span className="contact-info-icon" aria-hidden="true">
                      <i className="fa-solid fa-phone" />
                    </span>
                    <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}>{profile.phone}</a>
                  </li>
                </ul>
              </TiltCard>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
