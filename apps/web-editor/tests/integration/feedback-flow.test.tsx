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

  it('should show apply button when user clicks on correction', async () => {
    render(<EditorLayout />);
    
    const textarea = screen.getByRole('textbox');
    fireEvent.change(textarea, { target: { value: 'I goes to the store' } });
    
    await waitFor(() => {
      expect(screen.getByText('goes')).toBeInTheDocument();
    }, { timeout: 3000 });

    const correctionItem = screen.getByText('goes');
    fireEvent.click(correctionItem);

    expect(screen.getByRole('button', { name: /apply/i })).toBeInTheDocument();
  });

  it('should apply suggestion when user accepts it', async () => {
    render(<EditorLayout />);
    
    const textarea = screen.getByRole('textbox');
    fireEvent.change(textarea, { target: { value: 'I goes to the store' } });
    
    await waitFor(() => {
      expect(screen.getByText('goes')).toBeInTheDocument();
    }, { timeout: 3000 });

    const correctionItem = screen.getByText('goes');
    fireEvent.click(correctionItem);

    const applyButton = screen.getByRole('button', { name: /apply/i });
    fireEvent.click(applyButton);
  });
});
