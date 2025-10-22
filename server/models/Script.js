import mongoose from 'mongoose';

const scriptItemSchema = new mongoose.Schema({
  id: Number,
  hook: String,
  body: {
    type: String,
    required: true
  },
  cta: String,
  emotion: {
    type: String,
    enum: ['excited', 'skeptical', 'relieved', 'urgent', 'curious']
  },
  length_words: Number
});

const scriptSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  creatorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Creator',
    required: true
  },
  scripts: [scriptItemSchema],
  generatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Script', scriptSchema);

