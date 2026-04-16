import { copyToClipboard } from '@/lib/clipboard';

describe('Clipboard Utility', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should copy text to clipboard', async () => {
    const writeTextMock = jest.fn().mockResolvedValue(undefined);
    
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: writeTextMock },
      writable: true,
    });

    await copyToClipboard('Test text');
    
    expect(writeTextMock).toHaveBeenCalledWith('Test text');
  });

  it('should handle clipboard errors gracefully', async () => {
    const writeTextMock = jest.fn().mockRejectedValue(new Error('Clipboard error'));
    
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: writeTextMock },
      writable: true,
    });

    await expect(copyToClipboard('Test text')).rejects.toThrow('Clipboard error');
  });

  it('should return true on successful copy', async () => {
    const writeTextMock = jest.fn().mockResolvedValue(undefined);
    
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: writeTextMock },
      writable: true,
    });

    const result = await copyToClipboard('Test text');
    expect(result).toBe(true);
  });
});