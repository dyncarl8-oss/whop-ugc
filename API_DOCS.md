# 📡 API Documentation

Complete API reference for the UGC Ad Generator.

## Base URL

```
Development: http://localhost:3000/api
Production: https://your-domain.com/api
```

## Authentication

All API endpoints (except `/auth/whop-url` and `/auth/callback`) require authentication.

### Headers
```
Authorization: Bearer <jwt_token>
```

Or authentication via HTTP-only cookie.

---

## Authentication Endpoints

### Get Whop OAuth URL

Get the URL to redirect users for Whop authentication.

**Endpoint:** `GET /auth/whop-url`

**Response:**
```json
{
  "url": "https://whop.com/oauth?client_id=..."
}
```

---

### Handle OAuth Callback

Exchange authorization code for access token and create user session.

**Endpoint:** `POST /auth/callback`

**Body:**
```json
{
  "code": "authorization_code_from_whop"
}
```

**Response:**
```json
{
  "success": true,
  "token": "jwt_token_here",
  "creator": {
    "id": "creator_id",
    "email": "user@example.com",
    "username": "username"
  }
}
```

---

### Get Current User

Get authenticated user information.

**Endpoint:** `GET /auth/me`

**Headers:** Requires authentication

**Response:**
```json
{
  "creator": {
    "id": "creator_id",
    "email": "user@example.com",
    "username": "username"
  }
}
```

---

### Logout

Clear authentication session.

**Endpoint:** `POST /auth/logout`

**Headers:** Requires authentication

**Response:**
```json
{
  "success": true
}
```

---

## Product Endpoints

### Detect Products

Fetch and save products from Whop API.

**Endpoint:** `POST /ugc/products/detect`

**Headers:** Requires authentication

**Response:**
```json
{
  "success": true,
  "products": [
    {
      "_id": "product_id",
      "whopProductId": "whop_product_id",
      "name": "Product Name",
      "description": "Product description",
      "price": 99.99,
      "niche": "fitness",
      "imageUrl": "https://...",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "count": 5
}
```

---

### Get All Products

Get all products for authenticated creator.

**Endpoint:** `GET /ugc/products`

**Headers:** Requires authentication

