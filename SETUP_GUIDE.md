# 🚀 Quick Setup Guide

Follow these steps to get your UGC Ad Generator up and running:

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Set Up MongoDB

### Option A: Local MongoDB
1. Install MongoDB locally: https://www.mongodb.com/try/download/community
2. Start MongoDB service:
   - **Windows**: MongoDB should start automatically as a service
   - **Mac**: `brew services start mongodb-community`
   - **Linux**: `sudo systemctl start mongod`

### Option B: MongoDB Atlas (Cloud)
1. Create a free account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster
3. Get your connection string and update `.env`

## Step 3: Get API Keys

### Whop API
1. Go to https://whop.com/developers
2. Create a new app
3. Copy your API Key, Client ID, and Client Secret
4. Set redirect URI to: `http://localhost:3000/auth/callback`

### Gemini API (FREE - 2M tokens/day)
1. Go to https://aistudio.google.com/app/apikey
2. Create a new API key
3. Copy the key

### HeyGen API
1. Sign up at https://www.heygen.com/
2. Go to API settings
3. Copy your API key
4. Note: Free tier includes 5 test videos

### Fish Audio API
1. Sign up at https://fish.audio/
2. Go to API settings
3. Copy your API key

## Step 4: Configure Environment Variables

Edit the `.env` file with your actual API keys:

```env
# MongoDB - Update if using Atlas
MONGODB_URI=mongodb://localhost:27017/ugc-ad-generator

# Whop API - Add your credentials
WHOP_API_KEY=your_actual_whop_api_key
WHOP_CLIENT_ID=your_actual_client_id
WHOP_CLIENT_SECRET=your_actual_client_secret
WHOP_REDIRECT_URI=http://localhost:3000/auth/callback

# Gemini API
GEMINI_API_KEY=your_actual_gemini_key

# Fish Audio API
FISH_AUDIO_API_KEY=your_actual_fish_audio_key

# HeyGen API
HEYGEN_API_KEY=your_actual_heygen_key

# Server Config
PORT=3000
NODE_ENV=development
JWT_SECRET=change_this_to_a_random_secret_string

# Frontend URL
FRONTEND_URL=http://localhost:5173
```

## Step 5: Seed the Database

This creates the 10 avatar templates:

```bash
npm run seed
```

Expected output:
```
✅ Connected to MongoDB
🗑️  Cleared existing avatar templates
✅ Seeded 10 avatar templates
✅ Database connection closed
```

## Step 6: Start the Application

```bash
npm run dev
```

This will start:
- Backend API server on http://localhost:3000
- Frontend React app on http://localhost:5173

## Step 7: Test the Application

1. Open http://localhost:5173 in your browser
2. Click "Sign in with Whop"
3. Authorize the app
4. You should be redirected back to the dashboard

## 🎉 You're Ready!

Now you can:
1. Click "Detect Products" to fetch your Whop products
2. Generate scripts for any product
3. Create UGC ad videos with AI avatars

## 🐛 Common Issues

### Port Already in Use
If port 3000 or 5173 is already in use:
- Change `PORT` in `.env` to another port (e.g., 3001)
- The frontend will automatically proxy to the new port

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
Solution: Make sure MongoDB is running
- Windows: Check Services for "MongoDB"
- Mac/Linux: Run `mongod` or check the service status

### API Key Errors
If you see "Invalid API key" errors:
- Double-check your API keys in `.env`
- Make sure there are no extra spaces
- Restart the server after changing `.env`

### Whop OAuth Not Working
- Verify your redirect URI matches exactly in Whop dashboard
- Check that WHOP_CLIENT_ID and WHOP_CLIENT_SECRET are correct
- Clear browser cookies and try again

### Videos Stuck in "Processing"
- Check HeyGen API quota (free tier: 5 videos)
- Check server logs for errors
- Verify HeyGen API key is valid

## 📚 Next Steps

- Read the full README.md for detailed documentation
- Customize avatar templates in `server/seedAvatars.js`
- Adjust script generation prompts in `server/services/geminiService.js`
- Customize the UI in `src/` components

## 💡 Tips

1. **Test Mode**: HeyGen API has a test mode for development
2. **Gemini Limits**: Free tier allows 2M tokens/day (plenty for testing)
3. **Script Quality**: The AI script quality improves with better product descriptions
4. **Video Format**: Videos are optimized for vertical social media (9:16)

## 📧 Need Help?

- Check the logs: Look at terminal output for error messages
- Review API documentation:
  - [Whop API Docs](https://docs.whop.com/)
  - [Gemini API Docs](https://ai.google.dev/docs)
  - [HeyGen API Docs](https://docs.heygen.com/)
- Open an issue in the repository

---

Happy creating! 🎬✨

