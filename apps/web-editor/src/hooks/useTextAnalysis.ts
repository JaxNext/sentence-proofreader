import { useState, useCallback } from 'react';
import type { Feedback, WritingContext } from '@write-right/types';
import { analyzeText } from '@/services/feedbackApi';
import { logFeedbackInteraction } from '@/lib/logger';

interface UseTextAnalysisReturn {
  analyze: (content: string, context?: WritingContext) => Promise<void>;
  isAnalyzing: boolean;
  feedback: Feedback | null;
  error: Error | null;
}

export function useTextAnalysis(): UseTextAnalysisReturn {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [error, setError] = useState<Error | null>(null);

  const analyze = useCallback(async (content: string, context: WritingContext = 'formal') => {
    if (content.length < 10) {
      setFeedback(null);
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      const startTime = performance.now();
      const result = await analyzeText(content, context);
      const duration = performance.now() - startTime;

      setFeedback(result.feedback);
      
      logFeedbackInteraction('text_analyzed', {
        contentLength: content.length,
        feedbackCount: result.feedback.corrections.length,
        processingTime: duration,
        context,
      });
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Analysis failed'));
      logFeedbackInteraction('analysis_error', { error: err instanceof Error ? err.message : 'Unknown error' });
    } finally {
      setIsAnalyzing(false);
    }
  }, []);

  return { analyze, isAnalyzing, feedback, error };
}
