import React, { useState, useRef } from 'react';
import { Upload, Link, Film } from 'lucide-react';

interface FileUploadAreaProps {
  onFileUpload: (file: File) => void;
  onLinkSubmit: (url: string) => void;
}

const FileUploadArea: React.FC<FileUploadAreaProps> = ({
  onFileUpload,
  onLinkSubmit,
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      onFileUpload(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      onFileUpload(files[0]);
    }
  };

  const handleLinkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (linkUrl.trim()) {
      onLinkSubmit(linkUrl.trim());
      setLinkUrl('');
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto text-center">
      {/* Main Upload Card */}
      <div
        className={`relative bg-[#2a2a2a] border-2 border-dashed rounded-2xl p-12 transition-all duration-300 ${
          isDragOver
            ? 'border-blue-500 bg-blue-500/10 scale-105'
            : 'border-gray-600 hover:border-gray-500 hover:bg-[#333333]'
        } shadow-2xl`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 opacity-0 hover:opacity-100 transition-opacity duration-500 blur-xl -z-10" />

        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept=".pdf,.doc,.docx,.txt"
          onChange={handleFileSelect}
        />

        {/* Upload Icon */}
        <div className="mb-6">
          <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Upload className="w-8 h-8 text-blue-400" />
          </div>
        </div>

        {/* Main Text */}
        <h2 className="text-3xl font-bold text-white mb-4">
          Drag your file
        </h2>

        {/* Supported formats */}
        <p className="text-gray-400 mb-8">
          PDF, DOC, DOCX, TXT files supported
        </p>

        {/* Or divider */}
        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-600"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-[#2a2a2a] text-gray-400">OR</span>
          </div>
        </div>

        {/* Link Input */}
        <form onSubmit={handleLinkSubmit} className="flex items-center space-x-3">
          <div className="flex-1 relative">
            <Link className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="url"
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              placeholder="Add link (https://example.com)"
              className="w-full bg-[#1a1a1a] border border-gray-600 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-xl text-white font-medium transition-colors flex items-center space-x-2"
            onClick={(e) => e.stopPropagation()}
          >
            <span>Submit</span>
          </button>
        </form>
      </div>

      {/* Footer Message */}
      <div className="mt-8 flex items-center justify-center space-x-2">
        <Film className="w-5 h-5 text-blue-400" />
        <p className="text-gray-400 text-lg font-medium">
          From Files to Films - AI-Powered Learning!
        </p>
      </div>
    </div>
  );
};

export default FileUploadArea;