// The site can be hosted under a folder, such as /GWS-admin-tools/ on GitHub Pages.
// Vite takes that folder from `base` in vite.config.ts and always ends it with a slash.
const siteBase = import.meta.env.BASE_URL;

/** Address of a page or public file: "/features" becomes "/GWS-admin-tools/features". */
export function sitePath(path: string) {
  return siteBase + path.replace(/^\//, '');
}

/** Path of the open page without the hosting folder: "/GWS-admin-tools/features" becomes "/features". */
export function currentPagePath() {
  const { pathname } = window.location;
  return pathname.startsWith(siteBase) ? '/' + pathname.slice(siteBase.length) : pathname;
}
