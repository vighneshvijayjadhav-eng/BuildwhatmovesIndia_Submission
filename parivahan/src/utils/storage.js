const STORAGE_KEY = 'pariwahan-saathi-demo';

export function loadAppState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function saveAppState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

export function clearAppState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {}
}
