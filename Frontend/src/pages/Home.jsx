import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import heroImg from '../public/hero-hijabi.png'
import './Home.css'

const SPECIALTIES = [
  { label: 'Book Reviews', slug: 'book-reviews' },
  { label: 'Ideas & Insights', slug: 'ideas-and-insights' },
  { label: 'World Systems & Hidden Mechanisms', slug: 'world-systems-hidden-mechanisms' },
  { label: 'Self-Mastery', slug: 'self-mastery' },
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
        const { data, error } = await supabase
          .from('posts')
          .select('id, title, slug, excerpt, read_time, published_at, created_at, categories ( name, slug )')
          .eq('published', true)
          .order('published_at', { ascending: false })
          .limit(3)

        if (error) throw error
        setLatestPosts(data || [])
      } catch {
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
            <Link
              key={i}
              to={`/blog?category=${s.slug}`}
              className="marquee-item"
            >
              <span className="marquee-dot">◆</span> {s.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Latest Posts  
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
                    {post.categories?.name || 'Uncategorized'}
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
      )} */}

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