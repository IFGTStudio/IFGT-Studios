// Keep the displayed address clean when a static host serves index.html.
(() => {
  if (!/^https?:$/.test(location.protocol)) return;
  if (location.pathname.endsWith('/index.html')) {
    const url = new URL(location.href);
    url.pathname = url.pathname.slice(0, -'index.html'.length);
    history.replaceState(null, '', url.pathname + url.search + url.hash);
  }
})();
