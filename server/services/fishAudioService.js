import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs';
import path from 'path';

const FISH_AUDIO_API = 'https://api.fish.audio/v1';

export const fishAudioService = {
  async generateVoice(text, voiceStyle = 'professional') {
    try {
      // Voice ID mapping based on style
      const voiceMap = {
        energetic: 'default_energetic',
        professional: 'default_professional',
        calm: 'default_calm',
        excited: 'default_excited',
        friendly: 'default_friendly'
      };

      const response = await axios.post(
        `${FISH_AUDIO_API}/tts`,
        {
          text: text,
          voice_id: voiceMap[voiceStyle] || 'default_professional',
          format: 'mp3'
        },
        {
          headers: {
            'Authorization': `Bearer ${process.env.FISH_AUDIO_API_KEY}`,
            'Content-Type': 'application/json'
          },
          responseType: 'arraybuffer'
        }
      );

      // Save audio file temporarily
      const audioDir = path.join(process.cwd(), 'uploads', 'audio');
      if (!fs.existsSync(audioDir)) {
        fs.mkdirSync(audioDir, { recursive: true });
      }

      const filename = `audio_${Date.now()}.mp3`;
      const filepath = path.join(audioDir, filename);
      
      fs.writeFileSync(filepath, response.data);

      return {
        filepath,
        filename,
        url: `/uploads/audio/${filename}`
      };
    } catch (error) {
      console.error('Error generating voice:', error.response?.data || error.message);
      throw new Error('Failed to generate voice');
    }
  }
};

