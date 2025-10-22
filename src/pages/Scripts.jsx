import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import './Scripts.css';

function Scripts({ onNavigate }) {
  const [scripts, setScripts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedScript, setSelectedScript] = useState(null);

  useEffect(() => {
    loadScripts();
  }, []);

  const loadScripts = async () => {
    try {
      const response = await api.get('/ugc/scripts');
      setScripts(response.data.scripts || []);
    } catch (error) {
      console.error('Error loading scripts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewScript = (script) => {
    setSelectedScript(script);
  };

  const closeModal = () => {
    setSelectedScript(null);
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="scripts-page">
      <div className="page-header">
        <div>
          <h1>Scripts</h1>
          <p>View and manage your generated ad scripts</p>
        </div>
      </div>

      {scripts.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">📝</span>
          <h2>No Scripts Yet</h2>
          <p>Generate scripts for your products to get started</p>
          <button className="btn btn-primary" onClick={() => onNavigate('products')}>
            Go to Products
          </button>
        </div>
      ) : (
        <div className="scripts-list">
          {scripts.map(scriptDoc => (
            <div key={scriptDoc._id} className="script-group">
              <div className="script-header">
                <h3>{scriptDoc.productId?.name || 'Unknown Product'}</h3>
                <span className="script-date">
                  {new Date(scriptDoc.generatedAt).toLocaleDateString()}
                </span>
              </div>
              <div className="script-items">
                {scriptDoc.scripts.map(script => (
                  <div key={script.id} className="script-card">
                    <div className="script-meta">
                      <span className={`badge badge-${script.emotion}`}>
                        {script.emotion}
                      </span>
                      <span className="word-count">{script.length_words} words</span>
                    </div>
                    <p className="script-hook">{script.hook}</p>
                    <p className="script-preview">
                      {script.body.substring(0, 100)}...
                    </p>
                    <button 
                      className="btn btn-outline"
                      onClick={() => handleViewScript({ ...script, productId: scriptDoc.productId })}
                    >
                      View Full Script
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedScript && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            <h2>Script Details</h2>
            <div className="modal-script">
              <div className="script-meta">
                <span className={`badge badge-${selectedScript.emotion}`}>
                  {selectedScript.emotion}
                </span>
                <span className="word-count">{selectedScript.length_words} words</span>
              </div>
              <div className="script-section">
                <h4>Hook</h4>
                <p>{selectedScript.hook}</p>
              </div>
              <div className="script-section">
                <h4>Full Script</h4>
                <p>{selectedScript.body}</p>
              </div>
              <div className="script-section">
                <h4>Call to Action</h4>
                <p>{selectedScript.cta}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Scripts;

