import mongoose from 'mongoose';

const avatarTemplateSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  heygenAvatarId: {
    type: String,
    required: true
  },
  heygenVoiceId: String,
  description: String,
  bestForNiches: [String],
  previewUrl: String,
  voiceStyle: {
    type: String,
    enum: ['energetic', 'professional', 'calm', 'excited', 'friendly']
  },
  demographics: {
    age: String,
    gender: String,
    ethnicity: String
  },
  active: {
    type: Boolean,
    default: true
  }
});

export default mongoose.model('AvatarTemplate', avatarTemplateSchema);

