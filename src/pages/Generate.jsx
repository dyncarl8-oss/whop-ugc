import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import './Generate.css';

function Generate() {
  const [step, setStep] = useState(1);
  const [products, setProducts] = useState([]);
  const [scripts, setScripts] = useState([]);
  const [avatars, setAvatars] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedScript, setSelectedScript] = useState(null);
  const [selectedAvatar, setSelectedAvatar] = useState(null);
  const [generatingVideo, setGeneratingVideo] = useState(false);
  const [videoId, setVideoId] = useState(null);

  useEffect(() => {
    loadProducts();
    loadAvatars();
  }, []);

  const loadProducts = async () => {
    try {
      const response = await api.get('/ugc/products');
      setProducts(response.data.products || []);
    } catch (error) {
      console.error('Error loading products:', error);
    }
  };

  const loadAvatars = async () => {
    try {
      const response = await api.get('/ugc/avatars');
      setAvatars(response.data.avatars || []);
    } catch (error) {
      console.error('Error loading avatars:', error);
    }
  };

  const handleSelectProduct = async (product) => {
    setSelectedProduct(product);
    setLoading(true);
    setError('');
    
    try {
      // Try to load existing scripts
      const response = await api.get(`/ugc/scripts/product/${product._id}`);
      setScripts(response.data.scripts?.scripts || []);
      setStep(2);
    } catch (error) {
      // If no scripts exist, generate them
      if (error.response?.status === 404) {
        try {
          const genResponse = await api.post('/ugc/scripts/generate', { 
            productId: product._id 
          });
          setScripts(genResponse.data.scripts || []);
          setStep(2);
        } catch (genError) {
          setError('Failed to generate scripts. Please try again.');
        }
      } else {
        setError('Failed to load scripts');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSelectScript = (script) => {
    setSelectedScript(script);
    setStep(3);
  };

  const handleSelectAvatar = (avatar) => {
    setSelectedAvatar(avatar);
  };

  const handleGenerateVideo = async () => {
    if (!selectedProduct || !selectedScript || !selectedAvatar) {
      setError('Please complete all steps');
      return;
    }

    setGeneratingVideo(true);
    setError('');

    try {
      const response = await api.post('/ugc/videos/generate', {
        productId: selectedProduct._id,
        scriptText: selectedScript.body,
        avatarTemplateId: selectedAvatar._id
      });

      setVideoId(response.data.videoId);
      setStep(4);
    } catch (error) {
      setError(error.response?.data?.error || 'Failed to generate video');
      setGeneratingVideo(false);
    }
  };

  const resetForm = () => {
    setStep(1);
    setSelectedProduct(null);
    setSelectedScript(null);
    setSelectedAvatar(null);
    setVideoId(null);
    setGeneratingVideo(false);
    setError('');
  };

  return (
    <div className="generate-page">
      <div className="page-header">
        <h1>Generate Video</h1>
        <p>Create your UGC ad in 3 simple steps</p>
      </div>

      <div className="steps-indicator">
        <div className={`step ${step >= 1 ? 'active' : ''}`}>
          <span className="step-number">1</span>
          <span className="step-label">Select Product</span>
        </div>
        <div className={`step ${step >= 2 ? 'active' : ''}`}>
          <span className="step-number">2</span>
          <span className="step-label">Choose Script</span>
        </div>
        <div className={`step ${step >= 3 ? 'active' : ''}`}>
          <span className="step-number">3</span>
          <span className="step-label">Pick Avatar</span>
        </div>
        <div className={`step ${step >= 4 ? 'active' : ''}`}>
          <span className="step-number">4</span>
          <span className="step-label">Generate</span>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading...</p>
        </div>
      ) : (
        <>
          {step === 1 && (
            <div className="step-content">
              <h2>Step 1: Select a Product</h2>
              {products.length === 0 ? (
                <div className="alert alert-info">
                  No products found. Please add products first.
                </div>
              ) : (
                <div className="selection-grid">
                  {products.map(product => (
                    <div 
                      key={product._id}
                      className="selection-card"
                      onClick={() => handleSelectProduct(product)}
                    >
                      <h3>{product.name}</h3>
                      <p>{product.description?.substring(0, 100) || 'No description'}</p>
                      <span className="badge badge-info">{product.niche}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="step-content">
              <h2>Step 2: Choose a Script</h2>
              <p className="step-description">
                Product: <strong>{selectedProduct?.name}</strong>
              </p>
              <div className="selection-grid">
                {scripts.map(script => (
                  <div 
                    key={script.id}
                    className="selection-card script-card"
                    onClick={() => handleSelectScript(script)}
                  >
                    <span className={`badge badge-${script.emotion}`}>
                      {script.emotion}
                    </span>
                    <h4>{script.hook}</h4>
                    <p>{script.body.substring(0, 150)}...</p>
                    <span className="word-count">{script.length_words} words</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="step-content">
              <h2>Step 3: Pick an Avatar</h2>
              <p className="step-description">
                Script: <strong>{selectedScript?.emotion}</strong> - {selectedScript?.hook}
              </p>
              <div className="avatar-grid">
                {avatars.map(avatar => (
                  <div 
                    key={avatar._id}
                    className={`avatar-card ${selectedAvatar?._id === avatar._id ? 'selected' : ''}`}
                    onClick={() => handleSelectAvatar(avatar)}
                  >
                    <div className="avatar-preview">
                      <img src={avatar.previewUrl} alt={avatar.name} />
                    </div>
                    <h4>{avatar.name}</h4>
                    <p>{avatar.description}</p>
                    <span className="badge badge-info">{avatar.voiceStyle}</span>
                  </div>
                ))}
              </div>
              <div className="action-buttons">
                <button className="btn btn-outline" onClick={() => setStep(2)}>
                  Back
                </button>
                <button 
                  className="btn btn-primary"
                  onClick={handleGenerateVideo}
                  disabled={!selectedAvatar || generatingVideo}
                >
                  {generatingVideo ? 'Generating...' : '🎬 Generate Video'}
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <VideoProgress videoId={videoId} onReset={resetForm} />
          )}
        </>
      )}
    </div>
  );
}

function VideoProgress({ videoId, onReset }) {
  const [status, setStatus] = useState('pending');
  const [videoUrl, setVideoUrl] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (videoId) {
      checkStatus();
      const interval = setInterval(checkStatus, 5000);
      return () => clearInterval(interval);
    }
  }, [videoId]);

  const checkStatus = async () => {
    try {
      const response = await api.get(`/ugc/videos/${videoId}/status`);
      setStatus(response.data.status);
      
      if (response.data.status === 'completed') {
        setVideoUrl(response.data.videoUrl);
      } else if (response.data.status === 'failed') {
        setError(response.data.errorMessage || 'Video generation failed');
      }
    } catch (error) {
      console.error('Error checking status:', error);
    }
  };

  const handleDownload = async () => {
    try {
      const response = await api.get(`/ugc/videos/${videoId}/download`);
      window.open(response.data.downloadUrl, '_blank');
    } catch (error) {
      console.error('Error downloading video:', error);
    }
  };

  return (
    <div className="video-progress">
      <h2>Video Generation</h2>
      
      {status === 'pending' || status === 'processing' ? (
        <div className="progress-content">
          <div className="spinner"></div>
          <h3>Generating your video...</h3>
          <p>This usually takes 2-3 minutes. Please wait.</p>
          <span className="badge badge-warning">{status}</span>
        </div>
      ) : status === 'completed' ? (
        <div className="success-content">
          <span className="success-icon">✅</span>
          <h3>Video Ready!</h3>
          <p>Your UGC ad video has been generated successfully.</p>
          {videoUrl && (
            <video controls className="video-preview">
              <source src={videoUrl} type="video/mp4" />
            </video>
          )}
          <div className="action-buttons">
            <button className="btn btn-success" onClick={handleDownload}>
              📥 Download Video
            </button>
            <button className="btn btn-primary" onClick={onReset}>
              🎬 Create Another
            </button>
          </div>
        </div>
      ) : (
        <div className="error-content">
          <span className="error-icon">❌</span>
          <h3>Generation Failed</h3>
          <p>{error}</p>
          <button className="btn btn-primary" onClick={onReset}>
            Try Again
          </button>
        </div>
      )}
    </div>
  );
}

export default Generate;

