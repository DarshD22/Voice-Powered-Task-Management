import apiClient from '../api/apiClient';

/**
 * Fetch all tasks with optional filters
 */
export const fetchTasks = async (filters = {}) => {
  const params = new URLSearchParams();
  
  if (filters.status) params.append('status', filters.status);
  if (filters.category) params.append('category', filters.category);
  
  const queryString = params.toString();
  const url = `/tasks${queryString ? `?${queryString}` : ''}`;
  
  return await apiClient.get(url);
};

/**
 * Get single task by ID
 */
export const fetchTaskById = async (id) => {
  return await apiClient.get(`/tasks/${id}`);
};

/**
 * Update task
 */
export const updateTask = async (id, updates) => {
  return await apiClient.put(`/tasks/${id}`, updates);
};

/**
 * Complete task
 */
export const completeTask = async (id) => {
  return await apiClient.post(`/tasks/${id}/complete`);
};

/**
 * Delete task
 */
export const deleteTask = async (id) => {
  return await apiClient.delete(`/tasks/${id}`);
};

/**
 * Reorder tasks
 */
export const reorderTasks = async (taskIds, category) => {
  return await apiClient.post('/tasks/reorder', { taskIds, category });
};

/**
 * Transcribe audio
 */
export const transcribeAudio = async (audioBlob) => {
  const formData = new FormData();
  formData.append('file', audioBlob, 'recording.webm');
  
  return await apiClient.post('/transcribe', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

/**
 * Parse text and create tasks
 */
export const parseAndCreateTasks = async (text, sourceAudioUrl = null) => {
  return await apiClient.post('/parse-and-create', { text, sourceAudioUrl });
};

/**
 * Create tasks from audio (combined endpoint)
 */
export const createFromAudio = async (audioBlob) => {
  const formData = new FormData();
  formData.append('file', audioBlob, 'recording.webm');
  
  return await apiClient.post('/create-from-audio', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

