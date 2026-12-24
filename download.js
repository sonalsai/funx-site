// The download buttons open GitHub's page for the newest version. This makes them start the download
// itself, and shows the version. If GitHub doesn't answer, they stay as they are.
const latest = 'https://api.github.com/repos/sonalsai/FunX-site/releases/latest';

export function newest({ tag_name, assets = [] }) {
  const apk = assets.find((a) => a.name.endsWith('.apk'));
  return apk && {
    url: apk.browser_download_url,
    about: `Version ${tag_name.replace(/^v/, '')}, ${Math.round(apk.size / 1e6)} MB`,
  };
}

if (globalThis.document) {
  const found = await fetch(latest).then((r) => r.json()).then(newest).catch(() => {});
  if (found) {
    for (const a of document.querySelectorAll('.download')) a.href = found.url;
    for (const p of document.querySelectorAll('.version')) p.textContent = found.about;
  }
}
