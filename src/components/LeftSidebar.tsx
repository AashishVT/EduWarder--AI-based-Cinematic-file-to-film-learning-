import React from 'react';
import { Menu } from 'lucide-react';
import HistoryItem from './HistoryItem';
import { HistoryItem as HistoryItemType } from '../App';

interface LeftSidebarProps {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  history: HistoryItemType[];
  onHistoryItemClick: (item: HistoryItemType) => void;
}

const LeftSidebar: React.FC<LeftSidebarProps> = ({
  isCollapsed,
  onToggleCollapse,
  history,
  onHistoryItemClick,
}) => {
  return (
    <div
      className={`bg-[#202020] border-r border-gray-700 transition-all duration-300 ease-in-out ${
        isCollapsed ? 'w-12' : 'w-80'
      } flex-shrink-0`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        <button
          onClick={onToggleCollapse}
          className="p-1 hover:bg-gray-700 rounded-md transition-colors"
        >
          <Menu size={20} className="text-gray-300" />
        </button>
        {!isCollapsed && (
          <h2 className="text-lg font-semibold text-white">History</h2>
        )}
      </div>

      {/* History List */}
      {!isCollapsed && (
        <div className="flex-1 overflow-y-auto">
          {history.length === 0 ? (
            <div className="p-4 text-center text-gray-500">
              <p>No history yet</p>
              <p className="text-sm mt-2">Upload a file to get started</p>
            </div>
          ) : (
            <div className="p-2 space-y-2">
              {history.map((item) => (
                <HistoryItem
                  key={item.id}
                  item={item}
                  onClick={() => onHistoryItemClick(item)}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default LeftSidebar;