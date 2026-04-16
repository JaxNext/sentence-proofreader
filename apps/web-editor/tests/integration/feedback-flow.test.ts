import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { EditorLayout } from '@/components/EditorLayout';

describe('Feedback Display Flow', () => {
  it('should display feedback in sidebar after user types', async () => {
    render(<EditorLayout />);
    
    const textarea = screen.getByRole('textbox');
    fireEvent.change(textarea, { target: { value: 'I goes to the store yesterday' } });
    
    await waitFor(() => {
      const sidebar = screen.getByTestId('sidebar');
      expect(sidebar).toHaveTextContent(/suggestion/i);
    }, { timeout: 3000 });
  });

  it('should show explanation when user clicks on feedback', async () => {
    render(<EditorLayout />);
    
    const textarea = screen.getByRole('textbox');
    fireEvent.change(textarea, { target: { value: 'I goes to the store' } });
    
    await waitFor(() => {
      const feedbackItem = screen.getByText(/I goes to the store/i);
      fireEvent.click(feedbackItem);
    });

    expect(screen.getByText(/explanation/i)).toBeInTheDocument();
  });

  it('should apply suggestion when user accepts it', async () => {
    const onApply = jest.fn();
    render(<EditorLayout />);
    
    const textarea = screen.getByRole('textbox');
    fireEvent.change(textarea, { target: { value: 'I goes to the store' } });
    
    await waitFor(() => {
      const applyButton = screen.getByRole('button', { name: /apply/i });
      fireEvent.click(applyButton);
    });

    expect(onApply).toHaveBeenCalled();
  });
});