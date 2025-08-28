import React from 'react';
import './Loading.css';

const Loading = () => (
  <div className="loading-overlay">
    <div className="loading-content">
      <img 
        src="/loading.gif" 
        alt="Loading..." 
        className="loading-gif"
      />
    </div>
  </div>
);

export default Loading;