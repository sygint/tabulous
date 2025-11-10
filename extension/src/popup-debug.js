// Simplified popup.js for debugging
document.addEventListener('DOMContentLoaded', async () => {
  console.log('Popup loaded');
  
  try {
    // Get all tabs
    const tabs = await chrome.tabs.query({ currentWindow: true });
    console.log('All tabs:', tabs);
    
    // Simple duplicate detection
    const urlCounts = {};
    tabs.forEach(tab => {
      const url = tab.url;
      urlCounts[url] = (urlCounts[url] || 0) + 1;
    });
    
    console.log('URL counts:', urlCounts);
    
    // Find duplicates
    const duplicates = [];
    for (const [url, count] of Object.entries(urlCounts)) {
      if (count > 1) {
        const duplicateTabs = tabs.filter(tab => tab.url === url);
        duplicates.push({ url, count, tabs: duplicateTabs });
      }
    }
    
    console.log('Duplicates found:', duplicates);
    
    // Update UI
    document.getElementById('duplicate-count').textContent = duplicates.length;
    document.getElementById('redundant-count').textContent = 
      duplicates.reduce((sum, group) => sum + (group.count - 1), 0);
    
    // Display duplicates
    const container = document.getElementById('duplicates-list');
    if (duplicates.length === 0) {
      container.innerHTML = '<p>No duplicates found</p>';
    } else {
      container.innerHTML = '<h3>Duplicate Tabs:</h3>';
      duplicates.forEach(group => {
        const div = document.createElement('div');
        div.innerHTML = `
          <h4>${group.url} (${group.count} tabs)</h4>
          <ul>
            ${group.tabs.map(tab => `<li>${tab.title}</li>`).join('')}
          </ul>
        `;
        container.appendChild(div);
      });
    }
    
  } catch (error) {
    console.error('Error:', error);
    document.getElementById('duplicates-list').innerHTML = `<p>Error: ${error.message}</p>`;
  }
});