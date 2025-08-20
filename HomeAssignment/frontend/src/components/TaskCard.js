import React from "react";

const TaskCard = ({ task, onEdit, onDelete, onToggleStatus }) => {
  return (
    <div className={`task-card ${task.completed ? "completed" : ""}`}>
      <div className="task-header">
        <div className="task-title-section">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={onToggleStatus}
            className="task-checkbox"
          />
          <h3 className={task.completed ? "completed-text" : ""}>
            {task.title}
          </h3>
        </div>

        <div className="task-actions">
          <button onClick={onEdit} className="action-btn edit">
            ✏️
          </button>
          <button onClick={onDelete} className="action-btn delete">
            🗑️
          </button>
        </div>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-footer">
        <span
          className="priority-badge"
          style={{
            backgroundColor:
              task.priority === "high"
                ? "#ff4757"
                : task.priority === "medium"
                ? "#ffa502"
                : task.priority === "low"
                ? "#2ed573"
                : "#747d8c",
          }}
        >
          {task.priority}
        </span>

        <span className="created-date">
          Created: {new Date(task.createdAt).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
};

export default TaskCard;
