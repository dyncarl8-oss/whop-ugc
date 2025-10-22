import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import './Videos.css';

function Videos() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadVideos();
    const interval = setInterval(loadVideos, 10000); // Refresh every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const loadVideos = async () => {
    try {
      const response = await api.get('/ugc/videos');
      setVideos(response.data.videos || []);
    } catch (error) {
      console.error('Error loading videos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (videoId) => {
    try {
      const response = await api.get(`/ugc/videos/${videoId}/download`);
      window.open(response.data.downloadUrl, '_blank');
    } catch (error) {
      console.error('Error downloading video:', error);
      alert('Failed to download video');
    }
  };

  const filteredVideos = videos.filter(video => {
    if (filter === 'all') return true;
    return video.status === filter;
  });

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="videos-page">
      <div className="page-header">
        <div>
          <h1>Videos</h1>
          <p>View and download your generated videos</p>
        </div>
        <div className="filter-buttons">
          <button 
            className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setFilter('all')}
          >
            All ({videos.length})
          </button>
          <button 
            className={`btn ${filter === 'completed' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setFilter('completed')}
          >
            Completed ({videos.filter(v => v.status === 'completed').length})
          </button>
          <button 
            className={`btn ${filter === 'processing' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setFilter('processing')}
          >
            Processing ({videos.filter(v => v.status === 'processing').length})
          </button>
        </div>
      </div>

      {filteredVideos.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">🎥</span>
          <h2>No Videos Yet</h2>
          <p>Generate your first UGC ad video to get started</p>
        </div>
      ) : (
        <div className="videos-grid">
          {filteredVideos.map(video => (
            <div key={video._id} className="video-card">
              <div className="video-thumbnail">
                {video.status === 'completed' && video.localVideoPath ? (
                  <video>
                    <source src={video.localVideoPath} type="video/mp4" />
                  </video>
                ) : (
                  <div className="video-placeholder">
                    {video.status === 'processing' ? '⏳' : video.status === 'failed' ? '❌' : '🎬'}
                  </div>
                )}
              </div>

              <div className="video-info">
                <h3>{video.productId?.name || 'Unknown Product'}</h3>
                <p className="video-script">
                  {video.scriptText.substring(0, 100)}...
                </p>
                
                <div className="video-meta">
                  <div>
                    <span className="meta-label">Avatar:</span>
                    <span className="meta-value">{video.avatarTemplateId?.name || 'N/A'}</span>
                  </div>
                  <div>
                    <span className="meta-label">Created:</span>
                    <span className="meta-value">
                      {new Date(video.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="video-footer">
                  <span className={`badge badge-${
                    video.status === 'completed' ? 'success' : 
                    video.status === 'failed' ? 'danger' : 'warning'
                  }`}>
                    {video.status}
                  </span>
                  
                  {video.status === 'completed' && (
                    <button 
                      className="btn btn-success btn-small"
                      onClick={() => handleDownload(video._id)}
                    >
                      📥 Download
                    </button>
                  )}
                  
                  {video.status === 'processing' && (
                    <div className="mini-spinner"></div>
                  )}
                </div>

                {video.errorMessage && (
                  <div className="error-message">
                    {video.errorMessage}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Videos;

