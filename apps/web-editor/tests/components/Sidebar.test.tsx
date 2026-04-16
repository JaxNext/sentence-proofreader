import { render, screen } from '@testing-library/react';
import { Sidebar } from '@/components/Sidebar';
import type { Feedback } from '@write-right/types';

const mockFeedback: Feedback[] = [
  {
    id: '1',
    sessionId: 'session-1',
    originalText: 'I goes to the store',
    suggestedText: 'I go to the store',
    explanation: 'Use "go" instead of "goes" with "I"',
    category: 'grammar',
    confidence: 0.95,
    position: { start: 0, end: 16 },
    createdAt: new Date(),
  },
];

describe('Sidebar', () => {
  it('should render sidebar when feedback exists', () => {
    render(<Sidebar feedback={mockFeedback} onApply={() => {}} onDismiss={() => {}} />);
    expect(screen.getByText('I goes to the store')).toBeInTheDocument();
  });

  it('should display suggestion text', () => {
    render(<Sidebar feedback={mockFeedback} onApply={() => {}} onDismiss={() => {}} />);
    expect(screen.getByText('I go to the store')).toBeInTheDocument();
  });

  it('should show explanation when feedback item is clicked', () => {
    render(<Sidebar feedback={mockFeedback} onApply={() => {}} onDismiss={() => {}} />);
    const feedbackItem = screen.getByText('I goes to the store');
    fireEvent.click(feedbackItem);
    expect(screen.getByText(/Use "go" instead of "goes"/i)).toBeInTheDocument();
  });

  it('should render empty state when no feedback', () => {
    render(<Sidebar feedback={[]} onApply={() => {}} onDismiss={() => {}} />);
    expect(screen.getByText(/no suggestions/i)).toBeInTheDocument();
  });

  it('should display loading state when analyzing', () => {
    render(<Sidebar feedback={[]} isLoading={true} onApply={() => {}} onDismiss={() => {}} />);
    expect(screen.getByText(/analyzing/i)).toBeInTheDocument();
  });
});