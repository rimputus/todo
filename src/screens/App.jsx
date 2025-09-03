import { useEffect, useState } from 'react';
import { useUser } from '../context/useUser';
import axios from 'axios';
import Row from '../components/Row';

const url = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export default function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);
  const { user } = useUser();

  useEffect(() => {
    // example: load tasks with token if your backend requires auth for GET too
    const headers = { headers: { Authorization: user.token } };
    axios.get(url + '/tasks', headers).then((r) => setTasks(r.data));
  }, [user]);

  const addTask = () => {
    const headers = { headers: { Authorization: user.token } };
    const newTask = { description: task };
    axios
      .post(url + '/create', { task: newTask }, headers)
      .then((res) => {
        setTasks((prev) => [...prev, res.data]);
        setTask('');
      });
  };

  const deleteTask = (id) => {
    const headers = { headers: { Authorization: user.token } };
    axios.delete(url + '/delete/' + id, headers).then(() => {
      setTasks((prev) => prev.filter((t) => t.id !== id));
    });
  };

  return (
    <div>
      {/* your UI, using addTask/deleteTask */}
      {/* ... */}
    </div>
  );
}
