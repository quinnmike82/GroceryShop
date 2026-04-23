# FreshMarket - Grocery Shop MVP

A simple, clean, mobile-friendly grocery shop website built with Next.js, Supabase, and Tailwind CSS.

## Overview

FreshMarket is a Version 1 MVP grocery shop website that allows:
- **Customers** to browse products, search/filter, add to cart, and place orders
- **Shop owners** to manage products and orders through a simple admin area

Orders are confirmed manually — no online payment gateway is needed for v1.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 (App Router) | Full-stack React framework |
| TypeScript | Type safety |
| Tailwind CSS 4 | Styling |
| Supabase | PostgreSQL database + Auth |
| Zod | Validation |
| React Hook Form | Form handling |
| Zustand | Client-side cart state |
| Vitest + Testing Library | Unit/component tests |

## Features

### Customer-Facing
- Home page with hero, categories, featured products, trust section
- Shop page with search, category filter, sort
- Product detail page with image, description, add to cart
- Cart icon badge in desktop and mobile nav showing live total cart quantity (capped at 99+)
- Cart with quantity control and summary
- Checkout with delivery/pickup, validation, order submission
- Order success page with next steps
- Contact/About page with FAQ

### Admin
- Admin login (Supabase Auth)
- Dashboard with stats
- Product CRUD (create, edit, delete)
- Order list and detail view
- Order status management

## Quick Start

### Prerequisites
- Node.js 20+
- npm
- A Supabase account (free tier works)

### Setup

1. **Clone and install:**
   ```bash
   cd freshmarket
   npm install
   ```

2. **Set up Supabase:**
   - Create a project at [supabase.com](https://supabase.com)
   - Run `supabase/migrations/001_initial_schema.sql` in the SQL Editor
   - Run `supabase/seed.sql` in the SQL Editor
   - Create an admin user in Authentication > Users

3. **Configure environment:**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` with your Supabase URL and anon key.

4. **Run locally:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

### Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | TypeScript type checking |
| `npm run format` | Check code formatting |
| `npm test` | Run all tests |
| `npm run test:unit` | Run unit tests only |

## Project Structure

```
src/
├── app/                  # Next.js App Router pages
│   ├── admin/           # Admin area (products, orders)
│   ├── cart/            # Shopping cart
│   ├── checkout/        # Checkout flow + server action
│   ├── contact/         # About/contact page
│   ├── order-success/   # Post-checkout confirmation
│   ├── product/[slug]/  # Product detail
│   ├── shop/            # Product listing/search
│   ├── api/             # API routes
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
├── components/          # Reusable UI components
│   ├── layout/          # Header, Footer, BottomNav
│   └── product/         # ProductCard, ProductGrid
├── lib/                 # Core library code
│   ├── supabase/        # Supabase client/server/middleware
│   ├── utils.ts         # Utility functions
│   └── validators.ts    # Zod schemas
├── stores/              # Zustand state management
├── types/               # TypeScript types
└── middleware.ts         # Auth middleware
```

## Deployment

See [docs/deployment-northflank.md](docs/deployment-northflank.md) for Northflank deployment instructions.

The project includes a `Dockerfile` for container-based deployment.

## Documentation

- [Architecture](docs/architecture.md)
- [Setup Guide](docs/setup.md)
- [Testing](docs/testing.md)
- [Deployment](docs/deployment-northflank.md)
- [Decisions](docs/decisions.md)
- [Content Management](docs/content-management.md)

## License

Private project. All rights reserved.
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
