# Deploying Cool Shot Systems to Vercel

This guide will help you deploy the Cool Shot Systems productivity platform to Vercel.

## Prerequisites

1. A Vercel account (free tier works)
2. A PostgreSQL database (Neon, Supabase, or other)
3. GitHub repository with your code

## Deployment Steps

### 1. Prepare Your Database

1. Create a PostgreSQL database on Neon, Supabase, or your preferred provider
2. Get your database connection string (DATABASE_URL)
3. Run the database migrations:
   ```bash
   npm run db:push
   ```

### 2. Configure Environment Variables

In your Vercel dashboard, add these environment variables:

**Required:**
- `DATABASE_URL` - Your PostgreSQL connection string
- `SESSION_SECRET` - A random secure string for session encryption
- `NODE_ENV` - Set to "production"

**Optional:**
- `PGHOST`, `PGPORT`, `PGUSER`, `PGPASSWORD`, `PGDATABASE` - Individual database credentials if needed

### 3. Deploy to Vercel

#### Option A: Deploy from GitHub

1. Push your code to GitHub
2. Connect your GitHub repository to Vercel
3. Vercel will automatically detect the configuration
4. Deploy!

#### Option B: Deploy from Command Line

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel --prod
   ```

### 4. Configuration Files

The project includes:

- `vercel.json` - Vercel deployment configuration
- `api/index.js` - Serverless function entry point

### 5. Build Process

Vercel will automatically:
1. Install dependencies
2. Build the frontend (React/Vite)
3. Build the backend for serverless deployment
4. Deploy both to their edge network

### 6. Domain Setup

After deployment:
- Your app will be available at `https://your-project.vercel.app`
- You can add a custom domain in the Vercel dashboard

## Important Notes

- The backend runs as serverless functions on Vercel
- Static files (React app) are served from Vercel's CDN
- Database connections are handled automatically
- All API routes will be available at `/api/*`

## Troubleshooting

**Build Errors:**
- Check that all environment variables are set
- Ensure your database is accessible from Vercel's servers

**Runtime Errors:**
- Check Vercel function logs in the dashboard
- Verify your DATABASE_URL is correct
- Make sure your database schema is up to date

**Performance:**
- Vercel has cold start times for serverless functions
- Consider upgrading to Pro for better performance
- Database connection pooling is handled automatically

## Support

For deployment issues:
- Check Vercel documentation
- Contact support via the contact information in the app
- WhatsApp/Telegram: +2348075614248
- Email: oladoyeheritage445@gmail.com