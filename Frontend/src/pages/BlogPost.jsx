import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import './BlogPost.css'

export default function BlogPost() {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchPost() {
      try {
        const res = await fetch(`/api/posts/${slug}`)
        if (!res.ok) throw new Error('Post not found')
        const data = await res.json()
        setPost(data)
      } catch {
        setPost(null)
      } finally {
        setLoading(false)
      }
    }
    fetchPost()
  }, [slug])

  if (loading) return <div className="post-page loading"><div className="loading-spinner" /></div>

  if (!post) return (
    <div className="post-page not-found">
      <h2>Post not found</h2>
      <Link to="/blog" className="back-link">← Back to Blog</Link>
    </div>
  )

  return (
    <div className="post-page">
      <div className="post-page-inner">
        <Link to="/blog" className="back-link animate-fade-up">← Blog</Link>

        <header className="post-page-header animate-fade-up animate-delay-1">
          <div className="post-meta">
            <span className="post-category">
              {(Array.isArray(post.categories) ? post.categories[0]?.name : post.categories?.name) || 'Uncategorized'}
            </span>
            <span className="post-date">{formatDate(post.published_at || post.created_at)}</span>
            <span className="post-read-time">{post.read_time || '5 min read'}</span>
          </div>
          <h1 className="post-page-title">{post.title}</h1>
          {post.excerpt && <p className="post-page-excerpt">{post.excerpt}</p>}
        </header>

        <div
          className="post-body animate-fade-up animate-delay-2"
          dangerouslySetInnerHTML={{ __html: post.content || '<p>Content coming soon…</p>' }}
        />
      </div>
    </div>
  )
}

function formatDate(d) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}
