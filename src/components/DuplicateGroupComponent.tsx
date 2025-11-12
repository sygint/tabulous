import React from 'react';
import type { DuplicateGroup } from '@/lib/DuplicateDetector';
import { TabItem } from './TabItem';

interface DuplicateGroupProps {
  group: DuplicateGroup;
  scanScope: 'current' | 'all';
  onRefresh: () => void;
}

export const DuplicateGroupComponent: React.FC<DuplicateGroupProps> = ({ group, scanScope, onRefresh }) => {
  const handleCloseDuplicates = async () => {
    try {
      const tabsToClose = group.tabs.slice(1).map(tab => tab.id);
      await chrome.tabs.remove(tabsToClose);
      await onRefresh();
    } catch (error) {
      console.error('Error closing duplicates:', error);
    }
  };

  const getDomainFromUrl = (url: string): { domain: string; path: string } => {
    try {
      const urlObj = new URL(url);
      const domain = urlObj.hostname.replace('www.', '');
      const path = urlObj.pathname !== '/' ? urlObj.pathname : '';
      return { domain, path };
    } catch {
      return { domain: url, path: '' };
    }
  };

  const { domain, path } = getDomainFromUrl(group.url);

  return (
    <div className="duplicate-group">
      <div className="duplicate-header">
        <div className="duplicate-url" title={group.url}>
          <strong>{domain}</strong>{path}
        </div>
        <span className="duplicate-badge">{group.count} TABS</span>
      </div>

      <div className="tab-list">
        {group.tabs.map((tab, index) => (
          <TabItem
            key={tab.id}
            tab={tab}
            isFirst={index === 0}
            scanScope={scanScope}
            onRefresh={onRefresh}
          />
        ))}
      </div>

      {group.tabs.length > 1 && (
        <button className="btn btn-close-all" onClick={handleCloseDuplicates}>
          🗑️ Close {group.tabs.length - 1} Duplicate{group.tabs.length > 2 ? 's' : ''} (Keep First Tab)
        </button>
      )}
    </div>
  );
};
