# Tabtastic Extension - Modern Development Setup

## Tech Stack

- **React 18** - Component-based UI
- **TypeScript** - Type-safe code
- **Vite** - Fast build tool and dev server
- **Vitest** - Fast unit testing
- **pnpm** - Efficient package manager
- **devenv** - Reproducible development environment (Nix-based)

## Quick Start

### Option 1: Using devenv (Recommended)

If you have [devenv](https://devenv.sh/) installed:

```bash
# Enter the development environment
devenv shell

# Install dependencies (automatic on shell entry)
# pnpm install is run automatically

# Start development server
dev

# Build the extension
build

# Run tests
test
```

### Option 2: Manual Setup

If you don't have devenv:

```bash
# Install Node.js 20 and pnpm
# On NixOS:
nix profile install nixpkgs#nodejs_20
npm install -g pnpm

# Install dependencies
cd extension
pnpm install

# Start development server
pnpm run dev

# Build the extension
pnpm run build

# Run tests
pnpm run test
```

## Project Structure

```
extension/
├── src/
│   ├── components/          # React components
│   │   ├── Popup.tsx        # Main popup component
│   │   ├── Popup.css        # Styles
│   │   ├── DuplicateGroupComponent.tsx
│   │   └── TabItem.tsx
│   ├── lib/                 # Core logic
│   │   ├── DuplicateDetector.ts
│   │   └── DuplicateDetector.test.ts
│   ├── test/                # Test setup
│   │   └── setup.ts
│   ├── popup.html           # Popup HTML entry
│   └── popup.tsx            # React entry point
├── icons/                   # Extension icons
├── manifest.json            # Chrome extension manifest
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript config
├── vite.config.ts           # Vite build config
└── vitest.config.ts         # Test config
```

## Development

### Development Mode

```bash
pnpm run dev
```

This starts Vite in watch mode. Changes to source files will trigger automatic rebuilds.

### Building for Production

```bash
pnpm run build
```

Outputs to `dist/` directory. This is what you load into Chrome.

### Running Tests

```bash
# Run tests once
pnpm run test

# Run tests in watch mode
pnpm run test --watch

# Run tests with UI
pnpm run test:ui
```

### Type Checking

```bash
pnpm run type-check
```

### Linting

```bash
pnpm run lint
```

## Loading the Extension in Chrome

1. Build the extension: `pnpm run build`
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode"
4. Click "Load unpacked"
5. Select the `extension/dist/` directory

## Testing Changes

After making changes:

1. Run tests: `pnpm run test`
2. Build: `pnpm run build`
3. Reload extension in Chrome (click reload icon on extension card)
4. Test manually by opening the extension popup

## Migration from Vanilla JS

The old vanilla JS/HTML/CSS version has been migrated to:

- **JavaScript** → **TypeScript** with full type safety
- **Vanilla DOM manipulation** → **React components**
- **No build process** → **Vite** for fast development and optimized builds
- **Manual testing** → **Vitest** for automated unit tests
- **Manual setup** → **devenv** for reproducible environment

### What Changed

| Old | New |
|-----|-----|
| `duplicate-detector.js` | `lib/DuplicateDetector.ts` |
| `popup.js` + `popup.html` | `components/Popup.tsx` + React components |
| No tests | Comprehensive test suite in `*.test.ts` files |
| Manual `npm install` | Automatic via devenv |
| No type checking | Full TypeScript types |

### Compatibility

The extension manifest and functionality remain the same. All features work identically:

- ✅ Duplicate detection (all 4 modes)
- ✅ Cross-window scanning
- ✅ Bulk close operations
- ✅ Settings persistence
- ✅ Chrome extension permissions

## Troubleshooting

### "Cannot find module" errors in VS Code

Run: `pnpm install` to ensure all dependencies are installed.

### Build fails with TypeScript errors

Run: `pnpm run type-check` to see detailed type errors.

### Extension doesn't load

1. Make sure you built: `pnpm run build`
2. Load the `dist/` directory, not the `src/` directory
3. Check browser console for errors

### devenv issues

Make sure you have devenv installed: https://devenv.sh/getting-started/

## Scripts Reference

| Script | Description |
|--------|-------------|
| `dev` | Start Vite dev server |
| `build` | Build extension for production |
| `preview` | Preview production build |
| `test` | Run tests once |
| `test:ui` | Run tests with UI |
| `lint` | Lint TypeScript files |
| `type-check` | Check types without building |

## Contributing

1. Make changes in `src/`
2. Add tests in `*.test.ts` files
3. Run `pnpm run test` to ensure tests pass
4. Run `pnpm run build` to ensure it builds
5. Test manually in Chrome
6. Commit changes

## License

MIT - See LICENSE file
