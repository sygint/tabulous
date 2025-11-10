# Duplicate Tab Finder

A simple Chrome extension to find and manage duplicate tabs.

## Features

- 🔍 **Automatic Detection** - Scans all tabs in the current window for duplicates
- 📊 **Statistics** - Shows how many duplicate groups and redundant tabs you have
- 🎯 **Smart Matching** - Normalizes URLs (ignores query params, fragments, trailing slashes)
- 🗑️ **Easy Cleanup** - Close individual duplicates or all at once
- 🎨 **Clean UI** - Simple, intuitive interface

## Installation

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Select this project directory
5. The extension icon will appear in your toolbar

## Usage

1. Click the extension icon in your toolbar
2. View all duplicate tab groups
3. Options for each duplicate:
   - **Focus** - Switch to that tab
   - **Close** - Remove that specific tab
   - **Close X Duplicates** - Keep the first tab, close all others

## How It Works

The extension normalizes URLs by:
- Removing query parameters (`?search=term`)
- Removing URL fragments (`#section`)
- Removing trailing slashes
- Converting to lowercase

This means these URLs are considered duplicates:
- `https://example.com/page`
- `https://example.com/page/`
- `https://example.com/page?ref=google`
- `https://example.com/page#section`

## Project Structure

```
.
├── manifest.json           # Extension configuration
├── icons/                  # Extension icons
│   ├── icon16.svg
│   ├── icon48.svg
│   └── icon128.svg
└── src/
    ├── popup.html          # Extension popup UI
    ├── popup.css           # Styles
    ├── popup.js            # UI logic
    └── duplicate-detector.js  # Core detection logic
```

## Development

The codebase is intentionally minimal and focused. No build tools, no dependencies - just vanilla JavaScript.

### Making Changes

1. Edit the files in `src/`
2. Go to `chrome://extensions/`
3. Click the reload icon on the extension card
4. Open the popup to test your changes

## License

MIT
