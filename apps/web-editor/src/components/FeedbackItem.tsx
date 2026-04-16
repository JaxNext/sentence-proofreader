'use client';

import type { Correction, FeedbackCategory } from '@write-right/types';

interface FeedbackItemProps {
  correction: Correction;
  originalText: string;
  isExpanded: boolean;
  onClick: () => void;
  onApply: () => void;
  onDismiss: () => void;
}

export function FeedbackItem({ correction, originalText, isExpanded, onClick, onApply, onDismiss }: FeedbackItemProps) {
  const categoryColors: Record<FeedbackCategory, string> = {
    grammar: 'bg-red-100 text-red-800',
    style: 'bg-yellow-100 text-yellow-800',
    vocabulary: 'bg-blue-100 text-blue-800',
    tone: 'bg-purple-100 text-purple-800',
  };

  const originalSlice = originalText.slice(correction.startIndex, correction.endIndex);

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <button
        onClick={onClick}
        className="w-full p-3 text-left hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm text-red-600 line-through">{originalSlice}</p>
            <p className="text-sm font-medium text-green-600">{correction.correction}</p>
          </div>
          <div className="flex gap-1">
            {correction.types.map((type) => (
              <span key={type} className={`text-xs px-2 py-1 rounded bg-red-100 text-red-800`}>
                {type}
              </span>
            ))}
          </div>
        </div>
      </button>
      
      {isExpanded && (
        <div className="px-3 pb-3 border-t border-gray-100">
          <div className="flex gap-2 mt-3">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onApply();
              }}
              className="flex-1 px-3 py-1.5 text-sm bg-green-600 text-white rounded hover:bg-green-700"
            >
              Apply
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDismiss();
              }}
              className="flex-1 px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
