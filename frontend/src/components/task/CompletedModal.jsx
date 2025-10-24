import React from "react";
import Modal from "../common/Modal";
import Button from "../common/Button";
import { CheckCircle, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const CompletedModal = ({ isOpen, onClose, task }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="" size="sm">
      <div className="text-center space-y-6 py-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.5 }}
        >
          <CheckCircle className="mx-auto text-green-500" size={80} />
        </motion.div>

        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-gray-900">Task Completed!</h3>
          <p className="text-gray-600">
            Great job completing{" "}
            <span className="font-semibold">{task.title}</span>
          </p>
        </div>

        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <Sparkles className="mx-auto text-yellow-500" size={40} />
        </motion.div>

        <Button onClick={onClose} className="w-full">
          Continue
        </Button>
      </div>
    </Modal>
  );
};

export default CompletedModal;
