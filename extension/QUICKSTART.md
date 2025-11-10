# Quick Start Guide

## Install in 2 Minutes

### Step 1: Load Extension
1. Open Chrome or Edge
2. Type `chrome://extensions/` in address bar (or `edge://extensions/`)
3. Enable **Developer mode** (toggle in top-right corner)
4. Click **"Load unpacked"**
5. Select this project folder
6. ✅ Extension loaded!

### Step 2: Test It
1. Open a few duplicate tabs:
   - `https://github.com`
   - `https://github.com/`
   - `https://github.com?tab=repositories`
   
2. Click the extension icon in your toolbar
3. See your duplicates listed with stats
4. Try closing some duplicates!

## Usage

### Finding Duplicates
- Extension automatically scans all tabs in current window
- Shows you how many duplicate groups exist
- Displays each group with all matching tabs

### Managing Duplicates
- **Focus**: Click to switch to that tab
- **Close**: Remove a specific duplicate
- **Close X Duplicates**: Keep the first tab, remove all others

### What Counts as a Duplicate?
URLs are normalized, so these are all considered the same:
- `https://example.com/page`
- `https://example.com/page/`
- `https://example.com/page?search=term`
- `https://example.com/page#section`

## Troubleshooting

### Extension won't load?
- Make sure you selected the **root folder** (containing manifest.json)
- Check that Developer mode is enabled
- Try reloading: click the ↻ icon on the extension card

### Not finding duplicates?
- Extension only scans the **current window**
- Special pages (chrome://, edge://) are compared exactly
- Open inspector (right-click icon → Inspect) to check console

### Can't see the extension icon?
- Click the puzzle piece icon in toolbar
- Pin the "Duplicate Tab Finder" extension

## That's It!

No setup, no configuration, no API keys. Just load and use.

---

**Need more help?** See [TESTING.md](TESTING.md) for detailed testing guide.
