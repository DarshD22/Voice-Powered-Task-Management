import TaskModel from '../models/task.model.js';


export const getAllTasks = async (filters = {}) => {
  try {
    const where = {};
    
    // Apply filters
    if (filters.status) {
      where.status = filters.status;
    }
    
    if (filters.category) {
      where.category = filters.category;
    }
    
    // Define sorting order
    const orderBy = [
      { category: 'asc' },
      { position: 'asc' },
      { createdAt: 'desc' },
    ];
    
    // Fetch from model
    const tasks = await TaskModel.findMany(where, orderBy);
    
    return tasks;
  } catch (error) {
    console.error('Service: Get tasks error:', error);
    throw new Error('Failed to fetch tasks');
  }
};

/**
 * Get single task by ID
 */
export const getTaskById = async (id) => {
  try {
    const task = await TaskModel.findById(id);
    
    if (!task) {
      throw new Error('Task not found');
    }
    
    return task;
  } catch (error) {
    console.error('Service: Get task by ID error:', error);
    throw error;
  }
};

/**
 * Create multiple tasks from parsed data
 */
export const createTasks = async (tasks, options = {}) => {
  try {
    // Group tasks by category for position assignment
    const tasksByCategory = tasks.reduce((acc, task) => {
      const cat = task.category || 'Personal';
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(task);
      return acc;
    }, {});
    
    // Get next positions for each category
    const categoryPositions = {};
    for (const category of Object.keys(tasksByCategory)) {
      categoryPositions[category] = await TaskModel.getMaxPosition(category) + 1;
    }
    
    // Transform and prepare task data
    const tasksData = tasks.map((task) => {
      const category = task.category || 'Personal';
      const position = categoryPositions[category]++;
      
      return {
        title: task.title,
        description: task.description || null,
        category: category,
        dueDate: task.due_date ? new Date(task.due_date) : null,
        impact: task.impact || 'Medium',
        priority: task.priority || 'P2',
        status: task.status || 'Open',
        position: position,
        rawText: options.rawText || null,
        sourceAudioUrl: options.sourceAudioUrl || null,
      };
    });
    
    // Create tasks using model
    const createdTasks = await TaskModel.createMany(tasksData);
    
    return createdTasks;
  } catch (error) {
    console.error('Service: Create tasks error:', error);
    throw new Error('Failed to create tasks');
  }
};

/**
 * Update task with validation and transformation
 */
export const updateTask = async (id, updates) => {
  try {
    const existingTask = await TaskModel.findById(id);
    if (!existingTask) {
      return null;
    }
    
    // Transform updates 
    const data = {};
    
    if (updates.title !== undefined) data.title = updates.title;
    if (updates.description !== undefined) data.description = updates.description;
    if (updates.category !== undefined) data.category = updates.category;
    if (updates.due_date !== undefined) {
      data.dueDate = updates.due_date ? new Date(updates.due_date) : null;
    }
    if (updates.impact !== undefined) data.impact = updates.impact;
    if (updates.priority !== undefined) data.priority = updates.priority;
    if (updates.status !== undefined) data.status = updates.status;
    if (updates.position !== undefined) data.position = updates.position;
    
    // Update using model
    const updatedTask = await TaskModel.update(id, data);
    
    return updatedTask;
  } catch (error) {
    console.error('Service: Update task error:', error);
    throw new Error('Failed to update task');
  }
};

/**
 * Complete task
 */
export const completeTask = async (id) => {
  try {
    const data = {
      status: 'Completed',
      completedAt: new Date(),
    };
    
    const completedTask = await TaskModel.update(id, data);
    
    if (!completedTask) {
      throw new Error('Task not found');
    }
    
    return completedTask;
  } catch (error) {
    console.error('Service: Complete task error:', error);
    throw error;
  }
};

/**
 * Delete task with validation
 */
export const deleteTask = async (id) => {
  try {
    const deleted = await TaskModel.delete(id);
    
    if (!deleted) {
      throw new Error('Task not found');
    }
    
    return true;
  } catch (error) {
    console.error('Service: Delete task error:', error);
    throw error;
  }
};

/**
 * Reorder tasks within a category
 */
export const reorderTasks = async (taskIds, category) => {
  try {
    const tasks = await Promise.all(
      taskIds.map(id => TaskModel.findById(id))
    );
    
    const invalidTasks = tasks.filter(
      task => !task || task.category !== category
    );
    
    if (invalidTasks.length > 0) {
      throw new Error('Some tasks do not belong to the specified category');
    }
    
    // Prepare position updates
    const updates = taskIds.map((id, index) => ({
      id: parseInt(id),
      position: index,
    }));
    
    // Update positions using model
    await TaskModel.updatePositions(updates);
    
    return true;
  } catch (error) {
    console.error('Service: Reorder tasks error:', error);
    throw new Error('Failed to reorder tasks');
  }
};

/**
 * Get tasks by category
 */
export const getTasksByCategory = async (category) => {
  try {
    return await TaskModel.findByCategory(category);
  } catch (error) {
    console.error('Service: Get tasks by category error:', error);
    throw new Error('Failed to fetch tasks by category');
  }
};

/**
 * Get tasks by status
 */
export const getTasksByStatus = async (status) => {
  try {
    return await TaskModel.findByStatus(status);
  } catch (error) {
    console.error('Service: Get tasks by status error:', error);
    throw new Error('Failed to fetch tasks by status');
  }
};