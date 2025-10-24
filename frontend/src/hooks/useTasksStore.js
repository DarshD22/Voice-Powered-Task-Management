import { create } from 'zustand';
import { fetchTasks, updateTask, completeTask, deleteTask, reorderTasks } from '../services/tasks.service';

const useTasksStore = create((set, get) => ({
  tasks: [],
  loading: false,
  error: null,
  filter: { status: 'Open' },
  
  // Fetch tasks
  fetchTasks: async () => {
    set({ loading: true, error: null });
    try {
      const data = await fetchTasks(get().filter);
      set({ tasks: data.tasks || [], loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },
  
  // Add tasks (from audio/text parsing)
  addTasks: (newTasks) => {
    set((state) => ({
      tasks: [...newTasks, ...state.tasks],
    }));
  },
  
  // Update task
  updateTask: async (id, updates) => {
    try {
      const updatedTask = await updateTask(id, updates);
      set((state) => ({
        tasks: state.tasks.map((task) =>
          task.id === id ? updatedTask : task
        ),
      }));
      return updatedTask;
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },
  
  // Complete task
  completeTask: async (id) => {
    try {
      const completedTask = await completeTask(id);
      set((state) => ({
        tasks: state.tasks.map((task) =>
          task.id === id ? completedTask : task
        ),
      }));
      return completedTask;
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },
  
  // Delete task
  deleteTask: async (id) => {
    try {
      await deleteTask(id);
      set((state) => ({
        tasks: state.tasks.filter((task) => task.id !== id),
      }));
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },
  
  // Reorder tasks
  reorderTasks: async (taskIds, category) => {
    try {
      await reorderTasks(taskIds, category);
      // Optimistically update local state
      const taskMap = new Map(get().tasks.map(t => [t.id, t]));
      const reorderedTasks = taskIds.map((id, index) => {
        const task = taskMap.get(id);
        return task ? { ...task, position: index } : null;
      }).filter(Boolean);
      
      set((state) => ({
        tasks: state.tasks.map(task => {
          const reordered = reorderedTasks.find(t => t.id === task.id);
          return reordered || task;
        }),
      }));
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },
  
  // Set filter
  setFilter: (filter) => {
    set({ filter });
    get().fetchTasks();
  },
  
  // Clear error
  clearError: () => set({ error: null }),
}));

export default useTasksStore;

