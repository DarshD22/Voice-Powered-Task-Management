import express from 'express';
import * as tasksController from '../controllers/tasks.controller.js';

const router = express.Router();

// GET /api/tasks - Get all tasks (with optional filters)
router.get('/tasks', tasksController.getTasks);

// GET /api/tasks/:id - Get single task
router.get('/tasks/:id', tasksController.getTask);

// PUT /api/tasks/:id - Update task
router.put('/tasks/:id', tasksController.updateTask);

// POST /api/tasks/:id/complete - Mark task as completed
router.post('/tasks/:id/complete', tasksController.completeTask);

// DELETE /api/tasks/:id - Delete task
router.delete('/tasks/:id', tasksController.deleteTask);

// POST /api/tasks/reorder - Reorder tasks
router.post('/tasks/reorder', tasksController.reorderTasks);

export default router;
