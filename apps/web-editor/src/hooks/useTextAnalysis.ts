import { useState, useCallback } from 'react';
import type { Feedback, WritingContext } from '@write-right/types';
import { analyzeText } from '@/services/feedbackApi';
import { logFeedbackInteraction } from '@/lib/logger';
import { proofread } from '@/lib/builtInProofreader';


interface UseTextAnalysisReturn {
  analyze: (content: string, context?: WritingContext) => Promise<void>;
  isAnalyzing: boolean;
  feedback: Feedback[] | [];
  error: Error | null;
}

export function useTextAnalysis(): UseTextAnalysisReturn {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [feedback, setFeedback] = useState<Feedback[] | []>([]);
  const [error, setError] = useState<Error | null>(null);

  const analyze = useCallback(async (content: string, context: WritingContext = 'formal') => {
    if (content.length < 10) {
      setFeedback([]);
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      const startTime = performance.now();
      const result = await proofread(content);
      const duration = performance.now() - startTime;

      setFeedback((prev) => [...prev, result]);
      
      logFeedbackInteraction('text_analyzed', {
        contentLength: content.length,
        feedbackCount: result.corrections.length,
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
