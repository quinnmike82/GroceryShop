# Setup Guide

## Prerequisites

- **Node.js 20+** (check with `node --version`)
- **npm** (comes with Node.js)
- **Supabase account** — free at [supabase.com](https://supabase.com)

## Step 1: Install Dependencies

```bash
cd freshmarket
npm install
```

## Step 2: Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click **New Project**
3. Choose a name and password
4. Select a region close to your users
5. Wait for the project to finish setting up

## Step 3: Set Up the Database

1. In your Supabase dashboard, go to **SQL Editor**
2. Open the file `supabase/migrations/001_initial_schema.sql` from this project
3. Copy the entire contents and paste it into the SQL Editor
4. Click **Run** — this creates the tables, indexes, and security rules

## Step 4: Add Sample Products

1. Still in the SQL Editor, open `supabase/seed.sql`
2. Copy and paste the contents
3. Click **Run** — this adds 16 sample grocery products

## Step 5: Create an Admin User

1. In Supabase, go to **Authentication** → **Users**
2. Click **Add User** → **Create New User**
3. Enter:
   - Email: `admin@freshmarket.com` (or your preferred email)
   - Password: Choose a strong password
4. Click **Create User**
5. You'll use these credentials to log into the admin area

## Step 6: Configure Environment Variables

1. Copy the example file:
   ```bash
   cp .env.example .env.local
   ```

2. In your Supabase dashboard, go to **Settings** → **API**
3. Copy these values into `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL` = Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = anon/public key

Your `.env.local` should look like:
```
NEXT_PUBLIC_SUPABASE_URL=https://yourproject.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Step 7: Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Step 8: Test Admin Login

1. Go to [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
2. Enter the admin email and password you created in Step 5
3. You should see the admin dashboard

## Troubleshooting

### "Products not showing up"
- Make sure you ran both SQL files in the correct order (schema first, then seed)
- Check that your `.env.local` has the correct Supabase URL and key

### "Admin login not working"
- Verify you created a user in Supabase Authentication
- Make sure the email/password match
- Check that RLS policies were created (run the schema SQL again if needed)

### "Images not loading"
- Product images use Unsplash URLs which require internet access
- The `next.config.ts` is configured to allow images from `images.unsplash.com`
