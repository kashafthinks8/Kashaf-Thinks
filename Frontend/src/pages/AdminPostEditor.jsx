import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import './AdminPostEditor.css'

export default function AdminPostEditor() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()

  const [categories, setCategories] = useState([])
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    category_id: '',
    published: false
  })
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)

  useEffect(() => {
    async function init() {
      try {
        // ✅ Fetch categories
        const { data: catData } = await supabase
          .from('categories')
          .select('*')

        setCategories(catData || [])

        if (catData?.length > 0 && !isEdit) {
          setFormData(prev => ({
            ...prev,
            category_id: catData[0].id
          }))
        }

        if (isEdit) {
          await fetchPost(catData || [])
        }
      } catch (err) {
        console.error(err)
      } finally {
        setFetching(false)
      }
    }
    init()
  }, [id])

  const fetchPost = async (catData) => {
    try {
      const { data: { session } } = await supabase.auth.getSession()

      const res = await fetch('/api/posts/admin', {
        headers: {
          Authorization: `Bearer ${session.access_token}`
        }
      })

      const allPosts = await res.json()
      const post = allPosts.find(p => p.id === id)

      if (post) {
        const detailRes = await fetch(`/api/posts/${post.slug}`)
        const fullPost = await detailRes.json()

        // ✅ Map category slug → category_id
        const categoriesData = Array.isArray(fullPost.categories) ? fullPost.categories[0] : fullPost.categories;
        const matchedCategory = catData.find(
          cat => cat.slug === categoriesData?.slug
        )

        setFormData({
          title: fullPost.title || '',
          slug: fullPost.slug || '',
          excerpt: fullPost.excerpt || '',
          content: fullPost.content || '',
          category_id: matchedCategory?.id || '',
          published: fullPost.published || false
        })
      }
    } catch (err) {
      console.error(err)
    }
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))

    // Auto-generate slug (only when creating)
    if (name === 'title' && !isEdit) {
      setFormData(prev => ({
        ...prev,
        slug: value
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '')
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const { data: { session } } = await supabase.auth.getSession()

      // ✅ Convert category_id → category_slug
      const selectedCategory = categories.find(
        cat => cat.id === formData.category_id
      )

      const payload = {
        ...formData,
        category_slug: selectedCategory?.slug
      }

      delete payload.category_id

      const url = isEdit ? `/api/posts/${id}` : '/api/posts'
      const method = isEdit ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.access_token}`
        },
        body: JSON.stringify(payload)
      })

      if (!res.ok) throw new Error('Failed to save post')

      navigate('/admin')
    } catch (err) {
      alert(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (fetching) return <div className="admin-loading">Loading Post...</div>

  return (
    <div className="admin-editor">
      <div className="admin-header">
        <div>
          <h1 className="admin-title">
            {isEdit ? 'Edit Post' : 'Create New Post'}
          </h1>
          <p className="admin-subtitle">
            {formData.title || 'Untitled Post'}
          </p>
        </div>
        <button
          onClick={() => navigate('/admin')}
          className="btn-ghost"
        >
          Cancel
        </button>
      </div>

      <form onSubmit={handleSubmit} className="editor-form">
        <div className="form-row">
          <div className="form-group flex-2">
            <label>Title</label>
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Post Title"
              required
            />
          </div>

          <div className="form-group flex-1">
            <label>Slug</label>
            <input
              name="slug"
              value={formData.slug}
              onChange={handleChange}
              placeholder="post-url-slug"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group flex-1">
            <label>Category</label>
            <select
              name="category_id"
              value={formData.category_id}
              onChange={handleChange}
            >
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="published"
                checked={formData.published}
                onChange={handleChange}
              />
              Published
            </label>
          </div>
        </div>

        <div className="form-group">
          <label>Excerpt</label>
          <textarea
            name="excerpt"
            value={formData.excerpt}
            onChange={handleChange}
            rows={3}
            placeholder="Short summary..."
          />
        </div>

        <div className="form-group">
          <label>Content</label>
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            rows={15}
            className="content-area"
            placeholder="Write your post..."
            required
          />
        </div>

        <div className="form-footer">
          <button
            type="submit"
            className="btn-primary large"
            disabled={loading}
          >
            {loading
              ? 'Saving...'
              : isEdit
                ? 'Update Post'
                : 'Publish Post'}
          </button>
        </div>
      </form>
    </div>
  )
}