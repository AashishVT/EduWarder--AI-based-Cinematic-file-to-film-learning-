import React, { useState, useEffect } from 'react';
import axios from 'axios';
import LeftSidebar from './components/LeftSidebar';
import MainContent from './components/MainContent';
import RightSidebar from './components/RightSidebar';

export interface HistoryItem {
  id: string;
  title: string;
  thumbnail: string;
  embedCode: string;
  voice: string;
  input: string;
  createdAt: string;
}

export interface Settings {
  language: string;
  timeMinutes: number;
  timeSeconds: number;
  outputType: 'summary' | 'audio' | 'video';
  voice: string;
  videoType: 'animes' | 'cartoon';
  autoMode: boolean;
}

function App() {
  const [isLeftSidebarCollapsed, setIsLeftSidebarCollapsed] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [currentVideo, setCurrentVideo] = useState<HistoryItem | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [settings, setSettings] = useState<Settings>({
    language: 'Hindi',
    timeMinutes: 5,
    timeSeconds: 30,
    outputType: 'video',
    voice: 'Male',
    videoType: 'animes',
    autoMode: true,
  });

  // Load history on component mount
  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/history');
      if (response.data.success) {
        setHistory(response.data.data);
      }
    } catch (error) {
      console.error('Failed to load history:', error);
    }
  };

  const handleFileUpload = async (file: File) => {
    setIsProcessing(true);
    setCurrentVideo(null);

    try {
      const formData = new FormData();
      formData.append('document', file);

      const response = await axios.post('http://localhost:5000/api/process-document', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.success) {
        setCurrentVideo(response.data.data);
        await loadHistory(); // Refresh history
      }
    } catch (error) {
      console.error('Failed to process file:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleLinkSubmit = async (url: string) => {
    setIsProcessing(true);
    setCurrentVideo(null);

    try {
      const response = await axios.post('http://localhost:5000/api/process-link', { url });

      if (response.data.success) {
        setCurrentVideo(response.data.data);
        await loadHistory(); // Refresh history
      }
    } catch (error) {
      console.error('Failed to process link:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleHistoryItemClick = async (item: HistoryItem) => {
    try {
      const response = await axios.get(`http://localhost:5000/api/history/load/${item.id}`);
      if (response.data.success) {
        setCurrentVideo(response.data.data);
        setIsProcessing(false);
      }
    } catch (error) {
      console.error('Failed to load history item:', error);
    }
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white font-inter flex overflow-hidden">
      {/* Left Sidebar */}
      <LeftSidebar
        isCollapsed={isLeftSidebarCollapsed}
        onToggleCollapse={() => setIsLeftSidebarCollapsed(!isLeftSidebarCollapsed)}
        history={history}
        onHistoryItemClick={handleHistoryItemClick}
      />

      {/* Main Content */}
      <MainContent
        onFileUpload={handleFileUpload}
        onLinkSubmit={handleLinkSubmit}
        isProcessing={isProcessing}
        currentVideo={currentVideo}
      />

      {/* Right Sidebar */}
      <RightSidebar
        settings={settings}
        onSettingsChange={setSettings}
      />
    </div>
  );
}

export default App;