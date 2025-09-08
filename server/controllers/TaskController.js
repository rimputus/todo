import { selectAllTasks, insertTask, deleteTask as removeTask } from '../models/Task.js'
import { ApiError } from '../helpers/ApiError.js'

const getTasks = async (req, res, next) => {
  try {
    const result = await selectAllTasks()
    return res.status(200).json(result.rows || [])
  } catch (error) {
    return next(error)
  }
}

const postTask = async (req, res, next) => {
  const { task } = req.body
  try {
    if (!task || !task.description || task.description.trim().length === 0) {
      return next(new ApiError('Task description is required', 400))
    }
    const result = await insertTask(task.description)
    return res.status(201).json({ id: result.rows[0].id, description: result.rows[0].description })
  } catch (error) {
    return next(error)
  }
}



const deleteTask = async (req, res, next) => {
  try {
    const id = req.params.id
    await removeTask(id)
    return res.status(200).json({ message: 'Task deleted' })
  } catch (error) {
    return next(error)
  }
}

export { getTasks, postTask, deleteTask }
