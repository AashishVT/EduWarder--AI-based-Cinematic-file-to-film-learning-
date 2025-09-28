import React from 'react';
import { HistoryItem as HistoryItemType } from '../App';

interface HistoryItemProps {
  item: HistoryItemType;
  onClick: () => void;
}

const HistoryItem: React.FC<HistoryItemProps> = ({ item, onClick }) => {
  const formatTimeAgo = (dateString: string) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    
    return date.toLocaleDateString();
  };

  return (
    <div
      onClick={onClick}
      className="flex items-start p-3 bg-[#2a2a2a] hover:bg-[#333333] rounded-lg cursor-pointer transition-all duration-200 border border-gray-700 hover:border-gray-600"
    >
      {/* Thumbnail */}
      <div className="w-12 h-8 bg-gray-600 rounded-md overflow-hidden flex-shrink-0 mr-3">
        <img
          src={item.thumbnail}
          alt={item.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.style.display = 'none';
            target.parentElement!.innerHTML = `
              <div class="w-full h-full bg-gray-600 flex items-center justify-center">
                <span class="text-xs text-gray-400">IMG</span>
              </div>
            `;
          }}
        />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-medium text-white truncate">
          {item.title}
        </h3>
        <p className="text-xs text-gray-400 mt-1">
          {formatTimeAgo(item.createdAt)}
        </p>
      </div>

      {/* Voice indicator */}
      <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-xs font-medium text-white ml-2 flex-shrink-0">
        {item.voice}
      </div>
    </div>
  );
};

export default HistoryItem;