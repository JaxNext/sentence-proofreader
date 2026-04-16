import type { FeedbackRequest, FeedbackResponse, Feedback, WritingContext } from '@write-right/types';

function generateMockFeedback(content: string, context: WritingContext): Feedback[] {
  const suggestions: Feedback[] = [];
  
  if (content.toLowerCase().includes('i goes')) {
    suggestions.push({
      id: crypto.randomUUID(),
      sessionId: crypto.randomUUID(),
      originalText: 'I goes',
      suggestedText: 'I go',
      explanation: 'Use "go" instead of "goes" with the subject "I". This is a grammar rule for present simple tense.',
      category: 'grammar',
      confidence: 0.95,
      position: { start: 0, end: 6 },
      createdAt: new Date(),
    });
  }

  if (content.toLowerCase().includes('very good')) {
    suggestions.push({
      id: crypto.randomUUID(),
      sessionId: crypto.randomUUID(),
      originalText: 'very good',
      suggestedText: 'excellent',
      explanation: '"Excellent" is more professional and precise than "very good" in business contexts.',
      category: 'vocabulary',
      confidence: 0.88,
      position: { start: content.toLowerCase().indexOf('very good'), end: content.toLowerCase().indexOf('very good') + 9 },
      createdAt: new Date(),
    });
  }

  if (context === 'formal' && content.toLowerCase().includes('hey')) {
    suggestions.push({
      id: crypto.randomUUID(),
      sessionId: crypto.randomUUID(),
      originalText: 'hey',
      suggestedText: 'hello',
      explanation: 'Use "hello" instead of "hey" in formal communications.',
      category: 'tone',
      confidence: 0.92,
      position: { start: content.toLowerCase().indexOf('hey'), end: content.toLowerCase().indexOf('hey') + 3 },
      createdAt: new Date(),
    });
  }

  return suggestions;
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