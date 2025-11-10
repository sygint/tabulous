# Testing Guide

## Quick Test

1. **Load the Extension**
   - Open Chrome/Edge
   - Navigate to `chrome://extensions/` (or `edge://extensions/`)
   - Enable "Developer mode" (top right toggle)
   - Click "Load unpacked"
   - Select this project folder
   - Extension should load successfully

2. **Create Some Duplicate Tabs**
   - Open multiple tabs to the same website
   - Try variations like:
     - `https://github.com`
     - `https://github.com/`
     - `https://github.com?ref=home`
     - `https://github.com#features`
   
   All of these should be detected as duplicates!

3. **Test the Extension**
   - Click the extension icon in your toolbar
   - You should see:
     - Statistics showing duplicate groups and redundant tabs
     - Each duplicate group listed with all tabs
     - Options to close individual tabs or all duplicates

4. **Test Features**
   - ✅ Click "Focus" to switch to a tab
   - ✅ Click "Close" to remove a specific duplicate
   - ✅ Click "Close X Duplicates" to keep first, remove others
   - ✅ Extension should auto-refresh after closing tabs

## Expected Behavior

- ✨ If no duplicates: Shows "No duplicate tabs found!"
- 🔍 Normalizes URLs (ignores query params, fragments, trailing slashes)
- 📊 Shows accurate counts of duplicate groups and redundant tabs
- 🎯 Keeps the oldest tab by default when closing duplicates
- 🔄 Updates in real-time when tabs are closed

## Debugging

If something doesn't work:

1. **Check the console**
   - Right-click the extension icon → "Inspect popup"
   - Look for errors in the console

2. **Reload the extension**
   - Go to `chrome://extensions/`
   - Click the reload icon on the extension card

3. **Check permissions**
   - Extension requires "tabs" permission
   - Should be granted automatically

## Development Tips

- Changes to HTML/CSS/JS require extension reload
- Changes to manifest.json require extension reload
- Use `console.log()` in popup.js for debugging
- Test with various URL patterns to ensure normalization works
