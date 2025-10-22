import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import authRoutes from './routes/auth.js';
import productsRoutes from './routes/products.js';
import scriptsRoutes from './routes/scripts.js';
import avatarsRoutes from './routes/avatars.js';
import videosRoutes from './routes/videos.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
const allowedOrigins = [
  process.env.FRONTEND_URL,
  'http://localhost:5173',
  'http://localhost:3000',
  process.env.RENDER_EXTERNAL_URL
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (mobile apps, Postman, etc.)
    if (!origin) return callback(null, true);
    if (allowedOrigins.some(allowed => origin.includes(allowed) || allowed.includes(origin))) {
      callback(null, true);
    } else {
      callback(null, true); // Allow all in production for now
    }
  },
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());
app.use('/videos', express.static('videos'));

// Serve static frontend files in production
if (process.env.NODE_ENV === 'production') {
  const distPath = path.join(__dirname, '../dist');
  app.use(express.static(distPath));
  
  console.log('📂 Serving static files from:', distPath);
}

// Database connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ugc-ad-generator';

if (!MONGODB_URI || MONGODB_URI.includes('localhost')) {
  console.error('⚠️  WARNING: Using localhost MongoDB. For production, set MONGODB_URI to MongoDB Atlas.');
}

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ MongoDB connected to:', MONGODB_URI.includes('mongodb+srv') ? 'MongoDB Atlas' : 'Local MongoDB'))
  .catch(err => {
    console.error('❌ MongoDB connection error:', err.message);
    console.error('💡 TIP: For Render deployment, you need MongoDB Atlas. Get free tier at: https://www.mongodb.com/cloud/atlas');
    process.exit(1);
  });

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/ugc/products', productsRoutes);
app.use('/api/ugc/scripts', scriptsRoutes);
app.use('/api/ugc/avatars', avatarsRoutes);
app.use('/api/ugc/videos', videosRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'UGC Ad Generator API is running',
    environment: process.env.NODE_ENV || 'development',
    mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
});

// Catch-all route to serve frontend in production
if (process.env.NODE_ENV === 'production') {
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../dist/index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📦 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🌐 CORS enabled for: ${allowedOrigins.join(', ')}`);
});

