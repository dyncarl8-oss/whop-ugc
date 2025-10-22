# 🎬 UGC Ad Generator

An AI-powered Whop app that automatically generates User Generated Content (UGC) ad videos for creators.

## 🌟 Features

- **Auto Product Detection**: Automatically fetches your products from Whop
- **AI Script Generation**: Generates 5 unique UGC ad scripts per product using Gemini 2.0 Flash
- **10 Avatar Templates**: Professional AI avatars for different niches
- **Quick Video Generation**: Ready-to-post videos in 2-3 minutes
- **Vertical Format**: 1080x1920 optimized for TikTok/Reels/Shorts

## 🛠️ Tech Stack

- **Frontend**: React + Vite
- **Backend**: Express.js + Node.js
- **Database**: MongoDB
- **AI Services**:
  - Gemini 2.0 Flash (Script Generation)
  - HeyGen (Video Generation)
  - Fish Audio (Voice Generation)
- **Authentication**: Whop OAuth

## 📋 Prerequisites

- Node.js 18+ 
- MongoDB (local or Atlas)
- API Keys for:
  - Whop API
  - Gemini API
  - HeyGen API
  - Fish Audio API

## 🚀 Installation

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd ugc-ad-generator
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Copy `.env.example` to `.env` and fill in your API keys:

```bash
# MongoDB
MONGODB_URI=mongodb://localhost:27017/ugc-ad-generator

# Whop API
WHOP_API_KEY=your_whop_api_key_here
WHOP_CLIENT_ID=your_whop_client_id
WHOP_CLIENT_SECRET=your_whop_client_secret
WHOP_REDIRECT_URI=http://localhost:3000/auth/callback

# Gemini API
GEMINI_API_KEY=your_gemini_api_key_here

# Fish Audio API
FISH_AUDIO_API_KEY=your_fish_audio_api_key_here

# HeyGen API
HEYGEN_API_KEY=your_heygen_api_key_here

# Server
PORT=3000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_here

# Frontend URL
FRONTEND_URL=http://localhost:5173
```

### 4. Seed the database with avatar templates

```bash
npm run seed
```

### 5. Start the development server

```bash
npm run dev
```

This will start:
- Backend server on http://localhost:3000
- Frontend on http://localhost:5173

## 📁 Project Structure

```
ugc-ad-generator/
├── server/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── services/        # External API integrations
│   ├── middleware/      # Auth middleware
│   ├── index.js         # Express server
│   └── seedAvatars.js   # Database seeding
├── src/
│   ├── components/      # React components
│   ├── pages/           # Page components
│   ├── services/        # API service
│   ├── App.jsx          # Main app component
│   └── main.jsx         # React entry point
├── package.json
└── README.md
```

## 🎯 User Flow

1. **Sign in with Whop** - OAuth authentication
2. **Detect Products** - Auto-fetch products from Whop API
3. **Generate Scripts** - AI creates 5 unique ad scripts per product
4. **Select Avatar** - Choose from 10 pre-made avatar templates
5. **Generate Video** - Video created in 2-3 minutes
6. **Download** - Get your 1080x1920 vertical video

## 🔌 API Endpoints

### Authentication
- `GET /api/auth/whop-url` - Get Whop OAuth URL
- `POST /api/auth/callback` - Handle OAuth callback
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout

### Products
- `POST /api/ugc/products/detect` - Detect products from Whop
- `GET /api/ugc/products` - Get all products
- `GET /api/ugc/products/:id` - Get single product

### Scripts
- `POST /api/ugc/scripts/generate` - Generate scripts for a product
- `GET /api/ugc/scripts/product/:productId` - Get scripts for a product
- `GET /api/ugc/scripts` - Get all scripts

### Avatars
- `GET /api/ugc/avatars` - Get all avatar templates
- `GET /api/ugc/avatars/:id` - Get single avatar

### Videos
- `POST /api/ugc/videos/generate` - Generate a video
- `GET /api/ugc/videos` - Get all videos
- `GET /api/ugc/videos/:id/status` - Get video status
- `GET /api/ugc/videos/:id/download` - Download video

## 🎨 Avatar Templates

10 pre-configured avatars for different niches:
1. Fitness Coach Mike
2. Business Coach Sarah
3. Tech Guru Alex
4. Lifestyle Influencer Emma
5. Finance Expert David
6. Wellness Coach Maya
7. Gaming Creator Jake
8. Beauty Expert Sophia
9. Marketing Pro Ryan
10. General Creator Jordan

## 📊 Database Schema

### Collections
- **Creators**: User accounts from Whop
- **Products**: Products fetched from Whop
- **Scripts**: AI-generated ad scripts
- **Videos**: Generated video records
- **AvatarTemplates**: Pre-made avatar configurations

## 🔧 Configuration

### Gemini Script Generation
- Model: `gemini-2.0-flash-exp`
- Free tier: 2M tokens/day
- Script length: 60-80 words
- Structure: Hook → Pain → Solution → Proof → CTA

### HeyGen Video Generation
- Format: 1080x1920 (9:16 aspect ratio)
- Background: Simple color
- Processing time: 2-3 minutes

### Fish Audio
- Voice styles: energetic, professional, calm, excited, friendly
- Output format: MP3

## 🚢 Production Deployment

1. Set up MongoDB Atlas or production database
2. Configure production environment variables
3. Build frontend: `npm run build`
4. Deploy to your hosting platform (Vercel, Heroku, Railway, etc.)
5. Set up Whop OAuth redirect URI for production

## 🐛 Troubleshooting

### Videos stuck in "processing"
- Check HeyGen API key validity
- Check HeyGen API rate limits
- Review server logs for errors

### Scripts not generating
- Verify Gemini API key
- Check Gemini API quota
- Review prompt format

### Products not detecting
- Verify Whop API credentials
- Ensure user has products in Whop
- Check Whop API permissions

## 📝 License

MIT License

## 🤝 Contributing

Contributions are welcome! Please open an issue or submit a pull request.

## 📧 Support

For support, please open an issue in the repository.

---

Built with ❤️ using React, Express, and AI

