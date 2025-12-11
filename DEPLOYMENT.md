# Deployment Guide

## Deploy to Vercel (Frontend Only)

### Step 1: Prepare React App
1. Make sure all dependencies are installed:
   ```bash
   cd ui
   npm install
   ```

2. Test the build:
   ```bash
   npm run build
   ```

### Step 2: Deploy Frontend to Vercel
1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy from the `ui` folder:
   ```bash
   cd ui
   vercel
   ```

4. Follow the prompts:
   - Set up and deploy? **Y**
   - Which scope? Choose your account
   - Link to existing project? **N**
   - Project name? `phishing-detector` (or your choice)
   - In which directory is your code located? `./`
   - Want to modify settings? **N**

5. For production deployment:
   ```bash
   vercel --prod
   ```

### Step 3: Deploy Backend API

#### Option A: Railway (Recommended)
1. Go to [railway.app](https://railway.app)
2. Sign up/login with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Add environment variables:
   - Click on your service
   - Go to "Variables" tab
   - Add any needed variables
6. Railway will auto-detect Python and deploy
7. Get your API URL from the "Settings" tab

#### Option B: Render
1. Go to [render.com](https://render.com)
2. Sign up/login
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Configure:
   - **Name**: phishing-api
   - **Root Directory**: `src`
   - **Environment**: Python 3
   - **Build Command**: `pip install -r ../requirements_api.txt`
   - **Start Command**: `python api.py`
6. Click "Create Web Service"
7. Copy the URL once deployed

#### Option C: PythonAnywhere
1. Go to [pythonanywhere.com](https://www.pythonanywhere.com)
2. Sign up for free account
3. Upload your code
4. Set up a Flask web app
5. Configure the WSGI file

### Step 4: Update Frontend API URL

After deploying the backend, update your React app:

1. Edit `ui/.env.production`:
   ```
   REACT_APP_API_URL=https://your-actual-backend-url.com
   ```

2. Update `ui/src/components/PhishingDetector.js` to use the environment variable:
   ```javascript
   const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
   ```

3. Redeploy to Vercel:
   ```bash
   cd ui
   vercel --prod
   ```

### Step 5: Update CORS Settings

In your `src/api.py`, update CORS to allow your Vercel domain:

```python
CORS(app, origins=[
    "http://localhost:3000",
    "https://your-vercel-app.vercel.app"
])
```

## Alternative: Full Deployment on Vercel (Advanced)

If you want to deploy both frontend and backend on Vercel:

1. Create `api` folder in project root
2. Move Flask code to serverless function format
3. Update `vercel.json` to handle Python functions
4. Note: ML models may hit size limits (50MB for serverless functions)

## Environment Variables on Vercel

Add these in Vercel dashboard → Project Settings → Environment Variables:
- `REACT_APP_API_URL`: Your backend URL

## Post-Deployment Checklist

- [ ] Frontend loads on Vercel URL
- [ ] Backend API is accessible
- [ ] Test email analysis works
- [ ] CORS configured correctly
- [ ] No console errors
- [ ] API endpoint returns data
- [ ] ML model predictions working

## Troubleshooting

**CORS Errors:**
- Update `src/api.py` CORS origins
- Restart backend server

**API Connection Failed:**
- Check `.env.production` has correct URL
- Verify backend is running
- Check network tab for actual API calls

**Build Errors:**
- Run `npm run build` locally first
- Check all dependencies in `package.json`
- Clear Vercel cache and redeploy

## Useful Commands

```bash
# Redeploy to Vercel
cd ui && vercel --prod

# Check Vercel logs
vercel logs

# Check build output
npm run build

# Test production build locally
npm install -g serve
serve -s build
```

## Costs

- **Vercel**: Free tier includes:
  - 100GB bandwidth
  - Unlimited websites
  - Automatic SSL
  
- **Railway**: Free tier includes:
  - $5 credit/month
  - Good for small APIs
  
- **Render**: Free tier includes:
  - 750 hours/month
  - Sleeps after inactivity

## Custom Domain (Optional)

1. In Vercel dashboard, go to your project
2. Settings → Domains
3. Add your custom domain
4. Update DNS records as instructed
