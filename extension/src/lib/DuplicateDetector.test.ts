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
});
