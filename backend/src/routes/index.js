import express from 'express';
import transcribeRoutes from './transcribe.routes.js';
import tasksRoutes from './tasks.routes.js';

const router = express.Router();

// API routes
router.use('/', transcribeRoutes);
router.use('/', tasksRoutes);

// API info endpoint
router.get('/', (req, res) => {
  res.json({
    message: 'Task Manager API',
    version: '1.0.0',
    endpoints: {
      transcription: {
        'POST /api/transcribe': 'Transcribe audio file to text',
        'POST /api/parse-and-create': 'Parse text and create tasks',
        'POST /api/create-from-audio': 'Transcribe audio, parse and create tasks',
      },
      tasks: {
        'GET /api/tasks': 'Get all tasks (supports ?status=Open&category=Work)',
        'GET /api/tasks/:id': 'Get single task',
        'PUT /api/tasks/:id': 'Update task',
        'POST /api/tasks/:id/complete': 'Mark task as completed',
        'DELETE /api/tasks/:id': 'Delete task',
        'POST /api/tasks/reorder': 'Reorder tasks within category',
      },
    },
  });
});

export default router;
