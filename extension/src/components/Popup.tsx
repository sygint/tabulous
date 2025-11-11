import React, { useState, useEffect } from 'react';
import { DuplicateDetector, type DetectionMode, type DuplicateGroup, type Tab } from '@/lib/DuplicateDetector';
import { DuplicateGroupComponent } from './DuplicateGroupComponent';
import './Popup.css';

type ScanScope = 'current' | 'all';

export const Popup: React.FC = () => {
  const [detector] = useState(() => new DuplicateDetector());
  const [duplicateGroups, setDuplicateGroups] = useState<DuplicateGroup[]>([]);
  const [stats, setStats] = useState({ duplicateGroups: 0, redundantTabs: 0 });
  const [detectionMode, setDetectionMode] = useState<DetectionMode>('strict');
  const [scanScope, setScanScope] = useState<ScanScope>('current');
  const [loading, setLoading] = useState(true);

  const scanForDuplicates = async () => {
    setLoading(true);
    try {
      // Get tabs based on scope
      const tabs = scanScope === 'current'
        ? await chrome.tabs.query({ currentWindow: true })
        : await chrome.tabs.query({});

      const groups = detector.findDuplicates(tabs as Tab[], detectionMode);
      const statistics = detector.getDuplicateStats(tabs as Tab[], detectionMode);

      setDuplicateGroups(groups);
      setStats({
        duplicateGroups: statistics.duplicateGroups,
        redundantTabs: statistics.redundantTabs,
      });
    } catch (error) {
      console.error('Error scanning for duplicates:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Load saved preferences
    chrome.storage.sync.get(['detectionMode', 'scanScope'], (result) => {
      if (result.detectionMode) setDetectionMode(result.detectionMode);
      if (result.scanScope) setScanScope(result.scanScope);
    });
  }, []);

  useEffect(() => {
    scanForDuplicates();
  }, [detectionMode, scanScope]);

  const handleModeChange = (mode: DetectionMode) => {
    setDetectionMode(mode);
    chrome.storage.sync.set({ detectionMode: mode });
  };

  const handleScopeChange = (scope: ScanScope) => {
    setScanScope(scope);
    chrome.storage.sync.set({ scanScope: scope });
  };

  const handleCloseAllDuplicates = async () => {
    const totalDuplicates = duplicateGroups.reduce((sum, group) => sum + (group.count - 1), 0);
    const scopeText = scanScope === 'all' ? 'all windows' : 'this window';
    
    if (!confirm(`This will close ${totalDuplicates} duplicate tab${totalDuplicates > 1 ? 's' : ''} across ${scopeText}, keeping the first tab from each group. Continue?`)) {
      return;
    }

    try {
      const allTabsToClose: number[] = [];
      duplicateGroups.forEach(group => {
        const duplicatesToClose = group.tabs.slice(1).map(tab => tab.id);
        allTabsToClose.push(...duplicatesToClose);
      });

      await chrome.tabs.remove(allTabsToClose);
      await scanForDuplicates();
    } catch (error) {
      console.error('Error closing all duplicates:', error);
    }
  };

  return (
    <div className="container">
      <header>
        <h1>🔍 Duplicate Tab Finder</h1>
        <p className="subtitle">Find and manage duplicate tabs</p>
      </header>

      <div className="stats-container">
        <div className="stat">
          <span className="stat-value">{loading ? '-' : stats.duplicateGroups}</span>
          <span className="stat-label">Duplicate Groups</span>
        </div>
        <div className="stat">
          <span className="stat-value">{loading ? '-' : stats.redundantTabs}</span>
          <span className="stat-label">Redundant Tabs</span>
        </div>
      </div>

      <div className="detection-mode">
        <label htmlFor="mode-select">Detection Mode:</label>
        <select
          id="mode-select"
          value={detectionMode}
          onChange={(e) => handleModeChange(e.target.value as DetectionMode)}
        >
          <option value="strict">Strict (Exact URLs only)</option>
          <option value="ignore-fragments">Ignore # anchors</option>
          <option value="ignore-query">Ignore ? parameters</option>
          <option value="loose">Loose (Ignore both)</option>
        </select>
      </div>

      <div className="scan-scope">
        <label htmlFor="scope-select">Scan Scope:</label>
        <select
          id="scope-select"
          value={scanScope}
          onChange={(e) => handleScopeChange(e.target.value as ScanScope)}
        >
          <option value="current">Current Window Only</option>
          <option value="all">All Windows</option>
        </select>
      </div>

      {!loading && duplicateGroups.length > 0 && (
        <>
          <div className="help-text">
            <p>
              💡 Showing {stats.duplicateGroups} duplicate group{stats.duplicateGroups > 1 ? 's' : ''}{' '}
              {scanScope === 'all' ? 'across all windows' : 'in this window'}. The first tab in each group will be kept when you close duplicates.
            </p>
          </div>

          <div className="bulk-actions">
            <button
              className="btn btn-close-all-window"
              onClick={handleCloseAllDuplicates}
            >
              🗑️ Close All {stats.redundantTabs} Duplicate{stats.redundantTabs > 1 ? 's' : ''} ({scanScope === 'all' ? 'All Windows' : 'Window'})
            </button>
          </div>
        </>
      )}

      <div className="duplicates-list">
        {loading && <p className="loading">Scanning for duplicates...</p>}
        {!loading && duplicateGroups.length === 0 && (
          <div className="no-duplicates">
            <p>✨ No duplicate tabs found!</p>
            <p className="subtitle">All your tabs are unique.</p>
          </div>
        )}
        {!loading && duplicateGroups.map((group, index) => (
          <DuplicateGroupComponent
            key={index}
            group={group}
            scanScope={scanScope}
            onRefresh={scanForDuplicates}
          />
        ))}
      </div>
    </div>
  );
};
