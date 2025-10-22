import mongoose from 'mongoose';
import dotenv from 'dotenv';
import AvatarTemplate from './models/AvatarTemplate.js';

dotenv.config();

const avatarTemplates = [
  {
    name: 'Fitness Coach Mike',
    heygenAvatarId: 'josh_lite3_20230714',
    heygenVoiceId: 'default_male_energetic',
    description: 'Energetic male fitness coach, perfect for health and fitness products',
    bestForNiches: ['fitness', 'health', 'wellness', 'sports', 'nutrition'],
    previewUrl: 'https://placehold.co/400x600/4CAF50/white?text=Fitness+Coach',
    voiceStyle: 'energetic',
    demographics: {
      age: '25-35',
      gender: 'male',
      ethnicity: 'diverse'
    }
  },
  {
    name: 'Business Coach Sarah',
    heygenAvatarId: 'anna_costume1_cameraA_20220818',
    heygenVoiceId: 'default_female_professional',
    description: 'Professional female business coach, ideal for business and entrepreneurship',
    bestForNiches: ['business', 'entrepreneurship', 'coaching', 'productivity', 'finance'],
    previewUrl: 'https://placehold.co/400x600/2196F3/white?text=Business+Coach',
    voiceStyle: 'professional',
    demographics: {
      age: '30-40',
      gender: 'female',
      ethnicity: 'diverse'
    }
  },
  {
    name: 'Tech Guru Alex',
    heygenAvatarId: 'wayne_20240711',
    heygenVoiceId: 'default_male_friendly',
    description: 'Friendly tech expert, great for software and technology products',
    bestForNiches: ['technology', 'software', 'coding', 'apps', 'saas'],
    previewUrl: 'https://placehold.co/400x600/9C27B0/white?text=Tech+Guru',
    voiceStyle: 'friendly',
    demographics: {
      age: '25-30',
      gender: 'male',
      ethnicity: 'diverse'
    }
  },
  {
    name: 'Lifestyle Influencer Emma',
    heygenAvatarId: 'lisa_costume1_cameraA_20220818',
    heygenVoiceId: 'default_female_excited',
    description: 'Excited lifestyle influencer, perfect for lifestyle and beauty products',
    bestForNiches: ['lifestyle', 'beauty', 'fashion', 'travel', 'vlog'],
    previewUrl: 'https://placehold.co/400x600/E91E63/white?text=Lifestyle+Influencer',
    voiceStyle: 'excited',
    demographics: {
      age: '20-30',
      gender: 'female',
      ethnicity: 'diverse'
    }
  },
  {
    name: 'Finance Expert David',
    heygenAvatarId: 'josh_lite3_20230714',
    heygenVoiceId: 'default_male_professional',
    description: 'Professional finance expert, ideal for finance and investment products',
    bestForNiches: ['finance', 'investing', 'trading', 'money', 'crypto'],
    previewUrl: 'https://placehold.co/400x600/FF9800/white?text=Finance+Expert',
    voiceStyle: 'professional',
    demographics: {
      age: '35-45',
      gender: 'male',
      ethnicity: 'diverse'
    }
  },
  {
    name: 'Wellness Coach Maya',
    heygenAvatarId: 'anna_costume1_cameraA_20220818',
    heygenVoiceId: 'default_female_calm',
    description: 'Calm wellness coach, perfect for health and mindfulness products',
    bestForNiches: ['wellness', 'meditation', 'yoga', 'mindfulness', 'mental health'],
    previewUrl: 'https://placehold.co/400x600/00BCD4/white?text=Wellness+Coach',
    voiceStyle: 'calm',
    demographics: {
      age: '25-35',
      gender: 'female',
      ethnicity: 'diverse'
    }
  },
  {
    name: 'Gaming Creator Jake',
    heygenAvatarId: 'wayne_20240711',
    heygenVoiceId: 'default_male_excited',
    description: 'Excited gaming creator, great for gaming and entertainment products',
    bestForNiches: ['gaming', 'esports', 'streaming', 'entertainment'],
    previewUrl: 'https://placehold.co/400x600/F44336/white?text=Gaming+Creator',
    voiceStyle: 'excited',
    demographics: {
      age: '18-25',
      gender: 'male',
      ethnicity: 'diverse'
    }
  },
  {
    name: 'Beauty Expert Sophia',
    heygenAvatarId: 'lisa_costume1_cameraA_20220818',
    heygenVoiceId: 'default_female_friendly',
    description: 'Friendly beauty expert, ideal for beauty and skincare products',
    bestForNiches: ['beauty', 'skincare', 'makeup', 'cosmetics'],
    previewUrl: 'https://placehold.co/400x600/FF5722/white?text=Beauty+Expert',
    voiceStyle: 'friendly',
    demographics: {
      age: '25-30',
      gender: 'female',
      ethnicity: 'diverse'
    }
  },
  {
    name: 'Marketing Pro Ryan',
    heygenAvatarId: 'josh_lite3_20230714',
    heygenVoiceId: 'default_male_professional',
    description: 'Professional marketing expert, perfect for marketing and business products',
    bestForNiches: ['marketing', 'advertising', 'social media', 'growth'],
    previewUrl: 'https://placehold.co/400x600/3F51B5/white?text=Marketing+Pro',
    voiceStyle: 'professional',
    demographics: {
      age: '30-40',
      gender: 'male',
      ethnicity: 'diverse'
    }
  },
  {
    name: 'General Creator Jordan',
    heygenAvatarId: 'wayne_20240711',
    heygenVoiceId: 'default_friendly',
    description: 'Versatile general creator, works for any niche',
    bestForNiches: ['general', 'education', 'courses', 'tutorials', 'content'],
    previewUrl: 'https://placehold.co/400x600/607D8B/white?text=General+Creator',
    voiceStyle: 'friendly',
    demographics: {
      age: '25-35',
      gender: 'neutral',
      ethnicity: 'diverse'
    }
  }
];

async function seedAvatars() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing avatars
    await AvatarTemplate.deleteMany({});
    console.log('🗑️  Cleared existing avatar templates');

    // Insert new avatars
    await AvatarTemplate.insertMany(avatarTemplates);
    console.log(`✅ Seeded ${avatarTemplates.length} avatar templates`);

    await mongoose.connection.close();
    console.log('✅ Database connection closed');
  } catch (error) {
    console.error('❌ Error seeding avatars:', error);
    process.exit(1);
  }
}

seedAvatars();

