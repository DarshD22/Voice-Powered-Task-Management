import express from 'express';
import { upload } from '../middlewares/uploadMulter.js';
import * as transcribeController from '../controllers/transcribe.controller.js';

const router = express.Router();

// POST /api/transcribe - Transcribe audio to text
router.post('/transcribe', upload.single('file'), transcribeController.transcribe);

// POST /api/parse-and-create - Parse text and create tasks
router.post('/parse-and-create', transcribeController.parseAndCreate);

// POST /api/create-from-audio - Combined: transcribe + parse + create
router.post('/create-from-audio', upload.single('file'), transcribeController.createFromAudio);

export default router;