import type { FeedbackRequest, FeedbackResponse, Feedback, WritingContext } from '@write-right/types';

function generateMockFeedback(content: string, context: WritingContext): Feedback {
  const corrections: Feedback['corrections'] = [];

  if (content.toLowerCase().includes('i goes')) {
    const idx = content.toLowerCase().indexOf('i goes');
    corrections.push({
      correction: 'go',
      startIndex: idx + 2,
      endIndex: idx + 6,
      types: ['grammar'],
    });
  }

  if (content.toLowerCase().includes('very good')) {
    const idx = content.toLowerCase().indexOf('very good');
    corrections.push({
      correction: 'excellent',
      startIndex: idx,
      endIndex: idx + 9,
      types: ['vocabulary'],
    });
  }

  if (context === 'formal' && content.toLowerCase().includes('hey')) {
    const idx = content.toLowerCase().indexOf('hey');
    corrections.push({
      correction: 'hello',
      startIndex: idx,
      endIndex: idx + 3,
      types: ['tone'],
    });
  }

  const correctedInput = corrections.reduceRight(
    (text, c) => text.slice(0, c.startIndex) + c.correction + text.slice(c.endIndex),
    content
  );

  return {
    correctedInput,
    corrections,
  };
}

export async function analyzeText(content: string, context: WritingContext): Promise<FeedbackResponse> {
  await new Promise((resolve) => setTimeout(resolve, 300 + Math.random() * 500));

  const feedback = generateMockFeedback(content, context);

  return {
    feedback,
    processingTime: Math.floor(300 + Math.random() * 500),
  };
}

export async function submitFeedback(
  feedbackId: string,
  action: 'accept' | 'reject'
): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 100));

  console.log(`Feedback ${feedbackId} was ${action}ed`);
}
