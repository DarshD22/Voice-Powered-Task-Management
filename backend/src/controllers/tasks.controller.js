import * as tasksService from '../services/tasks.service.js';

/**
 * GET /api/tasks
 * Get all tasks with optional filters
 */
export const getTasks = async (req, res) => {
  try {
    const filters = {
      status: req.query.status,
      category: req.query.category,
    };
    
    const tasks = await tasksService.getAllTasks(filters);
    
    res.json({
      tasks,
      count: tasks.length,
    });
  } catch (error) {
    console.error('Get tasks controller error:', error);
    res.status(500).json({
      error: 'Failed to fetch tasks',
      message: error.message,
    });
  }
};

/**
 * GET /api/tasks/:id
 * Get single task
 */
export const getTask = async (req, res) => {
  try {
    const { id } = req.params;
    
    const task = await tasksService.getTaskById(id);
    
    if (!task) {
      return res.status(404).json({
        error: 'Task not found',
      });
    }
    
    res.json(task);
  } catch (error) {
    console.error('Get task controller error:', error);
    res.status(500).json({
      error: 'Failed to fetch task',
      message: error.message,
    });
  }
};

/**
 * PUT /api/tasks/:id
 * Update task
 */
export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    const updatedTask = await tasksService.updateTask(id, updates);
    
    if (!updatedTask) {
      return res.status(404).json({
        error: 'Task not found',
      });
    }
    
    res.json(updatedTask);
  } catch (error) {
    console.error('Update task controller error:', error);
    res.status(500).json({
      error: 'Failed to update task',
      message: error.message,
    });
  }
};

/**
 * POST /api/tasks/:id/complete
 * Mark task as completed
 */
export const completeTask = async (req, res) => {
  try {
    const { id } = req.params;
    
    const completedTask = await tasksService.completeTask(id);
    
    if (!completedTask) {
      return res.status(404).json({
        error: 'Task not found',
      });
    }
    
    res.json(completedTask);
  } catch (error) {
    console.error('Complete task controller error:', error);
    res.status(500).json({
      error: 'Failed to complete task',
      message: error.message,
    });
  }
};

/**
 * DELETE /api/tasks/:id
 * Delete task
 */
export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    
    const deleted = await tasksService.deleteTask(id);
    
    if (!deleted) {
      return res.status(404).json({
        error: 'Task not found',
      });
    }
    
    res.status(204).send();
  } catch (error) {
    console.error('Delete task controller error:', error);
    res.status(500).json({
      error: 'Failed to delete task',
      message: error.message,
    });
  }
};

/**
 * POST /api/tasks/reorder
 * Reorder tasks within a category
 */
export const reorderTasks = async (req, res) => {
  try {
    const { taskIds, category } = req.body;
    
    if (!Array.isArray(taskIds) || !category) {
      return res.status(400).json({
        error: 'taskIds (array) and category (string) are required',
      });
    }
    
    await tasksService.reorderTasks(taskIds, category);
    
    res.json({
      message: 'Tasks reordered successfully',
    });
  } catch (error) {
    console.error('Reorder tasks controller error:', error);
    res.status(500).json({
      error: 'Failed to reorder tasks',
      message: error.message,
    });
  }
};
