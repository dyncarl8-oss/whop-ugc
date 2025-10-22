import express from 'express';
import { authenticate } from '../middleware/auth.js';
import Video from '../models/Video.js';
import AvatarTemplate from '../models/AvatarTemplate.js';
import Product from '../models/Product.js';
import { heygenService } from '../services/heygenService.js';

const router = express.Router();

// Generate video
router.post('/generate', authenticate, async (req, res) => {
  try {
    const { productId, scriptId, scriptText, avatarTemplateId } = req.body;

    if (!productId || !scriptText || !avatarTemplateId) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Verify product belongs to creator
    const product = await Product.findOne({
      _id: productId,
      creatorId: req.creator._id
    });

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Get avatar template
    const avatarTemplate = await AvatarTemplate.findById(avatarTemplateId);

    if (!avatarTemplate) {
      return res.status(404).json({ error: 'Avatar template not found' });
    }

    // Create video record
    const video = new Video({
      creatorId: req.creator._id,
      productId: productId,
      scriptId: scriptId,
      scriptText: scriptText,
      avatarTemplateId: avatarTemplateId,
      status: 'pending'
    });

    await video.save();

    // Start video generation asynchronously
    generateVideoAsync(video._id, avatarTemplate, scriptText);

    res.json({
      success: true,
      videoId: video._id,
      status: 'pending',
      message: 'Video generation started'
    });
  } catch (error) {
    console.error('Error starting video generation:', error);
    res.status(500).json({ error: 'Failed to start video generation' });
  }
});

// Async video generation function
async function generateVideoAsync(videoId, avatarTemplate, scriptText) {
  try {
    const video = await Video.findById(videoId);
    if (!video) return;

    video.status = 'processing';
    await video.save();

    // Generate video with HeyGen
    const heygenVideoId = await heygenService.generateVideo(
      avatarTemplate.heygenAvatarId,
      scriptText,
      avatarTemplate.heygenVoiceId || 'default_male_1'
    );

    video.heygenVideoId = heygenVideoId;
    await video.save();

    // Poll for completion
    const result = await heygenService.pollVideoCompletion(heygenVideoId);

    if (result.video_url) {
      // Download and save video
      const downloadedVideo = await heygenService.downloadVideo(result.video_url, heygenVideoId);

      video.videoUrl = result.video_url;
      video.localVideoPath = downloadedVideo.url;
      video.status = 'completed';
      video.completedAt = new Date();
    } else {
      throw new Error('No video URL returned');
    }

    await video.save();
  } catch (error) {
    console.error('Error in async video generation:', error);
    const video = await Video.findById(videoId);
    if (video) {
      video.status = 'failed';
      video.errorMessage = error.message;
      await video.save();
    }
  }
}

// Get all videos for creator
router.get('/', authenticate, async (req, res) => {
  try {
    const videos = await Video.find({ creatorId: req.creator._id })
      .populate('productId')
      .populate('avatarTemplateId')
      .sort({ createdAt: -1 });

    res.json({ videos });
  } catch (error) {
    console.error('Error fetching videos:', error);
    res.status(500).json({ error: 'Failed to fetch videos' });
  }
});

// Get video status
router.get('/:id/status', authenticate, async (req, res) => {
  try {
    const video = await Video.findOne({
      _id: req.params.id,
      creatorId: req.creator._id
    });

    if (!video) {
      return res.status(404).json({ error: 'Video not found' });
    }

    res.json({
      videoId: video._id,
      status: video.status,
      videoUrl: video.localVideoPath,
      errorMessage: video.errorMessage,
      completedAt: video.completedAt
    });
  } catch (error) {
    console.error('Error fetching video status:', error);
    res.status(500).json({ error: 'Failed to fetch video status' });
  }
});

// Download video
router.get('/:id/download', authenticate, async (req, res) => {
  try {
    const video = await Video.findOne({
      _id: req.params.id,
      creatorId: req.creator._id
    });

    if (!video) {
      return res.status(404).json({ error: 'Video not found' });
    }

    if (video.status !== 'completed') {
      return res.status(400).json({ error: 'Video is not ready for download' });
    }

    video.downloadCount += 1;
    await video.save();

    res.json({
      downloadUrl: video.localVideoPath || video.videoUrl
    });
  } catch (error) {
    console.error('Error downloading video:', error);
    res.status(500).json({ error: 'Failed to download video' });
  }
});

export default router;

