export const releases = 'https://github.com/sonalsai/FunX-site/releases';

/** What the page needs of GitHub's answer about the newest release, or nothing. */
export function newest({ tag_name, assets = [] }) {
  const apk = assets.find((a) => a.name.endsWith('.apk'));
  return apk && {
    url: apk.browser_download_url,
    about: `Version ${tag_name.replace(/^v/, '')}, ${Math.round(apk.size / 1e6)} MB`,
  };
}

export async function fetchNewest(signal) {
  const answer = await fetch('https://api.github.com/repos/sonalsai/FunX-site/releases/latest', { signal });
  return newest(await answer.json());
}
