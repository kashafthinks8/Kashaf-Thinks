import { supabase } from './supabase'

/**
 * Upload a file to Supabase Storage
 * @param {File} file - The file to upload
 * @returns {Promise<{url: string, path: string}>} The public URL and path of the uploaded file
 */
export async function uploadToSupabase(file) {
  try {
    if (!file) {
      throw new Error('No file provided for upload')
    }

    // Determine folder based on mime type
    let folder = ''
    if (file.type.startsWith('image/')) {
      folder = 'images'
    } else if (file.type.startsWith('video/')) {
      folder = 'videos'
    } else {
      throw new Error('Unsupported file type. Please upload an image or video.')
    }

    // Generate a unique filename to prevent overwriting
    const timestamp = Date.now()
    const cleanFileName = file.name.replace(/[^a-zA-Z0-9.]/g, '_')
    const fileName = `${timestamp}-${cleanFileName}`
    const filePath = `${folder}/${fileName}`

    // Upload to 'posts' bucket
    const { data, error } = await supabase.storage
      .from('posts')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false
      })

    if (error) {
      throw error
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('posts')
      .getPublicUrl(filePath)

    return {
      url: publicUrl,
      path: data.path
    }
  } catch (error) {
    console.error('Supabase Storage Upload Error:', error)
    throw error
  }
}
