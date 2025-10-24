import React from "react";
import Modal from "../common/Modal";
import { CheckCircle } from "lucide-react";
import Button from "../common/Button";

const TranscriptionPreview = ({ isOpen, onClose, text }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Tasks Created!" size="md">
      <div className="space-y-4">
        <div className="flex items-center gap-3 text-green-600">
          <CheckCircle size={24} />
          <p className="font-medium">
            Your tasks have been created successfully!
          </p>
        </div>

        {text && (
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-sm font-medium text-gray-700 mb-2">
              Transcribed Text:
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">{text}</p>
          </div>
        )}

        <div className="pt-4 flex justify-end">
          <Button onClick={onClose}>View Tasks</Button>
        </div>
      </div>
    </Modal>
  );
};

export default TranscriptionPreview;
