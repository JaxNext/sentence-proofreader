import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Editor } from '@/components/Editor';

jest.mock('@/hooks/useTextAnalysis', () => ({
  useTextAnalysis: () => ({
    analyze: jest.fn(),
    isAnalyzing: false,
    feedback: null,
  }),
}));

describe('Editor', () => {
  it('should render the editor textarea', () => {
    render(<Editor />);
    const textarea = screen.getByRole('textbox');
    expect(textarea).toBeInTheDocument();
  });

  it('should allow text input', () => {
    render(<Editor />);
    const textarea = screen.getByRole('textbox');
    fireEvent.change(textarea, { target: { value: 'Hello world' } });
    expect(textarea).toHaveValue('Hello world');
  });

  it('should display placeholder text', () => {
    render(<Editor />);
    const textarea = screen.getByPlaceholderText(/start typing/i);
    expect(textarea).toBeInTheDocument();
  });

  it('should trigger analysis after typing pause', async () => {
    const mockAnalyze = jest.fn();
    jest.doMock('@/hooks/useTextAnalysis', () => ({
      useTextAnalysis: () => ({
        analyze: mockAnalyze,
        isAnalyzing: false,
        feedback: null,
      }),
    }));

    render(<Editor />);
    const textarea = screen.getByRole('textbox');
    fireEvent.change(textarea, { target: { value: 'This is a test sentence' } });

    await waitFor(() => {
      expect(mockAnalyze).toHaveBeenCalled();
    }, { timeout: 1000 });
  });
});
