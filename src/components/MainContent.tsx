import React from 'react';
import FileUploadArea from './FileUploadArea';
import LoadingState from './LoadingState';
import VideoPlayer from './VideoPlayer';
import { HistoryItem } from '../App';

interface MainContentProps {
  onFileUpload: (file: File) => void;
  onLinkSubmit: (url: string) => void;
  isProcessing: boolean;
  currentVideo: HistoryItem | null;
}

const MainContent: React.FC<MainContentProps> = ({
  onFileUpload,
  onLinkSubmit,
  isProcessing,
  currentVideo,
}) => {
  return (
    <div className="flex-1 flex flex-col bg-[#1a1a1a] relative">
      {/* Main content area */}
      <div className="flex-1 flex items-center justify-center p-8">
        {isProcessing ? (
          <LoadingState />
        ) : currentVideo ? (
          <VideoPlayer video={currentVideo} />
        ) : (
          <FileUploadArea onFileUpload={onFileUpload} onLinkSubmit={onLinkSubmit} />
        )}
      </div>

      {/* Chat Input (Future functionality) */}
      <div className="p-6 border-t border-gray-700">
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Explain your concept..."
              className="w-full bg-[#2a2a2a] border border-gray-600 rounded-xl px-6 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
              disabled
            />
            <button className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-blue-500 hover:bg-blue-600 p-2 rounded-lg transition-colors">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContent;