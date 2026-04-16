export type WritingContext = 'formal' | 'casual' | 'technical' | 'creative';

export type FeedbackCategory = 'grammar' | 'style' | 'vocabulary' | 'tone';

export type SessionStatus = 'active' | 'completed' | 'abandoned';

export type SidebarPosition = 'left' | 'right' | 'bottom';

export type Theme = 'light' | 'dark' | 'system';

export interface Correction {
  correction: string;
  startIndex: number;
  endIndex: number;
  types: FeedbackCategory[];
}

export interface Feedback {
  correctedInput: string;
  corrections: Correction[];
}

export interface WritingSession {
  id: string;
  userId: string | null;
  context: WritingContext;
  createdAt: Date;
  updatedAt: Date;
  content: string;
  status: SessionStatus;
}

export interface UserPreference {
  userId: string;
  sidebarPosition: SidebarPosition;
  sidebarCollapsed: boolean;
  defaultContext: WritingContext;
  feedbackEnabled: boolean;
  soundEnabled: boolean;
  theme: Theme;
  keyboardShortcut: string;
}

export interface FeedbackRequest {
  content: string;
  context: WritingContext;
  language?: string;
}

export interface FeedbackResponse {
  feedback: Feedback;
  processingTime: number;
}