# 🏗️ Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        USER BROWSER                          │
│                    (React Frontend)                          │
│                   http://localhost:5173                      │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        │ HTTP/REST API
                        │
┌───────────────────────▼─────────────────────────────────────┐
│                   EXPRESS.JS SERVER                          │
│                  http://localhost:3000                       │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              API ROUTES                              │  │
│  │  • /api/auth         - Authentication               │  │
│  │  • /api/ugc/products - Product management           │  │
│  │  • /api/ugc/scripts  - Script generation            │  │
│  │  • /api/ugc/avatars  - Avatar templates             │  │
│  │  • /api/ugc/videos   - Video generation             │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │             SERVICES LAYER                           │  │
│  │  • whopService    - Whop API integration            │  │
│  │  • geminiService  - Script generation               │  │
│  │  • fishAudioService - Voice generation              │  │
│  │  • heygenService  - Video generation                │  │
│  └──────────────────────────────────────────────────────┘  │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        │ Mongoose ODM
                        │
┌───────────────────────▼─────────────────────────────────────┐
│                      MONGODB                                 │
│                                                              │
│  Collections:                                               │
│  • creators - User accounts                                 │
│  • products - Whop products                                 │
│  • scripts - AI-generated scripts                           │
│  • videos - Video generation records                        │
│  • avatartemplates - Avatar configurations                  │
└─────────────────────────────────────────────────────────────┘

        │                    │                    │
        │                    │                    │
        ▼                    ▼                    ▼
┌─────────────┐    ┌──────────────┐    ┌──────────────┐
│  Whop API   │    │  Gemini API  │    │  HeyGen API  │
│  (OAuth &   │    │  (Scripts)   │    │  (Videos)    │
│  Products)  │    │   FREE       │    │  5 Free      │
└─────────────┘    └──────────────┘    └──────────────┘
```

## Data Flow

### 1. User Authentication Flow
```
User → Whop OAuth → Express Server → JWT Token → React App
```

### 2. Product Detection Flow
```
User Click → API Request → Whop API → Save to MongoDB → Return to Frontend
```

### 3. Script Generation Flow
```
User Select Product → API Request → Gemini API → Parse JSON → Save to MongoDB → Return Scripts
```

### 4. Video Generation Flow (Async)
```
User Submit → Create Video Record → Return Video ID
                      ↓
            Background Process:
            1. Generate Video (HeyGen API)
            2. Poll for Status
            3. Download Video
            4. Update Database
                      ↓
            Frontend Polls Status → Display Video
```

## Frontend Components

```
App.jsx
├── Login.jsx (Authentication)
├── Navbar.jsx (Navigation)
└── Pages:
    ├── Dashboard.jsx (Overview & Stats)
    ├── Products.jsx (Product Management)
    ├── Scripts.jsx (Script Review)
    ├── Generate.jsx (Video Generation Wizard)
    │   └── VideoProgress.jsx (Status Monitoring)
    └── Videos.jsx (Video Library)
```

## Backend Structure

```
server/
├── index.js (Express App Setup)
├── models/ (MongoDB Schemas)
│   ├── Creator.js
│   ├── Product.js
│   ├── Script.js
│   ├── Video.js
│   └── AvatarTemplate.js
├── routes/ (API Endpoints)
│   ├── auth.js
│   ├── products.js
│   ├── scripts.js
│   ├── avatars.js
│   └── videos.js
├── services/ (External API Integrations)
│   ├── whopService.js
│   ├── geminiService.js
│   ├── fishAudioService.js
│   └── heygenService.js
├── middleware/
│   └── auth.js (JWT Authentication)
└── seedAvatars.js (Database Seeding)
```

## API Integration Details

### Whop API
- **Purpose**: User authentication & product fetching
- **Endpoints Used**:
  - OAuth: `https://whop.com/oauth`
  - Token Exchange: `https://api.whop.com/oauth/token`
  - User Info: `https://api.whop.com/api/v5/me`
  - Products: `https://api.whop.com/api/v5/companies/{id}/products`

### Gemini API
- **Purpose**: AI script generation
- **Model**: `gemini-2.0-flash-exp`
- **Features**:
  - FREE tier (2M tokens/day)
  - JSON response format
  - 5 scripts per product
  - Different emotional angles

### HeyGen API
- **Purpose**: AI video generation
- **Features**:
  - 1080x1920 vertical format
  - Public avatars (free)
  - Text-to-speech
  - 2-3 minute processing time

### Fish Audio API
- **Purpose**: Voice generation (optional/future)
- **Features**:
  - Multiple voice styles
  - MP3 output
  - High quality TTS

## Security

### Authentication
- JWT tokens for session management
- HTTP-only cookies
- Whop OAuth 2.0

### API Keys
- Stored in environment variables
- Never exposed to frontend
- Server-side only

### Data Protection
- User data isolated by creatorId
- MongoDB queries filtered by user
- No cross-user data access

## Scalability Considerations

### Current Implementation
- Single server architecture
- Synchronous video polling
- Local file storage

### Future Improvements
1. **Background Jobs**: Use Bull/Redis for video processing queue
2. **Cloud Storage**: S3/CDN for video hosting
3. **Caching**: Redis for API response caching
4. **Webhooks**: HeyGen webhook instead of polling
5. **Load Balancing**: Multiple server instances
6. **Database**: MongoDB replica sets

## Performance

### Optimization Strategies
1. **Frontend**:
   - React component memoization
   - Lazy loading for routes
   - Image optimization
   - API request debouncing

2. **Backend**:
   - MongoDB indexing on creatorId, productId
   - Async video generation
   - API rate limiting
   - Response compression

3. **Database**:
   - Indexed queries
   - Lean queries for read operations
   - Connection pooling

## Error Handling

### Frontend
- Try-catch blocks on all API calls
- User-friendly error messages
- Loading states
- Retry mechanisms

### Backend
- Global error handler middleware
- Detailed logging
- API error responses
- Graceful degradation

## Monitoring & Logging

### Current
- Console logging for development
- Error tracking in API responses

### Recommended for Production
- Winston/Bunyan for structured logging
- Sentry for error tracking
- DataDog/New Relic for APM
- MongoDB Atlas monitoring

## Environment Configuration

### Development
- Local MongoDB
- Development API keys
- Hot reload enabled
- Verbose logging

### Production
- MongoDB Atlas
- Production API keys
- Build optimization
- Error-only logging
- HTTPS enabled
- CORS configured

---

This architecture is designed for:
- ✅ Rapid development
- ✅ Easy deployment
- ✅ Future scalability
- ✅ Maintainability

