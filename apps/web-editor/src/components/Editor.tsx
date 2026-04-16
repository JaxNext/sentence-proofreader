'use client';

import { useState, useCallback, useRef, useEffect } from 'react';

interface EditorProps {
  initialContent?: string;
  placeholder?: string;
  onSubmit?: (content: string) => void;
  isAnalyzing?: boolean;
}

export function Editor({ 
  initialContent = '', 
  placeholder = 'Start typing your text here...',
  onSubmit,
  isAnalyzing = false,
}: EditorProps) {
  const [content, setContent] = useState(initialContent);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSubmit?.(content);
    }
  }, [onSubmit, content]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  }, []);

  return (
    <div className="flex-1 flex flex-col h-full relative">
      <textarea
        ref={textareaRef}
        value={content}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="flex-1 w-full p-6 text-lg border-none resize-none focus:outline-none focus:ring-0 bg-white"
        data-testid="editor-textarea"
      />
      {isAnalyzing && (
        <div className="absolute bottom-4 right-4 text-sm text-gray-400 animate-pulse">
          Analyzing...
        </div>
      )}
    </div>
  );
}