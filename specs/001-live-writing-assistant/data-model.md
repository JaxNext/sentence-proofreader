# Data Model: Live Writing Assistant

## Entities

### WritingSession

Represents an active writing session with context metadata.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string (UUID) | Yes | Unique session identifier |
| userId | string | No | User identifier (null for anonymous) |
| context | WritingContext | Yes | Type of writing (formal/casual/technical) |
| createdAt | timestamp | Yes | Session start time |
| updatedAt | timestamp | Yes | Last activity time |
| content | string | Yes | Current text content |
| status | enum | Yes | active/completed/abandoned |

**State Transitions**:
- `active` → `completed`: User copies text and closes editor
- `active` → `abandoned`: User closes editor without copying
- Any → `archived`: System cleanup after 30 days

---

### Feedback

Represents a single piece of feedback/suggestion.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string (UUID) | Yes | Unique feedback identifier |
| sessionId | string (FK) | Yes | Reference to WritingSession |
| originalText | string | Yes | Text that was analyzed |
| suggestedText | string | Yes | Improved version |
| explanation | string | Yes | Plain-language explanation |
| category | enum | Yes | grammar/style/vocabulary/tone |
| confidence | number (0-1) | Yes | AI confidence score |
| position | object | Yes | Start/end indices in text |
| createdAt | timestamp | Yes | When feedback was generated |

---

### UserPreference

Stores user settings for the editor.

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| userId | string | Yes | - | User identifier |
| sidebarPosition | enum | No | right | left/right/bottom |
| sidebarCollapsed | boolean | No | false | Initial sidebar state |
| defaultContext | enum | No | formal | Default writing context |
| feedbackEnabled | boolean | No | true | Show feedback automatically |
| soundEnabled | boolean | No | false | Sound notifications |
| theme | enum | No | system | light/dark/system |
| keyboardShortcut | string | No | CmdOrCtrl+Shift+W | Global shortcut |

---

### WritingContext

Classification of the writing situation.

| Value | Description |
|-------|-------------|
| formal | Professional emails, business documents |
| casual | Chat messages, informal notes |
| technical | Code comments, technical documentation |
| creative | Creative writing, storytelling |

---

## Validation Rules

### WritingSession
- `content`: Max 50,000 characters
- `context`: Must be valid WritingContext enum

### Feedback
- `confidence`: Must be between 0 and 1
- `originalText`: Must be non-empty
- `suggestedText`: Must be different from originalText

### UserPreference
- `sidebarPosition`: Must be valid enum value
- `keyboardShortcut`: Must match valid shortcut format

---

## Relationships

```
UserPreference (1) ─────< (N) WritingSession
WritingSession (1) ─────< (N) Feedback
```

---

## Storage Strategy

| Entity | Storage | Rationale |
|--------|---------|-----------|
| WritingSession | Session Storage | Ephemeral, cleared on browser close |
| Feedback | Session Storage | Tied to session lifecycle |
| UserPreference | LocalStorage | Persists across sessions |