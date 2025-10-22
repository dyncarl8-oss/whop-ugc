import express from 'express';
import { authenticate } from '../middleware/auth.js';
import Product from '../models/Product.js';
import { whopService } from '../services/whopService.js';

const router = express.Router();

// Detect and fetch products from Whop
router.post('/detect', authenticate, async (req, res) => {
  try {
    const creator = req.creator;

    console.log('🔍 Detecting products for creator:', creator._id);
    console.log('📦 Company ID:', creator.companyId);

    if (!creator.companyId) {
      return res.status(400).json({ 
        error: 'No company ID found. Please make sure you own a company on Whop.',
        tip: 'You need to be a seller on Whop with at least one company to use this feature.'
      });
    }

    // Get products from Whop API
    console.log('🌐 Fetching products from Whop API...');
    const whopProducts = await whopService.getProducts(creator.companyId, creator.accessToken);

    console.log(`📊 Found ${whopProducts.length} products from Whop`);

    if (whopProducts.length === 0) {
      return res.json({
        success: true,
        products: [],
        count: 0,
        message: 'No products found in your Whop company. Create products on Whop first.'
      });
    }

    const savedProducts = [];

    for (const whopProduct of whopProducts) {
      console.log('💾 Processing product:', whopProduct.name);
      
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
        console.log('✅ Created new product:', product.name);
      } else {
        console.log('ℹ️  Product already exists:', product.name);
      }

      savedProducts.push(product);
    }

    res.json({
      success: true,
      products: savedProducts,
      count: savedProducts.length
    });
  } catch (error) {
    console.error('❌ Error detecting products:', error);
    console.error('Error details:', error.response?.data || error.message);
    res.status(500).json({ 
      error: 'Failed to detect products',
      details: error.response?.data?.message || error.message
    });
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

