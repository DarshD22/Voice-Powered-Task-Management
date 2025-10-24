import { GoogleGenerativeAI } from '@google/generative-ai';
import config from './index.js';
import fs from 'fs/promises';

// Initialize Gemini client
const genAI = new GoogleGenerativeAI(config.gemini.apiKey);

/**
 * Transcribe audio using Gemini (Audio → Text)
 * Note: Gemini supports audio transcription via multimodal model
 */
export const transcribeAudio = async (audioFilePath) => {
  try {
    // Read audio file
    const audioData = await fs.readFile(audioFilePath);
    const audioBase64 = audioData.toString('base64');
    
    // Determine mime type based on file extension
    const mimeType = audioFilePath.endsWith('.webm') ? 'audio/webm' :
                     audioFilePath.endsWith('.mp3') ? 'audio/mp3' :
                     audioFilePath.endsWith('.wav') ? 'audio/wav' :
                     'audio/webm';
    
    // Use Gemini 1.5 Flash for audio transcription
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    
    const result = await model.generateContent([
      {
        inlineData: {
          mimeType: mimeType,
          data: audioBase64,
        },
      },
      {
        text: 'Please transcribe this audio recording exactly as spoken. Provide only the transcription text without any additional commentary.',
      },
    ]);
    
    const response = await result.response;
    const text = response.text();
    
    return text.trim();
  } catch (error) {
    console.error('Gemini transcription error:', error);
    throw new Error(`Transcription failed: ${error.message}`);
  }
};

/**
 * Parse text with Gemini to extract structured tasks
 */
const today = new Date().toISOString().split('T')[0];

export const parseTasksFromText = async (text, options = {}) => {
  const systemPrompt = `You are a task extraction assistant. Extract tasks from user input and return a JSON array.

  Today's date is ${today}. Use it as the reference for interpreting relative dates such as "today", "tomorrow", or "next Monday".

Each task should have:
- title (string, required): Brief task title
- description (string, optional): Detailed description
- category (string, required): One of "Work", "Personal", "Shopping", "Health", "Other"
- due_date (string, optional): ISO date string (YYYY-MM-DD) or null
- impact (string, required): One of "High", "Medium", "Low"
- priority (string, required): One of "P1", "P2", "P3"

Rules:
1. Extract ALL tasks mentioned
2. Infer category from context
3. Parse relative dates (e.g., "tomorrow", "next week") to ISO format (YYYY-MM-DD)
4. Default impact is "Medium" if unclear
5. Default priority is "P2" if unclear
6. If no clear tasks, return empty array
7. Return ONLY valid JSON array, no explanations or markdown

Example output:
[
  {
    "title": "Buy groceries",
    "description": "Milk, bread, eggs",
    "category": "Shopping",
    "due_date": "2025-10-25",
    "impact": "Medium",
    "priority": "P2"
  }
]

User input: ${text}

Return only the JSON array:`;

  try {
    // Use Gemini 1.5 Flash for text generation (free tier)
    const model = genAI.getGenerativeModel({ 
      model: options.model || 'gemini-2.5-flash',
      generationConfig: {
        temperature: options.temperature || 0.3,
        maxOutputTokens: 2048,
      },
    });
    
    const result = await model.generateContent(systemPrompt);
    const response = await result.response;
    let responseText = response.text();
    
    // Clean up response (remove markdown code blocks if present)
    responseText = responseText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    
    // Parse JSON response
    let parsed;
    try {
      parsed = JSON.parse(responseText);
    } catch (parseError) {
      console.error('Failed to parse Gemini response:', responseText);
      throw new Error('LLM returned invalid JSON');
    }
    
    // Handle both direct array and object with tasks property
    const tasks = Array.isArray(parsed) ? parsed : (parsed.tasks || []);
    
    return tasks;
  } catch (error) {
    console.error('Gemini parsing error:', error);
    throw new Error(`Task parsing failed: ${error.message}`);
  }
};

/**
 * Health check for Gemini API
 */
export const checkGeminiHealth = async () => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    const result = await model.generateContent('Hello');
    const response = await result.response;
    response.text(); // Just verify we can get text
    return true;
  } catch (error) {
    console.error('Gemini health check failed:', error);
    return false;
  }
};

export default genAI;