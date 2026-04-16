# API Contracts: Live Writing Assistant

## External Interfaces

### 1. Browser Extension → Web Editor Communication

The browser extension opens the web editor via URL with optional parameters.

**Endpoint**: `GET /editor?[params]`

**Query Parameters**:

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| context | string | No | Writing context (formal/casual/technical) |
| source | string | No | Source of open (extension/shortcut/manual) |
| sessionId | string | No | Existing session ID to resume |

**Example**: `/editor?context=formal&source=extension`

---

### 2. Feedback API (Internal Service)

**Endpoint**: `POST /api/feedback`

**Request**:

```typescript
interface FeedbackRequest {
  content: string;
  context: 'formal' | 'casual' | 'technical' | 'creative';
  language?: string; // ISO 639-1 code
}
```

**Response**:

```typescript
interface FeedbackResponse {
  feedback: Array<{
    id: string;
    originalText: string;
    suggestedText: string;
    explanation: string;
    category: 'grammar' | 'style' | 'vocabulary' | 'tone';
    confidence: number;
    position: {
      start: number;
      end: number;
    };
  }>;
  processingTime: number; // milliseconds
}
```

**Error Response** (429 Rate Limited):

```typescript
interface RateLimitError {
  error: {
    code: 'RATE_LIMITED';
    message: string;
    retryAfter: number; // seconds
  };
}
```

---

### 3. Clipboard Copy

**Method**: `navigator.clipboard.writeText()`

The web editor uses the Clipboard API to copy text. No server-side contract needed.

---

## Internal Contracts

### Editor Core Library

```typescript
interface EditorCore {
  // Initialize editor with container element
  mount(container: HTMLElement, options: EditorOptions): void;
  
  // Get current content
  getContent(): string;
  
  // Set content
  setContent(content: string): void;
  
  // Register change callback
  onChange(callback: (content: string) => void): void;
  
  // Register feedback callback
  onFeedback(callback: (feedback: Feedback[]) => void): void;
  
  // Dispose editor
  destroy(): void;
}

interface EditorOptions {
  placeholder?: string;
  initialContent?: string;
  maxLength?: number;
  autoFocus?: boolean;
}
```

### Feedback Engine Library

```typescript
interface FeedbackEngine {
  // Analyze text and return feedback
  analyze(content: string, context: WritingContext): Promise<Feedback[]>;
  
  // Apply a suggestion to the text
  applySuggestion(original: string, suggestion: Feedback): string;
  
  // Get available writing contexts
  getContexts(): WritingContext[];
}
```

---

## Versioning

All contracts use semantic versioning. The API version is included in response headers:

```
X-API-Version: 1.0.0
```

Breaking changes will increment the major version and include a migration guide.