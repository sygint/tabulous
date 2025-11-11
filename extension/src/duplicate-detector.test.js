const { DuplicateDetector } = require('./duplicate-detector');

describe('DuplicateDetector', () => {
  let detector;
  beforeEach(() => {
    detector = new DuplicateDetector();
  });

  it('detects exact duplicates in strict mode', () => {
    const tabs = [
      { id: 1, url: 'https://a.com/page' },
      { id: 2, url: 'https://a.com/page' },
      { id: 3, url: 'https://a.com/page?x=1' }
    ];
    const groups = detector.findDuplicates(tabs, 'strict');
    expect(groups.length).toBe(1);
    expect(groups[0].tabs.length).toBe(2);
  });

  it('ignores fragments in ignore-fragments mode', () => {
    const tabs = [
      { id: 1, url: 'https://a.com/page#foo' },
      { id: 2, url: 'https://a.com/page#bar' }
    ];
    const groups = detector.findDuplicates(tabs, 'ignore-fragments');
    expect(groups.length).toBe(1);
    expect(groups[0].tabs.length).toBe(2);
  });

  it('ignores query params in ignore-query mode', () => {
    const tabs = [
      { id: 1, url: 'https://a.com/page?x=1' },
      { id: 2, url: 'https://a.com/page?x=2' }
    ];
    const groups = detector.findDuplicates(tabs, 'ignore-query');
    expect(groups.length).toBe(1);
    expect(groups[0].tabs.length).toBe(2);
  });

  it('treats all as duplicates in loose mode', () => {
    const tabs = [
      { id: 1, url: 'https://a.com/page?x=1#foo' },
      { id: 2, url: 'https://a.com/page?x=2#bar' }
    ];
    const groups = detector.findDuplicates(tabs, 'loose');
    expect(groups.length).toBe(1);
    expect(groups[0].tabs.length).toBe(2);
  });

  it('does not group different URLs', () => {
    const tabs = [
      { id: 1, url: 'https://a.com/page1' },
      { id: 2, url: 'https://a.com/page2' }
    ];
    const groups = detector.findDuplicates(tabs, 'strict');
    expect(groups.length).toBe(0);
  });

  it('handles special chrome:// URLs', () => {
    const tabs = [
      { id: 1, url: 'chrome://settings/' },
      { id: 2, url: 'chrome://settings/' }
    ];
    const groups = detector.findDuplicates(tabs, 'strict');
    expect(groups.length).toBe(1);
    expect(groups[0].tabs.length).toBe(2);
  });

  it('is case-insensitive and ignores trailing slashes', () => {
    const tabs = [
      { id: 1, url: 'https://A.com/page/' },
      { id: 2, url: 'https://a.com/page' }
    ];
    const groups = detector.findDuplicates(tabs, 'strict');
    expect(groups.length).toBe(1);
    expect(groups[0].tabs.length).toBe(2);
  });
});
