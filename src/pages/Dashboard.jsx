import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import './Dashboard.css';

function Dashboard({ onNavigate }) {
  const [stats, setStats] = useState({
    products: 0,
    scripts: 0,
    videos: 0,
    completed: 0
  });
  const [loading, setLoading] = useState(true);
  const [recentVideos, setRecentVideos] = useState([]);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const [productsRes, videosRes] = await Promise.all([
        api.get('/ugc/products'),
        api.get('/ugc/videos')
      ]);

      const videos = videosRes.data.videos || [];
      const completed = videos.filter(v => v.status === 'completed').length;

      setStats({
        products: productsRes.data.products?.length || 0,
        scripts: 0, // Will be calculated if needed
        videos: videos.length,
        completed: completed
      });

      setRecentVideos(videos.slice(0, 5));
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Welcome to your UGC Ad Generator</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-content">
            <h3>{stats.products}</h3>
            <p>Products</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🎥</div>
          <div className="stat-content">
            <h3>{stats.videos}</h3>
            <p>Total Videos</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>{stats.completed}</h3>
            <p>Completed</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⚡</div>
          <div className="stat-content">
            <h3>{Math.round((stats.completed / stats.videos) * 100) || 0}%</h3>
            <p>Success Rate</p>
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="action-grid">
          <button className="action-card" onClick={() => onNavigate('products')}>
            <span className="action-icon">📦</span>
            <h3>Detect Products</h3>
            <p>Auto-fetch your products from Whop</p>
          </button>

          <button className="action-card" onClick={() => onNavigate('generate')}>
            <span className="action-icon">🎬</span>
            <h3>Generate Video</h3>
            <p>Create a new UGC ad video</p>
          </button>

          <button className="action-card" onClick={() => onNavigate('videos')}>
            <span className="action-icon">🎥</span>
            <h3>View Videos</h3>
            <p>See all your generated videos</p>
          </button>
        </div>
      </div>

      {recentVideos.length > 0 && (
        <div className="recent-section">
          <h2>Recent Videos</h2>
          <div className="video-list">
            {recentVideos.map(video => (
              <div key={video._id} className="video-item">
                <div className="video-info">
                  <h4>{video.productId?.name || 'Unknown Product'}</h4>
                  <p>{new Date(video.createdAt).toLocaleDateString()}</p>
                </div>
                <span className={`badge badge-${video.status === 'completed' ? 'success' : video.status === 'failed' ? 'danger' : 'warning'}`}>
                  {video.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;

