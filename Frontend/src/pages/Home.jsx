import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import heroImg from '../public/hero-hijabi.png'
import './Home.css'

const SPECIALTIES = [
  'Book Reviews', 'Ideas & Insights', 'World Systems & Hidden Mechanisms', 'Self-Mastery'
]

const PROJECTS = [
  {
    num: '01',
    title: 'Book Review Series',
    desc: 'In-depth analysis of influential books across philosophy, psychology, and systems thinking.',
    tags: ['Book Reviews', 'Analysis', 'Writing'],
    year: 'Ongoing',
  },
  {
    num: '02',
    title: 'Ideas & Insights Blog',
    desc: 'Exploring complex concepts, cognitive biases, and emerging ideas in modern thought.',
    tags: ['Philosophy', 'Psychology', 'Writing'],
    year: '2024',
  },
  {
    num: '03',
    title: 'World Systems Research',
    desc: 'Investigating hidden mechanisms in social, economic, and technological systems.',
    tags: ['Systems Thinking', 'Research', 'Analysis'],
    year: '2024',
  },
]

function formatDate(dateStr) {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

export default function Home() {
  const marqRef = useRef(null)
  const [latestPosts, setLatestPosts] = useState([])
  const [postsLoading, setPostsLoading] = useState(true)

  useEffect(() => {
    async function fetchLatestPosts() {
      try {
        const res = await fetch('/api/posts')
        if (!res.ok) throw new Error('Failed to fetch')
        const data = await res.json()
        // Sort by date descending and take top 3
        const sorted = data
          .sort((a, b) => new Date(b.published_at || b.created_at) - new Date(a.published_at || a.created_at))
          .slice(0, 3)
        setLatestPosts(sorted)
      } catch {
        // Fallback to empty — the static projects section still shows
        setLatestPosts([])
      } finally {
        setPostsLoading(false)
      }
    }
    fetchLatestPosts()
  }, [])

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero minimalist-hero">
        <div className="hero-content-center animate-fade-up">
          <img src={heroImg} alt="A woman reading a book" className="hero-illustration" />
          <h1 className="hero-title-elegant">The Mental Laboratory</h1>
          <p className="hero-sub-elegant">
            A space dedicated to reflect and experiment with ideas<br />
            pertaining to human nature.
          </p>
        </div>
      </section>


      {/* Marquee */}
      <div className="marquee-wrap">
        <div className="marquee-track" ref={marqRef}>
          {[...SPECIALTIES, ...SPECIALTIES].map((s, i) => (
            <span key={i} className="marquee-item">
              <span className="marquee-dot">◆</span> {s}
            </span>
          ))}
        </div>
      </div>

      {/* Latest Posts */}
      {!postsLoading && latestPosts.length > 0 && (
        <section className="latest-posts-section">
          <div className="section-header">
            <span className="section-label">Recent</span>
            <h2 className="section-title">Latest Posts</h2>
          </div>
          <div className="latest-posts-grid">
            {latestPosts.map((post, i) => (
              <Link
                to={`/blog/${post.slug}`}
                key={post.id}
                className="latest-post-card animate-fade-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="latest-post-meta">
                  <span className="latest-post-category">
                    { (Array.isArray(post.categories) ? post.categories[0]?.name : post.categories?.name) || post.category || 'Uncategorized'}
                  </span>
                  <span className="latest-post-date">
                    {formatDate(post.published_at || post.created_at)}
                  </span>
                </div>
                <h3 className="latest-post-title">{post.title}</h3>
                <p className="latest-post-excerpt">{post.excerpt}</p>
                <span className="latest-post-read">Read more →</span>
              </Link>
            ))}
          </div>
          <div className="latest-posts-cta">
            <Link to="/blog" className="btn-ghost">View All Posts →</Link>
          </div>
        </section>
      )}

      {/* Projects
      <section className="projects-section">
        <div className="section-header">
          <span className="section-label">Featured Work</span>
          <h2 className="section-title">Writing Projects</h2>
        </div>

        <div className="projects-list">
          {PROJECTS.map((p, i) => (
            <div key={p.num} className="project-card animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="project-num">{p.num}</div>
              <div className="project-body">
                <div className="project-top">
                  <h3 className="project-title">{p.title}</h3>
                  <span className="project-year">{p.year}</span>
                </div>
                <p className="project-desc">{p.desc}</p>
                <div className="project-tags">
                  {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                </div>
              </div>
              <div className="project-arrow">↗</div>
            </div>
          ))}
        </div>
      </section> */}

      {/* CTA Band */}
      <section className="cta-band">
        <div className="cta-inner">
          <h2 className="cta-title">
            Interested in my<br />
            <em>perspective?</em>
          </h2>
          <Link to="/blog" className="btn-primary large">Explore My Writing →</Link>
        </div>
      </section>
    </div>
  )
}
