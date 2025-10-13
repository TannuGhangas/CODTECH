// let activeTabId = null;
// let startTime = null;

// // When active tab changes
// chrome.tabs.onActivated.addListener(activeInfo => {
//   switchTab(activeInfo.tabId);
// });

// // When tab updates (like URL change)
// chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
//   if (tab.active && changeInfo.status === "complete") {
//     switchTab(tabId);
//   }
// });

// // Switch tracking
// function switchTab(tabId) {
//   const now = Date.now();

//   if (activeTabId && startTime) {
//     const duration = (now - startTime) / 1000; // in seconds
//     chrome.tabs.get(activeTabId, tab => {
//       if (chrome.runtime.lastError || !tab.url) return;

//       const domain = new URL(tab.url).hostname;

//       chrome.storage.local.get([domain], data => {
//         const time = (data[domain] || 0) + duration;
//         chrome.storage.local.set({ [domain]: time });
//       });
//     });
//   }

//   activeTabId = tabId;
//   startTime = now;
// }

let activeTabId = null;
let startTime = null;

// When active tab changes
chrome.tabs.onActivated.addListener(activeInfo => {
  switchTab(activeInfo.tabId);
});

// When tab updates (like URL change or reload)
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (tab.active && changeInfo.status === "complete") {
    switchTab(tabId);
  }
});

// When Chrome window focus changes (user switches windows/apps)
chrome.windows.onFocusChanged.addListener(windowId => {
  if (windowId === chrome.windows.WINDOW_ID_NONE) {
    // User left Chrome → stop tracking
    saveTime();
    activeTabId = null;
    startTime = null;
  } else {
    // User returned to Chrome
    chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
      if (tabs[0]) switchTab(tabs[0].id);
    });
  }
});

// Save time spent on current active tab
function saveTime() {
  if (!activeTabId || !startTime) return;

  const now = Date.now();
  const duration = (now - startTime) / 1000; // in seconds

  chrome.tabs.get(activeTabId, tab => {
    if (chrome.runtime.lastError || !tab || !tab.url) return;

    try {
      const domain = new URL(tab.url).hostname;

      chrome.storage.local.get([domain], data => {
        const total = (data[domain] || 0) + duration;
        chrome.storage.local.set({ [domain]: total });
      });
    } catch (e) {
      console.warn("Invalid URL skipped:", tab.url);
    }
  });
}

// Switch to a new tab and save old one’s time
function switchTab(tabId) {
  saveTime();
  activeTabId = tabId;
  startTime = Date.now();
}
