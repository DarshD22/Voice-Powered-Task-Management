import React, { useState } from 'react';
import { Draggable } from '@hello-pangea/dnd';
import { motion } from 'framer-motion';
import { Calendar, Clock, Edit2, Trash2, CheckCircle } from 'lucide-react';
import { formatDate, getRelativeTime, isOverdue } from '../../utils/formatDate';
import { PRIORITIES, IMPACTS } from '../../utils/constants';
import TaskEditorModal from '../task/TaskEditorModal';
import CompletedModal from '../task/CompletedModal';
import useTasksStore from '../../hooks/useTasksStore';

const TaskCard = ({ task, index }) => {
  const [showEditor, setShowEditor] = useState(false);
  const [showCompleted, setShowCompleted] = useState(false);
  const { deleteTask, completeTask } = useTasksStore();
  
  const priority = PRIORITIES[task.priority] || PRIORITIES.P2;
  const impact = IMPACTS[task.impact] || IMPACTS.Medium;
  
  // Handle both camelCase (dueDate) and snake_case (due_date) from backend
  const dueDate = task.dueDate || task.due_date;
  
  const priorityColors = {
    red: 'bg-red-100 text-red-700 border-red-300',
    yellow: 'bg-yellow-100 text-yellow-700 border-yellow-300',
    green: 'bg-green-100 text-green-700 border-green-300',
  };
  
  const handleDelete = async (e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTask(task.id);
      } catch (err) {
        alert('Failed to delete task');
      }
    }
  };
  
  const handleComplete = async (e) => {
    e.stopPropagation();
    try {
      await completeTask(task.id);
      setShowCompleted(true);
    } catch (err) {
      alert('Failed to complete task');
    }
  };
  
  return (
    <>
      <Draggable draggableId={String(task.id)} index={index}>
        {(provided, snapshot) => (
          <motion.div
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ scale: 1.02 }}
            className={`card p-4 cursor-pointer transition-shadow hover:shadow-md ${
              snapshot.isDragging ? 'shadow-lg rotate-2' : ''
            }`}
            onClick={() => setShowEditor(true)}
          >
            {/* Priority Badge */}
            <div className="flex items-center justify-between mb-2">
              <span className={`text-xs px-2 py-1 rounded border ${priorityColors[priority.color]}`}>
                {priority.label}
              </span>
              
              <div className="flex items-center gap-1">
                <button
                  onClick={handleComplete}
                  className="p-1 hover:bg-green-100 rounded transition"
                  title="Complete task"
                >
                  <CheckCircle size={16} className="text-green-600" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowEditor(true);
                  }}
                  className="p-1 hover:bg-blue-100 rounded transition"
                  title="Edit task"
                >
                  <Edit2 size={16} className="text-blue-600" />
                </button>
                <button
                  onClick={handleDelete}
                  className="p-1 hover:bg-red-100 rounded transition"
                  title="Delete task"
                >
                  <Trash2 size={16} className="text-red-600" />
                </button>
              </div>
            </div>
            
            {/* Title */}
            <h4 className="font-semibold text-gray-900 mb-2 line-clamp-2">
              {task.title}
            </h4>
            
            {/* Description */}
            {task.description && (
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                {task.description}
              </p>
            )}
            
            {/* Meta Info */}
            <div className="space-y-2">
              {dueDate && (
                <div className={`flex items-center gap-2 text-xs ${
                  isOverdue(dueDate) ? 'text-red-600 font-medium' : 'text-gray-500'
                }`}>
                  <Calendar size={14} />
                  <span>{getRelativeTime(dueDate)}</span>
                  <span className="text-gray-400">•</span>
                  <span>{formatDate(dueDate)}</span>
                </div>
              )}
              
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Clock size={14} />
                <span>{impact.label}</span>
              </div>
            </div>
          </motion.div>
        )}
      </Draggable>
      
      <TaskEditorModal
        isOpen={showEditor}
        onClose={() => setShowEditor(false)}
        task={task}
      />
      
      <CompletedModal
        isOpen={showCompleted}
        onClose={() => setShowCompleted(false)}
        task={task}
      />
    </>
  );
};

export default TaskCard;

