import React from 'react';
import Header from '../components/layout/Header';
import RecorderButton from '../components/audio/RecorderButton';
import Board from '../components/board/Board';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Voice Recorder Section */}
          <RecorderButton />
          
          {/* Task Board */}
          <Board />
        </div>
      </main>
    </div>
  );
};

export default Home;

