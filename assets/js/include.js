
async function loadInclude(el) {
  const url = el.getAttribute('data-include');
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(url + ' -> ' + res.status);
    el.innerHTML = await res.text();

    // If this was the navbar, wire up its interactivity now that it exists in the DOM
    if (url.includes('navbar') && typeof initNavbar === 'function') {
      initNavbar();
    }

    document.dispatchEvent(new CustomEvent('include:loaded', { detail: { url, el } }));
  } catch (err) {
    console.error('Failed to load component:', err);
    el.innerHTML = '<p style="padding:12px;color:#b81530;">Failed to load ' + url + '. Serve this site over http(s), not file://.</p>';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const includes = document.querySelectorAll('[data-include]');
  includes.forEach(loadInclude);
});