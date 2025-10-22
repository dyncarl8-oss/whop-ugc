import jwt from 'jsonwebtoken';
import Creator from '../models/Creator.js';

export const authenticate = async (req, res, next) => {
  try {
    const token = req.cookies.token || req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const creator = await Creator.findById(decoded.creatorId);

    if (!creator) {
      return res.status(401).json({ error: 'Creator not found' });
    }

    req.creator = creator;
    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    res.status(401).json({ error: 'Invalid or expired token' });
  }
};

