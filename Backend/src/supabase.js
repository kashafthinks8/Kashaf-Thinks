import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.SUPABASE_URL
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseKey)

//SUPABASE_URL=https://your-project.supabase.co;
//SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here;