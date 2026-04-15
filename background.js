chrome.sidePanel
  .setPanelBehavior({ openPanelOnActionClick: true })
  .catch((error) => console.error(error));

// Listen for text selection changes
chrome.tabs.onActivated.addListener((activeInfo) => {
  // Get the tab info to check URL
  chrome.tabs.get(activeInfo.tabId, (tab) => {
    // Skip chrome:// URLs
    if (tab.url?.startsWith('chrome://')) return;
  });
});
