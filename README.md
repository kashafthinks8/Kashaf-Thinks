# Kashaf's Portfolio & Blog — React + Vite + Express + Supabase

A personal portfolio and blogging website featuring book reviews, philosophical insights, and explorations of complex systems. Built with React/Vite frontend and Express backend, using Supabase for content management.

```
kashaf-website/
├── Frontend/          # React + Vite (calming beige theme)
├── Backend/           # Express API
└── supabase-schema.sql
```

---

## Features

- **Home Page**: Introduction to writing projects and specialties
- **About Page**: Personal background and writing philosophy
- **Blog**: Four main categories - Book Reviews, Ideas & Insights, World Systems & Hidden Mechanisms, Self-Mastery
- **Contact**: Professional contact form for collaborations and discussions
- **Responsive Design**: Mobile-friendly with smooth animations
- **Color Palette**: Home (#f3e6e3), Other pages (#f0e6da)

---

## Blog Categories

1. **Book Reviews** - In-depth analysis of influential books
2. **Ideas and Insights** - Philosophical explorations and cognitive concepts
3. **World Systems & Hidden Mechanisms** - Complex systems and societal structures
4. **Self-Mastery** - Personal growth and mindfulness practices

---

## 1. Supabase Setup

1. Create a project at https://supabase.com
2. Go to **SQL Editor** and run `supabase-schema.sql` — this creates the `posts` and `contact_messages` tables, RLS policies, and seeds sample posts.
3. From **Project Settings → API**, copy:
   - **Project URL**
   - **anon/public key** (for frontend)
   - **service_role key** (for backend — keep this secret!)

---

## 2. Frontend Setup

```bash
cd Frontend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env and fill in your Supabase URL and anon key

# Start dev server (runs on http://localhost:5174)
npm run dev

# Build for production
npm run build
```

### Frontend .env
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

---

## 3. Backend Setup

```bash
cd Backend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your Supabase URL and service_role key

# Start with hot reload (Node 18+ required)
npm run dev

# Production start
npm start
```

### Backend .env
```
PORT=4000
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
FRONTEND_URL=http://localhost:5174
```

---

## 4. API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/posts` | List all published posts |
| GET | `/api/posts/:slug` | Get single post by slug |
| POST | `/api/contact` | Submit contact form |

### POST /api/contact body
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "subject": "Phone consultation",
  "message": "I'd like to schedule an appointment..."
}
```

---

## 5. Customising the Portfolio & Blog

| File | What to change |
|------|----------------|
| `Frontend/src/pages/Home.jsx` | Hero text, writing projects, specialties |
| `Frontend/src/pages/About.jsx` | Bio, experience timeline, writing philosophy |
| `Frontend/src/pages/Blog.jsx` | Blog categories, demo posts |
| `Frontend/src/pages/Contact.jsx` | Contact info, social links |
| `Frontend/src/components/Navbar.jsx` | Name/logo |
| `Frontend/index.html` | `<title>` and font imports |

### Adding blog posts
Insert rows directly in Supabase Table Editor, or via SQL:
```sql
insert into public.posts (title, slug, excerpt, content, category, read_time, published, published_at)
values ('Book Title Review', 'book-title-review', 'Brief summary of the review', '<p>Full review content</p>', 'Book Reviews', '8 min read', true, now());
```

---

## 6. Production Deployment

**Frontend** → Vercel / Netlify  
Set environment variables `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in the dashboard.

**Backend** → Railway / Render / Fly.io  
Set `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `FRONTEND_URL` (your production domain), and `PORT`.

Update `vite.config.js` proxy target to your production backend URL for builds,  
or set `VITE_API_URL` and prefix all `fetch('/api/...')` calls accordingly.
