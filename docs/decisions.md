# Design Decisions

## What's Included in V1

- Product catalog with search, filter, sort
- Cart with localStorage persistence
- Checkout with form validation and order submission
- Admin area for products and orders
- Mobile-responsive design
- Database schema with proper constraints and RLS
- Supabase Auth for admin protection

## What's Intentionally Left Out

### No Online Payment
Payment is handled on delivery/pickup (cash or card). Adding Stripe or similar would increase complexity significantly and isn't needed for a small local shop starting out.

### No Customer Accounts
Shoppers don't need to create accounts. This reduces friction for ordering. Customer info is collected at checkout only.

### No Real-time Inventory Sync
Stock quantities are managed manually by the admin. Real-time sync across multiple points of sale is a v2+ feature.

### No Image Upload
Product images use external URLs (e.g., Unsplash). Supabase Storage integration for image upload is a v2 feature.

### No Email Notifications
The shop owner monitors orders in the admin panel. Email/SMS notifications would require additional service setup.

### No Coupons or Discounts
Pricing is straightforward. Coupon/discount systems add complexity.

### No Analytics
The admin sees basic product/order counts. Detailed analytics (sales trends, popular items) is v2.

## Key Tradeoffs

### Server Components + Client Components Mix
Server components are used for data-heavy pages (home, product detail, admin lists) for fast loads. Client components are used for interactive features (cart, forms, filters). This gives good performance without a separate API.

### Client-Side Cart
The cart lives in the browser (Zustand + localStorage). This means:
- No cart survives across devices
- No abandoned cart tracking
- But: zero server load for cart operations, instant feedback

### Supabase Over Custom Backend
Using Supabase instead of building a custom Express/Fastify backend:
- Pros: Free tier, Auth built-in, RLS security, instant API
- Cons: Vendor lock-in, less control over queries
- For v1 speed, this is the right tradeoff.

### Single Next.js App
Everything in one app (no separate admin service):
- Simpler deployment
- Shared types and utilities
- Middleware handles auth separation
- For v1 scale, this is fine

## Future V2 Suggestions

1. **Online payment** (Stripe integration)
2. **Image upload** (Supabase Storage)
3. **Customer accounts** (order history, saved addresses)
4. **Email notifications** (order confirmation, status updates)
5. **Inventory management** (low stock alerts, automatic out-of-stock)
6. **Analytics dashboard** (sales, popular products, trends)
7. **Coupons and promotions**
8. **Delivery zone management**
9. **E2E tests with Playwright**
10. **PWA support** (offline browsing, push notifications)
