import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import './BlogPost.css'
import authorImg from '../public/profile-pic.png'

function addDropCap(htmlContent) {
  if (!htmlContent) return htmlContent
  
  // If content doesn't have any <p> tags, wrap it
  let content = htmlContent
  if (!content.includes('<p')) {
    content = `<p>${htmlContent}</p>`
  }
  
  // Match opening <p> tag, capture any content up to first letter, then the first letter
  return content.replace(
    /(<p[^>]*>)([\s\n]*)([a-zA-Z])/,
    (match, pTag, whitespace, firstLetter) => {
      return `${pTag}${whitespace}<span class="drop-cap">${firstLetter}</span>`
    }
  )
}

export default function BlogPost() {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchPost() {
      try {
        const { data, error } = await supabase
          .from('posts')
          .select('*, categories ( name, slug )')
          .eq('slug', slug)
          .eq('published', true)
          .single()

        if (error) throw error
        setPost(data)
      } catch (err) {
        console.error('Failed to fetch post:', err.message)
        setPost(null)
      } finally {
        setLoading(false)
      }
    }
    fetchPost()
  }, [slug])

  if (loading) return (
    <div className="post-page loading">
      <div className="loading-spinner" />
    </div>
  )

  if (!post) return (
    <div className="post-page not-found">
      <h2>Post not found</h2>
      <Link to="/blog" className="back-link">← Back to Blog</Link>
    </div>
  )

  return (
    <div className="post-page">
      <div className="post-page-inner">
        {/* <Link to="/blog" className="back-link animate-fade-up">← Blog</Link> */}
        <header className="post-page-header animate-fade-up animate-delay-1">
          <h1 className="post-page-title">{post.title}</h1>
          <hr className="separator-line" />
          {post.excerpt && <p className="post-page-excerpt">{post.excerpt}</p>}
           <hr className="separator-line" />
          <div className="post-meta">
            <span className="post-category">{post.categories?.name}</span>
            <span className="post-meta-separator">•</span>
            <span className="post-date">{formatDate(post.published_at || post.created_at)}</span>
            <span className="post-meta-separator">•</span>
            <span className="post-read-time">{post.read_time || '5 min read'} mins</span>
          </div>
        </header>

        {post.thumbnail_url && (
          <div className="post-page-hero animate-fade-up animate-delay-2">
            {post.media_type === 'video' ? (
              <video
                src={post.thumbnail_url}
                controls
                className="post-hero-video"
                poster={post.thumbnail_url + '#t=0.1'}
              />
            ) : (
              <img
                src={post.thumbnail_url}
                alt={post.title}
                className="post-hero-image"
              />
            )}
          </div>
        )}

        <div
          className="post-body animate-fade-up animate-delay-3"
          dangerouslySetInnerHTML={{ __html: addDropCap(post.content) || '<p>Content coming soon…</p>' }}
        />

        {post.highlight && (
          <blockquote className="post-highlight animate-fade-up animate-delay-3">
            {post.highlight}
          </blockquote>
        )}

        <hr className="separator-line" />

        <div className="post-author animate-fade-up animate-delay-4">
          <img
            src={authorImg}
            alt="Kashaf"
            className="author-avatar"
          />
          <div className="author-info">
            <h3 className="author-name">Kashaf</h3>
            <p className="author-subtitle"><i>Researcher of mind , meaning and human nature.</i></p>
          </div>
        </div>

        <hr className="separator-line" />

        

        {/* <nav className="post-navigation animate-fade-up animate-delay-5">
          <div className="nav-prev">
            <span className="nav-link prev-link">← PREV</span>
          </div>
          <div className="nav-next">
            <span className="nav-link next-link">NEXT →</span>
          </div>
        </nav> */}
      </div>
    </div>
  )
}

function formatDate(d) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}