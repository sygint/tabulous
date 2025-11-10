# Tabtastic Project

A Chrome extension for finding and managing duplicate tabs.

## Structure

```
tabtastic/
├── extension/          # Chrome Extension - Duplicate Tab Finder
│   ├── manifest.json   # Extension configuration
│   ├── src/           # Source code
│   │   ├── duplicate-detector.js
│   │   ├── popup.html
│   │   ├── popup.css
│   │   └── popup.js
│   ├── icons/         # Extension icons
│   └── README.md      # Extension documentation
├── archives/          # Historical versions and planning docs
│   ├── vite-svelte-version/     # Original Vite+Svelte implementation
│   ├── planning-documents/      # 100+ planning docs (archived)
│   ├── old-backups/            # Previous project states
│   └── README.md               # Archive documentation
├── LICENSE            # MIT License
└── README.md          # This file
```

## Quick Start

**The extension:**
1. Open Chrome → `chrome://extensions/`
2. Enable Developer mode
3. Load unpacked → Select `tabtastic/extension/`
4. Test with duplicate tabs!

See `extension/QUICKSTART.md` for detailed instructions.

## What It Does

- 🔍 Automatically finds duplicate tabs
- 📊 Shows statistics (duplicate groups, redundant tabs)
- 🗑️ Close individual duplicates or bulk close
- 🎯 Smart URL matching (ignores query params, fragments, etc.)
- ✨ Clean, simple UI - no dependencies, pure JavaScript

## Archives

Historical development artifacts are preserved in `archives/`:
- Previous implementations (Vite+Svelte version)
- Planning documents and analysis reports
- Pre-reorganization backups

See `archives/README.md` for details.

## License

MIT - See LICENSE file
