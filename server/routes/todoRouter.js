import { Router } from 'express';
import { getTasks, postTask } from '../controllers/TaskController.js';
import { auth } from '../helper/auth.js';
import { pool } from '../helper/db.js';

const router = Router();

// Public
router.get('/', getTasks);

// Protected (as per assignment)
router.post('/create', auth, postTask);

// (Optional) Protected inline delete — you can keep it or remove it
router.delete('/delete/:id', auth, (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    const err = new Error('Invalid id');
    err.status = 400;
    return next(err);
  }
  pool.query('DELETE FROM task WHERE id = $1', [id], (error) => {
    if (error) return next(error);
    return res.status(200).json({ id });
  });
});

export default router;
