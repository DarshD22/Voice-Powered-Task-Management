import React from "react";
import { Droppable } from "@hello-pangea/dnd";
import { motion } from "framer-motion";
import TaskCard from "./TaskCard";
import { CATEGORY_COLORS, CATEGORY_ICONS } from "../../utils/constants";

const Column = ({ category, tasks }) => {
  const color = CATEGORY_COLORS[category] || "gray";
  const icon = CATEGORY_ICONS[category] || "📌";

  const colorClasses = {
    blue: "bg-blue-50 border-blue-200",
    purple: "bg-purple-50 border-purple-200",
    green: "bg-green-50 border-green-200",
    pink: "bg-pink-50 border-pink-200",
    gray: "bg-gray-50 border-gray-200",
  };

  const headerColorClasses = {
    blue: "bg-blue-100 text-blue-800",
    purple: "bg-purple-100 text-purple-800",
    green: "bg-green-100 text-green-800",
    pink: "bg-pink-100 text-pink-800",
    gray: "bg-gray-100 text-gray-800",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-lg border-2 ${colorClasses[color]} h-fit`}
    >
      {/* Column Header */}
      <div className={`px-4 py-3 rounded-t-lg ${headerColorClasses[color]}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">{icon}</span>
            <h3 className="font-semibold">{category}</h3>
          </div>
          <span className="text-sm font-medium bg-white bg-opacity-50 px-2 py-1 rounded">
            {tasks.length}
          </span>
        </div>
      </div>

      {/* Droppable Area */}
      <Droppable droppableId={category}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`p-3 space-y-3 min-h-[200px] transition-colors ${
              snapshot.isDraggingOver ? "bg-opacity-50" : ""
            }`}
          >
            {tasks.length === 0 ? (
              <div className="text-center py-8 text-gray-400 text-sm">
                No tasks yet
              </div>
            ) : (
              tasks.map((task, index) => (
                <TaskCard key={task.id} task={task} index={index} />
              ))
            )}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </motion.div>
  );
};

export default Column;
