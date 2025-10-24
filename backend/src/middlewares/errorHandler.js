import config from '../config/index.js';

/**
 * Custom error class
 */
export class AppError extends Error {
  constructor(message, statusCode = 500, isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.timestamp = new Date().toISOString();
    
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Create common errors
 */
export const createError = {
  badRequest: (message = 'Bad Request') => new AppError(message, 400),
  unauthorized: (message = 'Unauthorized') => new AppError(message, 401),
  forbidden: (message = 'Forbidden') => new AppError(message, 403),
  notFound: (message = 'Not Found') => new AppError(message, 404),
  conflict: (message = 'Conflict') => new AppError(message, 409),
  internal: (message = 'Internal Server Error') => new AppError(message, 500),
};

/**
 * Async error wrapper
 */
export const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

/**
 * Error handler middleware
 */
export const errorHandler = (err, req, res, next) => {
  // Default to 500 server error
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';
  
  // Handle specific error types
  if (err.name === 'ValidationError') {
    statusCode = 422;
    message = 'Validation Error';
  }
  
  if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid ID format';
  }
  
  if (err.code === '23505') {
    // PostgreSQL unique constraint violation
    statusCode = 409;
    message = 'Resource already exists';
  }
  
  if (err.code === '23503') {
    // PostgreSQL foreign key violation
    statusCode = 400;
    message = 'Referenced resource does not exist';
  }
  
  // Prepare error response
  const errorResponse = {
    error: {
      message,
      statusCode,
      timestamp: err.timestamp || new Date().toISOString(),
    },
  };
  
  // Add stack trace in development
  if (config.isDevelopment()) {
    errorResponse.error.stack = err.stack;
    errorResponse.error.path = req.path;
    errorResponse.error.method = req.method;
  }
  
  // Send response
  res.status(statusCode).json(errorResponse);
};

/**
 * 404 Not Found handler
 */
export const notFoundHandler = (req, res, next) => {
  const error = createError.notFound(
    `Route ${req.method} ${req.path} not found`
  );
  next(error);
};

