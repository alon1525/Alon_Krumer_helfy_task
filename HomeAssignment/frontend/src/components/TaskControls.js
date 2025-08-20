import React from 'react';

const TaskControls = ({ filter, setFilter, sortBy, setSortBy }) => {
  return (
    <div className="controls-section">
      <div className="filter-controls">
        <label>Filter:</label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All Tasks</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
      </div>
      
      <div className="sort-controls">
        <label>Sort by:</label>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="date">Date created</option>
          <option value="priority">priority</option>
          <option value="title">title</option>
        </select>
      </div>
    </div>
  );
};

export default TaskControls;
