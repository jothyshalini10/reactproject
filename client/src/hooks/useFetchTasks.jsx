import { useEffect, useState } from 'react';
import api from '../services/api.js';

const useFetchTasks = (query) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const params = {
        ...(query.search && { search: query.search }),
        ...(query.status && { status: query.status }),
        ...(query.priority && { priority: query.priority }),
        ...(query.sort && { sort: query.sort }),
      };
      const response = await api.get('/tasks', { params });
      setTasks(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [query.search, query.status, query.priority, query.sort]);

  return { tasks, loading, error, fetchTasks };
};

export default useFetchTasks;
