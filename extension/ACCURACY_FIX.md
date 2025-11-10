# Fixed: Duplicate Detection Accuracy

## Problem
The extension was incorrectly identifying tabs as duplicates when they weren't actually the same. This happened because it was using "loose" detection by default, which ignored:
- Query parameters (e.g., `?id=123`, `?page=2`)
- URL fragments (e.g., `#section`, `#top`)

This meant these different URLs were treated as the same:
- `https://example.com/page?id=1` ❌
- `https://example.com/page?id=2` ❌  
- `https://example.com/page#section1` ❌

## Solution

### 1. **Strict Mode by Default**
The extension now uses "strict" mode by default, which only treats URLs as duplicates if they are **exactly the same** (except for case and trailing slashes).

### 2. **Configurable Detection Modes**
Added a dropdown menu with 4 detection modes:

- **Strict (Exact URLs only)** - *Default & Recommended*
  - Only exact matches count as duplicates
  - `example.com/page?id=1` ≠ `example.com/page?id=2`
  
- **Ignore # anchors**
  - Treats tabs as duplicates if they differ only in the fragment
  - `example.com/page#top` = `example.com/page#bottom`
  - `example.com/page?id=1` ≠ `example.com/page?id=2`
  
- **Ignore ? parameters**
  - Treats tabs as duplicates if they differ only in query params
  - `example.com/page?id=1` = `example.com/page?id=2`
  - `example.com/page#top` ≠ `example.com/page#bottom`
  
- **Loose (Ignore both)**
  - Most aggressive - ignores both query params and fragments
  - `example.com/page?id=1#top` = `example.com/page?id=2#bottom`

### 3. **Show Full URLs**
Each tab now shows:
- **Page title** (at the top)
- **Full URL** (in small gray text below)

This makes it easy to see exactly why tabs are grouped together and spot any false positives.

### 4. **Persistent Settings**
Your chosen detection mode is saved and remembered for next time.

## How to Use

1. **Reload the extension** in `chrome://extensions`
2. Open the extension popup
3. By default, it will only show exact duplicate URLs
4. If you want to find "similar" pages, change the detection mode using the dropdown
5. The scan will re-run automatically when you change modes

## Visual Changes

Before:
```
github.com/user/repo          [3 TABS]
- Tab 1
- Tab 2  
- Tab 3
```

After:
```
github.com/user/repo          [3 TABS]
- GitHub - user/repo ✓ KEEP
  https://github.com/user/repo
- GitHub - user/repo
  https://github.com/user/repo?tab=readme
- GitHub - user/repo
  https://github.com/user/repo#installation
```

Now you can see that Tab 1 and Tabs 2-3 are actually different URLs!

## Testing

To verify the fix:
1. Open these tabs:
   - `https://example.com/page`
   - `https://example.com/page?id=1`
   - `https://example.com/page?id=2`
   - `https://example.com/page#section`

2. With **"Strict"** mode: Should show 0 duplicates (all are different)
3. With **"Ignore # anchors"**: Should show 1 group with 2 duplicates (`/page` and `/page#section`)
4. With **"Ignore ? parameters"**: Should show 1 group with 3 duplicates (the query param ones)
5. With **"Loose"**: Should show 1 group with 4 duplicates (all of them)
