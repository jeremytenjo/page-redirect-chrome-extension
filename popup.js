// Load and display redirects
function loadRedirects() {
  chrome.storage.sync.get('redirects', (data) => {
    const redirects = data.redirects || [];
    const redirectsList = document.getElementById('redirectsList');

    if (redirects.length === 0) {
      redirectsList.innerHTML =
        '<p class="empty-state">No redirects added yet</p>';
      return;
    }

    redirectsList.innerHTML = redirects
      .map(
        (redirect, index) => `
        <div class="redirect-item">
          <div class="redirect-info">
            <div class="redirect-from">${escapeHtml(redirect.from)}</div>
            <div class="redirect-arrow">↓</div>
            <div class="redirect-to">${escapeHtml(redirect.to)}</div>
          </div>
          <button class="btn btn-remove" data-index="${index}">Remove</button>
        </div>
      `
      )
      .join('');

    // Add event listeners to remove buttons
    document.querySelectorAll('.btn-remove').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const index = parseInt(e.target.dataset.index);
        removeRedirect(index);
      });
    });
  });
}

// Add a new redirect
function addRedirect() {
  const fromUrl = document.getElementById('fromUrl').value.trim();
  const toUrl = document.getElementById('toUrl').value.trim();

  if (!fromUrl || !toUrl) {
    alert('Please fill in both fields');
    return;
  }

  chrome.storage.sync.get('redirects', (data) => {
    const redirects = data.redirects || [];

    // Check for duplicates
    if (redirects.some((r) => r.from === fromUrl)) {
      alert('This redirect already exists');
      return;
    }

    redirects.push({ from: fromUrl, to: toUrl });
    chrome.storage.sync.set({ redirects }, () => {
      document.getElementById('fromUrl').value = '';
      document.getElementById('toUrl').value = '';
      loadRedirects();
    });
  });
}

// Remove a redirect
function removeRedirect(index) {
  chrome.storage.sync.get('redirects', (data) => {
    const redirects = data.redirects || [];
    redirects.splice(index, 1);
    chrome.storage.sync.set({ redirects }, loadRedirects);
  });
}

// Clear all redirects
function clearAllRedirects() {
  if (confirm('Are you sure you want to delete all redirects?')) {
    chrome.storage.sync.set({ redirects: [] }, loadRedirects);
  }
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Event listeners
document.getElementById('addBtn').addEventListener('click', addRedirect);
document
  .getElementById('clearAllBtn')
  .addEventListener('click', clearAllRedirects);

// Allow Enter key to add redirect
document.getElementById('toUrl').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addRedirect();
  }
});

// Load redirects on popup open
loadRedirects();
