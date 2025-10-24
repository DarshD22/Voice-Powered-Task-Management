import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mic, Square, Loader2 } from "lucide-react";
import useRecorder from "../../hooks/useRecorder";
import { createFromAudio } from "../../services/tasks.service";
import useTasksStore from "../../hooks/useTasksStore";
import TranscriptionPreview from "./TranscriptionPreview";

const RecorderButton = () => {
  const [showPreview, setShowPreview] = useState(false);
  const [transcribedText, setTranscribedText] = useState("");
  const [processing, setProcessing] = useState(false);

  const {
    isRecording,
    audioBlob,
    error,
    startRecording,
    stopRecording,
    resetRecording,
  } = useRecorder();
  const { addTasks, fetchTasks } = useTasksStore();

  const handleStartRecording = async () => {
    resetRecording();
    setTranscribedText("");
    await startRecording();
  };

  const handleStopRecording = () => {
    stopRecording();
  };

  const handleProcess = async () => {
    if (!audioBlob) return;

    setProcessing(true);
    try {
      const result = await createFromAudio(audioBlob);

      setTranscribedText(result.transcribedText || "");

      if (result.tasks && result.tasks.length > 0) {
        addTasks(result.tasks);
        setShowPreview(true);
      } else {
        alert("No tasks found in the audio. Try being more specific.");
      }
    } catch (err) {
      console.error("Processing error:", err);
      alert(`Failed to process audio: ${err.message}`);
    } finally {
      setProcessing(false);
    }
  };

  const handleClosePreview = () => {
    setShowPreview(false);
    resetRecording();
    fetchTasks();
  };

  return (
    <>
      <div className="card p-6">
        <div className="flex flex-col items-center gap-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Voice Task Creation
          </h2>

          <p className="text-sm text-gray-600 text-center">
            Click to record your tasks. Speak naturally and we'll organize them
            for you.
          </p>

          {error && (
            <div className="text-sm text-red-600 bg-red-50 px-4 py-2 rounded-lg">
              {error}
            </div>
          )}

          <div className="flex items-center gap-4">
            {!isRecording && !audioBlob && (
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleStartRecording}
                className="w-20 h-20 rounded-full bg-primary-600 text-white flex items-center justify-center hover:bg-primary-700 transition shadow-lg"
              >
                <Mic size={32} />
              </motion.button>
            )}

            {isRecording && (
              <motion.button
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleStopRecording}
                className="w-20 h-20 rounded-full bg-red-600 text-white flex items-center justify-center hover:bg-red-700 transition shadow-lg"
              >
                <Square size={32} />
              </motion.button>
            )}

            {audioBlob && !isRecording && (
              <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleProcess}
                disabled={processing}
                className="px-8 py-4 bg-green-600 text-white rounded-full hover:bg-green-700 transition shadow-lg disabled:opacity-50 flex items-center gap-2"
              >
                {processing ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    Processing...
                  </>
                ) : (
                  "Create Tasks"
                )}
              </motion.button>
            )}
          </div>

          {isRecording && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm text-gray-600 flex items-center gap-2"
            >
              <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
              Recording...
            </motion.div>
          )}

          {audioBlob && !isRecording && !processing && (
            <div className="text-sm text-green-600 flex items-center gap-2">
              ✓ Recording complete
            </div>
          )}
        </div>
      </div>

      <TranscriptionPreview
        isOpen={showPreview}
        onClose={handleClosePreview}
        text={transcribedText}
      />
    </>
  );
};

export default RecorderButton;
