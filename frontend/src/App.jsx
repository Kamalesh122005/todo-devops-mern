import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API = `${import.meta.env.VITE_API_URL}/tasks`;

function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Fetch all tasks
  const fetchTasks = async () => {
    try {
      const res = await axios.get(API);

      // Backend returns an array directly
      setTasks(res.data);

      setError('');
    } catch (err) {
      console.error('Fetch error:', err);

      setError(
        err.response?.data?.message ||
        'Cannot reach the API or database. Check that MongoDB and the backend are running.'
      );
    }
  };

  // Add a new task
  const addTask = async () => {
    const taskText = text.trim();

    if (!taskText) {
      return;
    }

    try {
      setLoading(true);
      setError('');

      await axios.post(API, {
        text: taskText
      });

      setText('');

      // Refresh task list
      await fetchTasks();
    } catch (err) {
      console.error('Add task error:', err);

      setError(
        err.response?.data?.message ||
        'Could not save the task. Check the backend and MongoDB connection.'
      );
    } finally {
      setLoading(false);
    }
  };

  // Delete a task
  const deleteTask = async (id) => {
    try {
      setError('');

      await axios.delete(`${API}/${id}`);

      // Refresh task list
      await fetchTasks();
    } catch (err) {
      console.error('Delete task error:', err);

      setError(
        err.response?.data?.message ||
        'Could not delete the task. Check the backend and MongoDB connection.'
      );
    }
  };

  // Fetch tasks when component loads
  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>To-Do List with DevOps DB Test</h1>

      {error && (
        <p role="alert" style={{ color: 'red' }}>
          {error}
        </p>
      )}

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="New task"
      />

      <button onClick={addTask} disabled={loading || !text.trim()}>
        {loading ? 'Adding...' : 'Add'}
      </button>

      <ul>
        {tasks.map((task) => (
          <li key={task._id}>
            {task.text}

            <button onClick={() => deleteTask(task._id)}>
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;