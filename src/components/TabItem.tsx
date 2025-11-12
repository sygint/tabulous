import React from 'react';
import type { Tab } from '@/lib/duplicateDetector';

interface TabItemProps {
  tab: Tab;
  isFirst: boolean;
  scanScope: 'current' | 'all';
  onRefresh: () => void;
}

export const TabItem: React.FC<TabItemProps> = ({ tab, isFirst, scanScope, onRefresh }) => {
  const handleFocus = async () => {
    try {
      await chrome.tabs.update(tab.id, { active: true });
      const tabInfo = await chrome.tabs.get(tab.id);
      await chrome.windows.update(tabInfo.windowId, { focused: true });
    } catch (error) {
      console.error('Error focusing tab:', error);
    }
  };

  const handleClose = async () => {
    try {
      await chrome.tabs.remove(tab.id);
      await onRefresh();
    } catch (error) {
      console.error('Error closing tab:', error);
    }
  };

  return (
    <div className={`tab-item ${isFirst ? 'keep-tab' : ''}`}>
      <img
        className="tab-favicon"
        src={tab.favIconUrl || '../icons/icon16.svg'}
        onError={(e) => {
          (e.target as HTMLImageElement).src = '../icons/icon16.svg';
        }}
        alt="Favicon"
      />

      <div className="tab-info">
        <div className="tab-title" title={tab.title}>
          {tab.title || 'Untitled Tab'}
          {isFirst && <span className="keep-label">✓ Keep</span>}
        </div>
        <div className="tab-url" title={tab.url}>
          {scanScope === 'all' && <span className="window-id">Window {tab.windowId}</span>}
          {tab.url}
        </div>
      </div>

      <div className="tab-actions">
        <button
          className="btn btn-focus"
          onClick={handleFocus}
          title="Switch to this tab"
        >
          👁️ View
        </button>
        {!isFirst && (
          <button
            className="btn btn-close"
            onClick={handleClose}
            title="Close this tab"
          >
            ✕ Close
          </button>
        )}
      </div>
    </div>
  );
};
