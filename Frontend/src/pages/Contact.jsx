import { useState } from 'react'
import emailjs from '@emailjs/browser'
import './Contact.css'

const SOCIALS = [
  { label: 'Email', href: 'mailto:kashafthinks8@gmail.com', handle: 'kashafthinks8@gmail.com' },
  { label: 'Instagram', href: 'https://www.instagram.com/kashafthinks/', handle: '@kashafthinks' },
]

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
      // Send email via EmailJS
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
          from_name: form.name,
          from_email: form.email,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )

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
          <span className="section-label">Contact</span>
          <h1 className="contact-title">
            Let's connect<br />
            <em>over ideas.</em>
          </h1>
          <p className="contact-sub">
            Interested in collaboration, have questions about my work, or want to discuss ideas?
            I'd love to hear from you. I typically respond within 24 hours.
          </p>
        </header>

        <div className="contact-grid">
          {/* Form */}
          <div className="contact-form-wrap animate-fade-up animate-delay-2">
            {status === 'success' ? (
              <div className="form-success">
                <div className="success-icon">✓</div>
                <h3>Message sent!</h3>
                <p>Thank you for reaching out. I'll get back to you soon to continue our conversation.</p>
                <button className="btn-ghost" onClick={() => setStatus('idle')}>
                  Send another message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="name">Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="email">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="form-field">
                  <label htmlFor="subject">Subject</label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="Collaboration, Question, or Discussion"
                    value={form.subject}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    placeholder="Share your thoughts, questions, or ideas you'd like to discuss..."
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                {status === 'error' && (
                  <div className="form-error">⚠ {errorMsg}</div>
                )}

                <button type="submit" className="btn-primary" disabled={status === 'loading'}>
                  {status === 'loading' ? (
                    <><span className="btn-spinner" /> Sending…</>
                  ) : (
                    'Send message →'
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <aside className="contact-sidebar animate-fade-up animate-delay-3">
            <div className="sidebar-block">
              <h3 className="sidebar-heading">Connect Online</h3>
              <ul className="social-list">
                {SOCIALS.map(s => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="social-link">
                      <span className="social-label">{s.label}</span>
                      <span className="social-handle">{s.handle} ↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sidebar-block">
              <h3 className="sidebar-heading">Current Focus</h3>
              <div className="availability">
                <span className="avail-dot" />
                <span>Open to collaborations</span>
              </div>
              <p className="avail-note">
                Currently working on book reviews and exploring complex systems. Always interested in meaningful discussions and potential writing projects.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}