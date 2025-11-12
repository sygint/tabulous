/**
 * Mock Chrome Extension APIs for testing
 */

export interface MockTab {
  id: number;
  url: string;
  title?: string;
  favIconUrl?: string;
  windowId: number;
  active?: boolean;
}

export interface MockWindow {
  id: number;
  focused: boolean;
  tabs: MockTab[];
}

class ChromeMock {
  private tabs: MockTab[] = [];
  private windows: MockWindow[] = [];
  private storage: Record<string, any> = {};

  // Initialize with some test data
  reset() {
    this.tabs = [];
    this.windows = [];
    this.storage = {};
  }

  setTabs(tabs: MockTab[]) {
    this.tabs = tabs;
  }

  setWindows(windows: MockWindow[]) {
    this.windows = windows;
  }

  // chrome.tabs API
  get chrome() {
    const self = this;
    return {
      tabs: {
        query: async (queryInfo: { currentWindow?: boolean } = {}) => {
          if (queryInfo.currentWindow) {
            // Return tabs from window 1 (current)
            return self.tabs.filter(tab => tab.windowId === 1);
          }
          return self.tabs;
        },
        get: async (tabId: number) => {
          const tab = self.tabs.find(t => t.id === tabId);
          if (!tab) throw new Error(`Tab ${tabId} not found`);
          return tab;
        },
        update: async (tabId: number, updateInfo: { active?: boolean }) => {
          const tab = self.tabs.find(t => t.id === tabId);
          if (!tab) throw new Error(`Tab ${tabId} not found`);
          if (updateInfo.active !== undefined) {
            // Set all tabs inactive first
            self.tabs.forEach(t => { if (t.windowId === tab.windowId) t.active = false; });
            tab.active = updateInfo.active;
          }
          return tab;
        },
        remove: async (tabIds: number | number[]) => {
          const ids = Array.isArray(tabIds) ? tabIds : [tabIds];
          self.tabs = self.tabs.filter(tab => !ids.includes(tab.id));
        }
      },
      windows: {
        update: async (windowId: number, updateInfo: { focused?: boolean }) => {
          const window = self.windows.find(w => w.id === windowId);
          if (!window) throw new Error(`Window ${windowId} not found`);
          if (updateInfo.focused !== undefined) {
            // Set all windows unfocused first
            self.windows.forEach(w => w.focused = false);
            window.focused = updateInfo.focused;
          }
          return window;
        }
      },
      storage: {
        sync: {
          get: async (keys: string[] | string) => {
            const keyArray = Array.isArray(keys) ? keys : [keys];
            const result: Record<string, any> = {};
            keyArray.forEach(key => {
              if (key in self.storage) {
                result[key] = self.storage[key];
              }
            });
            return result;
          },
          set: async (items: Record<string, any>) => {
            Object.assign(self.storage, items);
          }
        }
      }
    };
  }
}

export const chromeMock = new ChromeMock();

// Setup global chrome mock
export function setupChromeMock() {
  (globalThis as any).chrome = chromeMock.chrome;
}

export function resetChromeMock() {
  chromeMock.reset();
}
