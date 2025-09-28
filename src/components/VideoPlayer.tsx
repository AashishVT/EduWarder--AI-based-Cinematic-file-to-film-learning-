import React from 'react';
import { Play, Download, Share2 } from 'lucide-react';
import { HistoryItem } from '../App';

interface VideoPlayerProps {
  video: HistoryItem;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ video }) => {
  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Video Title */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-white">{video.title}</h1>
        <p className="text-gray-400">Generated from: {video.input}</p>
      </div>

      {/* Video Container */}
      <div className="relative bg-black rounded-2xl overflow-hidden shadow-2xl">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 blur-xl -z-10"></div>
        
        {/* Video Player */}
        <div 
          className="w-full aspect-video"
          dangerouslySetInnerHTML={{ __html: video.embedCode }}
        />
      </div>

      {/* Video Controls */}
      <div className="flex items-center justify-center space-x-4">
        <button className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg text-white font-medium transition-colors">
          <Download className="w-4 h-4" />
          <span>Download</span>
        </button>
        
        <button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-white font-medium transition-colors">
          <Share2 className="w-4 h-4" />
          <span>Share</span>
        </button>
        
        <button className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg text-white font-medium transition-colors">
          <Play className="w-4 h-4" />
          <span>Replay</span>
        </button>
      </div>

      {/* Video Info */}
      <div className="bg-[#2a2a2a] rounded-xl p-6 border border-gray-700">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-gray-400 text-sm">Voice</p>
            <p className="text-white font-medium">{video.voice === 'M' ? 'Male' : video.voice === 'F' ? 'Female' : 'Other'}</p>
          </div>
          <div className="text-center">
            <p className="text-gray-400 text-sm">Generated</p>
            <p className="text-white font-medium">{new Date(video.createdAt).toLocaleDateString()}</p>
          </div>
          <div className="text-center">
            <p className="text-gray-400 text-sm">Type</p>
            <p className="text-white font-medium">Cinematic Story</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;