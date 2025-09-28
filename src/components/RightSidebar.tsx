import React from 'react';
import { Settings as SettingsType } from '../App';

interface RightSidebarProps {
  settings: SettingsType;
  onSettingsChange: (settings: SettingsType) => void;
}

const RightSidebar: React.FC<RightSidebarProps> = ({
  settings,
  onSettingsChange,
}) => {
  const updateSetting = <K extends keyof SettingsType>(
    key: K,
    value: SettingsType[K]
  ) => {
    onSettingsChange({
      ...settings,
      [key]: value,
    });
  };

  return (
    <div className="w-80 bg-[#202020] border-l border-gray-700 flex-shrink-0 p-6 overflow-y-auto">
      {/* Auto Mode Toggle */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <label className="text-lg font-semibold text-white">Auto mode</label>
          <div className="relative">
            <input
              type="checkbox"
              checked={settings.autoMode}
              onChange={(e) => updateSetting('autoMode', e.target.checked)}
              className="sr-only"
            />
            <div
              className={`w-12 h-6 rounded-full cursor-pointer transition-colors ${
                settings.autoMode ? 'bg-blue-500' : 'bg-gray-600'
              }`}
              onClick={() => updateSetting('autoMode', !settings.autoMode)}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full shadow-md transition-transform transform ${
                  settings.autoMode ? 'translate-x-6' : 'translate-x-0.5'
                } mt-0.5`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Settings Form */}
      <div className="space-y-6">
        {/* Language */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Language
          </label>
          <select
            value={settings.language}
            onChange={(e) => updateSetting('language', e.target.value)}
            className="w-full bg-[#2a2a2a] border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          >
            <option value="Hindi">Hindi</option>
            <option value="English">English</option>
            <option value="Spanish">Spanish</option>
            <option value="French">French</option>
          </select>
        </div>

        {/* Time */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Time
          </label>
          <div className="flex space-x-2">
            <div className="flex-1">
              <input
                type="number"
                value={settings.timeMinutes}
                onChange={(e) => updateSetting('timeMinutes', parseInt(e.target.value) || 0)}
                min="0"
                max="59"
                className="w-full bg-[#2a2a2a] border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                placeholder="Min"
              />
              <label className="text-xs text-gray-400 mt-1">minutes</label>
            </div>
            <div className="flex-1">
              <input
                type="number"
                value={settings.timeSeconds}
                onChange={(e) => updateSetting('timeSeconds', parseInt(e.target.value) || 0)}
                min="0"
                max="59"
                className="w-full bg-[#2a2a2a] border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                placeholder="Sec"
              />
              <label className="text-xs text-gray-400 mt-1">seconds</label>
            </div>
          </div>
        </div>

        {/* Output Type */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-3">
            Output Type
          </label>
          <div className="space-y-2">
            {(['summary', 'audio', 'video'] as const).map((type) => (
              <label key={type} className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="outputType"
                  value={type}
                  checked={settings.outputType === type}
                  onChange={(e) => updateSetting('outputType', e.target.value as any)}
                  className="w-4 h-4 text-blue-500 bg-[#2a2a2a] border-gray-600 focus:ring-blue-500 focus:ring-2"
                />
                <span className="text-white capitalize">{type}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Voice */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Voice
          </label>
          <select
            value={settings.voice}
            onChange={(e) => updateSetting('voice', e.target.value)}
            className="w-full bg-[#2a2a2a] border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          >
            <option value="Male">👨 Male</option>
            <option value="Female">👩 Female</option>
            <option value="Other">🤖 Other</option>
          </select>
        </div>

        {/* Video Type */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-3">
            Video Type
          </label>
          <div className="grid grid-cols-1 gap-3">
            {(['animes', 'cartoon'] as const).map((type) => (
              <div
                key={type}
                onClick={() => updateSetting('videoType', type)}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  settings.videoType === type
                    ? 'border-blue-500 bg-blue-500/10'
                    : 'border-gray-600 bg-[#2a2a2a] hover:border-gray-500'
                }`}
              >
                <div className="text-center">
                  <div className="text-2xl mb-2">
                    {type === 'animes' ? '🎭' : '🎨'}
                  </div>
                  <p className="text-white font-medium capitalize">{type}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    {type === 'animes' ? 'Anime Style' : 'Cartoon Style'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightSidebar;