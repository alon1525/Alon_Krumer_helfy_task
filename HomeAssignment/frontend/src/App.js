import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

import AppHeader from './components/AppHeader';
import ProgressBar from './components/ProgressBar';
import TaskFilter from './components/TaskFilter';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

function App() {
  const [tasks, setTasks] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

const fetchTasks = async () => {
  try {
    setLoading(true);
    setError(null);
    const response = await axios.get('http://localhost:4000/api/tasks');
    setTasks(response.data);
  } catch (err) {
    console.error('cant Load the tasks:', err);
    setError(err.response?.data?.message || 'cant Load the tasks. Please try again.');
  } finally {
    setLoading(false);
  }
};
  const addTask = async (taskData) => {
    try {
      setLoading(true);
      setError(null);
      const newTask  = await axios.post('http://localhost:4000/api/tasks', taskData);
      setTasks(prevTasks => [...prevTasks, newTask.data]); 
      setShowAddForm(false);
    } catch (error) {
      console.log('Error adding task:', error);
      setError('Failed to create task');
    } finally {
      setLoading(false);
    }
  };

  const updateTask = async (id, newData) => {
    try {
      setLoading(true);
      setError(null);
      const updatedTask = await axios.put(`http://localhost:4000/api/tasks/${id}`, newData);
      setTasks(tasks.map(task => task.id === id ? updatedTask.data : task));
      setEditingTask(null);
    } catch (error) {
      console.log('Error updating task:', error);
      setError('Failed to update task');
    } finally {
      setLoading(false);
    }
  };

  const deleteTask = async (id) => {
    try {
      setLoading(true);
      setError(null);
      await axios.delete(`http://localhost:4000/api/tasks/${id}`);
      setTasks(tasks.filter(task => task.id !== id));
    } catch (error) {
      console.log('Error deleting task:', error);
      setError('Failed to delete task');
    } finally {
      setLoading(false);
    }
  };

  const toggleTaskStatus = async (task) => {
    try {
      setLoading(true);
      setError(null);
      const updatedTask = await axios.patch(`http://localhost:4000/api/tasks/${task.id}/toggle`);
      setTasks(tasks.map(t => t.id === task.id ? updatedTask.data : t));
    } catch(error) {
      console.log('Error toggling task status:', error);
      setError('Failed to toggle task status');
    } finally {
      setLoading(false);
    }
  };

const filteredTasks = tasks.filter(task => {
  if(filter === 'all') return true;

  if(filter === 'pending') return task.completed === false;

  if(filter === 'completed') return task.completed === true;

  return true;
});

const sortedTasks = [...filteredTasks].sort((a, b) => {
  if (sortBy === 'date') return new Date(b.createdAt) - new Date(a.createdAt);

  if (sortBy === 'priority') {
    const priorityOrder = { high: 3, medium: 2, low: 1 };
    const aPriority = priorityOrder[a.priority] || 0;
    const bPriority = priorityOrder[b.priority] || 0;
    return bPriority - aPriority;
  }

  if (sortBy === 'title') {
    const aTitle = a.title ? a.title.toLowerCase() : '';
    const bTitle = b.title ? b.title.toLowerCase() : '';
    return aTitle.localeCompare(bTitle);
  }

  return 0;
});


const completedCount = tasks.filter(task => task.completed === true).length;

  return (
    <div className="App">
      <AppHeader onAddTask={() => setShowAddForm(true)} />
      <ProgressBar completedCount={completedCount} totalCount={tasks.length} />
              <TaskFilter
          filter={filter}
          setFilter={setFilter}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

      {error && (
        <div className="error-message">
          <p>{error}</p>
          <button onClick={() => setError(null)}>✕</button>
        </div>
      )}


      {loading && (
        <div className="loading-indicator">
          <p>Loading...</p>
        </div>
      )}

      {showAddForm && (
        <TaskForm 
          onSubmit={addTask}
          onCancel={() => setShowAddForm(false)}
        />
      )}


      {editingTask && (
        <TaskForm 
          task={editingTask}
          onSubmit={(taskData) => updateTask(editingTask.id, taskData)}
          onCancel={() => setEditingTask(null)}
        />
      )}

      <TaskList
        tasks={sortedTasks}
        onEdit={(task) => setEditingTask(task)}
        onDelete={deleteTask}
        onToggleStatus={toggleTaskStatus}
      />
    </div>
  );
}

export default App;
