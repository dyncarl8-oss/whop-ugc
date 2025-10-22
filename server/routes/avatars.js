import express from 'express';
import { authenticate } from '../middleware/auth.js';
import AvatarTemplate from '../models/AvatarTemplate.js';

const router = express.Router();

// Get all avatar templates
router.get('/', authenticate, async (req, res) => {
  try {
    const avatars = await AvatarTemplate.find({ active: true });
    res.json({ avatars });
  } catch (error) {
    console.error('Error fetching avatars:', error);
    res.status(500).json({ error: 'Failed to fetch avatar templates' });
  }
});

// Get single avatar template
router.get('/:id', authenticate, async (req, res) => {
  try {
    const avatar = await AvatarTemplate.findById(req.params.id);

    if (!avatar) {
      return res.status(404).json({ error: 'Avatar template not found' });
    }

    res.json({ avatar });
  } catch (error) {
    console.error('Error fetching avatar:', error);
    res.status(500).json({ error: 'Failed to fetch avatar template' });
  }
});

export default router;

