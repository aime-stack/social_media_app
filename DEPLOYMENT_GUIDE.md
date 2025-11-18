# SocialWave Deployment Guide

## 🌐 Hosting Strategy for SocialWave

Based on your tech stack:
- **Frontend**: React + Vite (Static Site)
- **Backend**: Appwrite (BaaS - Cloud-hosted or Self-hosted)
- **Database**: Appwrite Database
- **Storage**: Appwrite Storage
- **Authentication**: Appwrite Auth

## ✅ Recommended Hosting: Vercel (Excellent Choice!)

**Vercel is perfect for your app because:**
- ✅ Excellent React/Vite support
- ✅ Automatic deployments from Git
- ✅ Free tier with generous limits
- ✅ Built-in CDN for fast global performance
- ✅ Easy environment variable management
- ✅ Preview deployments for testing
- ✅ Zero configuration needed
- ✅ Perfect for MVP and scaling

---

## 📊 Hosting Comparison

### Option 1: Vercel (Recommended) ⭐

**Pros:**
- ✅ Zero configuration needed
- ✅ Automatic deployments from Git
- ✅ Free tier: 100GB bandwidth/month, unlimited deployments
- ✅ Built-in CDN (Edge Network)
- ✅ Preview deployments for branches
- ✅ Easy environment variables
- ✅ Automatic HTTPS
- ✅ Serverless functions (if needed later)

**Cons:**
- ⚠️ Free tier has some limits (fine for MVP)
- ⚠️ Paid plans needed for high traffic ($20/month)

**Best for:**
- MVP and production
- Fast deployment
- Need for preview environments
- Scaling to larger projects

**Cost:** Free tier → $20/month (Pro) for production

---

### Option 2: Netlify

**Pros:**
- ✅ Good React/Vite support
- ✅ Free tier: 100GB bandwidth/month
- ✅ Built-in CDN
- ✅ Easy deployment

**Cons:**
- ⚠️ Slightly less optimized than Vercel for React
- ⚠️ Build times can be slower

**Best for:**
- Alternative to Vercel
- If you prefer Netlify's UI

**Cost:** Free tier → $19/month (Pro)

---

### Option 3: Cloudflare Pages

**Pros:**
- ✅ Free tier: Unlimited bandwidth
- ✅ Excellent global CDN
- ✅ Fast builds

**Cons:**
- ⚠️ Less automation than Vercel
- ⚠️ Fewer built-in features

**Best for:**
- Need for unlimited bandwidth
- Budget-conscious projects

**Cost:** Free (very generous limits)

---

### Option 4: Self-Hosted (VPS)

**Pros:**
- ✅ Full control
- ✅ Custom configurations

**Cons:**
- ❌ More setup work
- ❌ Need to manage server
- ❌ Need to handle CDN separately
- ❌ More expensive for MVP

**Best for:**
- Not recommended for MVP

**Cost:** $5-20/month (DigitalOcean, AWS, etc.)

---

## 🚀 Vercel Deployment Guide

### Step 1: Prepare Your App for Vercel

#### 1.1 Update `vercel.json` (Optional)

Create or update `vercel.json` in your project root:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

**Note:** Vercel auto-detects Vite projects, so this is optional but recommended for SPA routing.

#### 1.2 Ensure Your Build Works Locally

Test your production build:

```bash
npm run build
npm run preview
```

Verify the build works correctly.

---

### Step 2: Push to Git Repository

#### 2.1 Initialize Git (if not already done)

```bash
git init
git add .
git commit -m "Initial commit"
```

#### 2.2 Push to GitHub/GitLab/Bitbucket

```bash
# Create a new repository on GitHub/GitLab/Bitbucket
# Then push your code:

git remote add origin https://github.com/yourusername/socialwave.git
git branch -M main
git push -u origin main
```

**Note:** Make sure `.env.local` is in `.gitignore` (never commit environment variables!)

---

### Step 3: Deploy to Vercel

#### 3.1 Create Vercel Account

1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub/GitLab/Bitbucket
3. Connect your repository

#### 3.2 Deploy Project

1. Click **"Add New Project"**
2. Import your repository
3. Configure project settings:

   **Framework Preset:** Vite (auto-detected)
   
   **Root Directory:** `./` (default)
   
   **Build Command:** `npm run build` (auto-detected)
   
   **Output Directory:** `dist` (auto-detected)
   
   **Install Command:** `npm install` (auto-detected)

#### 3.3 Add Environment Variables

