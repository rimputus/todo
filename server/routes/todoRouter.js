import { Router } from 'express'
import { getTasks, postTask } from '../controllers/TaskController.js'

const router = Router()

router.get('/', getTasks)
router.post('/create', postTask)

export default router
