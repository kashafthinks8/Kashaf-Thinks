import { Router } from 'express'
import { supabase } from '../supabase.js'
import { authenticate } from '../middleware/auth.js'

const router = Router()

// GET /api/posts — list all published posts
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('posts')
      .select(`
        id,
        title,
        slug,
        excerpt,
        read_time,
        published_at,
        created_at,
        categories ( name, slug )
      `)
      .eq('published', true)
      .order('published_at', { ascending: false })

    if (error) throw error
    res.json(data)
  } catch (err) {
    console.error('[GET /posts]', err.message)
    res.status(500).json({ error: err.message })
  }
})

// GET /api/posts/admin — list ALL posts (protected)
router.get('/admin', authenticate, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('posts')
      .select(`
        id,
        title,
        slug,
        excerpt,
        read_time,
        published,
        published_at,
        created_at,
        categories ( name, slug )
      `)
      .order('created_at', { ascending: false })

    if (error) throw error
    res.json(data)
  } catch (err) {
    console.error('[GET /posts/admin]', err.message)
    res.status(500).json({ error: err.message })
  }
})

// GET /api/posts/:slug — single post
router.get('/:slug', async (req, res) => {
  try {
    const { slug } = req.params

    const { data, error } = await supabase
      .from('posts')
      .select(`
        *,
        categories ( name, slug )
      `)
      .eq('slug', slug)
      .single()

    if (error || !data) {
      return res.status(404).json({ error: 'Post not found' })
    }

    res.json(data)
  } catch (err) {
    console.error('[GET /posts/:slug]', err.message)
    res.status(500).json({ error: err.message })
  }
})

// POST /api/posts — create post (protected)
router.post('/', authenticate, async (req, res) => {
  try {
    const {
      title,
      slug,
      excerpt,
      content,
      category_slug,
      read_time,
      published
    } = req.body

    // Get category_id
    const { data: category, error: catError } = await supabase
      .from('categories')
      .select('id')
      .eq('slug', category_slug)
      .single()

    if (catError || !category) {
      return res.status(400).json({ error: 'Invalid category' })
    }

    // Insert post
    const { data, error } = await supabase
      .from('posts')
      .insert([{
        title,
        slug,
        excerpt,
        content,
        category_id: category.id,
        read_time,
        published,
        published_at: published ? new Date().toISOString() : null
      }])
      .select()

    if (error) throw error

    res.status(201).json(data[0])
  } catch (err) {
    console.error('[POST /posts]', err.message)
    res.status(500).json({ error: err.message })
  }
})

// PUT /api/posts/:id — update post (protected)
router.put('/:id', authenticate, async (req, res) => {
  try {
    const { id } = req.params
    const { category_slug, ...rest } = req.body

    let updates = { ...rest }

    // Handle category update
    if (category_slug) {
      const { data: category, error: catError } = await supabase
        .from('categories')
        .select('id')
        .eq('slug', category_slug)
        .single()

      if (catError || !category) {
        return res.status(400).json({ error: 'Invalid category' })
      }

      updates.category_id = category.id
    }

    // Handle publish toggle
    if (updates.published === true) {
      updates.published_at = new Date().toISOString()
    }

    const { data, error } = await supabase
      .from('posts')
      .update(updates)
      .eq('id', id)
      .select()

    if (error) throw error

    res.json(data[0])
  } catch (err) {
    console.error('[PUT /posts/:id]', err.message)
    res.status(500).json({ error: err.message })
  }
})

// DELETE /api/posts/:id — delete post (protected)
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const { id } = req.params

    const { error } = await supabase
      .from('posts')
      .delete()
      .eq('id', id)

    if (error) throw error

    res.status(204).send()
  } catch (err) {
    console.error('[DELETE /posts/:id]', err.message)
    res.status(500).json({ error: err.message })
  }
})

export default router