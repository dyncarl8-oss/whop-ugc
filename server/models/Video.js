import mongoose from 'mongoose';

const videoSchema = new mongoose.Schema({
  creatorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Creator',
    required: true
  },
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  scriptId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Script'
  },
  scriptText: {
    type: String,
    required: true
  },
  avatarTemplateId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'AvatarTemplate',
    required: true
  },
  videoUrl: String,
  localVideoPath: String,
  audioUrl: String,
  status: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed'],
    default: 'pending'
  },
  heygenVideoId: String,
  errorMessage: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  completedAt: Date,
  downloadCount: {
    type: Number,
    default: 0
  }
});

export default mongoose.model('Video', videoSchema);

