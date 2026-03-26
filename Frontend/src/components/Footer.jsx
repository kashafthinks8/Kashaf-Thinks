import './Footer.css'
import { Link } from 'react-router-dom'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      {/* <div className="footer-content">
        <div className="footer-left">
          <span className="footer-logo">The Mental Laboratory</span>
          <p className="footer-tagline">Exploring human nature, ideas, and self-mastery.</p>
        </div>
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>*/}
      <div className="footer-bottom">
        <div className="footer-socials">
          <a
            href="https://www.instagram.com/kashafthinks/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="Instagram"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
            @kashafthinks
          </a>
        </div>
        <p>&copy; {currentYear} KASHAF THINKS - ALL RIGHTS RESERVED.</p>
      </div>
    </footer>
  )
}
