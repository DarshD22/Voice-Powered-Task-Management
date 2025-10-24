import { transcribeAudioFile, validateAudioFile } from '../services/stt.service.js';
import { parseAndValidateTasks } from '../services/llm-parser.service.js';
import { createTasks } from '../services/tasks.service.js';
import fs from 'fs/promises';

/**
 * POST /api/transcribe
 * Transcribe audio file to text
 */
export const transcribe = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        error: 'No audio file provided',
      });
    }
    
    const validation = validateAudioFile(req.file);
    if (!validation.valid) {
      await fs.unlink(req.file.path).catch(() => {});
      return res.status(400).json({ error: validation.error });
    }
    
    const result = await transcribeAudioFile(req.file.path);
    
    await fs.unlink(req.file.path).catch(() => {});
    
    if (!result.success) {
      return res.status(500).json({
        error: 'Transcription failed',
        message: result.error,
      });
    }
    
    res.json({
      text: result.text,
    });
  } catch (error) {
    console.error('Transcribe controller error:', error);
    
    if (req.file) {
      await fs.unlink(req.file.path).catch(() => {});
    }
    
    res.status(500).json({
      error: 'Transcription failed',
      message: error.message,
    });
  }
};

/**
 * POST /api/parse-and-create
 * Parse text to tasks and create them
 */
export const parseAndCreate = async (req, res) => {
  try {
    const { text, sourceAudioUrl } = req.body;
    
    if (!text || typeof text !== 'string') {
      return res.status(400).json({
        error: 'Text is required',
      });
    }
    
    const parseResult = await parseAndValidateTasks(text);
    
    if (!parseResult.success) {
      return res.status(500).json({
        error: 'Failed to parse tasks',
        message: parseResult.error,
      });
    }
    
    if (parseResult.tasks.length === 0) {
      return res.json({
        tasks: [],
        message: 'No tasks found in the text',
      });
    }
    
    // Create tasks in database
    const createdTasks = await createTasks(parseResult.tasks, {
      rawText: text,
      sourceAudioUrl,
    });
    
    res.status(201).json({
      tasks: createdTasks,
      count: createdTasks.length,
    });
  } catch (error) {
    console.error('Parse and create controller error:', error);
    res.status(500).json({
      error: 'Failed to parse and create tasks',
      message: error.message,
    });
  }
};

/**
 * POST /api/create-from-audio
 * Combined endpoint: transcribe + parse + create
 */
export const createFromAudio = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        error: 'No audio file provided',
      });
    }
    
    const validation = validateAudioFile(req.file);
    if (!validation.valid) {
      await fs.unlink(req.file.path).catch(() => {});
      return res.status(400).json({ error: validation.error });
    }
    
    // Step 1: Transcribe
    const transcribeResult = await transcribeAudioFile(req.file.path);
    
    await fs.unlink(req.file.path).catch(() => {});
    
    if (!transcribeResult.success) {
      return res.status(500).json({
        error: 'Transcription failed',
        message: transcribeResult.error,
      });
    }
    
    const text = transcribeResult.text;
    
    // Step 2: Parse tasks
    const parseResult = await parseAndValidateTasks(text);
    
    if (!parseResult.success) {
      return res.status(500).json({
        error: 'Failed to parse tasks',
        message: parseResult.error,
        transcribedText: text,
      });
    }
    
    if (parseResult.tasks.length === 0) {
      return res.json({
        tasks: [],
        transcribedText: text,
        message: 'No tasks found in the audio',
      });
    }
    
    // Step 3: Create tasks
    const createdTasks = await createTasks(parseResult.tasks, {
      rawText: text,
      sourceAudioUrl: req.body.sourceAudioUrl || null,
    });
    
    res.status(201).json({
      tasks: createdTasks,
      transcribedText: text,
      count: createdTasks.length,
    });
  } catch (error) {
    console.error('Create from audio controller error:', error);
    
    // Clean up file
    if (req.file) {
      await fs.unlink(req.file.path).catch(() => {});
    }
    
    res.status(500).json({
      error: 'Failed to process audio',
      message: error.message,
    });
  }
};

