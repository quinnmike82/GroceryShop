# Deploying to Northflank

## Overview

FreshMarket is a single Next.js application deployed as a Docker container. It connects to an external Supabase database.

## Prerequisites

- A Northflank account
- A Supabase project (already set up with schema and seed data)
- Your code pushed to a Git repository (GitHub, GitLab, etc.)

## Deployment Steps

### 1. Create a Northflank Service

1. Log in to [Northflank](https://northflank.com)
2. Create a new project (or use existing)
3. Add a new **Combined Service**
4. Choose **Docker** as the build type
5. Connect your Git repository

### 2. Configure Build Settings

- **Dockerfile path**: `Dockerfile` (in project root)
- **Docker context**: `.` (project root)
- **Build arguments** (add these):
  - `NEXT_PUBLIC_SUPABASE_URL` = your Supabase project URL
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your Supabase anon key
  - `NEXT_PUBLIC_SITE_URL` = your Northflank service URL (e.g., `https://freshmarket-xxxx.run.app`)

### 3. Configure Runtime Environment Variables

Add these as runtime environment variables in the Northflank service settings:

| Variable | Value | Required |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://yourproject.supabase.co` | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon/public key | Yes |
| `NEXT_PUBLIC_SITE_URL` | Your production URL | Yes |
| `PORT` | `3000` | Usually set automatically |

### 4. Configure Networking

- **Port**: `3000` (HTTP)
- Enable public networking if you want a public URL
- Configure custom domain if needed

### 5. Deploy

Click **Deploy** or push to your main branch. Northflank will:
1. Build the Docker image
2. Start the container
3. Route traffic to port 3000

### 6. Verify

- Visit your service URL
- Check the home page loads with products
- Test the admin login at `/admin/login`

## Production Build Commands

If deploying without Docker:

```bash
# Build
npm run build

# Start (listens on PORT env var, defaults to 3000)
npm start
```

## Health Check

The app responds on `/` with a 200 status code when healthy.

## Custom Domain

1. In Northflank, go to your service → **Networking**
2. Add your custom domain
3. Follow DNS instructions to point your domain to Northflank
4. Update `NEXT_PUBLIC_SITE_URL` to match your custom domain

## Scaling

For v1 with low traffic, a single instance is sufficient. Northflank supports:
- Horizontal scaling (multiple instances)
- Vertical scaling (more CPU/RAM)

The app is stateless (cart is client-side, data is in Supabase), so it scales horizontally without issues.

## Troubleshooting

### Build fails
- Check build arguments are set correctly
- Ensure Dockerfile is in the root of the repository

### App starts but shows errors
- Verify all environment variables are set
- Check Supabase project is accessible from Northflank
- Ensure database schema and seed data have been applied

### Images not loading
- Check that `images.unsplash.com` is accessible
- Next.js image optimization is configured in `next.config.ts`