**Response:**
```json
{
  "products": [
    {
      "_id": "product_id",
      "name": "Product Name",
      "description": "Product description",
      "price": 99.99,
      "niche": "fitness",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### Get Single Product

Get details of a specific product.

**Endpoint:** `GET /ugc/products/:id`

**Headers:** Requires authentication

**Response:**
```json
{
  "product": {
    "_id": "product_id",
    "name": "Product Name",
    "description": "Product description",
    "price": 99.99,
    "niche": "fitness"
  }
}
```

---

## Script Endpoints

### Generate Scripts

Generate AI scripts for a product using Gemini.

**Endpoint:** `POST /ugc/scripts/generate`

**Headers:** Requires authentication

**Body:**
```json
{
  "productId": "product_id"
}
```

**Response:**
```json
{
  "success": true,
  "scriptId": "script_doc_id",
  "scripts": [
    {
      "id": 1,
      "hook": "First 3 seconds hook",
      "body": "Full 60-80 word script...",
      "cta": "Call to action",
      "emotion": "excited",
      "length_words": 75
    },
    {
      "id": 2,
      "hook": "Different hook",
      "body": "Different script...",
      "cta": "Different CTA",
      "emotion": "skeptical",
      "length_words": 68
    }
    // ... 3 more scripts
  ]
}
```

---

### Get Scripts for Product

Get generated scripts for a specific product.

**Endpoint:** `GET /ugc/scripts/product/:productId`

**Headers:** Requires authentication

**Response:**
```json
{
  "scripts": {
    "_id": "script_doc_id",
    "productId": "product_id",
    "scripts": [
      {
        "id": 1,
        "hook": "Hook text",
        "body": "Full script",
        "cta": "CTA",
        "emotion": "excited",
        "length_words": 75
      }
    ],
    "generatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

### Get All Scripts

Get all scripts for authenticated creator.

**Endpoint:** `GET /ugc/scripts`

**Headers:** Requires authentication

**Response:**
```json
{
  "scripts": [
    {
      "_id": "script_doc_id",
      "productId": {
        "_id": "product_id",
        "name": "Product Name"
      },
      "scripts": [...],
      "generatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

## Avatar Endpoints

### Get All Avatar Templates

Get all available avatar templates.

**Endpoint:** `GET /ugc/avatars`

**Headers:** Requires authentication

**Response:**
```json
{
  "avatars": [
    {
      "_id": "avatar_id",
      "name": "Fitness Coach Mike",
      "heygenAvatarId": "josh_lite3_20230714",
      "heygenVoiceId": "default_male_energetic",
      "description": "Energetic male fitness coach",
      "bestForNiches": ["fitness", "health", "wellness"],
      "previewUrl": "https://...",
      "voiceStyle": "energetic",
      "demographics": {
        "age": "25-35",
        "gender": "male",
        "ethnicity": "diverse"
      }
    }
  ]
}
```

---

### Get Single Avatar Template

Get details of a specific avatar template.

**Endpoint:** `GET /ugc/avatars/:id`

**Headers:** Requires authentication

**Response:**
```json
{
  "avatar": {
    "_id": "avatar_id",
    "name": "Fitness Coach Mike",
    "description": "Energetic male fitness coach",
    "voiceStyle": "energetic",
    "bestForNiches": ["fitness", "health"]
  }
}
```

---

## Video Endpoints

### Generate Video

Start video generation process.

**Endpoint:** `POST /ugc/videos/generate`

**Headers:** Requires authentication

**Body:**
```json
{
  "productId": "product_id",
  "scriptId": "script_id",
  "scriptText": "Full script text to convert to video",
  "avatarTemplateId": "avatar_id"
}
```

**Response:**
```json
{
  "success": true,
  "videoId": "video_id",
  "status": "pending",
  "message": "Video generation started"
}
```

**Note:** Video generation is asynchronous. Use the status endpoint to check progress.

---

### Get All Videos

Get all videos for authenticated creator.

**Endpoint:** `GET /ugc/videos`

**Headers:** Requires authentication

**Response:**
```json
{
  "videos": [
    {
      "_id": "video_id",
      "productId": {
        "_id": "product_id",
        "name": "Product Name"
      },
      "avatarTemplateId": {
        "_id": "avatar_id",
        "name": "Fitness Coach Mike"
      },
      "scriptText": "Script text...",
      "status": "completed",
      "videoUrl": "https://...",
      "localVideoPath": "/videos/video_xxx.mp4",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "completedAt": "2024-01-01T00:03:00.000Z",
      "downloadCount": 5
    }
  ]
}
```

---

### Get Video Status

Check the status of video generation.

**Endpoint:** `GET /ugc/videos/:id/status`

**Headers:** Requires authentication

**Response:**

**Status: Pending/Processing**
```json
{
  "videoId": "video_id",
  "status": "processing",
  "videoUrl": null,
  "errorMessage": null,
  "completedAt": null
}
```

**Status: Completed**
```json
{
  "videoId": "video_id",
  "status": "completed",
  "videoUrl": "/videos/video_xxx.mp4",
  "errorMessage": null,
  "completedAt": "2024-01-01T00:03:00.000Z"
}
```

**Status: Failed**
```json
{
  "videoId": "video_id",
  "status": "failed",
  "videoUrl": null,
  "errorMessage": "Video generation failed: ...",
  "completedAt": null
}
```

---

### Download Video

Get download URL for completed video.

**Endpoint:** `GET /ugc/videos/:id/download`

**Headers:** Requires authentication

**Response:**
```json
{
  "downloadUrl": "/videos/video_xxx.mp4"
}
```

**Error Response (if not completed):**
```json
{
  "error": "Video is not ready for download"
}
```

---

## Error Responses

All endpoints may return error responses in this format:

### 400 Bad Request
```json
{
  "error": "Missing required fields"
}
```

### 401 Unauthorized
```json
{
  "error": "Authentication required"
}
```

### 404 Not Found
```json
{
  "error": "Product not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Failed to generate scripts: ..."
}
```

---

## Rate Limits

### API Rate Limits
- No hard limits implemented currently
- Recommended: 100 requests/minute per user

### External API Limits
- **Gemini**: 2M tokens/day (FREE tier)
- **HeyGen**: 5 free videos, then paid
- **Whop**: Standard OAuth rate limits

---

## Video Generation Flow

1. **Submit Request** → `POST /ugc/videos/generate`
   - Returns `videoId` with status "pending"

2. **Poll Status** → `GET /ugc/videos/:id/status`
   - Poll every 5 seconds
   - Status progresses: pending → processing → completed

3. **Download** → `GET /ugc/videos/:id/download`
   - Only available when status is "completed"

---

## Example Usage

### JavaScript (Axios)

```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  headers: {
    'Authorization': `Bearer ${token}`
  }
});

// Detect products
const products = await api.post('/ugc/products/detect');

// Generate scripts
const scripts = await api.post('/ugc/scripts/generate', {
  productId: 'product_id_here'
});

// Generate video
const video = await api.post('/ugc/videos/generate', {
  productId: 'product_id',
  scriptText: 'Script text here',
  avatarTemplateId: 'avatar_id'
});

// Poll for completion
const checkStatus = async (videoId) => {
  const status = await api.get(`/ugc/videos/${videoId}/status`);
  if (status.data.status === 'completed') {
    return status.data.videoUrl;
  }
  // Continue polling...
};
```

---

## Webhooks (Future)

Currently not implemented, but planned for production:

- `video.completed` - Fired when video generation completes
- `video.failed` - Fired when video generation fails

---

## Support

For API issues:
1. Check server logs
2. Verify API keys in `.env`
3. Review this documentation
4. Open an issue in the repository

