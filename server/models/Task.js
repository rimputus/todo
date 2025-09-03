import { pool } from '../helper/db.js';

export const selectAllTasks = async () => {
  return pool.query('SELECT * FROM task ORDER BY id ASC');
};

export const insertTask = async (description) => {
  return pool.query(
    'INSERT INTO task (description) VALUES ($1) RETURNING *',
    [description]
  );
};
