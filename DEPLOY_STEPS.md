# Quick Deployment Steps

## Step 1: Deploy Backend First

### Option A: Railway (Recommended - Easiest)

1. **Go to [Railway.app](https://railway.app) and sign up**

2. **Click "New Project" → "Deploy from GitHub repo"**

3. **If not connected to GitHub:**
   - Connect your GitHub account
   - Authorize Railway

4. **Select this repository: `prinsnnyo/PHISHING_PROJECT`**

5. **Configure the service:**
   - Railway will auto-detect Python
   - **Root Directory**: Leave blank or set to `/`
   - **Build Command**: `pip install -r requirements_api.txt`
   - **Start Command**: `cd src && python api.py`

6. **Add Port Configuration:**
   - Go to "Variables" tab
   - Add: `PORT` = `5000`

7. **Generate Domain:**
   - Go to "Settings" tab
   - Click "Generate Domain"
   - Copy the URL (e.g., `https://your-app.railway.app`)

8. **Wait for deployment** (2-5 minutes)

---

### Option B: Render

1. **Go to [Render.com](https://render.com) and sign up**

2. **Click "New +" → "Web Service"**

3. **Connect GitHub and select repository**

4. **Configure:**
   - **Name**: `phishing-api`
   - **Root Directory**: `src`
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r ../requirements_api.txt`
   - **Start Command**: `python api.py`
   - **Instance Type**: Free

5. **Environment Variables** (if needed):
   - Add any environment variables

6. **Click "Create Web Service"**

7. **Copy the URL** once deployed (e.g., `https://phishing-api.onrender.com`)

---

## Step 2: Update Frontend with Backend URL

1. **Edit `ui/.env.production`:**
   ```bash
   REACT_APP_API_URL=https://your-backend-url.com
   ```
   Replace with your actual Railway or Render URL

2. **Test locally first:**
   ```bash
   cd ui
   npm run build
   npm install -g serve
   serve -s build
   ```

---

## Step 3: Deploy Frontend to Vercel

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login:**
   ```bash
   vercel login
   ```

3. **Deploy from `ui` folder:**
   ```bash
   cd ui
   vercel
   ```

4. **Follow prompts:**
   - Setup and deploy? **Y**
   - Which scope? (Choose your account)
   - Link to existing project? **N**
   - Project name? `phishing-detector`
   - Directory? `./`
   - Modify settings? **N**

5. **Deploy to production:**
   ```bash
   vercel --prod
   ```

6. **Your app is live!** 🎉

---

## Step 4: Update CORS in Backend

After getting your Vercel URL, update `src/api.py`:

```python
CORS(app, origins=[
    "http://localhost:3000",
    "https://your-vercel-app.vercel.app"  # Add your Vercel URL
])
```

Redeploy backend with updated CORS.

---

## Important Notes

⚠️ **Backend MUST be deployed first** - The frontend needs the API URL

✅ **Free Tier Limitations:**
- **Railway**: $5 credit/month (usually enough)
- **Render**: Free tier sleeps after 15 min inactivity
- **Vercel**: Generous free tier for frontend

🔄 **If Render backend sleeps:**
- First request takes 30-60 seconds to wake up
- Consider upgrading or using Railway

---

## Testing Deployment

1. **Test backend directly:**
   ```bash
   curl https://your-backend-url.com/api/health
   ```
   Should return: `{"status": "healthy", "model": "loaded"}`

2. **Test frontend:**
   - Open Vercel URL
   - Should show green "API Connected" banner
   - Try analyzing an email

---

## Troubleshooting

**"API Server Offline" banner shows:**
1. Check backend is deployed and running
2. Verify `.env.production` has correct URL
3. Check CORS settings in `api.py`
4. Check backend logs for errors

**CORS errors:**
- Update CORS origins in `src/api.py`
- Redeploy backend

**Build fails on Vercel:**
- Check `npm run build` works locally
- Check all dependencies in `package.json`

---

## Quick Deploy Commands

```bash
# Backend (after Railway/Render is set up)
git push origin main  # Auto-deploys if connected

# Frontend
cd ui
vercel --prod

# Check logs
vercel logs
```

---

## Environment Variables Summary

**Backend (Railway/Render):**
- `PORT`: 5000 (optional, Railway auto-sets)

**Frontend (Vercel Dashboard):**
- `REACT_APP_API_URL`: Your backend URL

Add these in Vercel dashboard → Project → Settings → Environment Variables

---

Need help? Check the full [DEPLOYMENT.md](./DEPLOYMENT.md) guide!
