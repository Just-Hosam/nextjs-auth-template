# Next.js Authentication Template

A modern, production-ready Next.js template with built-in authentication, database integration, and beautiful UI components.

## Features

- **🔐 Google Authentication:** Secure login using NextAuth.js with Google provider
- **🗄️ Database Integration:** Prisma ORM with PostgreSQL support
- **🎨 Modern UI:** Tailwind CSS with Radix UI components and themes
- **🚀 TypeScript:** Full TypeScript support for type safety
- **📱 Responsive Design:** Mobile-first responsive design
- **🌙 Dark Mode:** Built-in theme switching support
- **🔧 Developer Experience:** Hot reload, ESLint, and modern tooling

## Tech Stack

- **Framework:** Next.js 15 with App Router
- **Language:** TypeScript
- **Authentication:** NextAuth.js
- **Database:** Prisma with PostgreSQL
- **Styling:** Tailwind CSS
- **UI Components:** Radix UI primitives
- **Icons:** Lucide React

## Quick Start

### 1. Use this template

Click "Use this template" on GitHub or clone the repository:

```bash
git clone <your-repo-url>
cd nextjs-auth-template
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Copy the example environment file and fill in your values:

```bash
cp .env.example .env.local
```

Required environment variables:
- `DATABASE_URL`: Your PostgreSQL connection string
- `NEXTAUTH_URL`: Your app URL (http://localhost:3000 for development)
- `NEXTAUTH_SECRET`: A random secret for NextAuth.js
- `GOOGLE_ID`: Your Google OAuth client ID
- `GOOGLE_SECRET`: Your Google OAuth client secret

### 4. Set up the database

```bash
npx prisma migrate dev --name init
```

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Setting up Google OAuth

1. Go to the [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API
4. Go to "Credentials" and create an OAuth 2.0 Client ID
5. Add your authorized redirect URIs:
   - For development: `http://localhost:3000/api/auth/callback/google`
   - For production: `https://yourdomain.com/api/auth/callback/google`
6. Copy the Client ID and Client Secret to your `.env.local` file

## Database Setup

This template uses PostgreSQL with Prisma. You can:

1. **Use a local PostgreSQL instance**
2. **Use a cloud provider** like:
   - [Vercel Postgres](https://vercel.com/docs/storage/vercel-postgres)
   - [PlanetScale](https://planetscale.com/)
   - [Supabase](https://supabase.com/)
   - [Railway](https://railway.app/)

## Customization

### Adding your own pages

Create new pages in the `app/` directory. Protected pages should use the `AuthCheck` component:

```tsx
import AuthCheck from "@/components/layout/AuthCheck"

export default function ProtectedPage() {
  return (
    <AuthCheck>
      <div>Your protected content here</div>
    </AuthCheck>
  )
}
```

### Modifying the database schema

1. Edit `prisma/schema.prisma`
2. Run `npx prisma migrate dev --name your-migration-name`
3. The Prisma client will be automatically updated

### Styling

This template uses Tailwind CSS with a custom design system. You can:
- Modify `tailwind.config.ts` for theme customization
- Edit `app/globals.css` for global styles
- Use the pre-built components in `components/ui/`

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Add your environment variables in the Vercel dashboard
4. Deploy!

### Other platforms

This template can be deployed to any platform that supports Node.js:
- [Netlify](https://netlify.com)
- [Railway](https://railway.app)
- [DigitalOcean App Platform](https://www.digitalocean.com/products/app-platform)

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── api/auth/          # NextAuth.js API routes
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── layout/           # Layout components
│   └── ui/               # UI components
├── lib/                  # Utility functions
│   ├── auth-options.ts   # NextAuth configuration
│   ├── prisma.ts         # Prisma client
│   └── utils.ts          # Utility functions
├── prisma/               # Database schema and migrations
└── public/               # Static assets
```
