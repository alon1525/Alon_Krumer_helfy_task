import React from 'react';

const ProgressBar = ({ completedCount, totalCount }) => {
  const progressPercentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <div className="progress-section">
      <div className="progress-info">
        <span>Progress: {completedCount} of {totalCount} completed</span>
        <span>{Math.round(progressPercentage)}%</span>
      </div>
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;
