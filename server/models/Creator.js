import mongoose from 'mongoose';

const creatorSchema = new mongoose.Schema({
  whopUserId: {
    type: String,
    required: true,
    unique: true
  },
  email: {
    type: String,
    required: true
  },
  username: String,
  companyId: String,
  accessToken: String,
  refreshToken: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  lastLogin: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Creator', creatorSchema);

