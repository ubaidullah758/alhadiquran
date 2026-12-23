// Local storage helpers, split out of services/firebase.ts so the Firebase
// SDK is not downloaded by every visitor — it is only needed for admin
// writes/login and is now loaded on demand (see CmsContext).

const STORAGE_PREFIX = 'alhadi_cms_';

export const getLocalCollection = <T>(collectionName: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${collectionName}`);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error(`[CMS Local Storage] Error reading ${collectionName}:`, err);
  }
  return fallback;
};

export const setLocalCollection = <T>(collectionName: string, data: T): void => {
  try {
    const key = `${STORAGE_PREFIX}${collectionName}`;
    const serialized = JSON.stringify(data);
    // Skip no-op writes: sync effects run on every mount, and writing the
    // same value again triggers storage events in other tabs, which set
    // state and write back — a ping-pong loop that can hang the page.
    if (localStorage.getItem(key) === serialized) return;
    localStorage.setItem(key, serialized);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('alhadi_cms_storage_update', { detail: { collectionName, data } }));
    }
  } catch (err) {
    console.error(`[CMS Local Storage] Error saving ${collectionName}:`, err);
  }
};

export const getStoredAdminUser = (): { email: string; uid: string } | null => {
  try {
    const raw = localStorage.getItem('alhadi_admin_session');
    if (raw) return JSON.parse(raw);
  } catch (e) {
    // ignore
  }
  return null;
};
