import React, { useRef, useEffect } from 'react';
import TaskCard from './TaskCard';

const TaskList = ({ tasks, onEdit, onDelete, onToggleStatus }) => {
  const carouselRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!carouselRef.current || tasks.length < 3) return;

    const scrollContainer = scrollRef.current;

    const handleScroll = () => {
      if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth - scrollContainer.clientWidth - 10) {
        scrollContainer.scrollTo({ left: 0, behavior: 'smooth' });
      } else if (scrollContainer.scrollLeft <= 10) {
        scrollContainer.scrollTo({
          left: scrollContainer.scrollWidth - scrollContainer.clientWidth,
          behavior: 'smooth',
        });
      }
    };

    scrollContainer.addEventListener('scroll', handleScroll);
    return () => scrollContainer.removeEventListener('scroll', handleScroll);
  }, [tasks]);

  if (tasks.length === 0) {
    return (
      <div className="tasks-container">
        <p>No tasks yet. Go ahead and create one!</p>
      </div>
    );
  }

  if (tasks.length < 3) {
    return (
      <div className="tasks-container">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={() => onEdit(task)}
            onDelete={() => onDelete(task.id)}
            onToggleStatus={() => onToggleStatus(task)}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="tasks-container">
      <div className="carousel-container" ref={carouselRef}>
        <div className="carousel-scroll" ref={scrollRef}>
          {tasks.map((task, index) => (
            <div key={task.id} className="carousel-item">
              <TaskCard
                task={task}
                onEdit={() => onEdit(task)}
                onDelete={() => onDelete(task.id)}
                onToggleStatus={() => onToggleStatus(task)}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TaskList;