Go to **Project Settings → Environment Variables** and add:

```env
VITE_APPWRITE_URL=https://cloud.appwrite.io/v1
VITE_APPWRITE_PROJECT_ID=your_project_id
VITE_APPWRITE_DATABASE_ID=your_database_id
VITE_APPWRITE_STORAGE_ID=your_storage_id
VITE_APPWRITE_USER_COLLECTION_ID=your_user_collection_id
VITE_APPWRITE_POST_COLLECTION_ID=your_post_collection_id
VITE_APPWRITE_SAVES_COLLECTION_ID=your_saves_collection_id
VITE_APPWRITE_COMMENT_COLLECTION_ID=your_comment_collection_id
VITE_APPWRITE_ADS_COLLECTION_ID=your_ads_collection_id
```

**Important:**
- Replace all `your_*` values with your actual Appwrite IDs
- Add variables for **Production**, **Preview**, and **Development** environments
- Click **"Save"** after adding each variable

#### 3.4 Deploy

1. Click **"Deploy"**
2. Wait for build to complete (usually 1-2 minutes)
3. Your app will be live at `https://your-project.vercel.app`

---

### Step 4: Configure Appwrite CORS

#### 4.1 Update Appwrite CORS Settings

1. Go to your Appwrite Dashboard
2. Go to **Settings → Domains**
3. Add your Vercel domain:
   - `https://your-project.vercel.app`
   - `https://*.vercel.app` (for preview deployments)

**Important:** Without this, your app won't be able to connect to Appwrite!

---

### Step 5: Custom Domain (Optional)

#### 5.1 Add Custom Domain in Vercel

1. Go to **Project Settings → Domains**
2. Add your custom domain (e.g., `socialwave.com`)
3. Follow DNS configuration instructions

#### 5.2 Update Appwrite CORS

1. Add your custom domain to Appwrite CORS settings
2. Example: `https://socialwave.com`

---

## 🔧 Vercel Configuration File

Create `vercel.json` in your project root:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ],
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

**Explanation:**
- `rewrites`: Handles SPA routing (redirects all routes to index.html)
- `headers`: Caches static assets for better performance
- `framework`: Tells Vercel this is a Vite project

---

## 📋 Environment Variables Checklist

Make sure these are set in Vercel:

**Required:**
- [ ] `VITE_APPWRITE_URL`
- [ ] `VITE_APPWRITE_PROJECT_ID`
- [ ] `VITE_APPWRITE_DATABASE_ID`
- [ ] `VITE_APPWRITE_STORAGE_ID`
- [ ] `VITE_APPWRITE_USER_COLLECTION_ID`
- [ ] `VITE_APPWRITE_POST_COLLECTION_ID`
- [ ] `VITE_APPWRITE_SAVES_COLLECTION_ID`

**Optional (for Phase 1 features):**
- [ ] `VITE_APPWRITE_COMMENT_COLLECTION_ID`
- [ ] `VITE_APPWRITE_ADS_COLLECTION_ID`

---

## 🎯 Deployment Workflow

### Development Flow:

1. **Local Development:**
   ```bash
   npm run dev
   ```
   - Uses `.env.local` for environment variables
   - Runs on `http://localhost:5173`

2. **Preview Deployment:**
   - Push to a branch → Vercel creates preview URL
   - Example: `https://your-project-git-feature-branch.vercel.app`
   - Perfect for testing before merging

3. **Production Deployment:**
   - Merge to `main` branch → Automatic production deployment
   - Example: `https://your-project.vercel.app`

---

## 🚨 Common Deployment Issues & Solutions

### Issue 1: "Module not found" errors

**Solution:**
- Make sure all dependencies are in `package.json`
- Check that `node_modules` is in `.gitignore`
- Run `npm install` locally and commit `package-lock.json`

### Issue 2: "Environment variable not found"

**Solution:**
- Check that all `VITE_*` variables are set in Vercel
- Make sure variable names match exactly (case-sensitive)
- Redeploy after adding environment variables

### Issue 3: "Cannot connect to Appwrite"

**Solution:**
- Check Appwrite CORS settings include your Vercel domain
- Verify `VITE_APPWRITE_URL` is correct
- Make sure Appwrite project is active

### Issue 4: "404 on refresh" (SPA routing issue)

**Solution:**
- Add `vercel.json` with rewrites (see above)
- Or configure redirects in Vercel dashboard

### Issue 5: "Build timeout"

