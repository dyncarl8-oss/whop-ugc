import express from 'express';
import { authenticate } from '../middleware/auth.js';
import Script from '../models/Script.js';
import Product from '../models/Product.js';
import { geminiService } from '../services/geminiService.js';

const router = express.Router();

// Generate scripts for a product
router.post('/generate', authenticate, async (req, res) => {
  try {
    const { productId } = req.body;

    if (!productId) {
      return res.status(400).json({ error: 'Product ID required' });
    }

    // Verify product belongs to creator
    const product = await Product.findOne({
      _id: productId,
      creatorId: req.creator._id
    });

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Generate scripts using Gemini
    const scripts = await geminiService.generateScripts(product);

    // Save to database
    const scriptDoc = new Script({
      productId: product._id,
      creatorId: req.creator._id,
      scripts: scripts
    });

    await scriptDoc.save();

    res.json({
      success: true,
      scriptId: scriptDoc._id,
      scripts: scriptDoc.scripts
    });
  } catch (error) {
    console.error('Error generating scripts:', error);
    res.status(500).json({ error: 'Failed to generate scripts: ' + error.message });
  }
});

// Get scripts for a product
router.get('/product/:productId', authenticate, async (req, res) => {
  try {
    const scripts = await Script.findOne({
      productId: req.params.productId,
      creatorId: req.creator._id
    }).sort({ generatedAt: -1 });

    if (!scripts) {
      return res.status(404).json({ error: 'No scripts found for this product' });
    }

    res.json({ scripts });
  } catch (error) {
    console.error('Error fetching scripts:', error);
    res.status(500).json({ error: 'Failed to fetch scripts' });
  }
});

// Get all scripts for creator
router.get('/', authenticate, async (req, res) => {
  try {
    const scripts = await Script.find({ creatorId: req.creator._id })
      .populate('productId')
      .sort({ generatedAt: -1 });

    res.json({ scripts });
  } catch (error) {
    console.error('Error fetching scripts:', error);
    res.status(500).json({ error: 'Failed to fetch scripts' });
  }
});

export default router;

