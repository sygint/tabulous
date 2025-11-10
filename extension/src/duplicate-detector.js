/**
 * Duplicate Tab Detection Service
 * Handles detection and management of duplicate tabs
 */

class DuplicateDetector {
  constructor() {
    this.duplicateGroups = [];
  }

  /**
   * Normalize a URL for comparison
   * @param {string} url - The URL to normalize
   * @param {string} mode - Detection mode: 'strict', 'ignore-fragments', 'ignore-query', 'loose'
   */
  normalizeUrl(url, mode = 'ignore-fragments') {
    try {
      const urlObj = new URL(url);
      
      // For special pages like chrome:// or about:, return as-is
      if (url.startsWith('chrome://') || url.startsWith('about:') || url.startsWith('edge://')) {
        return url;
      }
      
      let normalized;
      
      switch (mode) {
        case 'strict':
          // Exact match - only normalize case and trailing slash
          normalized = url.toLowerCase();
          if (normalized.endsWith('/') && normalized !== urlObj.protocol + '//') {
            normalized = normalized.slice(0, -1);
          }
          return normalized;
          
        case 'ignore-fragments':
          // Ignore URL fragments (#section) but keep query params
          normalized = `${urlObj.protocol}//${urlObj.hostname}${urlObj.pathname}${urlObj.search}`;
          break;
          
        case 'ignore-query':
          // Ignore query params (?id=123) but keep fragments
          normalized = `${urlObj.protocol}//${urlObj.hostname}${urlObj.pathname}${urlObj.hash}`;
          break;
          
        case 'loose':
          // Ignore both query params and fragments (most aggressive)
          normalized = `${urlObj.protocol}//${urlObj.hostname}${urlObj.pathname}`;
          break;
          
        default:
          normalized = `${urlObj.protocol}//${urlObj.hostname}${urlObj.pathname}${urlObj.search}`;
      }
      
      // Remove trailing slash
      if (normalized.endsWith('/') && normalized.length > urlObj.protocol.length + 2) {
        normalized = normalized.slice(0, -1);
      }
      
      return normalized.toLowerCase();
    } catch (e) {
      // If URL parsing fails, return original
      return url.toLowerCase();
    }
  }

  /**
   * Find all duplicate tabs in the provided tab list
   * @param {Array} tabs - Array of tab objects
   * @param {string} mode - Detection mode: 'strict', 'ignore-fragments', 'ignore-query', 'loose'
   * Returns an array of duplicate groups
   */
  findDuplicates(tabs, mode = 'strict') {
    console.log('DuplicateDetector.findDuplicates called with:', tabs.length, 'tabs, mode:', mode);
    
    const urlMap = new Map(); // Map of normalized URL -> array of tabs
    
    // Group tabs by normalized URL
    tabs.forEach(tab => {
      const normalizedUrl = this.normalizeUrl(tab.url, mode);
      console.log('Tab:', tab.title, '| Original URL:', tab.url, '| Normalized:', normalizedUrl);
      
      if (!urlMap.has(normalizedUrl)) {
        urlMap.set(normalizedUrl, []);
      }
      urlMap.get(normalizedUrl).push(tab);
    });
    
    console.log('URL map:', urlMap);
    
    // Filter to only groups with 2+ tabs (duplicates)
    const duplicateGroups = [];
    urlMap.forEach((tabGroup, url) => {
      console.log('URL group:', url, 'has', tabGroup.length, 'tabs');
      if (tabGroup.length > 1) {
        duplicateGroups.push({
          url: url,
          count: tabGroup.length,
          tabs: tabGroup.sort((a, b) => a.id - b.id) // Sort by tab ID (creation order)
        });
      }
    });
    
    console.log('Final duplicate groups:', duplicateGroups);
    this.duplicateGroups = duplicateGroups;
    return duplicateGroups;
  }

  /**
   * Get statistics about duplicates
   */
  getDuplicateStats(tabs, mode = 'strict') {
    const duplicates = this.findDuplicates(tabs, mode);
    const totalDuplicateTabs = duplicates.reduce((sum, group) => sum + group.count, 0);
    const redundantTabs = duplicates.reduce((sum, group) => sum + (group.count - 1), 0);
    
    return {
      duplicateGroups: duplicates.length,
      totalDuplicateTabs: totalDuplicateTabs,
      redundantTabs: redundantTabs,
      uniqueTabs: tabs.length - redundantTabs
    };
  }
}
