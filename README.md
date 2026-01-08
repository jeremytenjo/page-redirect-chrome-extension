# Page Redirect Chrome Extension

A simple and effective Chrome extension that allows you to manage a list of URL redirects. Whenever you visit a URL containing a specified pattern, it automatically redirects you to your target URL.

## Features

- ✨ **Easy to Use**: Simple popup interface to add and manage redirects
- 🔗 **Pattern Matching**: Redirects based on URL patterns (substring matching)
- 💾 **Persistent Storage**: Redirects are saved and synced across your Chrome devices
- 🗑️ **Quick Management**: Add, remove, and clear redirects easily
- 🔒 **Safe**: No permissions beyond what's necessary

## Installation

1. Clone or download this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode" (toggle in the top right)
4. Click "Load unpacked"
5. Select the extension folder
6. The extension is now installed!

## How to Use

1. Click the extension icon in the Chrome toolbar
2. Enter a URL pattern in the "From URL" field (e.g., `example.com` or `old-site.org`)
3. Enter the redirect destination in the "To URL" field (e.g., `https://new-site.com`)
4. Click "Add Redirect"
5. The redirect is now active!

### Example Redirects

- From: `example.com` → To: `https://new-example.com`
- From: `old-site.org/page` → To: `https://new-site.org/page`
- From: `redirect-me.net` → To: `https://destination.com`

## How It Works

- The extension monitors all web requests
- When you try to visit a URL containing one of your "From" patterns, it automatically redirects you to the "To" URL
- Redirects are stored in Chrome's sync storage, so they persist across sessions and devices

## Removing Redirects

- Click "Remove" next to any redirect to delete it
- Click "Clear All" to remove all redirects at once

## Tips

- Use specific domain patterns to avoid unintended redirects
- Full URLs work better for more precise redirects
- You can use redirects for sites that have moved, custom domain forwarding, or testing URLs

## Files

- `manifest.json` - Extension configuration
- `popup.html` - UI for managing redirects
- `popup.css` - Styling for the popup
- `popup.js` - Logic for the popup interface
- `background.js` - Service worker that handles the actual redirects

## Permissions

- `webRequest` - To monitor and intercept web requests
- `scripting` - For script execution
- `storage` - To save your redirects
- `<all_urls>` - To redirect any URL on any website

---

Created with ❤️ for better web browsing
