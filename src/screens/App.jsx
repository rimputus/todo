import { useEffect, useState } from 'react'
import axios from 'axios'
import Row from '../components/Row'

const url = import.meta.env.VITE_API_URL

export default function App() {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    axios.get(url).then((r) => setTasks(r.data))
  }, [])

  const addTask = async () => {
    const newTask = { description: task }
    const res = await axios.post(`${url}/create`, { task: newTask })
    setTasks([...tasks, res.data])
    setTask('')
  }

  const deleteTask = async (id) => {
    await axios.delete(`${url}/delete/${id}`)
    setTasks(tasks.filter((t) => t.id !== id))
  }

  return (
    <div>
      <h2>Todos</h2>
      <div>
        <input value={task} onChange={(e) => setTask(e.target.value)} placeholder="New task" />
        <button onClick={addTask} disabled={!task.trim()}>Add</button>
      </div>
      <ul>
        {tasks.map((t) => (
          <Row key={t.id} item={t} onDelete={() => deleteTask(t.id)} />
        ))}
      </ul>
    </div>
  )
}
