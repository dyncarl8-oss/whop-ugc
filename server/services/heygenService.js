import axios from 'axios';
import fs from 'fs';
import path from 'path';

const HEYGEN_API = 'https://api.heygen.com';

export const heygenService = {
  // List available avatars
  async listAvatars() {
    try {
      const response = await axios.get(`${HEYGEN_API}/v2/avatars`, {
        headers: {
          'X-Api-Key': process.env.HEYGEN_API_KEY
        }
      });
      return response.data.data?.avatars || [];
    } catch (error) {
      console.error('Error listing avatars:', error.response?.data || error.message);
      throw error;
    }
  },

  // Generate video
  async generateVideo(avatarId, scriptText, voiceId = 'default_male_1') {
    try {
      const response = await axios.post(
        `${HEYGEN_API}/v2/video/generate`,
        {
          video_inputs: [{
            character: {
              type: 'avatar',
              avatar_id: avatarId,
              avatar_style: 'normal'
            },
            voice: {
              type: 'text',
              input_text: scriptText,
              voice_id: voiceId
            },
            background: {
              type: 'color',
              value: '#FFFFFF'
            }
          }],
          dimension: {
            width: 1080,
            height: 1920
          },
          aspect_ratio: '9:16',
          test: false
        },
        {
          headers: {
            'X-Api-Key': process.env.HEYGEN_API_KEY,
            'Content-Type': 'application/json'
          }
        }
      );

      return response.data.data?.video_id;
    } catch (error) {
      console.error('Error generating video:', error.response?.data || error.message);
      throw new Error('Failed to generate video: ' + (error.response?.data?.message || error.message));
    }
  },

  // Check video status
  async getVideoStatus(videoId) {
    try {
      const response = await axios.get(
        `${HEYGEN_API}/v1/video_status.get?video_id=${videoId}`,
        {
          headers: {
            'X-Api-Key': process.env.HEYGEN_API_KEY
          }
        }
      );

      return response.data.data;
    } catch (error) {
      console.error('Error checking video status:', error.response?.data || error.message);
      throw error;
    }
  },

  // Poll for video completion
  async pollVideoCompletion(videoId, maxAttempts = 120) {
    for (let i = 0; i < maxAttempts; i++) {
      const status = await this.getVideoStatus(videoId);
      
      console.log(`Video ${videoId} status: ${status.status}`);

      if (status.status === 'completed') {
        return status;
      } else if (status.status === 'failed') {
        throw new Error('Video generation failed');
      }

      // Wait 5 seconds before next check
      await new Promise(resolve => setTimeout(resolve, 5000));
    }

    throw new Error('Video generation timeout');
  },

  // Download video
  async downloadVideo(videoUrl, videoId) {
    try {
      const response = await axios.get(videoUrl, {
        responseType: 'arraybuffer'
      });

      const videoDir = path.join(process.cwd(), 'videos');
      if (!fs.existsSync(videoDir)) {
        fs.mkdirSync(videoDir, { recursive: true });
      }

      const filename = `video_${videoId}_${Date.now()}.mp4`;
      const filepath = path.join(videoDir, filename);
      
      fs.writeFileSync(filepath, response.data);

      return {
        filepath,
        filename,
        url: `/videos/${filename}`
      };
    } catch (error) {
      console.error('Error downloading video:', error);
      throw error;
    }
  }
};

