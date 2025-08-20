import React, { useRef, useState } from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, onEdit, onDelete, onToggleStatus }) => {
  const scrollAreaRef = useRef(null);
  const [activeTask, setActiveTask] = useState(0);

  const scrollToTask = (index) => {
    if (!scrollAreaRef.current) return;

    const CARD_WIDTH = 370;
    const containerWidth = scrollAreaRef.current.parentElement.offsetWidth;
    const centerOffset = (containerWidth - CARD_WIDTH) / 2;
    
    scrollAreaRef.current.scrollTo({
      left: (index * CARD_WIDTH) - centerOffset,
      behavior: 'smooth',
    });

    setActiveTask(index);
  };

  const showNextTask = () => {
    let nextIndex = activeTask + 2;
    if (nextIndex >= tasks.length) {
      nextIndex = 0; // loop back to first task
    }
    scrollToTask(nextIndex);
  };

  const showPreviousTask = () => {
    let prevIndex = activeTask - 2;
    if (prevIndex < 0) {
      prevIndex = Math.max(0, tasks.length - 2); // loop to last group
    }
    scrollToTask(prevIndex);
  };

  if (tasks.length === 0) {
    return (
      <div className="tasks-container">
        <p>No tasks yet. Add one</p>
      </div>
    );
  }

  return (
    <div className="tasks-container">
      <div className="carousel-wrapper">
        {tasks.length > 1 && (
          <>
            <button 
              className="carousel-nav prev-btn" 
              onClick={showPreviousTask}
            >
              ‹
            </button>
            <button 
              className="carousel-nav next-btn" 
              onClick={showNextTask}
            >
              ›
            </button>
          </>
        )}
        
        <div className="carousel-container">
          <div className="carousel-scroll" ref={scrollAreaRef}>
            {tasks.map((task, i) => (
              <div key={task.id} className="carousel-item">
                <TaskItem
                  task={task}
                  onEdit={() => onEdit(task)}
                  onDelete={() => onDelete(task.id)}
                  onToggleStatus={() => onToggleStatus(task)}
                />
              </div>
            ))}
          </div>
        </div>

        {tasks.length > 1 && (
          <div className="carousel-dots">
            {Array.from({ length: Math.ceil(tasks.length / 3)+1 }, (_, i) => (
              <button
                key={i}
                className={`dot ${Math.floor(activeTask / 3) === i ? 'active' : ''}`}
                onClick={() => scrollToTask(i * 3)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskList;
