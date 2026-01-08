// Listen for web requests and apply redirects
chrome.webRequest.onBeforeRequest.addListener(
  (details) => {
    // Only process main_frame and tab requests
    if (details.type !== 'main_frame') {
      return;
    }

    const url = details.url;

    // Get redirects from storage
    chrome.storage.sync.get('redirects', (data) => {
      const redirects = data.redirects || [];

      // Check if any redirect matches
      for (const redirect of redirects) {
        if (url.includes(redirect.from)) {
          // Perform the redirect
          chrome.tabs.update(details.tabId, { url: redirect.to });
          break;
        }
      }
    });
  },
  { urls: ['<all_urls>'] },
  ['blocking']
);

// Log when service worker starts
console.log('Page Redirect service worker started');
