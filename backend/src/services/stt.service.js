import { transcribeAudio } from '../config/gemini.js';

/**
 * Transcribe audio file using Gemini
 */
export const transcribeAudioFile = async (filePath) => {
  try {
    const text = await transcribeAudio(filePath);
    
    return {
      success: true,
      text,
    };
  } catch (error) {
    console.error('STT service error:', error);
    return {
      success: false,
      error: error.message,
    };
  }
};

/**
 * Validate audio file
 */
export const validateAudioFile = (file) => {
  const allowedMimeTypes = [
    'audio/mpeg',
    'audio/mp3',
    'audio/wav',
    'audio/webm',
    'audio/ogg',
    'audio/m4a',
  ];
  
  const maxSizeBytes = 20 * 1024 * 1024; // 20MB for Gemini
  
  if (!file) {
    return { valid: false, error: 'No file provided' };
  }
  
  if (!allowedMimeTypes.includes(file.mimetype)) {
    return {
      valid: false,
      error: `Invalid file type. Allowed: ${allowedMimeTypes.join(', ')}`,
    };
  }
  
  if (file.size > maxSizeBytes) {
    return {
      valid: false,
      error: `File too large. Maximum size: 20MB`,
    };
  }
  
  return { valid: true };
};