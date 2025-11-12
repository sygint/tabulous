# Contributing to Tabulous

Thank you for your interest in contributing to Tabulous! 🎉

## Development Setup

### Prerequisites
- Node.js 20+ 
- pnpm (recommended) or npm
- Chrome browser for testing

### Quick Start
```bash
# Clone the repository
git clone https://github.com/sygint/tabulous.git
cd tabulous

# Install dependencies
pnpm install

# Start development server
pnpm run dev

# Load extension in Chrome:
# 1. Open chrome://extensions/
# 2. Enable Developer mode
# 3. Click "Load unpacked" 
# 4. Select the dist/ directory
```

### Development Environment (Optional)
We use [devenv](https://devenv.sh/) for reproducible development environments:

```bash
# If you have Nix installed
direnv allow  # Automatically sets up environment
# or
nix develop  # Manual setup
```

## Making Changes

### Code Style
- TypeScript for all source code
- React functional components with hooks
- ESLint configuration enforced
- Comprehensive test coverage expected

### Testing
```bash
# Run tests in watch mode
pnpm test

# Run tests with coverage
pnpm test --coverage

# Interactive test UI
pnpm test:ui

# Type checking
pnpm run type-check
```

### Building
```bash
# Development build with HMR
pnmp run dev

# Production build
pnpm run build
```

## Submitting Changes

### Pull Request Process
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass: `pnpm test`
6. Ensure build works: `pnpm run build`
7. Commit with clear messages
8. Push to your fork
9. Open a Pull Request

### Commit Messages
Use clear, descriptive commit messages:
- `feat: add new duplicate detection mode`
- `fix: resolve URL parsing edge case`
- `docs: update installation instructions`
- `test: add coverage for cross-window detection`

## Feature Requests & Bug Reports

### Issues
Please use GitHub Issues for:
- Bug reports (include steps to reproduce)
- Feature requests (explain use case)
- Questions about usage

### Bug Report Template
```markdown
**Bug Description:**
Clear description of the issue

**Steps to Reproduce:**
1. Step one
2. Step two
3. Step three

**Expected Behavior:**
What should happen

**Actual Behavior:**
What actually happens

**Environment:**
- Chrome version:
- Extension version:
- OS:
```

## Architecture Overview

### Key Components
- `src/components/Popup.tsx` - Main UI component
- `src/lib/duplicateDetector.ts` - Core duplicate detection logic
- `src/components/DuplicateGroupComponent.tsx` - Duplicate group display
- `src/components/TabItem.tsx` - Individual tab display

### Detection Modes
1. **Strict** - Exact URL matching
2. **Ignore Fragments** - Ignore `#` anchors
3. **Ignore Query Params** - Ignore `?` parameters  
4. **Loose** - Ignore both fragments and query params

### Extension APIs Used
- `chrome.tabs` - Tab management and querying
- `chrome.storage` - Settings persistence

## Code of Conduct

### Our Standards
- Be respectful and inclusive
- Focus on constructive feedback
- Help others learn and grow
- Maintain a welcoming environment

### Unacceptable Behavior
- Harassment or discriminatory language
- Trolling or inflammatory comments
- Personal attacks
- Publishing private information

## Getting Help

- **Documentation:** Check the README.md first
- **Issues:** Search existing issues before creating new ones
- **Discussions:** Use GitHub Discussions for questions
- **Code Review:** Don't hesitate to ask for clarification

## Recognition

Contributors will be recognized in:
- CHANGELOG.md for significant contributions
- GitHub contributors list
- Release notes for major features

Thank you for making Tabulous better! 🚀