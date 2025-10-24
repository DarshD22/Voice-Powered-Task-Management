import React from "react";
import { CheckSquare } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <CheckSquare className="text-primary-600" size={32} />
            <h1 className="text-2xl font-bold text-gray-900">Task Manager</h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-500">
              Voice-powered task management
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
