# Deployment Guide: Image Caption + Object Detection App to Vercel

This guide walks you through deploying the app to Vercel step by step.

## Prerequisites

1. **Vercel Account**: Free at https://vercel.com
2. **GitHub Account**: For connecting your repository (recommended)
3. **Hugging Face API Key**: Free at https://huggingface.co/settings/tokens

## Step-by-Step Deployment

### Step 1: Prepare Your Code

1. Ensure all files are in your project directory
2. Check that `.env.local` is NOT included in git:
   ```bash
   cat .gitignore | grep "env.local"
   ```
   Should show `.env.local` (it's already added)

3. Initialize git and push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Image caption and object detection app"
   git remote add origin https://github.com/YOUR_USERNAME/image-caption-detection.git
   git push -u origin main
   ```

### Step 2: Create Vercel Project

**Option A: From Vercel Dashboard (Easiest)**

1. Visit https://vercel.com and sign in
2. Click "Add New..." → "Project"
3. Click "Import Git Repository"
4. Paste your GitHub repo URL
5. Click "Import"

**Option B: Using Vercel CLI**

```bash
npm install -g vercel
cd image-caption-detection
vercel
# Follow prompts
```

### Step 3: Configure Environment Variables

1. In Vercel dashboard, go to your project
2. Click "Settings" → "Environment Variables"
3. Add new variable:
   - **Name**: `HUGGINGFACE_API_KEY`
   - **Value**: Your Hugging Face API token
   - **Environments**: Production, Preview, Development (select all)
4. Click "Save"

### Step 4: Deploy

**Automatic Deployment:**
- Every push to main branch triggers automatic deployment
- Vercel will build and deploy automatically

**Manual Deployment:**
```bash
vercel --prod
```

### Step 5: Verify Deployment

1. Wait for deployment to complete (shows "✓ Production" in Vercel)
2. Click the "Visit" button to open your live app
3. Test the app:
   - Upload a test image
   - Verify object detection works
   - Verify caption generation works

## Monitoring Deployment

### Logs

1. In Vercel dashboard, click your project
2. Click "Deployments" tab
3. Click on the latest deployment
4. Click "Logs" to see build and runtime logs

### Common Deployment Errors

| Error | Solution |
|-------|----------|
| `HUGGINGFACE_API_KEY is not configured` | Add env variable in Vercel dashboard → Settings → Environment Variables |
| `Build failed` | Check "Logs" in deployment. Usually missing dependencies - try `npm install` locally |
| `API timeout` | Increase timeout in `vercel.json` (currently 60 seconds) |
| `File too large` | Hugging Face limits. Consider compressing images on client side |

## Performance Tips

1. **Image Optimization**: 
   - Compress images before upload
   - Limit to max 5MB
   - Use modern formats (WebP preferred)

2. **API Optimization**:
   - Use Hugging Face paid tier for faster inference
   - Consider caching results
   - Implement rate limiting

3. **Vercel Optimization**:
   - Use Vercel Analytics to monitor performance
   - Enable automatic cache invalidation
   - Consider upgrading to Pro for better cold start times

## Updating Your App After Deployment

1. Make changes locally
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Update message"
   git push
   ```
3. Vercel automatically deploys the new version
4. View logs at https://vercel.com/YOUR_USERNAME/image-caption-detection

## Scaling Considerations

### Current Setup Limitations:
- Free Vercel tier: 100GB bandwidth/month
- Free Hugging Face tier: Rate-limited inference
- Serverless timeout: 60 seconds per request

### For Production Use:
1. **Upgrade Hugging Face**: $9/month for faster inference
2. **Upgrade Vercel**: $20/month for Pro features
3. **Alternative: Self-hosted**:
   - Deploy to AWS Lambda, Google Cloud Run, or Railway
   - Host models on dedicated GPU server

## Rollback Previous Deployment

1. In Vercel dashboard, click "Deployments"
2. Find previous working deployment
3. Click "..." → "Promote to Production"

## Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `HUGGINGFACE_API_KEY` | Yes | Your Hugging Face API token |

## Troubleshooting Deployment

### App won't deploy
```bash
# Build locally to check for errors
npm run build

# Fix any errors, then push again
git add .
git commit -m "Fix build errors"
git push
```

### API calls fail in production
1. Check environment variables are set
2. Verify Hugging Face API key is valid
3. Check Vercel logs for errors
4. Test with Vercel's debug CLI:
   ```bash
   vercel logs --follow
   ```

### Performance issues
1. Check Vercel Analytics at project dashboard
2. View which endpoints are slow
3. Monitor Hugging Face API usage
4. Consider upgrading for better performance

## Next Steps

1. ✅ Deploy to Vercel
2. 📊 Set up analytics: https://vercel.com/docs/analytics
3. 🔒 Add authentication if needed
4. 📈 Monitor performance
5. 🚀 Scale based on usage

## Support

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Hugging Face Docs**: https://huggingface.co/docs
- **Vercel Support**: https://vercel.com/support
