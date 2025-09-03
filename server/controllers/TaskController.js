import { selectAllTasks, insertTask } from '../models/Task.js';

export const getTasks = async (req, res, next) => {
  try {
    const result = await selectAllTasks();
    return res.status(200).json(result.rows || []);
  } catch (error) {
    return next(error);
  }
};

export const postTask = async (req, res, next) => {
  try {
    const desc = (req.body?.description || '').trim();
    if (!desc) {
      const err = new Error('Invalid description for task');
      err.status = 400;
      return next(err);
    }
    const result = await insertTask(desc);
    return res
      .status(201)
      .json({ id: result.rows[0].id, description: result.rows[0].description });
  } catch (error) {
    return next(error);
  }
};
