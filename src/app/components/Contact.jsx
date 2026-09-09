'use client';

import { useRef, useState } from 'react';
import SectionHeader from './SectionHeader';
import social from '../data/social';

function validateForm(name, email, message) {
  const errors = {};
  if (!name.trim()) errors.name = 'Please enter your name.';
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.trim() || !emailPattern.test(email.trim())) {
    errors.email = 'Please enter a valid email.';
  }
  if (!message.trim() || message.trim().length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  }
  return errors;
}

/**
 * handleContactSubmit — integration point for email services.
 *
 * Replace the simulated delay below with a real fetch() call to:
 *   - Resend (resend.com)
 *   - Formspree (formspree.io)
 *   - EmailJS (emailjs.com)
 *   - Custom /api/contact Next.js route
 *
 * @param {{ name: string, email: string, message: string }} data
 * @returns {Promise<{ ok: boolean, message: string }>}
 */
async function handleContactSubmit(data) {
  // Simulated delay — replace with actual API call
  await new Promise((resolve) => setTimeout(resolve, 900));

  // Example with a real API route (uncomment when backend is ready):
  // const res = await fetch('/api/contact', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(data),
  // });
  // if (!res.ok) throw new Error('Failed to send');

  return {
    ok: true,
    message: 'Message ready — connect a backend or email service to actually send this.',
  };
}

export default function Contact() {
  const formRef = useRef(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = formRef.current;
    const name = form.elements['name'].value;
    const email = form.elements['email'].value;
    const message = form.elements['message'].value;

    const validationErrors = validateForm(name, email, message);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({ type: 'error', message: 'Please fix the fields above.' });
      return;
    }

    setErrors({});
    setLoading(true);
    setStatus({ type: '', message: 'TRANSMITTING...' });

    try {
      const result = await handleContactSubmit({ name, email, message });
      setStatus({ type: 'success', message: result.message });
      form.reset();
    } catch {
      setStatus({ type: 'error', message: 'Something went wrong. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section" id="contact" aria-labelledby="contact-heading">
      <SectionHeader num="08" label="CONTACT" status="CHANNEL OPEN" />

      <div className="contact-grid">
        {/* Left: info */}
        <div className="contact-left reveal-on-scroll">
          <h2 className="section-heading" id="contact-heading">
            ESTABLISH<br /><span className="text-accent">CONNECTION</span>
          </h2>
          <p className="section-sub">
            Have an idea worth building? I&apos;m open to interesting projects, collaboration and
            opportunities to build useful products.
          </p>

          <div className="contact-node">
            <span className="contact-node-label">CONTACT NODE</span>
            <a href={social.email.url} data-cursor="hover">
              {social.email.display}
            </a>
            <a href={social.github.url} target="_blank" rel="noopener noreferrer" data-cursor="hover">
              {social.github.display}
            </a>
            <a href={social.linkedin.url} target="_blank" rel="noopener noreferrer" data-cursor="hover">
              {social.linkedin.display}
            </a>
          </div>
        </div>

        {/* Right: form */}
        <form
          className="contact-form reveal-on-scroll"
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
          aria-label="Contact form"
        >
          <div className={`form-field${errors.name ? ' error' : ''}`}>
            <label htmlFor="cf-name">NAME</label>
            <input
              type="text"
              id="cf-name"
              name="name"
              autoComplete="name"
              required
              aria-describedby={errors.name ? 'err-name' : undefined}
              aria-invalid={errors.name ? 'true' : undefined}
            />
            <span className="form-error" id="err-name" role="alert">
              {errors.name || ''}
            </span>
          </div>

          <div className={`form-field${errors.email ? ' error' : ''}`}>
            <label htmlFor="cf-email">EMAIL</label>
            <input
              type="email"
              id="cf-email"
              name="email"
              autoComplete="email"
              required
              aria-describedby={errors.email ? 'err-email' : undefined}
              aria-invalid={errors.email ? 'true' : undefined}
            />
            <span className="form-error" id="err-email" role="alert">
              {errors.email || ''}
            </span>
          </div>

          <div className={`form-field${errors.message ? ' error' : ''}`}>
            <label htmlFor="cf-message">MESSAGE</label>
            <textarea
              id="cf-message"
              name="message"
              rows={5}
              required
              aria-describedby={errors.message ? 'err-message' : undefined}
              aria-invalid={errors.message ? 'true' : undefined}
            />
            <span className="form-error" id="err-message" role="alert">
              {errors.message || ''}
            </span>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-block"
            id="cfSubmit"
            data-cursor="hover"
            disabled={loading}
          >
            <span className="btn-txt">
              {loading ? 'TRANSMITTING...' : 'TRANSMIT MESSAGE'}
            </span>
          </button>

          <p
            className={`form-status${status.type ? ` ${status.type}` : ''}`}
            role="status"
            aria-live="polite"
          >
            {status.message}
          </p>
        </form>
      </div>
    </section>
  );
}
