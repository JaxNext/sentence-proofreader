# Quickstart: Live Writing Assistant

## Prerequisites

- Node.js 20+ (LTS)
- Docker and Docker Compose
- Git
- Chrome/Firefox/Edge browser (for extension testing)

## Local Development Setup

### 1. Clone and Install

```bash
# Clone the repository
git clone <repository-url>
cd sentence-proofreader

# Install dependencies
pnpm install
```

### 2. Start Development Environment

```bash
# Start all services with Docker
docker-compose up -d

# Start web editor development server
cd apps/web-editor
pnpm dev

# In another terminal, build shared packages
cd ../shared
pnpm build
```

### 3. Build Browser Extension

```bash
cd apps/browser-extension
pnpm build
```

### 4. Load Extension in Browser

**Chrome/Edge**:
1. Navigate to `chrome://extensions`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select `apps/browser-extension/dist`

**Firefox**:
1. Navigate to `about:debugging#/runtime/this-firefox`
2. Click "Load Temporary Add-on"
3. Select `apps/browser-extension/dist/manifest.json`

### 5. Test the Editor

1. Press `Cmd+Shift+W` (Mac) to open the editor
2. Type some text and wait 500ms
3. See feedback appear in the sidebar
4. Click on a suggestion to see the explanation
5. Click "Copy" or press `Cmd+C` to copy the text

## Running Tests

```bash
# Unit tests
pnpm test

# Integration tests
pnpm test:integration

# E2E tests (requires dev server running)
pnpm test:e2e

# Run all tests with coverage
pnpm test:coverage
```

## Project Structure

```
apps/
├── web-editor/          # Next.js application
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Next.js pages
│   │   ├── hooks/       # Custom hooks
│   │   ├── services/    # Business logic
│   │   └── lib/         # Utilities
│   └── tests/           # Test files
│
├── browser-extension/   # Browser extension
│   ├── src/
│   │   ├── background/  # Service worker
│   │   ├── content/     # Content scripts
│   │   ├── popup/       # Popup UI
│   │   └── options/     # Options page
│   └── tests/
│
└── shared/              # Shared packages
    ├── editor-core/
    ├── feedback-engine/
    └── types/
```

## Environment Variables

Create `.env.local` in `apps/web-editor/`:

```env
# AI Service (placeholder - to be configured)
AI_SERVICE_URL=http://localhost:3001
AI_SERVICE_API_KEY=your-api-key

# Optional: Analytics
NEXT_PUBLIC_ANALYTICS_ID=your-analytics-id
```

## Common Issues

### Extension not responding to shortcut
- Check that the extension is loaded
- Verify the shortcut is not conflicting with other apps
- Check browser console for errors

### Feedback not appearing
- Verify AI service is running
- Check network tab for API calls
- Ensure text is at least 10 characters

### Tests failing
- Ensure all dependencies are installed
- Check that Docker is running
- Verify Node.js version is 20+

## Next Steps

- Review the [spec.md](spec.md) for feature requirements
- Check [data-model.md](data-model.md) for entity definitions
- See [contracts/api.md](contracts/api.md) for API specifications