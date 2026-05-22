import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { uploadToSupabase } from '../lib/storage'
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
    highlight: '',
    category_id: '',
    read_time: '',
    published: false,
    thumbnail_url: '',
    media_type: 'image'
  })
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState('')

  useEffect(() => {
    async function init() {
      try {
        // Check auth
        const { data: { session } } = await supabase.auth.getSession()
        if (!session) {
          navigate('/login')
          return
        }

        // Fetch categories
        const { data: catData } = await supabase
          .from('categories')
          .select('*')
          .order('name')

        setCategories(catData || [])

        // Set default category
        if (catData?.length > 0 && !isEdit) {
          setFormData(prev => ({ ...prev, category_id: catData[0].id }))
        }

        // If editing, fetch existing post
        if (isEdit) {
          const { data: post, error } = await supabase
            .from('posts')
            .select('*')
            .eq('id', id)
            .single()

          if (error) throw error

          setFormData({
            title: post.title || '',
            slug: post.slug || '',
            excerpt: post.excerpt || '',
            thumbnail_url: post.thumbnail_url || '',
            media_type: post.media_type || 'image',
            content: post.content || '',
            highlight: post.highlight || '',
            category_id: post.category_id || catData?.[0]?.id || '',
            read_time: post.read_time || '',
            published: post.published || false
          })
        }
      } catch (err) {
        console.error(err)
      } finally {
        setFetching(false)
      }
    }
    init()
  }, [id])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))

    // Auto-generate slug from title (only when creating)
    if (name === 'title' && !isEdit) {
      setFormData(prev => ({
        ...prev,
        title: value,
        slug: value
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '')
      }))
    }
  }

  const handleMediaUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      setUploading(true)
      setUploadProgress('Uploading to Supabase Storage...')

      const result = await uploadToSupabase(file)

      setFormData(prev => ({
        ...prev,
        thumbnail_url: result.url,
        media_type: file.type.split('/')[0] // 'image' or 'video'
      }))

      setUploadProgress('')
      alert('Media uploaded successfully!')
    } catch (error) {
      console.error('Upload failed:', error)
      setUploadProgress('')
      alert(`Upload failed: ${error.message}`)
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const payload = {
        title: formData.title,
        slug: formData.slug,
        excerpt: formData.excerpt,
        content: formData.content,
        highlight: formData.highlight,
        category_id: formData.category_id,
        read_time: formData.read_time,
        published: formData.published,
        published_at: formData.published ? new Date().toISOString() : null,
        thumbnail_url: formData.thumbnail_url,
        media_type: formData.media_type
      }

      let error

      if (isEdit) {
        ;({ error } = await supabase
          .from('posts')
          .update(payload)
          .eq('id', id))
      } else {
        ;({ error } = await supabase
          .from('posts')
          .insert([payload]))
      }

      if (error) throw error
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
        <button onClick={() => navigate('/admin')} className="btn-ghost">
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
          <div className="form-group flex-1">
            <label>Read Time</label>
            <input
              name="read_time"
              value={formData.read_time}
              onChange={handleChange}
              placeholder="e.g. 5 min read"
            />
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
          <label>Media (Image or Video)</label>
          <div className="media-upload-container">
            <input
              type="file"
              accept="image/*,video/*"
              onChange={handleMediaUpload}
              disabled={uploading}
              className="media-input"
            />
            {uploading && <p className="upload-status">{uploadProgress}</p>}
            {formData.thumbnail_url && (
              <div className="media-preview">
                <div className="media-preview-header">
                  <p className="preview-label">
                    {formData.media_type === 'image' ? '📷 Image' : '🎥 Video'} uploaded:
                  </p>
                  <button
                    type="button"
                    className="btn-remove-media"
                    onClick={() => setFormData(prev => ({ ...prev, thumbnail_url: '', media_type: 'image' }))}
                  >
                    ✕ Remove Media
                  </button>
                </div>
                <p className="preview-url" title={formData.thumbnail_url}>
                  {formData.thumbnail_url.split('/').pop()}
                </p>
              </div>
            )}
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
          <label>Content (HTML)</label>
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            rows={15}
            className="content-area"
            placeholder="<p>Write your post content here...</p>"
            required
          />
        </div>

        <div className="form-group">
          <label>Highlight Quote (Optional)</label>
          <textarea
            name="highlight"
            value={formData.highlight}
            onChange={handleChange}
            rows={3}
            placeholder="A key quote or highlight to display at the end of the post..."
          />
        </div>

        <div className="form-footer">
          <button
            type="submit"
            className="btn-primary large"
            disabled={loading}
          >
            {loading ? 'Saving...' : isEdit ? 'Update Post' : 'Publish Post'}
          </button>
        </div>
      </form>
    </div>
  )
}