# Solution Specification: English Writing Assistant

## 1. Why (Background and Target)

### Problem Statement
Frontend engineers and other non-native English speakers struggle to write professional English at work. They face:
- Low confidence in writing due to fear of being misunderstood
- Limited vocabulary and inability to express ideas professionally
- No feedback loop - never know how to improve
- Lack of trust in AI rewriting tools

### Target User
- **Primary**: Adult (25-40) software engineers who need English for work (emails, tech specs, team chat)
- **Secondary**: Any professional who communicates in English as a second language
- **User Profile**: Native Chinese speaker, 12+ years work experience, uses English daily but lacks confidence

### Ultimate Goal
Enable users to write professional English with confidence by providing real-time feedback, learning suggestions, and a clear improvement path - transforming anxiety into competence.

---

## 2. What (Core Business Solution Design)

### Product Name
**WriteRight** - AI-Powered English Writing Assistant

### Product Type
Browser Extension + Web Application (hybrid model)

### Core Features

#### 2.1 Real-Time Writing Editor
- **Live Writing Assistant**: Sidebar that provides feedback as user types without interrupting flow
- **Inline Feedback System**: Underline issues in real-time; click to see suggestions and explanations
- **Explanation Engine**: Every AI suggestion includes plain-language explanation of why it's better

#### 2.2 Content Enhancement
- **Smart Phrase Library**: Context-aware suggestions from curated professional phrases
- **Context Templates**: Pre-built templates for common scenarios (follow-up, request, apology)
- **Plain Language Alternative**: One-click rewrite to simpler, clearer language
- **Tone Adjuster**: Adjust writing tone (formal/neutral/friendly) with one click

#### 2.3 Learning & Progress
- **Skill Tree Visualization**: Visual map of areas to master with progress tracking
- **Smart Flashcards**: Auto-generated from accepted suggestions with spaced repetition
- **Daily Micro-Lessons**: Short 5-minute lessons based on detected weaknesses

#### 2.4 Trust & Transparency
- **Intent Preservation Check**: Show AI's interpretation before applying rewrite
- **Side-by-Side Comparison**: Original vs. rewritten with highlighted changes
- **Safe Preview Mode**: Preview how message appears to recipients before sending

#### 2.5 Extended Features
- **Slang Dictionary Tooltip**: Hover over slang/memes in chat to see definitions
- **Writing Report Card**: Weekly summary of performance and improvement areas

### Touchpoints
1. **Browser Extension**: Works in Gmail, Outlook, Slack, GitHub, docs
2. **Web Dashboard**: Learning center, progress tracking, skill tree
3. **Mobile App**: Flashcards, micro-lessons, practice mode

---

## 3. How (Core Business Flow Diagram)

### Flow 1: Writing with Real-Time Feedback

```mermaid
sequenceDiagram
    participant U as User
    participant E as Editor Engine
    participant AI as AI Service
    participant DB as Database

    U->>E: Types text in editor
    E->>E: Analyze grammar & style
    E->>AI: Send text for analysis
    AI-->>E: Return suggestions + explanations
    E->>U: Display inline feedback
    
    alt User accepts suggestion
        U->>E: Click accept
        E->>DB: Log accepted suggestion
        E->>AI: Generate flashcard from suggestion
        DB->>DB: Schedule flashcard review (SM-2)
        E->>U: Update text + show success
    else User rejects suggestion
        U->>E: Click dismiss
        E->>U: Remove suggestion
    end
```

### Flow 2: Learning with Smart Flashcards

```mermaid
sequenceDiagram
    participant U as User
    participant L as Learning Engine
    participant AI as AI Service
    participant DB as Database

    U->>L: Open flashcard review
    DB-->>L: Get due cards (SM-2)
    L->>U: Display flashcard (front)
    
    U->>L: Reveal answer
    L->>U: Show original vs. improved phrase + explanation
    
    alt User rates quality
        U->>L: Rate (Again/Hard/Good/Easy)
        L->>DB: Update SM-2 intervals
        DB-->>DB: Calculate next review date
    end
```

### Flow 3: AI Rewrite with Intent Check

```mermaid
sequenceDiagram
    participant U as User
    participant E as Editor Engine
    participant AI as AI Service

    U->>E: Select text + click "Improve"
    E->>AI: Send text + context
    AI-->>E: Return rewritten options
    
    E->>U: Show intent summary: "I understood your message as: [summary]"
    
    alt User confirms intent
        U->>E: Click "Yes, that's right"
        E->>U: Show side-by-side comparison
        U->>E: Accept or modify
    else User corrects intent
        U->>E: Click "No, I meant..."
        E->>AI: Send correction
        AI-->>E: Return revised suggestions
    end
```

---

## 4. Scope (MVP)

### MVP Features (Phase 1)

**In Scope:**
1. **Writing Editor Core**
   - Real-time grammar and style detection
   - Inline suggestions with explanations
   - Basic Smart Phrase Library (50+ phrases)
   - Context Templates (10 templates: email request, follow-up, apology, etc.)

2. **Learning Basics**
   - Skill Tree with 4 categories: Grammar, Vocabulary, Tone, Structure
   - Basic progress tracking
   - Smart Flashcards (manual creation from suggestions)

3. **Trust Features**
   - Side-by-side comparison view
   - Explanation Engine for all suggestions

4. **Platform**
   - Browser extension (Chrome)
   - Web dashboard (basic)

**Out of Scope (Future Phases):**
- Mobile app
- Adaptive Learning Path (AI-generated lessons)
- Slang Dictionary Tooltip
- Writing Report Card (automated)
- Peer Review Matching
- Tone Adjuster (advanced)
- Plain Language Alternative (full version)

