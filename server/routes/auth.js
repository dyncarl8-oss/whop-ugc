import express from 'express';
import jwt from 'jsonwebtoken';
import Creator from '../models/Creator.js';
import { whopService } from '../services/whopService.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Get Whop OAuth URL
router.get('/whop-url', (req, res) => {
  const authUrl = `https://whop.com/oauth?client_id=${process.env.WHOP_CLIENT_ID}&redirect_uri=${encodeURIComponent(process.env.WHOP_REDIRECT_URI)}`;
  res.json({ url: authUrl });
});

// Handle OAuth callback
router.post('/callback', async (req, res) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({ error: 'Authorization code required' });
    }

    // Exchange code for access token
    const tokenData = await whopService.exchangeCode(code);
    const { access_token, refresh_token } = tokenData;

    // Get user info
    const userInfo = await whopService.getUserInfo(access_token);

    console.log('📝 Whop user info:', JSON.stringify(userInfo, null, 2));

    // Find or create creator
    let creator = await Creator.findOne({ whopUserId: userInfo.id });

    if (!creator) {
      creator = new Creator({
        whopUserId: userInfo.id,
        email: userInfo.email,
        username: userInfo.username || userInfo.name,
        companyId: userInfo.company_id || userInfo.owned_companies?.[0]?.id,
        accessToken: access_token,
        refreshToken: refresh_token
      });
    } else {
      creator.accessToken = access_token;
      creator.refreshToken = refresh_token;
      creator.lastLogin = new Date();
      if (userInfo.company_id) creator.companyId = userInfo.company_id;
      if (!creator.companyId && userInfo.owned_companies?.[0]?.id) {
        creator.companyId = userInfo.owned_companies[0].id;
      }
    }

    await creator.save();
    
    console.log('✅ Creator saved with companyId:', creator.companyId);

    // Generate JWT
    const token = jwt.sign(
      { creatorId: creator._id },
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 30 * 24 * 60 * 60 * 1000 // 30 days
    });

    res.json({
      success: true,
      token,
      creator: {
        id: creator._id,
        email: creator.email,
        username: creator.username
      }
    });
  } catch (error) {
    console.error('Auth callback error:', error);
    res.status(500).json({ error: 'Authentication failed' });
  }
});

// Get current user
router.get('/me', authenticate, async (req, res) => {
  res.json({
    creator: {
      id: req.creator._id,
      email: req.creator.email,
      username: req.creator.username
    }
  });
});

// Logout
router.post('/logout', (req, res) => {
  res.clearCookie('token');
  res.json({ success: true });
});

export default router;

