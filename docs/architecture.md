# Architecture

## Overview

FreshMarket is a single Next.js application that handles both the customer-facing shop and the admin area. It uses Supabase as the backend for database and authentication.

## App Structure

### Routing (Next.js App Router)

```
/                    → Home page (server component)
/shop                → Product listing (client component for interactive filters)
/product/[slug]      → Product detail (server component + client interactive parts)
/cart                → Shopping cart (client component)
/checkout            → Checkout form (client component)
/order-success       → Confirmation (client component)
/contact             → About/FAQ (server component)
/admin               → Admin dashboard (server component, auth-protected)
/admin/login         → Admin sign-in (client component)
/admin/products      → Product management (server component)
/admin/products/new  → New product form (client component)
/admin/products/[id]/edit → Edit product (server + client)
/admin/orders        → Order list (server component)
/admin/orders/[id]   → Order detail + status update (server + client)
```

### Data Flow

1. **Product browsing**: Server components fetch from Supabase → render HTML → send to client
2. **Cart**: Zustand store with localStorage persistence (client-side only)
3. **Checkout**: Client form → Server Action → Supabase insert → redirect
4. **Admin**: Server components fetch data, client components handle mutations via Supabase client

### State Management

- **Server state**: Fetched directly in server components or via server actions
- **Cart state**: Zustand store with `persist` middleware (localStorage)
- **Cart count source of truth**: `selectCartItemCount` in `src/stores/cart-store.ts` (total quantity across items)
- **Hydration-safe badge updates**: `useCartItemCount()` provides reactive updates and `useCartHydrated()` prevents incorrect pre-hydration counts
- **Form state**: React Hook Form with Zod validation
- **No global client state** beyond cart — keeps things simple

### Database Model

```
products
├── id (UUID, PK)
├── name, slug, description
├── category, price, unit_label
├── stock_quantity, in_stock
├── image_url, origin, storage_info
├── is_featured
└── created_at, updated_at

orders
├── id (UUID, PK)
├── customer_name, phone, address
├── fulfillment_type, preferred_time, note
├── total_amount, status
└── created_at, updated_at

order_items
├── id (UUID, PK)
├── order_id (FK → orders)
├── product_id (FK → products, nullable)
├── product_name_snapshot
├── unit_price, quantity, subtotal
```

### Admin Auth

- Uses Supabase Auth (email/password)
- Middleware checks auth on all `/admin/*` routes (except `/admin/login`)
- Row Level Security on database tables ensures only authenticated users can modify data
- Anyone can read products (public catalog)
- Only authenticated users can read/modify orders

### Why This Architecture

1. **Single deployable**: One Next.js app = one container = simple ops
2. **Server components by default**: Fast initial loads, SEO-friendly
3. **Client components where needed**: Cart, forms, interactive filters
4. **Supabase handles the hard parts**: Auth, database, RLS security
5. **No custom API layer**: Server actions + direct Supabase calls = less code
6. **Zustand for cart**: Simple, lightweight, persisted to localStorage
