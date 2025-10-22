import React, { useState } from 'react';
import { api } from '../services/api';
import './Login.css';

function Login({ onLogin }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleWhopLogin = async () => {
    try {
      setLoading(true);
      setError('');
      
      const response = await api.get('/auth/whop-url');
      window.location.href = response.data.url;
    } catch (err) {
      setError('Failed to connect to Whop');
      setLoading(false);
    }
  };

  // Check for OAuth callback
  React.useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');

    if (code) {
      handleCallback(code);
    }
  }, []);

  const handleCallback = async (code) => {
    try {
      setLoading(true);
      const response = await api.post('/auth/callback', { code });
      
      if (response.data.success) {
        onLogin(response.data.token, response.data.creator);
      }
    } catch (err) {
      setError('Authentication failed. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>🎬 UGC Ad Generator</h1>
          <p>Create AI-powered video ads in minutes</p>
        </div>

        {error && (
          <div className="alert alert-error">{error}</div>
        )}

        <div className="login-content">
          <div className="features">
            <div className="feature">
              <span className="feature-icon">🤖</span>
              <div>
                <h3>AI-Generated Scripts</h3>
                <p>5 unique ad scripts per product</p>
              </div>
            </div>
            <div className="feature">
              <span className="feature-icon">🎭</span>
              <div>
                <h3>10 Avatar Templates</h3>
                <p>Professional AI avatars for any niche</p>
              </div>
            </div>
            <div className="feature">
              <span className="feature-icon">⚡</span>
              <div>
                <h3>Quick Generation</h3>
                <p>Ready-to-post videos in 5 minutes</p>
              </div>
            </div>
          </div>

          <button 
            className="btn btn-primary btn-large"
            onClick={handleWhopLogin}
            disabled={loading}
          >
            {loading ? 'Connecting...' : 'Sign in with Whop'}
          </button>

          <p className="login-footer">
            Sign in to auto-detect your products and start creating videos
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;

