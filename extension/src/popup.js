// Initialize the duplicate detector
const detector = new DuplicateDetector();

// Default detection mode
let detectionMode = 'strict'; // Options: 'strict', 'ignore-fragments', 'ignore-query', 'loose'

// Main function to scan and display duplicates
async function scanForDuplicates() {
  try {
    console.log('Starting duplicate scan...');
    
    // Get all tabs in current window
    const tabs = await chrome.tabs.query({ currentWindow: true });
    console.log('Found tabs:', tabs.length);
    
    // Find duplicates using current detection mode
    const duplicateGroups = detector.findDuplicates(tabs, detectionMode);
    console.log('Duplicate groups found:', duplicateGroups.length);
    console.log('Duplicate groups:', duplicateGroups);
    
    const stats = detector.getDuplicateStats(tabs, detectionMode);
    console.log('Stats:', stats);
    
    // Update stats
    document.getElementById('duplicate-count').textContent = stats.duplicateGroups;
    document.getElementById('redundant-count').textContent = stats.redundantTabs;
    
    // Display results
    const duplicatesList = document.getElementById('duplicates-list');
    const noDuplicates = document.getElementById('no-duplicates');
    const helpText = document.getElementById('help-text');
    
    if (duplicateGroups.length === 0) {
      console.log('No duplicates found, showing no-duplicates message');
      duplicatesList.classList.add('hidden');
      noDuplicates.classList.remove('hidden');
      helpText.classList.add('hidden');
    } else {
      console.log('Displaying duplicate groups');
      duplicatesList.classList.remove('hidden');
      noDuplicates.classList.add('hidden');
      helpText.classList.remove('hidden');
      displayDuplicateGroups(duplicateGroups);
    }
  } catch (error) {
    console.error('Error scanning for duplicates:', error);
    document.getElementById('duplicates-list').innerHTML = 
      '<p class="loading">Error scanning tabs. Please try again.</p>';
  }
}

// Display duplicate groups
function displayDuplicateGroups(groups) {
  console.log('displayDuplicateGroups called with:', groups);
  const container = document.getElementById('duplicates-list');
  container.innerHTML = '';
  
  groups.forEach((group, index) => {
    console.log(`Creating group ${index}:`, group);
    const groupElement = createDuplicateGroupElement(group);
    container.appendChild(groupElement);
  });
  
  console.log('Finished adding groups to container');
}

// Create a duplicate group element
function createDuplicateGroupElement(group) {
  const groupDiv = document.createElement('div');
  groupDiv.className = 'duplicate-group';
  
  // Header with better URL display
  const header = document.createElement('div');
  header.className = 'duplicate-header';
  
  const urlContainer = document.createElement('div');
  urlContainer.className = 'duplicate-url';
  
  // Extract domain from URL for better display
  try {
    const urlObj = new URL(group.url);
    const domain = urlObj.hostname.replace('www.', '');
    const path = urlObj.pathname !== '/' ? urlObj.pathname : '';
    urlContainer.innerHTML = `<strong>${domain}</strong>${path}`;
    urlContainer.title = group.url; // Full URL on hover
  } catch (e) {
    urlContainer.textContent = group.url;
  }
  
  const badge = document.createElement('span');
  badge.className = 'duplicate-badge';
  badge.textContent = `${group.count} TABS`;
  
  header.appendChild(urlContainer);
  header.appendChild(badge);
  groupDiv.appendChild(header);
  
  // Tab list with clear indication of which will be kept
  const tabList = document.createElement('div');
  tabList.className = 'tab-list';
  
  group.tabs.forEach((tab, index) => {
    const tabElement = createTabElement(tab, index === 0);
    tabList.appendChild(tabElement);
  });
  
  groupDiv.appendChild(tabList);
  
  // Close all duplicates button (keeps first tab)
  if (group.tabs.length > 1) {
    const closeAllBtn = document.createElement('button');
    closeAllBtn.className = 'btn btn-close-all';
    const duplicateCount = group.tabs.length - 1;
    closeAllBtn.innerHTML = `🗑️ Close ${duplicateCount} Duplicate${duplicateCount > 1 ? 's' : ''} (Keep First Tab)`;
    closeAllBtn.addEventListener('click', () => closeDuplicates(group));
    groupDiv.appendChild(closeAllBtn);
  }
  
  return groupDiv;
}