**Solution:**
- Optimize build process
- Check for large dependencies
- Consider upgrading to Vercel Pro (longer build times)

---

## 📊 Vercel Free Tier Limits

**Hobby (Free) Plan:**
- ✅ 100GB bandwidth/month
- ✅ Unlimited deployments
- ✅ Preview deployments for branches
- ✅ Automatic HTTPS
- ✅ Custom domains
- ✅ Serverless functions (100GB-hours/month)
- ⚠️ 45-second build timeout
- ⚠️ 10-second function timeout

**For MVP:** Free tier is perfect! Upgrade when you need:
- Longer build times
- Higher bandwidth
- More serverless function time

---

## 🔄 Continuous Deployment Setup

### Automatic Deployments:

1. **Production:** Every push to `main` branch
2. **Preview:** Every push to other branches
3. **Instant:** Usually deploys in 1-2 minutes

### Manual Deployment:

1. Go to Vercel Dashboard
2. Click **"Deployments"**
3. Click **"Redeploy"** button

---

## 🔒 Security Best Practices

### 1. Environment Variables

- ✅ Never commit `.env.local` to Git
- ✅ Add `.env.local` to `.gitignore`
- ✅ Use Vercel's environment variables
- ✅ Use different values for dev/staging/prod

### 2. Appwrite Security

- ✅ Set proper CORS in Appwrite
- ✅ Use environment-specific Appwrite projects (dev/staging/prod)
- ✅ Review Appwrite permissions regularly
- ✅ Use Appwrite API keys only server-side (not in frontend)

### 3. HTTPS

- ✅ Vercel provides automatic HTTPS
- ✅ Always use HTTPS for production
- ✅ Update Appwrite CORS to only allow HTTPS

---

## 📈 Performance Optimization

### 1. Build Optimization

- ✅ Code splitting (already configured in Vite)
- ✅ Tree shaking (automatic)
- ✅ Minification (automatic)
- ✅ Compression (Vercel handles this)

### 2. CDN Benefits

- ✅ Vercel's Edge Network
- ✅ Global distribution
- ✅ Automatic caching
- ✅ Fast load times worldwide

### 3. Image Optimization

- ✅ Use optimized images (consider adding image optimization library)
- ✅ Use Appwrite's image preview API with size limits
- ✅ Lazy load images

---

## 🎯 Next Steps After Deployment

1. ✅ Test your deployed app thoroughly
2. ✅ Set up custom domain (optional)
3. ✅ Configure Appwrite CORS
4. ✅ Test all features work in production
5. ✅ Set up monitoring (Vercel Analytics - optional)
6. ✅ Share your app URL with users!

---

## 📝 Quick Deploy Checklist

**Before Deploying:**
- [ ] Test build locally (`npm run build`)
- [ ] Verify `.env.local` is in `.gitignore`
- [ ] Push code to Git repository
- [ ] Create Vercel account
- [ ] Import repository to Vercel
- [ ] Add all environment variables in Vercel
- [ ] Configure Appwrite CORS with Vercel domain
- [ ] Deploy!

**After Deploying:**
- [ ] Test deployed app
- [ ] Verify all features work
- [ ] Test authentication flow
- [ ] Test post creation/editing
- [ ] Check mobile responsiveness
- [ ] Set up custom domain (optional)

---

## 💡 Pro Tips

1. **Use Preview Deployments:** Test every feature branch before merging
2. **Monitor Deployments:** Check Vercel dashboard for build logs
3. **Environment Variables:** Use different Appwrite projects for dev/staging/prod
4. **Custom Domain:** Set up early for branding
5. **Analytics:** Enable Vercel Analytics for insights
6. **Backups:** Keep regular backups of your Appwrite data

---

## 🔗 Useful Links

- [Vercel Documentation](https://vercel.com/docs)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [Appwrite Documentation](https://appwrite.io/docs)
- [Vercel Pricing](https://vercel.com/pricing)

---

## ✅ Final Recommendation

**Use Vercel for SocialWave MVP:**

✅ **Perfect for your stack** (React + Vite)
✅ **Zero configuration needed**
✅ **Free tier is generous** (100GB/month)
✅ **Fast deployments** (1-2 minutes)
✅ **Preview deployments** for testing
✅ **Easy to scale** when needed
✅ **Great developer experience**

**Alternative if needed:** Netlify (similar features) or Cloudflare Pages (unlimited bandwidth)

**When to upgrade:** When you exceed 100GB bandwidth/month or need longer build times