### MVP User Flow
1. User installs browser extension
2. User writes email/document in supported app
3. Extension shows inline suggestions
4. User accepts/rejects with explanations
5. Accepted suggestions create flashcards
6. User reviews flashcards in dashboard
7. Progress shown in skill tree

---

## 5. Entities & Data Objects

### User & Authentication
- **User**: id, email, name, native_language, proficiency_level, created_at
- **AuthToken**: user_id, token, expires_at
- **UserSettings**: user_id, suggestion_sensitivity, notification_preferences

### Writing & Analysis
- **WritingSession**: id, user_id, platform, word_count, duration, created_at
- **TextAnalysis**: id, session_id, original_text, analysis_result, created_at
- **Suggestion**: id, analysis_id, type, original_span, suggested_text, explanation, accepted

### Learning & Progress
- **SkillTree**: user_id, grammar_progress, vocabulary_progress, tone_progress, structure_progress
- **Flashcard**: id, user_id, front_text, back_text, explanation, interval, ease_factor, next_review, created_at
- **LearningRecord**: id, user_id, flashcard_id, rating, reviewed_at

### Content Library
- **PhraseTemplate**: id, category, context, phrase, usage_example, tone
- **ContextTemplate**: id, name, category, template_text, placeholders, tone_guide

### Trust & Transparency
- **RewriteHistory**: id, user_id, original_text, rewritten_text, intent_summary, accepted, created_at
- **UserFeedback**: id, suggestion_id, accepted, user_correction, created_at

---

## 6. Success Metrics

### User Engagement
- **Daily Active Users (DAU)**: Target 1,000 in first month
- **Session Duration**: Average 15+ minutes per writing session
- **Feature Adoption Rate**: 60% of users try Smart Phrase Library within 7 days

### Core Value Metrics
- **Suggestion Acceptance Rate**: Target 40%+ (indicates helpful suggestions)
- **Flashcard Review Completion**: 70% of due cards reviewed
- **Skill Tree Progress**: 50% of users unlock 2+ skills in first month

### Trust Metrics
- **Explanation View Rate**: 80% of suggestions have explanations viewed
- **Intent Confirmation Rate**: 85% of users confirm AI understood correctly
- **Return Rate**: 60% of users return within 7 days

### Outcome Metrics
- **User Confidence Score**: Track self-reported confidence (survey)
- **Writing Improvement**: Compare pre/post error rates
- **NPS Score**: Target 40+ (Good)

---

## 7. Risks & Dependencies

### Legal/Compliance
- **Data Privacy**: User writing content may contain sensitive business data
  - *Mitigation*: Implement data encryption at rest, clear privacy policy, user data deletion option
- **AI Accuracy**: Incorrect suggestions could lead to miscommunication
  - *Mitigation*: Clear disclaimers, always show original vs. suggested, allow easy undo

### Third-Party Dependencies
- **LLM API**: Relying on external AI service (OpenAI, Anthropic, etc.)
  - *Mitigation*: Abstract AI layer, support multiple providers, cache common suggestions
- **Browser APIs**: Extension must work across Chrome, Firefox, Safari
  - *Mitigation*: Use cross-browser libraries, test on all targets

### Technical Risks
- **Real-Time Performance**: NLP analysis must not slow down typing
  - *Mitigation*: Debounce analysis, use local lightweight models for grammar, async AI calls
- **Context Awareness**: Understanding email vs. chat vs. tech spec context
  - *Mitigation*: Let user select context, learn from repeated use

### Operational Risks
- **Content Library Maintenance**: Phrases and templates need curation
  - *Mitigation*: Community contributions, regular review process
- **User Adoption**: Getting users to change writing habits
  - *Mitigation*: Non-intrusive design, show value quickly, progressive onboarding

---

## 8. Technical Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                      Client Layer                           │
├─────────────┬─────────────┬─────────────┬──────────────────┤
│  Browser    │   Web       │   Mobile    │   API            │
│  Extension  │   Dashboard │   (Future)  │   Client         │
└──────┬──────┴──────┬──────┴─────────────┴────────┬─────────┘
       │             │                              │
       ▼             ▼                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    Service Layer                            │
├─────────────┬─────────────┬─────────────┬──────────────────┤
│  Analysis   │   AI        │   Learning  │   Content        │
│  Service    │   Service   │   Service   │   Service        │
└──────┬──────┴──────┬──────┴──────┬──────┴────────┬─────────┘
       │             │             │               │
       ▼             ▼             ▼               ▼
┌─────────────────────────────────────────────────────────────┐
│                     Data Layer                              │
├─────────────┬─────────────┬─────────────┬──────────────────┤
│  PostgreSQL │   Redis     │   S3        │   External       │
│  (User/     │  (Cache/    │  (Assets)   │   AI APIs        │
│   Learning) │   Session)  │             │                  │
└─────────────┴─────────────┴─────────────┴──────────────────┘
```

---

## 9. Implementation Roadmap

### Phase 1 (Weeks 1-6): MVP
- Browser extension skeleton
- Basic grammar/style analysis
- Inline feedback UI
- Smart Phrase Library (50 phrases)
- Context Templates (10 templates)
- Side-by-side comparison
- Basic dashboard with skill tree

### Phase 2 (Weeks 7-12): Enhanced Value
- Explanation Engine
- Smart Flashcards with SM-2
- Intent Preservation Check
- Safe Preview Mode
- Progress tracking improvements

### Phase 3 (Weeks 13-18): Scale
- Mobile app (iOS/Android)
- Slang Dictionary
- Adaptive Learning
- Writing Report Cards
- Advanced Tone Adjuster