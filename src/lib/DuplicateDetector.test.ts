import { describe, it, expect, beforeEach } from 'vitest';
import { DuplicateDetector, type Tab } from '@/lib/DuplicateDetector';

describe('DuplicateDetector', () => {
  let detector: DuplicateDetector;

  beforeEach(() => {
    detector = new DuplicateDetector();
  });

  describe('strict mode', () => {
    it('detects exact duplicates', () => {
      const tabs: Tab[] = [
        { id: 1, url: 'https://a.com/page', windowId: 1 },
        { id: 2, url: 'https://a.com/page', windowId: 1 },
        { id: 3, url: 'https://a.com/page?x=1', windowId: 1 }
      ];
      const groups = detector.findDuplicates(tabs, 'strict');
      expect(groups.length).toBe(1);
      expect(groups[0].tabs.length).toBe(2);
      expect(groups[0].tabs[0].id).toBe(1);
      expect(groups[0].tabs[1].id).toBe(2);
    });

    it('is case-insensitive and ignores trailing slashes', () => {
      const tabs: Tab[] = [
        { id: 1, url: 'https://A.com/page/', windowId: 1 },
        { id: 2, url: 'https://a.com/page', windowId: 1 }
      ];
      const groups = detector.findDuplicates(tabs, 'strict');
      expect(groups.length).toBe(1);
      expect(groups[0].tabs.length).toBe(2);
    });

    it('does not group different URLs', () => {
      const tabs: Tab[] = [
        { id: 1, url: 'https://a.com/page1', windowId: 1 },
        { id: 2, url: 'https://a.com/page2', windowId: 1 }
      ];
      const groups = detector.findDuplicates(tabs, 'strict');
      expect(groups.length).toBe(0);
    });
  });

  describe('ignore-fragments mode', () => {
    it('ignores URL fragments', () => {
      const tabs: Tab[] = [
        { id: 1, url: 'https://a.com/page#foo', windowId: 1 },
        { id: 2, url: 'https://a.com/page#bar', windowId: 1 }
      ];
      const groups = detector.findDuplicates(tabs, 'ignore-fragments');
      expect(groups.length).toBe(1);
      expect(groups[0].tabs.length).toBe(2);
    });

    it('does not ignore query params', () => {
      const tabs: Tab[] = [
        { id: 1, url: 'https://a.com/page?x=1', windowId: 1 },
        { id: 2, url: 'https://a.com/page?x=2', windowId: 1 }
      ];
      const groups = detector.findDuplicates(tabs, 'ignore-fragments');
      expect(groups.length).toBe(0);
    });
  });

  describe('ignore-query mode', () => {
    it('ignores query params', () => {
      const tabs: Tab[] = [
        { id: 1, url: 'https://a.com/page?x=1', windowId: 1 },
        { id: 2, url: 'https://a.com/page?x=2', windowId: 1 }
      ];
      const groups = detector.findDuplicates(tabs, 'ignore-query');
      expect(groups.length).toBe(1);
      expect(groups[0].tabs.length).toBe(2);
    });

    it('does not ignore fragments', () => {
      const tabs: Tab[] = [
        { id: 1, url: 'https://a.com/page#foo', windowId: 1 },
        { id: 2, url: 'https://a.com/page#bar', windowId: 1 }
      ];
      const groups = detector.findDuplicates(tabs, 'ignore-query');
      expect(groups.length).toBe(0);
    });
  });

  describe('loose mode', () => {
    it('treats all as duplicates ignoring both query params and fragments', () => {
      const tabs: Tab[] = [
        { id: 1, url: 'https://a.com/page?x=1#foo', windowId: 1 },
        { id: 2, url: 'https://a.com/page?x=2#bar', windowId: 1 }
      ];
      const groups = detector.findDuplicates(tabs, 'loose');
      expect(groups.length).toBe(1);
      expect(groups[0].tabs.length).toBe(2);
    });
  });

  describe('special URLs', () => {
    it('handles chrome:// URLs', () => {
      const tabs: Tab[] = [
        { id: 1, url: 'chrome://settings/', windowId: 1 },
        { id: 2, url: 'chrome://settings/', windowId: 1 }
      ];
      const groups = detector.findDuplicates(tabs, 'strict');
      expect(groups.length).toBe(1);
      expect(groups[0].tabs.length).toBe(2);
    });
  });

  describe('getDuplicateStats', () => {
    it('calculates correct statistics', () => {
      const tabs: Tab[] = [
        { id: 1, url: 'https://a.com/page', windowId: 1 },
        { id: 2, url: 'https://a.com/page', windowId: 1 },
        { id: 3, url: 'https://b.com/page', windowId: 1 },
        { id: 4, url: 'https://b.com/page', windowId: 1 },
        { id: 5, url: 'https://c.com/page', windowId: 1 }
      ];
      const stats = detector.getDuplicateStats(tabs, 'strict');
      expect(stats.duplicateGroups).toBe(2);
      expect(stats.totalDuplicateTabs).toBe(4);
      expect(stats.redundantTabs).toBe(2);
      expect(stats.uniqueTabs).toBe(3);
    });
  });

  describe('edge cases', () => {
    it('handles empty tab array', () => {
      const groups = detector.findDuplicates([], 'strict');
      expect(groups.length).toBe(0);
    });

    it('handles single tab', () => {
      const tabs: Tab[] = [
        { id: 1, url: 'https://a.com/page', windowId: 1 }
      ];
      const groups = detector.findDuplicates(tabs, 'strict');
      expect(groups.length).toBe(0);
    });

    it('handles invalid URLs gracefully', () => {
      const tabs: Tab[] = [
        { id: 1, url: 'not-a-valid-url', windowId: 1 },
        { id: 2, url: 'not-a-valid-url', windowId: 1 }
      ];
      const groups = detector.findDuplicates(tabs, 'strict');
      expect(groups.length).toBe(1);
      expect(groups[0].tabs.length).toBe(2);
    });

    it('handles tabs with missing titles and favicons', () => {
      const tabs: Tab[] = [
        { id: 1, url: 'https://a.com/page', windowId: 1 },
        { id: 2, url: 'https://a.com/page', windowId: 1, title: 'Page Title', favIconUrl: 'https://a.com/favicon.ico' }
      ];
      const groups = detector.findDuplicates(tabs, 'strict');
      expect(groups.length).toBe(1);
      expect(groups[0].tabs.length).toBe(2);
    });

    it('sorts tabs by ID (creation order)', () => {
      const tabs: Tab[] = [
        { id: 5, url: 'https://a.com/page', windowId: 1 },
        { id: 2, url: 'https://a.com/page', windowId: 1 },
        { id: 8, url: 'https://a.com/page', windowId: 1 }
      ];
      const groups = detector.findDuplicates(tabs, 'strict');
      expect(groups[0].tabs[0].id).toBe(2);
      expect(groups[0].tabs[1].id).toBe(5);
      expect(groups[0].tabs[2].id).toBe(8);
    });
  });

  describe('cross-window duplicates', () => {
    it('detects duplicates across different windows', () => {
      const tabs: Tab[] = [
        { id: 1, url: 'https://a.com/page', windowId: 1 },
        { id: 2, url: 'https://a.com/page', windowId: 2 },
        { id: 3, url: 'https://a.com/page', windowId: 3 }
      ];
      const groups = detector.findDuplicates(tabs, 'strict');
      expect(groups.length).toBe(1);
      expect(groups[0].tabs.length).toBe(3);
      expect(groups[0].tabs.map(t => t.windowId)).toEqual([1, 2, 3]);
    });

    it('groups by URL regardless of window', () => {
      const tabs: Tab[] = [
        { id: 1, url: 'https://a.com/page', windowId: 1 },
        { id: 2, url: 'https://b.com/page', windowId: 1 },
        { id: 3, url: 'https://a.com/page', windowId: 2 },
        { id: 4, url: 'https://b.com/page', windowId: 2 }
      ];
      const groups = detector.findDuplicates(tabs, 'strict');
      expect(groups.length).toBe(2);
      expect(groups[0].tabs.length).toBe(2);
      expect(groups[1].tabs.length).toBe(2);
    });
  });

  describe('complex URLs', () => {
    it('handles URLs with ports', () => {
      const tabs: Tab[] = [
        { id: 1, url: 'https://localhost:3000/page', windowId: 1 },
        { id: 2, url: 'https://localhost:3000/page', windowId: 1 }
      ];
      const groups = detector.findDuplicates(tabs, 'strict');
      expect(groups.length).toBe(1);
    });

    it('handles URLs with authentication', () => {
      const tabs: Tab[] = [
        { id: 1, url: 'https://user:pass@example.com/page', windowId: 1 },
        { id: 2, url: 'https://user:pass@example.com/page', windowId: 1 }
      ];
      const groups = detector.findDuplicates(tabs, 'strict');
      expect(groups.length).toBe(1);
    });

    it('handles subdomains correctly', () => {
      const tabs: Tab[] = [
        { id: 1, url: 'https://www.example.com/page', windowId: 1 },
        { id: 2, url: 'https://subdomain.example.com/page', windowId: 1 }
      ];
      const groups = detector.findDuplicates(tabs, 'strict');
      expect(groups.length).toBe(0); // Different subdomains = different URLs
    });

    it('handles URLs with multiple query parameters', () => {
      const tabs: Tab[] = [
        { id: 1, url: 'https://example.com/page?a=1&b=2&c=3', windowId: 1 },
        { id: 2, url: 'https://example.com/page?a=1&b=2&c=3', windowId: 1 }
      ];
      const groups = detector.findDuplicates(tabs, 'strict');
      expect(groups.length).toBe(1);
    });

    it('treats different query parameter order as different in strict mode', () => {
      const tabs: Tab[] = [
        { id: 1, url: 'https://example.com/page?a=1&b=2', windowId: 1 },
        { id: 2, url: 'https://example.com/page?b=2&a=1', windowId: 1 }
      ];
      const groups = detector.findDuplicates(tabs, 'strict');
      expect(groups.length).toBe(0); // Different order = different URLs in strict mode
    });
  });

  describe('large scale', () => {
    it('handles many tabs efficiently', () => {
      const tabs: Tab[] = [];
      for (let i = 0; i < 100; i++) {
        tabs.push({ id: i, url: `https://example.com/page${i % 10}`, windowId: 1 });
      }
      const groups = detector.findDuplicates(tabs, 'strict');
      expect(groups.length).toBe(10); // 10 unique URLs
      expect(groups[0].tabs.length).toBe(10); // 10 tabs per URL
    });
  });
});
