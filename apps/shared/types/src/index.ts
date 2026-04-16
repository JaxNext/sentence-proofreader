export type WritingContext = 'formal' | 'casual' | 'technical' | 'creative';

export type FeedbackCategory = 'grammar' | 'style' | 'vocabulary' | 'tone';

export type SessionStatus = 'active' | 'completed' | 'abandoned';

export type SidebarPosition = 'left' | 'right' | 'bottom';

export type Theme = 'light' | 'dark' | 'system';

export interface FeedbackPosition {
  start: number;
  end: number;
}

export interface Feedback {
  id: string;
  sessionId: string;
  originalText: string;
  suggestedText: string;
  explanation: string;
  category: FeedbackCategory;
  confidence: number;
  position: FeedbackPosition;
  createdAt: Date;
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
  feedback: Feedback[];
  processingTime: number;
}