# LAB06 - Advanced Next.js Framework

Complete Next.js project demonstrating SSG, SSR, ISR, App Router, and optimizations.

## 🚀 Live Demo

Deployed on Vercel: [Your Vercel URL]

## 📚 Exercises Included

### Exercise 1: Dynamic Blog System
- **Route:** `/blog`
- Static Site Generation (SSG)
- Dynamic routes with ISR
- Server Components with async data fetching

### Exercise 2: Dashboard with Hybrid Rendering
- **Route:** `/dashboard`
- Server Components for data fetching
- Client Components for interactivity
- Layout system demonstration

### Exercise 3: API Route & Middleware
- **Route:** `/api-demo`
- Protected API endpoint at `/api/secret`
- Middleware authentication
- Header-based security

### Exercise 4: Image & Font Optimization
- **Route:** `/optimization`
- next/image component
- next/font optimization
- Core Web Vitals improvements

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Deployment:** Vercel
- **Styling:** Inline styles (for simplicity)

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🌐 Deployment to Vercel

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import GitHub repository
4. Vercel auto-detects Next.js
5. Click Deploy!

## 📝 Environment Variables

Create `.env.local` file:

```
API_SECRET_KEY=my-super-secret-key-12345
```

## 🔗 Routes

- `/` - Home page with exercise overview
- `/blog` - Blog listing (SSG)
- `/blog/[id]` - Individual blog posts (ISR)
- `/dashboard` - Dashboard demo (Server + Client Components)
- `/api-demo` - API testing interface
- `/optimization` - Image & font optimization demo
- `/api/secret` - Protected API endpoint

## 📖 Documentation

See `docs.md` for complete module documentation.

## 👨‍💻 Author

Hai Tran - LAB06 Next.js Framework Exercises
