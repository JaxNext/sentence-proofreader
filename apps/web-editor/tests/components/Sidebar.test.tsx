import { render, screen, fireEvent } from '@testing-library/react';
import { Sidebar } from '@/components/Sidebar';
import type { Feedback } from '@write-right/types';

const mockFeedback: Feedback = {
  correctedInput: 'I go to the store',
  corrections: [
    {
      correction: 'go',
      startIndex: 2,
      endIndex: 6,
      types: ['grammar'],
    },
  ],
};

const originalText = 'I goes to the store';

describe('Sidebar', () => {
  it('should render sidebar when feedback exists', () => {
    render(<Sidebar feedback={mockFeedback} originalText={originalText} onApply={() => {}} onDismiss={() => {}} />);
    expect(screen.getByText('goes')).toBeInTheDocument();
  });

  it('should display correction text', () => {
    render(<Sidebar feedback={mockFeedback} originalText={originalText} onApply={() => {}} onDismiss={() => {}} />);
    expect(screen.getByText('go')).toBeInTheDocument();
  });

  it('should show apply button when correction item is clicked', () => {
    render(<Sidebar feedback={mockFeedback} originalText={originalText} onApply={() => {}} onDismiss={() => {}} />);
    const correctionItem = screen.getByText('goes');
    fireEvent.click(correctionItem);
    expect(screen.getByRole('button', { name: /apply/i })).toBeInTheDocument();
  });

  it('should render empty state when no feedback', () => {
    render(<Sidebar feedback={null} originalText="" onApply={() => {}} onDismiss={() => {}} />);
    expect(screen.getByText(/no suggestions/i)).toBeInTheDocument();
  });

  it('should display loading state when analyzing', () => {
    render(<Sidebar feedback={null} originalText="" isLoading={true} onApply={() => {}} onDismiss={() => {}} />);
    expect(screen.getByText(/analyzing/i)).toBeInTheDocument();
  });
});
