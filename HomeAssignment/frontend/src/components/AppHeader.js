import React from 'react';

const AppHeader = ({ onAddTask }) => {
  return (
    <header className="app-header">
      <h1>Task Manager</h1>
      <button 
        className="add-task-btn"
        onClick={onAddTask}
      >
        + Add Task
      </button>
    </header>
  );
};

export default AppHeader;
