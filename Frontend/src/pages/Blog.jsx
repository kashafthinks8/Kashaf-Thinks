import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Blog.css'

const CATEGORIES = ['All', 'Book Reviews', 'Ideas and Insights', 'World Systems & Hidden Mechanisms', 'Self-Mastery']

export default function Blog() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeCategory, setActiveCategory] = useState('All')

  useEffect(() => {
    async function fetchPosts() {
      try {
        const res = await fetch('/api/posts')
        if (!res.ok) throw new Error('Failed to fetch posts')
        const data = await res.json()
        setPosts(data)
      } catch (err) {
        setError(err.message)
        // Fallback demo posts
        setPosts(DEMO_POSTS)
      } finally {
        setLoading(false)
      }
    }
    fetchPosts()
  }, [])

  const filtered = activeCategory === 'All'
    ? posts
    : posts.filter(p => {
        const catName = (Array.isArray(p.categories) ? p.categories[0]?.name : p.categories?.name) || p.category;
        return catName?.trim().toLowerCase() === activeCategory.trim().toLowerCase();
      })

  if (loading) return (
    <div className="blog blog-loading">
      <div className="loading-spinner" />
      <p>Loading posts…</p>
    </div>
  )

  return (
    <div className="blog">
      <div className="blog-inner">
        {/* <header className="blog-header animate-fade-up">
          <span className="section-label">Blog</span>
          <h1 className="blog-title">
            Exploring ideas,<br />
            <em>sharing discoveries.</em>
          </h1>
        </header> */}

        <div className="blog-categories animate-fade-up animate-delay-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`category-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="blog-empty">
            <p>No posts in this category yet.</p>
          </div>
        ) : (
          <div className="posts-grid">
            {filtered.map((post, i) => (
              <article key={post.id} className="post-card animate-fade-up" style={{ animationDelay: `${i * 0.08}s` }}>
                <Link to={`/blog/${post.slug}`} className="post-card-link">
                  <div className="post-meta">
                    <span className="post-category">
                      {(Array.isArray(post.categories) ? post.categories[0]?.name : post.categories?.name) || post.category}
                    </span>
                    <span className="post-date">{formatDate(post.published_at || post.created_at)}</span>
                  </div>
                  <h2 className="post-title">{post.title}</h2>
                  <p className="post-excerpt">{post.excerpt}</p>
                  <div className="post-footer">
                    <span className="post-read-time">{post.read_time || '5 min read'}</span>
                    <span className="post-arrow">→</span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function formatDate(dateStr) {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

const DEMO_POSTS = [
  { id: 1, slug: 'atomic-habits-review', title: 'Atomic Habits: Tiny Changes, Remarkable Results', excerpt: 'James Clear\'s masterpiece on building better habits through small, incremental improvements.', category: 'Book Reviews', read_time: '8 min read', published_at: '2024-03-01' },
  { id: 2, slug: 'consciousness-emergence', title: 'The Emergence of Consciousness in Complex Systems', excerpt: 'Exploring how consciousness might arise from complex interactions in biological and artificial systems.', category: 'Ideas and Insights', read_time: '12 min read', published_at: '2024-02-15' },
  { id: 3, slug: 'financial-systems-hidden', title: 'Hidden Mechanisms in Global Financial Systems', excerpt: 'Uncovering the invisible forces that shape economic behavior and market dynamics.', category: 'World Systems & Hidden Mechanisms', read_time: '15 min read', published_at: '2024-02-01' },
  { id: 4, slug: 'mindfulness-practice', title: 'Building a Daily Mindfulness Practice', excerpt: 'Practical steps for cultivating present-moment awareness in our fast-paced world.', category: 'Self-Mastery', read_time: '6 min read', published_at: '2024-01-20' },
  { id: 5, slug: 'sapiens-review', title: 'Sapiens: A Brief History of Humankind', excerpt: 'Yuval Noah Harari\'s sweeping narrative of how Homo sapiens came to dominate the planet.', category: 'Book Reviews', read_time: '10 min read', published_at: '2024-01-10' },
  { id: 6, slug: 'cognitive-biases-daily', title: 'How Cognitive Biases Shape Our Daily Decisions', excerpt: 'Understanding the mental shortcuts that influence our thinking and behavior patterns.', category: 'Ideas and Insights', read_time: '9 min read', published_at: '2024-01-05' },
]
