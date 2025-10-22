import express from 'express';
import { authenticate } from '../middleware/auth.js';
import Product from '../models/Product.js';
import { whopService } from '../services/whopService.js';

const router = express.Router();

// Detect and fetch products from Whop
router.post('/detect', authenticate, async (req, res) => {
  try {
    const creator = req.creator;

    // Get products from Whop API
    const whopProducts = await whopService.getProducts(creator.companyId, creator.accessToken);

    const savedProducts = [];

    for (const whopProduct of whopProducts) {
      // Check if product already exists
      let product = await Product.findOne({
        creatorId: creator._id,
        whopProductId: whopProduct.id
      });

      if (!product) {
        // Create new product
        product = new Product({
          creatorId: creator._id,
          whopProductId: whopProduct.id,
          name: whopProduct.name,
          description: whopProduct.description,
          price: whopProduct.price / 100, // Convert cents to dollars
          niche: whopProduct.category || 'General',
          imageUrl: whopProduct.image_url
        });
        await product.save();
      }

      savedProducts.push(product);
    }

    res.json({
      success: true,
      products: savedProducts,
      count: savedProducts.length
    });
  } catch (error) {
    console.error('Error detecting products:', error);
    res.status(500).json({ error: 'Failed to detect products' });
  }
});

// Get all products for creator
router.get('/', authenticate, async (req, res) => {
  try {
    const products = await Product.find({ creatorId: req.creator._id }).sort({ createdAt: -1 });
    res.json({ products });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Get single product
router.get('/:id', authenticate, async (req, res) => {
  try {
    const product = await Product.findOne({
      _id: req.params.id,
      creatorId: req.creator._id
    });

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({ product });
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

export default router;

