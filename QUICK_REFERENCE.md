# 🚀 Quick Reference Card

## Essential Commands

```bash
# Install dependencies
npm install

# Seed database with avatars
npm run seed

# Start development (backend + frontend)
npm run dev

# Start backend only
npm run server

# Start frontend only
npm run client

# Build for production
npm run build

# Start production server
npm start
```

## Default URLs

```
Frontend:  http://localhost:5173
Backend:   http://localhost:3000
MongoDB:   mongodb://localhost:27017/ugc-ad-generator
```

## API Quick Reference

### Auth
```
GET  /api/auth/whop-url          # Get OAuth URL
POST /api/auth/callback          # Handle callback
GET  /api/auth/me                # Get current user
POST /api/auth/logout            # Logout
```

### Products
```
POST /api/ugc/products/detect    # Auto-detect products
GET  /api/ugc/products           # Get all products
GET  /api/ugc/products/:id       # Get single product
```

### Scripts
```
POST /api/ugc/scripts/generate              # Generate scripts
GET  /api/ugc/scripts/product/:productId    # Get product scripts
GET  /api/ugc/scripts                       # Get all scripts
```

### Videos
```
POST /api/ugc/videos/generate        # Generate video
GET  /api/ugc/videos                 # Get all videos
GET  /api/ugc/videos/:id/status      # Check status
GET  /api/ugc/videos/:id/download    # Download video
```

### Avatars
```
GET  /api/ugc/avatars           # Get all avatars
GET  /api/ugc/avatars/:id       # Get single avatar
```

## Environment Variables

```env
# Required API Keys
WHOP_API_KEY=xxx
WHOP_CLIENT_ID=xxx
WHOP_CLIENT_SECRET=xxx
GEMINI_API_KEY=xxx
HEYGEN_API_KEY=xxx
FISH_AUDIO_API_KEY=xxx

# Database
MONGODB_URI=mongodb://localhost:27017/ugc-ad-generator

# Server
PORT=3000
JWT_SECRET=your_secret_here
FRONTEND_URL=http://localhost:5173
```

## File Structure

```
├── server/                 # Backend
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API endpoints
│   ├── services/          # External APIs
│   ├── middleware/        # Auth middleware
│   └── index.js           # Server entry
├── src/                   # Frontend
│   ├── components/        # React components
│   ├── pages/             # Page components
│   ├── services/          # API client
│   └── main.jsx           # React entry
├── package.json           # Dependencies
├── vite.config.js         # Vite config
└── README.md             # Documentation
```

## Get API Keys

### Whop
1. https://whop.com/developers
2. Create app → Get credentials

### Gemini (FREE)
1. https://aistudio.google.com/app/apikey
2. Create API key

### HeyGen
1. https://www.heygen.com/
2. Dashboard → API Settings

### Fish Audio
1. https://fish.audio/
2. Settings → API

## Common Issues

### Port in use
```bash
# Change PORT in .env
PORT=3001
```

### MongoDB connection failed
```bash
# Windows: Start MongoDB service
# Mac: brew services start mongodb-community
# Or use MongoDB Atlas
```

### API key errors
- Check .env file (no extra spaces)
- Restart server after changing .env
- Verify keys are correct

## Video Generation Flow

```
1. POST /api/ugc/videos/generate
   → Returns videoId with status "pending"

2. Poll GET /api/ugc/videos/:id/status
   → Every 5 seconds until "completed"

3. GET /api/ugc/videos/:id/download
   → Get video URL when ready
```

## Seeded Avatars (10)

1. Fitness Coach Mike (male, energetic)
2. Business Coach Sarah (female, professional)
3. Tech Guru Alex (male, friendly)
4. Lifestyle Influencer Emma (female, excited)
5. Finance Expert David (male, professional)
6. Wellness Coach Maya (female, calm)
7. Gaming Creator Jake (male, excited)
8. Beauty Expert Sophia (female, friendly)
9. Marketing Pro Ryan (male, professional)
10. General Creator Jordan (neutral, friendly)

## Troubleshooting Checklist

- [ ] MongoDB running?
- [ ] All API keys in .env?
- [ ] npm install completed?
- [ ] Database seeded?
- [ ] Server started?
- [ ] Frontend started?
- [ ] Checked browser console?
- [ ] Checked server logs?

## Development Workflow

```
1. Make changes to code
2. Server auto-reloads (nodemon)
3. Frontend auto-reloads (Vite HMR)
4. Test in browser
5. Check server terminal for errors
```

## Deployment Checklist

- [ ] Update MONGODB_URI for production
- [ ] Set NODE_ENV=production
- [ ] Update FRONTEND_URL
- [ ] Update Whop redirect URI
- [ ] Build frontend: npm run build
- [ ] Test all API endpoints
- [ ] Seed production database
- [ ] Configure CORS for production domain
- [ ] Set up SSL/HTTPS
- [ ] Monitor API rate limits

## Testing the App

1. Start server: `npm run dev`
2. Open: http://localhost:5173
3. Click "Sign in with Whop"
4. Authorize app
5. Click "Detect Products"
6. Select product → "Generate Scripts"
7. Go to "Generate" tab
8. Complete 3-step wizard
9. Wait for video (2-3 min)
10. Download and test!

## Support Resources

- **Setup Guide**: SETUP_GUIDE.md
- **API Docs**: API_DOCS.md
- **Architecture**: ARCHITECTURE.md
- **Full README**: README.md

## Tech Stack Quick Ref

**Frontend**: React 18 + Vite  
**Backend**: Express.js + Node.js  
**Database**: MongoDB + Mongoose  
**AI**: Gemini 2.0 Flash  
**Video**: HeyGen API  
**Voice**: Fish Audio  
**Auth**: Whop OAuth + JWT  

## Default Ports

- Frontend: 5173 (Vite)
- Backend: 3000 (Express)
- MongoDB: 27017

## NPM Scripts Explained

```json
"dev": "concurrently \"npm run server\" \"npm run client\""
  → Runs both backend and frontend

"server": "nodemon server/index.js"
  → Backend with auto-reload

"client": "vite"
  → Frontend dev server

"build": "vite build"
  → Build for production

"seed": "node server/seedAvatars.js"
  → Populate avatar templates
```

## Video Specs

- **Format**: MP4
- **Resolution**: 1080x1920 (9:16)
- **Orientation**: Vertical
- **Duration**: ~30 seconds
- **Platform**: TikTok/Reels/Shorts ready

---

**Pro Tip**: Keep this file open while developing! 📌

