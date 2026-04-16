'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { Editor } from './Editor';
import { Sidebar } from './Sidebar';
import { useTextAnalysis } from '@/hooks/useTextAnalysis';
import { copyToClipboard } from '@/lib/clipboard';
import { logFeedbackInteraction } from '@/lib/logger';
import type { Correction } from '@write-right/types';

export function EditorLayout() {
  const { analyze, isAnalyzing, feedback } = useTextAnalysis();
  const [copied, setCopied] = useState(false);
  const contentRef = useRef('');

  const handleSubmit = useCallback((content: string) => {
    contentRef.current = content;
    if (content.length > 10) {
      const timer = setTimeout(async() => {
        const sentences = content.split('.');
        for await (const sentence of sentences) {
           analyze(sentence);
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [analyze]);

  const handleApply = async (correction: Correction) => {
    logFeedbackInteraction('suggestion_applied', {
      correction: correction.correction,
      startIndex: correction.startIndex,
      endIndex: correction.endIndex,
    });
    const current = contentRef.current;
    const updated = current.slice(0, correction.startIndex) + correction.correction + current.slice(correction.endIndex);
    await copyToClipboard(updated);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDismiss = (correctionIndex: number) => {
    logFeedbackInteraction('suggestion_dismissed', { correctionIndex });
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
          <Editor onSubmit={handleSubmit} isAnalyzing={isAnalyzing} />
        </main>
      </div>
      <Sidebar
        feedback={feedback}
        originalText={contentRef.current}
        isLoading={isAnalyzing}
        onApply={handleApply}
        onDismiss={handleDismiss}
      />
    </div>
  );
}
