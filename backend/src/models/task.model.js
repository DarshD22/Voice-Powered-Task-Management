import prisma from '../db/index.js';

class TaskModel {
  /**
   * Find all tasks with filters and sorting
   */
  static async findMany(where = {}, orderBy = []) {
    return await prisma.task.findMany({
      where,
      orderBy,
    });
  }
  
  /**
   * Find task by ID
   */
  static async findById(id) {
    return await prisma.task.findUnique({
      where: { id: parseInt(id) },
    });
  }
  
  /**
   * Find tasks by category
   */
  static async findByCategory(category) {
    return await prisma.task.findMany({
      where: { category },
      orderBy: [
        { position: 'asc' },
        { createdAt: 'desc' },
      ],
    });
  }
  
  /**
   * Find tasks by status
   */
  static async findByStatus(status) {
    return await prisma.task.findMany({
      where: { status },
      orderBy: [
        { category: 'asc' },
        { position: 'asc' },
      ],
    });
  }
  
  /**
   * Create a single task
   */
  static async create(data) {
    return await prisma.task.create({ data });
  }
  
  /**
   * Create multiple tasks in transaction
   */
  static async createMany(tasksData) {
    return await prisma.$transaction(
      tasksData.map((data) => prisma.task.create({ data }))
    );
  }
  
  /**
   * Update task by ID
   */
  static async update(id, data) {
    try {
      return await prisma.task.update({
        where: { id: parseInt(id) },
        data,
      });
    } catch (error) {
      if (error.code === 'P2025') return null; // Not found
      throw error;
    }
  }
  
  /**
   * Delete task by ID
   */
  static async delete(id) {
    try {
      await prisma.task.delete({
        where: { id: parseInt(id) },
      });
      return true;
    } catch (error) {
      if (error.code === 'P2025') return false; // Not found
      throw error;
    }
  }
  
  /**
   * Count tasks with filter
   */
  static async count(where = {}) {
    return await prisma.task.count({ where });
  }
  
  /**
   * Get max position for category
   */
  static async getMaxPosition(category) {
    const result = await prisma.task.aggregate({
      where: { category },
      _max: { position: true },
    });
    return result._max.position ?? -1;
  }
  
  /**
   * Bulk update positions (transaction)
   */
  static async updatePositions(updates) {
    return await prisma.$transaction(
      updates.map(({ id, position }) =>
        prisma.task.update({
          where: { id: parseInt(id) },
          data: { position },
        })
      )
    );
  }
}

export default TaskModel;

