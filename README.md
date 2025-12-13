# Muoroto FM - Radio Station Website

A modern, production-ready Next.js 15 radio station website with full admin CMS, live streaming, and mobile-first design.

**🎙️ Muoroto FM - Mugambo Wa Ma (The Truthful Voice)**

![Muoroto FM](https://img.shields.io/badge/Muoroto-FM-green)
![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-38B2AC)
![Clerk](https://img.shields.io/badge/Clerk-6C63FF)

## ✨ Features

### 🎧 Live Radio Streaming
- Persistent radio player (no auto-play, user-initiated)
- Mobile sticky footer, desktop header bar
- "On Air" indicator with pulse animation
- Volume controls and responsive design

### 👥 Full Admin CMS
- **Sidebar Dashboard Layout** - Modern admin interface
- **Shows Management** - CRUD for radio programs with scheduling
- **Hosts Management** - DJ/host profiles and information
- **Articles & Blog** - TipTap rich text editor with live preview
- **Podcasts** - YouTube embed integration
- **Sponsors** - Partner management with tier system
- **Media Library** - ImageKit uploads with development fallback
- **Site Settings** - Edit contact info, socials, and content

### 🔐 Authentication & Security
- Clerk authentication system
- Role-based access control (admin/editor)
- Protected admin routes
- HTML sanitization with DOMPurify
- Zod validation on all API routes
- Rate limiting on contact forms

### 🎨 Modern Design
- Custom Muoroto branding (green/yellow/teal theme)
- Glassmorphism effects throughout
- Mobile-first responsive design
- Framer Motion animations
- Custom scrollbar styling
- Dark/light theme support

### 🛠️ Technical Stack
- **Framework**: Next.js 15+ App Router
- **Language**: TypeScript (strict mode)
- **Styling**: TailwindCSS v4 + custom theme
- **Authentication**: Clerk
- **Database**: Prisma + Neon Postgres
- **Image Upload**: ImageKit (signed uploads)
- **Rich Text**: TipTap editor
- **Animations**: Framer Motion
- **Testing**: Vitest + Testing Library
- **Deployment**: Vercel/Render/Railway ready

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm, yarn, pnpm, or bun
- PostgreSQL database (Neon recommended)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd muoroto-fm
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

4. **Configure your environment variables**
```env
# Database
DATABASE_URL="postgresql://user:password@host:5432/database?sslmode=require"

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."
CLERK_WEBHOOK_SECRET="whsec_..."

# ImageKit
NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT="https://ik.imagekit.io/yourid"
IMAGEKIT_PUBLIC_KEY="public_..."
IMAGEKIT_PRIVATE_KEY="private_..."

# Email (for contact form)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"

# Live Stream
LIVE_STREAM_URL="https://uk4-vn.mixstream.net:8136/listen.mp3"

# Timezone
TZ="Africa/Nairobi"
```

5. **Set up the database**
```bash
# Generate Prisma client
npm run db:generate

# Run database migrations
npm run db:migrate

# Seed the database with initial data
npm run db:seed
```

6. **Start the development server**
```bash
npm run dev
```

7. **Open [http://localhost:3000](http://localhost:3000)** in your browser

## 🔧 Setup Guide

### Database Setup (Neon Postgres)

1. **Create a Neon account** at [https://neon.tech](https://neon.tech)
2. **Create a new project** and get your connection string
3. **Add the connection string** to your `.env` file as `DATABASE_URL`

### Clerk Authentication Setup

1. **Create a Clerk account** at [https://clerk.com](https://clerk.com)
2. **Create a new application** in your Clerk dashboard
3. **Get your API keys** and add them to your `.env` file:
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - `CLERK_SECRET_KEY`
   - `CLERK_WEBHOOK_SECRET`

### ImageKit Setup

1. **Create an ImageKit account** at [https://imagekit.io](https://imagekit.io)
2. **Get your credentials** from the dashboard
3. **Add them to your `.env` file**:
   - `NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT`
   - `IMAGEKIT_PUBLIC_KEY`
   - `IMAGEKIT_PRIVATE_KEY`

### Creating Your First Admin

After setting up Clerk and signing up/in with your account:

```bash
# Promote a user to admin role
npm run create-admin -- --email=your-email@example.com

# List all admin users
npm run create-admin list
```

## 📱 Features Overview

### Radio Player
- **Desktop**: Fixed header with compact controls
- **Mobile**: Sticky footer with slide-up animation
- **User Experience**: No auto-play, requires user interaction
- **Persistence**: Continues playing across navigation
- **Visual Feedback**: "On Air" indicator when streaming

### Admin Dashboard
- **Shows**: Create, edit, schedule radio programs
- **Hosts**: Manage DJ profiles and information
- **Articles**: Blog posts with TipTap rich text editor
- **Podcasts**: YouTube video integration
- **Sponsors**: Partner management (gold/silver/bronze tiers)
- **Media**: Image upload and management
- **Settings**: Global site configuration

### Public Pages
- **Home**: Hero section with live streaming prompt
- **Shows**: Weekly schedule grid with filtering
- **Articles**: Blog with pagination and categories
- **Podcasts**: Episode list with YouTube embeds
- **About/Contact**: Information from database settings

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 📦 Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Database
npm run db:generate  # Generate Prisma client
npm run db:migrate   # Run database migrations
npm run db:seed      # Seed database with sample data
npm run db:studio    # Open Prisma Studio

# Admin Management
npm run create-admin # Create admin user CLI

# Testing
npm test             # Run tests
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Run tests with coverage
```

## 🌐 Deployment

### Vercel (Recommended)
1. **Push your code** to a Git repository
2. **Import project** in Vercel dashboard
3. **Add environment variables** in Vercel settings
4. **Deploy** - Vercel automatically builds and deploys

### Alternative Options
- **Render**: Full-stack hosting with database
- **Railway**: Git-based deployment platform
- **DigitalOcean App Platform**: Container-based deployment

### Important Notes
- ❌ **Static hosting not supported** - This app requires a server
- ❌ **cPanel/shared hosting not compatible** - Needs Node.js environment
- ✅ **Works on any Node.js PaaS** - Vercel, Render, Railway, etc.

## 🏗️ Architecture

### Database Schema
- **Users**: Clerk integration with role management
- **Shows**: Radio programs with scheduling
- **Hosts**: DJ/host profiles
- **Articles**: Blog content with rich text
- **Podcasts**: Episodes with YouTube integration
- **Sponsors**: Partner information
- **Media**: Uploaded file management
- **SiteSettings**: Key-value configuration

### Authentication Flow
1. User visits `/admin` → Redirects to Clerk sign-in
2. After sign-in → Checks role in database
3. Admins get full access, editors get limited
4. CLI script available for initial admin setup

### File Upload System
- **Production**: ImageKit signed uploads
- **Development**: Local file fallback in `public/uploads/`
- **Security**: Authentication required, rate limited

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- **Email**: muorototv@gmail.com
- **WhatsApp**: 0719 303030 / +254 703 773524
- **Website**: https://muorotofm.com

---

**Built with ❤️ for Muoroto FM - The Truthful Voice**