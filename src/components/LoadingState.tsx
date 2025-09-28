import React, { useState, useEffect } from 'react';
import { Film, Sparkles } from 'lucide-react';

const LoadingState: React.FC = () => {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  const messages = [
    "Processing Abstract...",
    "Crafting your Cinematic Story in Real-time...",
    "Adding Visual Effects...",
    "Generating Narrative Flow...",
    "Almost Ready for the Big Screen..."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessageIndex((prev) => (prev + 1) % messages.length);
    }, 600);

    return () => clearInterval(interval);
  }, [messages.length]);

  return (
    <div className="flex flex-col items-center justify-center space-y-8 text-center">
      {/* Main Spinner */}
      <div className="relative">
        {/* Outer ring */}
        <div className="w-24 h-24 border-4 border-gray-700 rounded-full animate-spin border-t-blue-500 border-r-purple-500"></div>
        
        {/* Inner content */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center animate-pulse">
            <Film className="w-8 h-8 text-white" />
          </div>
        </div>

        {/* Floating particles */}
        <div className="absolute -top-2 -left-2 w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
        <div className="absolute -top-1 -right-3 w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute -bottom-2 -right-2 w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
        <div className="absolute -bottom-1 -left-3 w-1.5 h-1.5 bg-yellow-400 rounded-full animate-bounce" style={{ animationDelay: '1.5s' }}></div>
      </div>

      {/* Loading Messages */}
      <div className="space-y-4">
        <div className="flex items-center justify-center space-x-2">
          <Sparkles className="w-5 h-5 text-yellow-400 animate-pulse" />
          <h2 className="text-2xl font-bold text-white">
            Creating Magic
          </h2>
          <Sparkles className="w-5 h-5 text-yellow-400 animate-pulse" />
        </div>
        
        <div className="h-16 flex items-center justify-center">
          <p className="text-lg text-gray-300 font-medium transition-all duration-300 max-w-md">
            {messages[currentMessageIndex]}
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-80 bg-gray-700 rounded-full h-2 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 h-full rounded-full animate-pulse"></div>
        </div>
      </div>

      {/* Additional visual elements */}
      <div className="flex space-x-2">
        <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"></div>
        <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
        <div className="w-3 h-3 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
      </div>
    </div>
  );
};

export default LoadingState;