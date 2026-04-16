'use client';

import { useState } from 'react';
import type { Feedback, Correction } from '@write-right/types';
import { FeedbackItem } from './FeedbackItem';

interface SidebarProps {
  feedback: Feedback | null;
  originalText: string;
  isLoading?: boolean;
  onApply: (correction: Correction) => void;
  onDismiss: (correctionIndex: number) => void;
}

export function Sidebar({ feedback, originalText, isLoading = false, onApply, onDismiss }: SidebarProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const handleItemClick = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const corrections = feedback?.corrections ?? [];

  return (
    <aside 
      className="w-80 h-full border-l border-gray-200 bg-white overflow-y-auto"
      data-testid="sidebar"
    >
      <div className="p-4">
        <h2 className="text-lg font-semibold mb-4">Suggestions</h2>
        
        {isLoading && (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
            <span className="ml-2 text-gray-500">Analyzing...</span>
          </div>
        )}
        
        {!isLoading && corrections.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No suggestions yet. Keep typing!
          </div>
        )}
        
        <div className="space-y-3">
          {corrections.map((correction, index) => (
            <FeedbackItem
              key={`${correction.startIndex}-${correction.endIndex}`}
              correction={correction}
              originalText={originalText}
              isExpanded={expandedIndex === index}
              onClick={() => handleItemClick(index)}
              onApply={() => onApply(correction)}
              onDismiss={() => onDismiss(index)}
            />
          ))}
        </div>
      </div>
    </aside>
  );
}
