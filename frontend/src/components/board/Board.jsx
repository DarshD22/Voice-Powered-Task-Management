import React, { useEffect } from "react";
import { DragDropContext } from "@hello-pangea/dnd";
import { motion } from "framer-motion";
import Column from "./Column";
import useTasksStore from "../../hooks/useTasksStore";
import { CATEGORIES } from "../../utils/constants";
import { Loader2 } from "lucide-react";

const Board = () => {
  const { tasks, loading, error, fetchTasks, updateTask } = useTasksStore();

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleDragEnd = async (result) => {
    const { destination, source, draggableId } = result;

    // Dropped outside any droppable
    if (!destination) return;

    // Dropped in same position
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const taskId = parseInt(draggableId);
    const sourceCategory = source.droppableId;
    const destCategory = destination.droppableId;

    // If moved to different category
    if (sourceCategory !== destCategory) {
      try {
        await updateTask(taskId, { category: destCategory });
        await fetchTasks(); // Refresh to get correct positions
      } catch (err) {
        console.error("Failed to update task category:", err);
      }
    }
    // If reordered within same category
    else {
      // Handle reordering logic here if needed
      // For now, we'll just refresh
      await fetchTasks();
    }
  };

  // Group tasks by category
  const tasksByCategory = CATEGORIES.reduce((acc, category) => {
    acc[category] = tasks.filter((task) => task.category === category);
    return acc;
  }, {});

  if (loading && tasks.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="animate-spin text-primary-600" size={40} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-800">Error: {error}</p>
      </div>
    );
  }

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {CATEGORIES.map((category) => (
          <Column
            key={category}
            category={category}
            tasks={tasksByCategory[category]}
          />
        ))}
      </div>
    </DragDropContext>
  );
};

export default Board;
