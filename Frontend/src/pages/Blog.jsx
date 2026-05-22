import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import './Blog.css'

const DEMO_POSTS = [
  { id: 1, slug: 'why-we-catastrophise', title: 'Why We Catastrophise — And How to Gently Interrupt It', excerpt: 'Our minds are wired for worst-case scenarios. Understanding why can be the first step toward relief.', categories: { name: 'Self-Mastery' }, read_time: '6 min read', published_at: '2024-03-10' },
  { id: 2, slug: 'world-systems', title: 'The Hidden Architecture of Power', excerpt: 'How systems shape behaviour — and what we can do about it.', categories: { name: 'World Systems & Hidden Mechanisms' }, read_time: '8 min read', published_at: '2024-02-18' },
  { id: 3, slug: 'book-review-thinking-fast', title: 'Thinking, Fast and Slow — A Review', excerpt: 'Kahneman\'s landmark work on how two systems govern every decision we make.', categories: { name: 'Book Reviews' }, read_time: '5 min read', published_at: '2024-01-28' },
]

export default function Blog() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [posts, setPosts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    async function fetchData() {
      try {
        // Fetch categories for filter buttons
        const { data: catData } = await supabase
          .from('categories')
          .select('id, name, slug')
          .order('name')

        setCategories(catData || [])

        // Fetch published posts with joined category name
        const { data: postData, error } = await supabase
          .from('posts')
          .select('id, title, slug, excerpt, read_time, published_at, created_at, thumbnail_url, media_type, categories ( name, slug )')
          .eq('published', true)
          .order('published_at', { ascending: false })

        if (error) throw error
        setPosts(postData && postData.length > 0 ? postData : DEMO_POSTS)
      } catch (err) {
        console.error('Failed to fetch posts:', err.message)
        setPosts(DEMO_POSTS)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  // Set active category from URL params
  useEffect(() => {
    const categorySlug = searchParams.get('category')
    if (categorySlug) {
      // Find category by slug and set active category
      const categoryObj = categories.find(cat => cat.slug === categorySlug)
      if (categoryObj) {
        setActiveCategory(categoryObj.name)
      }
    } else {
      setActiveCategory('All')
    }
  }, [searchParams, categories])

  const getCategoryName = (post) => post.categories?.name || ''

  const filtered = activeCategory === 'All'
    ? posts
    : posts.filter(p => getCategoryName(p) === activeCategory)

  const searched = filtered.filter(p =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (loading) return (
    <div className="blog blog-loading">
      <div className="loading-spinner" />
      <p>Loading…</p>
    </div>
  )

  return (
    <div className="blog">
      <div className="blog-inner">

        {/* <header className="blog-header animate-fade-up">
          <span className="section-label">Writing</span>
          <h1 className="blog-title">The Mental Laboratory</h1>
          <p className="blog-sub">
            A space to reflect and experiment with ideas pertaining to human nature.
          </p>
        </header> */}

        <div className="blog-controls animate-fade-up animate-delay-2">
          <input
            type="text"
            className="blog-search"
            placeholder="Search articles by title…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <div className="blog-categories">
            <button
              className={`category-btn ${activeCategory === 'All' ? 'active' : ''}`}
              onClick={() => {
                setActiveCategory('All')
                setSearchParams({})
              }}
            >
              All
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`category-btn ${activeCategory === cat.name ? 'active' : ''}`}
                onClick={() => {
                  setActiveCategory(cat.name)
                  setSearchParams({ category: cat.slug })
                }}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="blog-empty">
            <p>No posts in this category yet.</p>
          </div>
        ) : searched.length === 0 ? (
          <div className="blog-empty">
            <p>No articles match your search.</p>
          </div>
        ) : (
          <div className="posts-grid">
            {searched.map((post, i) => (
              <article key={post.id} className="post-card animate-fade-up" style={{ animationDelay: `${i * 0.08}s` }}>
                <Link to={`/blog/${post.slug}`} className="post-card-link">
                  {/* {post.thumbnail_url && (
                    <div className="post-card-visual">
                      {post.media_type === 'video' ? (
                        <div className="video-thumbnail-container">
                          <video src={post.thumbnail_url} preload="metadata" />
                          <div className="play-overlay">
                            <span className="play-icon">▶</span>
                          </div>
                        </div>
                      ) : (
                        <img src={post.thumbnail_url} alt={post.title} loading="lazy" />
                      )}
                    </div>
                  )} */}
                  <div className="post-card-content">
                    <div className="post-meta">
                      <span className="post-category">{getCategoryName(post)}</span>
                      <span className="post-date">{formatDate(post.published_at || post.created_at)}</span>
                    </div>
                    <h2 className="post-title">{post.title}</h2>
                    <p className="post-excerpt">{post.excerpt}</p>
                    <div className="post-footer">
                      <span className="post-read-time">{post.read_time || '5 min read'} mins </span>
                      <span className="post-arrow">Read →</span>
                    </div>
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

function formatDate(d) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}