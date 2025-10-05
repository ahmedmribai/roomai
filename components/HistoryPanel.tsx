"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

interface HistoryItem {
  id: string;
  originalImage: string;
  generatedImage: string;
  roomType: string;
  theme: string;
  timestamp: number;
}

interface HistoryPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectHistory: (item: HistoryItem) => void;
  className?: string;
}

export default function HistoryPanel({ isOpen, onClose, onSelectHistory, className = '' }: HistoryPanelProps) {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'room' | 'theme'>('newest');

  useEffect(() => {
    // Load history from localStorage
    const savedHistory = localStorage.getItem('roomai-history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (error) {
        console.error('Failed to parse history:', error);
      }
    }
  }, []);

  const sortedHistory = [...history].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return b.timestamp - a.timestamp;
      case 'oldest':
        return a.timestamp - b.timestamp;
      case 'room':
        return a.roomType.localeCompare(b.roomType);
      case 'theme':
        return a.theme.localeCompare(b.theme);
      default:
        return 0;
    }
  });

  const deleteHistoryItem = (id: string) => {
    const updatedHistory = history.filter(item => item.id !== id);
    setHistory(updatedHistory);
    localStorage.setItem('roomai-history', JSON.stringify(updatedHistory));
  };

  const clearAllHistory = () => {
    if (confirm('Are you sure you want to clear all history? This action cannot be undone.')) {
      setHistory([]);
      localStorage.removeItem('roomai-history');
    }
  };

  if (!isOpen) return null;

  return (
    <div className={`fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 ${className}`}>
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b dark:border-gray-700">
          <div className="flex items-center space-x-4">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Generation History
            </h2>
            <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded-full text-sm">
              {history.length} {history.length === 1 ? 'item' : 'items'}
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="px-3 py-1 rounded border dark:bg-gray-700 dark:border-gray-600 dark:text-white text-sm"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="room">By Room Type</option>
              <option value="theme">By Theme</option>
            </select>
            
            {history.length > 0 && (
              <button
                onClick={clearAllHistory}
                className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700 transition-colors duration-200"
              >
                Clear All
              </button>
            )}
            
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors duration-200"
            >
              <svg className="w-5 h-5 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {history.length === 0 ? (
            <div className="text-center py-12">
              <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No history yet</h3>
              <p className="text-gray-500 dark:text-gray-400">
                Your generated rooms will appear here for easy access and comparison.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {sortedHistory.map((item) => (
                <div key={item.id} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                  <div className="flex space-x-2 mb-3">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 dark:text-white text-sm">Original</h4>
                      <div className="relative aspect-square rounded overflow-hidden">
                        <Image
                          src={item.originalImage}
                          alt="Original room"
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 dark:text-white text-sm">Generated</h4>
                      <div className="relative aspect-square rounded overflow-hidden">
                        <Image
                          src={item.generatedImage}
                          alt="Generated room"
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded">
                        {item.roomType}
                      </span>
                      <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded">
                        {item.theme}
                      </span>
                    </div>
                    
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {new Date(item.timestamp).toLocaleDateString()}
                    </p>
                    
                    <div className="flex space-x-2 pt-2">
                      <button
                        onClick={() => onSelectHistory(item)}
                        className="flex-1 bg-blue-600 text-white px-3 py-1 rounded text-xs hover:bg-blue-700 transition-colors duration-200"
                      >
                        Use Again
                      </button>
                      <button
                        onClick={() => deleteHistoryItem(item.id)}
                        className="bg-red-600 text-white px-3 py-1 rounded text-xs hover:bg-red-700 transition-colors duration-200"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Helper function to save to history
export const saveToHistory = (
  originalImage: string,
  generatedImage: string,
  roomType: string,
  theme: string
) => {
  const historyItem: HistoryItem = {
    id: Date.now().toString(),
    originalImage,
    generatedImage,
    roomType,
    theme,
    timestamp: Date.now(),
  };

  const existingHistory = JSON.parse(localStorage.getItem('roomai-history') || '[]');
  const updatedHistory = [historyItem, ...existingHistory].slice(0, 50); // Keep only last 50 items
  
  localStorage.setItem('roomai-history', JSON.stringify(updatedHistory));
};
