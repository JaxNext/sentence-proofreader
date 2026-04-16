'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { Editor } from './Editor';
import { Sidebar } from './Sidebar';
import { useTextAnalysis } from '@/hooks/useTextAnalysis';
import { copyToClipboard } from '@/lib/clipboard';
import { logFeedbackInteraction } from '@/lib/logger';

export function EditorLayout() {
  const { analyze, isAnalyzing, feedback } = useTextAnalysis();
  const [copied, setCopied] = useState(false);
  const contentRef = useRef('');

  const handleContentChange = useCallback((content: string) => {
    contentRef.current = content;
    if (content.length > 10) {
      const timer = setTimeout(() => {
        analyze(content);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [analyze]);

  const handleApply = async (item: typeof feedback[0]) => {
    logFeedbackInteraction('suggestion_applied', { feedbackId: item.id });
    await copyToClipboard(item.suggestedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDismiss = (feedbackId: string) => {
    logFeedbackInteraction('suggestion_dismissed', { feedbackId });
  };

  const handleCopy = async () => {
    if (contentRef.current) {
      await copyToClipboard(contentRef.current);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      logFeedbackInteraction('text_copied', { contentLength: contentRef.current.length });
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <div className="flex-1 flex flex-col min-w-0">
        <header className="border-b border-gray-200 px-6 py-3 flex items-center justify-between bg-white shrink-0">
          <h1 className="text-xl font-semibold text-gray-900">WriteRight</h1>
          <button
            onClick={handleCopy}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
          >
            {copied ? '✓ Copied!' : 'Copy Text'}
          </button>
        </header>
        <main className="flex-1 flex min-h-0">
          <Editor onContentChange={handleContentChange} isAnalyzing={isAnalyzing} />
        </main>
      </div>
      <Sidebar
        feedback={feedback}
        isLoading={isAnalyzing}
        onApply={handleApply}
        onDismiss={handleDismiss}
      />
    </div>
  );
}