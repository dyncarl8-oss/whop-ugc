import axios from 'axios';

const WHOP_API_BASE = 'https://api.whop.com/api/v5';

export const whopService = {
  // Get user info
  async getUserInfo(accessToken) {
    try {
      const response = await axios.get(`${WHOP_API_BASE}/me`, {
        headers: {
          'Authorization': `Bearer ${accessToken}`
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching user info:', error.response?.data || error.message);
      throw error;
    }
  },

  // Get creator's products
  async getProducts(companyId, accessToken) {
    try {
      const response = await axios.get(`${WHOP_API_BASE}/companies/${companyId}/products`, {
        headers: {
          'Authorization': `Bearer ${process.env.WHOP_API_KEY}`
        }
      });
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching products:', error.response?.data || error.message);
      throw error;
    }
  },

  // Exchange code for access token
  async exchangeCode(code) {
    try {
      const response = await axios.post('https://api.whop.com/oauth/token', {
        grant_type: 'authorization_code',
        code: code,
        client_id: process.env.WHOP_CLIENT_ID,
        client_secret: process.env.WHOP_CLIENT_SECRET,
        redirect_uri: process.env.WHOP_REDIRECT_URI
      });
      return response.data;
    } catch (error) {
      console.error('Error exchanging code:', error.response?.data || error.message);
      throw error;
    }
  }
};

