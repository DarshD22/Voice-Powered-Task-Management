import { parseTasksFromText } from '../config/gemini.js';
import * as chrono from 'chrono-node';

/**
 * Parse and validate tasks from text using Gemini
 */
export const parseAndValidateTasks = async (text, options = {}) => {
  try {
    // Call Gemini to extract tasks
    const rawTasks = await parseTasksFromText(text, options);
    
    // Validate and normalize each task
    const validatedTasks = rawTasks
      .map(task => validateAndNormalizeTask(task))
      .filter(task => task !== null);
    
    return {
      success: true,
      tasks: validatedTasks,
      originalText: text,
    };
  } catch (error) {
    console.error('LLM parser service error:', error);
    return {
      success: false,
      error: error.message,
      tasks: [],
    };
  }
};

/**
 * Validate and normalize a single task
 */
const validateAndNormalizeTask = (task) => {
  try {
    // Required fields
    if (!task.title || typeof task.title !== 'string') {
      console.warn('Task missing title, skipping:', task);
      return null;
    }
    
    // Normalize category
    const validCategories = ['Work', 'Personal', 'Shopping', 'Health', 'Other'];
    const category = validCategories.includes(task.category) 
      ? task.category 
      : 'Personal';
    
    // Normalize impact
    const validImpacts = ['Low', 'Medium', 'High'];
    const impact = validImpacts.includes(task.impact) 
      ? task.impact 
      : 'Medium';
    
    // Normalize priority
    const validPriorities = ['P1', 'P2', 'P3'];
    let priority = 'P2';
    if (validPriorities.includes(task.priority)) {
      priority = task.priority;
    } else if (typeof task.priority === 'number') {
      if (task.priority >= 4) priority = 'P1';
      else if (task.priority >= 3) priority = 'P2';
      else priority = 'P3';
    }
    
    // Parse and normalize due_date
    let dueDate = null;
    if (task.due_date) {
      dueDate = parseDateString(task.due_date);
    }
    
    return {
      title: task.title.trim().substring(0, 255), // Limit length
      description: task.description ? task.description.trim() : null,
      category,
      due_date: dueDate,
      impact,
      priority,
      status: 'Open',
      position: 0, // Will be set by service
    };
  } catch (error) {
    console.error('Task validation error:', error, task);
    return null;
  }
};

/**
 * Parse date string using chrono-node
 */
const parseDateString = (dateStr) => {
  if (!dateStr) return null;
  
  try {
    // Try ISO format first
    const isoDate = new Date(dateStr);
    if (!isNaN(isoDate.getTime())) {
      return isoDate.toISOString();
    }
    
    // Use chrono-node for natural language dates
    const parsed = chrono.parseDate(dateStr);
    if (parsed) {
      return parsed.toISOString();
    }
    
    return null;
  } catch (error) {
    console.warn('Date parsing failed:', dateStr, error);
    return null;
  }
};