# 🚀 Render Deployment Guide

## Critical Steps for Render Deployment

### 1. **Set Up MongoDB Atlas** (REQUIRED!)

❌ **You CANNOT use `localhost` MongoDB on Render!**

✅ **You MUST use MongoDB Atlas (Cloud Database):**

1. Go to: https://www.mongodb.com/cloud/atlas
2. Click "Try Free" and create account
3. Create a **FREE** M0 cluster (no credit card needed)
4. Click "Connect" → "Connect your application"
5. Copy the connection string:
   ```
   mongodb+srv://username:<password>@cluster.mongodb.net/ugc-ad-generator
   ```
6. Replace `<password>` with your actual password

### 2. **Configure Render Environment Variables**

In your Render dashboard, set these environment variables:

#### Required Variables:
```
NODE_ENV=production
PORT=10000

# MongoDB Atlas (FROM STEP 1 - REQUIRED!)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ugc-ad-generator

# Whop API
WHOP_API_KEY=your_whop_api_key
WHOP_CLIENT_ID=your_whop_client_id
WHOP_CLIENT_SECRET=your_whop_client_secret
WHOP_REDIRECT_URI=https://whop-ugc.onrender.com/auth/callback

# Gemini API (FREE)
GEMINI_API_KEY=your_gemini_api_key

# HeyGen API
HEYGEN_API_KEY=your_heygen_api_key

# Fish Audio API
FISH_AUDIO_API_KEY=your_fish_audio_api_key

# JWT Secret (generate random string)
JWT_SECRET=your_random_secure_secret_here
```

### 3. **Update Whop App Settings**

Go to https://whop.com/developers and update your Whop app:

1. **Redirect URI**: `https://whop-ugc.onrender.com/auth/callback`
2. **App URL**: `https://whop-ugc.onrender.com`

### 4. **Render Build Settings**

In Render dashboard:
- **Build Command**: `npm install && npm run build`
- **Start Command**: `npm start`
- **Node Version**: 18 or higher

### 5. **Seed the Database**

After first deployment, seed the avatar templates:

```bash
# In Render Shell (or use Render's manual command execution)
npm run seed
```

Or add this to your first deployment by temporarily changing start command to:
```
npm run seed && npm start
```
(Then change back to just `npm start` after first run)

---

## 🔍 Troubleshooting

### Error: "MongoDB connection refused"
❌ **Problem**: Using `localhost` in MONGODB_URI
✅ **Solution**: Use MongoDB Atlas connection string

### Error: "No products found"
❌ **Problem**: You're not a seller on Whop or have no products
✅ **Solution**: Create a company and products on Whop first

### Error: "Authentication failed"
❌ **Problem**: Redirect URI mismatch
✅ **Solution**: Update Whop app settings to match your Render URL

### Error: "Cannot GET /"
❌ **Problem**: Frontend not built or served correctly
✅ **Solution**: Make sure `npm run build` runs and NODE_ENV=production is set

---

## ✅ Deployment Checklist

- [ ] MongoDB Atlas cluster created
- [ ] MongoDB Atlas connection string obtained
- [ ] All environment variables set in Render
- [ ] WHOP_REDIRECT_URI updated to Render URL
- [ ] Whop app settings updated with Render URL
- [ ] Code pushed to GitHub
- [ ] Render service created and connected to GitHub
- [ ] Build completed successfully
- [ ] Database seeded with avatars
- [ ] Test the app: `https://your-app.onrender.com`
- [ ] Test Whop OAuth login
- [ ] Test product detection

---

## 🎯 Testing Your Deployment

1. Visit: `https://your-app.onrender.com/api/health`
   - Should return: `{"status":"ok", "mongodb":"connected"}`

2. Visit: `https://your-app.onrender.com`
   - Should see your app's login page

3. Click "Sign in with Whop"
   - Should redirect to Whop
   - Should redirect back to your app after login

4. Click "Detect Products"
   - Should fetch your Whop products
   - Check Render logs for details

---

## 📝 Important Notes

1. **Free Tier Limits:**
   - Render free tier: App sleeps after 15 min inactivity
   - MongoDB Atlas free tier: 512MB storage (plenty for this app)
   - First request after sleep takes ~30 seconds

2. **Environment Variables:**
   - NEVER commit `.env` to GitHub
   - Always use Render's environment variable settings

3. **Database:**
   - MongoDB Atlas is FREE for small projects
   - Automatically backed up
   - Better than localhost anyway

4. **Logs:**
   - Check Render logs for debugging
   - All console.log statements appear in logs

---

## 🔗 Useful Links

- MongoDB Atlas: https://www.mongodb.com/cloud/atlas
- Render Dashboard: https://dashboard.render.com/
- Whop Developer Portal: https://whop.com/developers
- Your App: https://whop-ugc.onrender.com

---

**Need Help?** Check Render logs first - they show exactly what's wrong!

