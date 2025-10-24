import { format, formatDistanceToNow, isToday, isTomorrow, isPast, parseISO } from 'date-fns';

/**
 * Convert backend ISO string to YYYY-MM-DD format for input
 */
export const toInputDateFormat = (dateString) => {
  if (!dateString) return '';
  
  try {
    const date = typeof dateString === 'string' ? parseISO(dateString) : new Date(dateString);
    if (isNaN(date.getTime())) return '';
    
    // Return YYYY-MM-DD format for input[type="date"]
    return format(date, 'yyyy-MM-dd');
  } catch (error) {
    console.error('Error formatting date for input:', error);
    return '';
  }
};

/**
 * Format date for display (e.g., "Oct 25, 2025")
 */
export const formatDate = (dateString) => {
  if (!dateString) return '';
  
  try {
    const date = typeof dateString === 'string' ? parseISO(dateString) : new Date(dateString);
    if (isNaN(date.getTime())) return '';
    
    return format(date, 'MMM dd, yyyy');
  } catch (error) {
    console.error('Error formatting date:', error);
    return '';
  }
};

/**
 * Format datetime for display
 */
export const formatDateTime = (dateString) => {
  if (!dateString) return '';
  
  try {
    const date = typeof dateString === 'string' ? parseISO(dateString) : new Date(dateString);
    if (isNaN(date.getTime())) return '';
    
    return format(date, 'MMM dd, yyyy HH:mm');
  } catch (error) {
    console.error('Error formatting datetime:', error);
    return '';
  }
};

/**
 * Get relative time string (e.g., "in 2 days", "yesterday", "Today", "Tomorrow")
 */
export const getRelativeTime = (dateString) => {
  if (!dateString) return '';
  
  try {
    const date = typeof dateString === 'string' ? parseISO(dateString) : new Date(dateString);
    if (isNaN(date.getTime())) return '';
    
    if (isToday(date)) return 'Today';
    if (isTomorrow(date)) return 'Tomorrow';
    
    if (isPast(date)) {
      return 'Overdue';
    }
    
    return formatDistanceToNow(date, { addSuffix: true });
  } catch (error) {
    console.error('Error getting relative time:', error);
    return '';
  }
};

/**
 * Check if date is overdue
 */
export const isOverdue = (dateString) => {
  if (!dateString) return false;
  
  try {
    const date = typeof dateString === 'string' ? parseISO(dateString) : new Date(dateString);
    return isPast(date) && !isToday(date);
  } catch (error) {
    return false;
  }
};

