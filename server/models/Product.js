import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  creatorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Creator',
    required: true
  },
  whopProductId: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  description: String,
  price: Number,
  niche: String,
  imageUrl: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

productSchema.index({ creatorId: 1, whopProductId: 1 }, { unique: true });

export default mongoose.model('Product', productSchema);

