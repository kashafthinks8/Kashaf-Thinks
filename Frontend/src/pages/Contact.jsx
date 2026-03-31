import { useState } from 'react'
import { supabase } from '../lib/supabase'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle')
  const [errorMsg, setErrorMsg] = useState('')

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')

    try {
      const { error } = await supabase
        .from('contact_messages')
        .insert([{
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        }])

      if (error) throw error

      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      console.error('Failed to submit contact form:', err.message)
      setStatus('error')
      setErrorMsg('Something went wrong. Please try again or email me directly.')
    }
  }

  return (
    <div className="contact">
      <div className="contact-inner">

        <header className="contact-header animate-fade-up">
          <span className="section-label">Get in touch</span>
          <h1 className="contact-title">
            The first step is<br />
            <em>simply reaching out.</em>
          </h1>
          <p className="contact-sub">
            Whether you're ready to begin or just curious about what therapy might look like for you —
            I welcome your message. I respond to all enquiries within one working day.
          </p>
        </header>

        <div className="contact-grid">

          {/* Form */}
          <div className="contact-form-wrap animate-fade-up animate-delay-2">
            {status === 'success' ? (
              <div className="form-success">
                <div className="success-icon">✦</div>
                <h3>Thank you for reaching out.</h3>
                <p>I'll be in touch within one working day. Take good care of yourself in the meantime.</p>
                <button className="btn-text" onClick={() => setStatus('idle')}>Send another message</button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="name">Your name</label>
                    <input id="name" name="name" type="text" placeholder="First & last name" value={form.name} onChange={handleChange} required />
                  </div>
                  <div className="form-field">
                    <label htmlFor="email">Email address</label>
                    <input id="email" name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handleChange} required />
                  </div>
                </div>
                <div className="form-field">
                  <label htmlFor="subject">What brings you here?</label>
                  <input id="subject" name="subject" type="text" placeholder="e.g. Enquiry about individual therapy" value={form.subject} onChange={handleChange} required />
                </div>
                <div className="form-field">
                  <label htmlFor="message">Your message</label>
                  <textarea id="message" name="message" rows={6} placeholder="Share as much or as little as you'd like. There is no wrong way to begin." value={form.message} onChange={handleChange} required />
                </div>
                <p className="form-note">
                  ◦ All messages are kept strictly confidential. This form is not a crisis line —
                  if you are in immediate distress, please call iCall at <strong>9152987821</strong>.
                </p>
                {status === 'error' && (
                  <div className="form-error">⚠ {errorMsg}</div>
                )}
                <button type="submit" className="btn-primary" disabled={status === 'loading'}>
                  {status === 'loading' ? <><span className="btn-spinner" /> Sending…</> : 'Send message →'}
                </button>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <aside className="contact-sidebar animate-fade-up animate-delay-3">
            <div className="sidebar-block">
              <h3 className="sidebar-heading">Practical details</h3>
              <ul className="detail-list">
                <li>
                  <span className="detail-icon">◎</span>
                  <div>
                    <div className="detail-label">Location</div>
                    <div className="detail-value">Bandra West, Mumbai<br />(exact address on confirmation)</div>
                  </div>
                </li>
                <li>
                  <span className="detail-icon">◎</span>
                  <div>
                    <div className="detail-label">Online sessions</div>
                    <div className="detail-value">Available across India via secure video</div>
                  </div>
                </li>
                <li>
                  <span className="detail-icon">◎</span>
                  <div>
                    <div className="detail-label">Session length</div>
                    <div className="detail-value">50 minutes</div>
                  </div>
                </li>
                <li>
                  <span className="detail-icon">◎</span>
                  <div>
                    <div className="detail-label">Frequency</div>
                    <div className="detail-value">Weekly or fortnightly</div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="sidebar-block availability-block">
              <div className="avail-status">
                <span className="avail-dot" />
                <span className="avail-text">Currently accepting new clients</span>
              </div>
              <p className="avail-note">
                I keep a small practice intentionally — so that each person receives full presence and care.
              </p>
            </div>

            <div className="sidebar-block">
              <h3 className="sidebar-heading">Write to me directly</h3>
              <a href="mailto:hello@yourpractice.com" className="email-link">
                hello@yourpractice.com ↗
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}