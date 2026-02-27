# Next.js Complete Guide

A comprehensive guide to Next.js covering all topics from fundamentals to advanced concepts for SDE-1 interviews and production development.

## 📚 Table of Contents

### Basics
1. [Next.js Fundamentals](./basics/01-nextjs-fundamentals.js) - What is Next.js, architecture, file-based routing, Pages vs App Router, rendering strategies, hydration

### App Router
1. [App Router Basics](./app-router/01-app-router-basics.js) - Special files, route segments, dynamic routes, catch-all, parallel routes
2. [Server & Client Components](./app-router/02-server-client-components.js) - Server Components, Client Components, when to use which

### Pages Router
1. [Pages Router Basics](./pages-router/01-pages-router-basics.js) - Structure, getStaticProps, getServerSideProps, getStaticPaths, _app.js, _document.js

### Rendering
1. [Rendering Strategies](./rendering/01-rendering-strategies.js) - CSR, SSR, SSG, ISR comparison, fetch() caching, streaming, Suspense

### Data Fetching
1. [App Router Data Fetching](./data-fetching/01-app-router-data-fetching.js) - fetch() in Server Components, caching, revalidation

### API Routes
1. [API Routes](./api-routes/01-api-routes.js) - App Router and Pages Router API routes, Edge vs Node runtime, authentication

### Authentication
1. [NextAuth.js](./auth/01-nextauth.js) - Setup, session vs JWT, protected routes, OAuth

### Styling
1. [Styling in Next.js](./styling/01-styling-in-nextjs.js) - CSS Modules, Global CSS, Tailwind CSS

### Optimization
1. [Assets & Optimization](./optimization/01-assets-optimization.js) - Image, Font, Script optimization

### SEO
1. [SEO & Performance](./seo/01-seo-performance.js) - Metadata API, sitemap, robots.txt

### Navigation
1. [Navigation](./navigation/01-navigation.js) - Link component, useRouter, programmatic navigation

### Forms
1. [Server Actions](./forms/01-server-actions.js) - Server Actions, form handling, revalidation

### Middleware
1. [Middleware](./middleware/01-middleware.js) - Auth checks, redirects, rewrites, headers

### Config
1. [Environment & Config](./config/01-environment-config.js) - Environment variables, next.config.js

### State Management
1. [State Management](./state-management/01-state-management.js) - Local state, Context, Redux, Zustand

### Error Handling
1. [Error Handling](./error-handling/01-error-handling.js) - Error boundaries, error.js, not-found.js

### Testing
1. [Testing](./testing/01-testing.js) - Unit testing, integration testing, Server Components

### Deployment
1. [Deployment](./deployment/01-deployment.js) - Vercel, Docker, self-hosting

### Security
1. [Security](./security/01-security.js) - XSS prevention, CSRF, secure headers

### Advanced
1. [Advanced Topics](./advanced/01-advanced-topics.js) - Turbopack, Edge Functions, i18n

### Interview
1. [Interview Questions](./interview/01-interview-questions.js) - Common Next.js interview questions

---

## 🎯 SDE-1 Focus Areas

### Must Know (⭐⭐⭐)
- **App Router**: Modern routing system (Next.js 13+)
- **Server Components**: Default, can fetch data
- **Rendering Strategies**: SSR, SSG, ISR, when to use each
- **Data Fetching**: fetch() in Server Components, caching
- **API Routes**: Backend endpoints in Next.js

### Good to Know (⭐⭐)
- **Pages Router**: Legacy but still used
- **Server Actions**: Form handling without API routes
- **Middleware**: Auth, redirects, rewrites
- **Optimization**: Images, fonts, scripts

### Bonus (⭐)
- **Parallel Routes**: Advanced routing
- **Edge Runtime**: Edge functions
- **Turbopack**: New bundler

---

## 🔑 Key Concepts

### Rendering Strategies
- **CSR**: Client-side (React SPA)
- **SSR**: Server per request (dynamic)
- **SSG**: Build time (static)
- **ISR**: Build + revalidate (best of both)

### App Router vs Pages Router
- **App Router**: Next.js 13+, Server Components, modern
- **Pages Router**: Next.js 12-, stable, getStaticProps/getServerSideProps

### Server vs Client Components
- **Server**: Default, fetch data, no hooks
- **Client**: "use client", hooks, interactive

---

## 🚀 Getting Started

### Create Next.js Project

```bash
# App Router (recommended)
npx create-next-app@latest my-app

# With TypeScript
npx create-next-app@latest my-app --typescript

# With Tailwind
npx create-next-app@latest my-app --tailwind

# Follow prompts for:
# - TypeScript
# - ESLint
# - Tailwind CSS
# - App Router (recommended)
# - src/ directory (optional)
# - Import alias (@/*)
```

### Run Development Server

```bash
npm run dev
# http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
```

---

## 📖 Best Practices

1. **Use App Router** for new projects (Next.js 13+)
2. **Server Components by default**, add Client only when needed
3. **Choose rendering strategy** based on content type
4. **Optimize images** with next/image
5. **Use Server Actions** for forms/mutations
6. **Protect routes** with middleware
7. **Set metadata** for SEO
8. **Use fetch() caching** appropriately
9. **Handle errors** with error.js and not-found.js
10. **Environment variables** with proper prefixes (NEXT_PUBLIC_ for client)

## 🎯 Interview Preparation

### Must Be Able to Explain
- Why Next.js over React?
- Server Components vs Client Components
- SSR vs SSG vs ISR
- How caching works in App Router
- How authentication works
- When to use API routes vs Server Actions
- How Next.js improves SEO

### Must Be Able to Build
- Simple Next.js app with App Router
- Server Component with data fetching
- API route
- Protected route with middleware
- Form with Server Action

---

## 🔗 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js Learn](https://nextjs.org/learn)
- [Vercel Platform](https://vercel.com)

---

**Happy Learning! 🚀**
