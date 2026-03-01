import React from 'react';

const SkeletonLoader = () => {
  return (
    <div className="stock-card">
      <div className="stock-header">
        <div className="skeleton skeleton-title"></div>
        <div className="skeleton skeleton-price"></div>
      </div>
      
      <div className="stock-stats">
        <div className="stat-box">
          <div className="skeleton skeleton-label"></div>
          <div className="skeleton skeleton-value"></div>
        </div>
        <div className="stat-box">
          <div className="skeleton skeleton-label"></div>
          <div className="skeleton skeleton-value"></div>
        </div>
      </div>
      
      <div className="skeleton skeleton-footer"></div>
    </div>
  );
};

export default SkeletonLoader;