// Create a tab element
function createTabElement(tab, isFirst) {
  const tabDiv = document.createElement('div');
  tabDiv.className = 'tab-item';
  if (isFirst) {
    tabDiv.classList.add('keep-tab');
  }
  
  // Favicon
  const favicon = document.createElement('img');
  favicon.className = 'tab-favicon';
  favicon.src = tab.favIconUrl || '../icons/icon16.svg';
  favicon.onerror = () => { favicon.src = '../icons/icon16.svg'; };
  
  // Title and URL container
  const infoContainer = document.createElement('div');
  infoContainer.className = 'tab-info';
  
  // Title with better formatting
  const title = document.createElement('div');
  title.className = 'tab-title';
  const displayTitle = tab.title || 'Untitled Tab';
  
  if (isFirst) {
    title.innerHTML = `${displayTitle} <span class="keep-label">✓ Keep</span>`;
  } else {
    title.textContent = displayTitle;
  }
  title.title = displayTitle; // Full title on hover
  
  // Show actual URL so user can see differences
  const urlDiv = document.createElement('div');
  urlDiv.className = 'tab-url';
  urlDiv.textContent = tab.url;
  urlDiv.title = tab.url;
  
  infoContainer.appendChild(title);
  infoContainer.appendChild(urlDiv);
  
  // Actions
  const actions = document.createElement('div');
  actions.className = 'tab-actions';
  
  // Focus button
  const focusBtn = document.createElement('button');
  focusBtn.className = 'btn btn-focus';
  focusBtn.textContent = '👁️ View';
  focusBtn.title = 'Switch to this tab';
  focusBtn.addEventListener('click', () => focusTab(tab.id));
  actions.appendChild(focusBtn);
  
  // Close button (not for the first tab)
  if (!isFirst) {
    const closeBtn = document.createElement('button');
    closeBtn.className = 'btn btn-close';
    closeBtn.textContent = '✕ Close';
    closeBtn.title = 'Close this tab';
    closeBtn.addEventListener('click', () => closeTab(tab.id));
    actions.appendChild(closeBtn);
  }
  
  tabDiv.appendChild(favicon);
  tabDiv.appendChild(infoContainer);
  tabDiv.appendChild(actions);
  
  return tabDiv;
}

// Focus a tab
async function focusTab(tabId) {
  try {
    await chrome.tabs.update(tabId, { active: true });
    const tab = await chrome.tabs.get(tabId);
    await chrome.windows.update(tab.windowId, { focused: true });
  } catch (error) {
    console.error('Error focusing tab:', error);
  }
}

// Close a single tab
async function closeTab(tabId) {
  try {
    await chrome.tabs.remove(tabId);
    // Re-scan after closing
    await scanForDuplicates();
  } catch (error) {
    console.error('Error closing tab:', error);
  }
}

// Close duplicate tabs in a group (keeps the first one)
async function closeDuplicates(group) {
  try {
    const tabsToClose = group.tabs.slice(1).map(tab => tab.id);
    await chrome.tabs.remove(tabsToClose);
    // Re-scan after closing
    await scanForDuplicates();
  } catch (error) {
    console.error('Error closing duplicates:', error);
  }
}

// Run scan when popup opens
document.addEventListener('DOMContentLoaded', () => {
  // Load saved detection mode
  chrome.storage.sync.get(['detectionMode'], (result) => {
    if (result.detectionMode) {
      detectionMode = result.detectionMode;
      document.getElementById('mode-select').value = detectionMode;
    }
    scanForDuplicates();
  });
  
  // Listen for mode changes
  document.getElementById('mode-select').addEventListener('change', (e) => {
    detectionMode = e.target.value;
    // Save the preference
    chrome.storage.sync.set({ detectionMode: detectionMode });
    // Re-scan with new mode
    scanForDuplicates();
  });
});
