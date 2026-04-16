'use client';

import { useState } from 'react';
import type { Feedback } from '@write-right/types';
import { FeedbackItem } from './FeedbackItem';

interface SidebarProps {
  feedback: Feedback[];
  isLoading?: boolean;
  onApply: (feedback: Feedback) => void;
  onDismiss: (feedbackId: string) => void;
}

export function Sidebar({ feedback, isLoading = false, onApply, onDismiss }: SidebarProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleItemClick = (feedbackId: string) => {
    setExpandedId(expandedId === feedbackId ? null : feedbackId);
  };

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
        
        {!isLoading && feedback.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No suggestions yet. Keep typing!
          </div>
        )}
        
        <div className="space-y-3">
          {feedback.map((item) => (
            <FeedbackItem
              key={item.id}
              feedback={item}
              isExpanded={expandedId === item.id}
              onClick={() => handleItemClick(item.id)}
              onApply={() => onApply(item)}
              onDismiss={() => onDismiss(item.id)}
            />
          ))}
        </div>
      </div>
    </aside>
  );
}