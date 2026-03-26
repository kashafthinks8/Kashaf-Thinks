import { Router } from 'express'
import { z } from 'zod'
import { supabase } from '../supabase.js'

const router = Router()

const contactSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email(),
  subject: z.string().min(1).max(200),
  message: z.string().min(10).max(5000),
})

// POST /api/contact — save a contact form submission
router.post('/', async (req, res) => {
  try {
    const parsed = contactSchema.safeParse(req.body)

    if (!parsed.success) {
      return res.status(400).json({
        error: 'Invalid input',
        issues: parsed.error.flatten().fieldErrors,
      })
    }

    const { name, email, subject, message } = parsed.data

    const { error } = await supabase
      .from('contact_messages')
      .insert([{ name, email, subject, message }])

    if (error) throw error

    res.status(201).json({ success: true, message: 'Message received!' })
  } catch (err) {
    console.error('[POST /contact]', err.message)
    res.status(500).json({ error: 'Failed to save message. Please try again.' })
  }
})

export default router
