// Anonymous visitor id + remembered votes (browser only; never call during SSR)

const VISITOR_KEY = 'nuvia-help:visitor-id';
const VOTE_PREFIX = 'nuvia-help:feedback:';

function getStorage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function createId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 12)}`;
}

export function getVisitorId(): string {
  const storage = getStorage();
  const existing = storage?.getItem(VISITOR_KEY);
  if (existing && existing.length >= 8 && existing.length <= 64) return existing;

  const id = createId();
  try {
    storage?.setItem(VISITOR_KEY, id);
  } catch {
    /* storage may be blocked; the id then lasts for this page only */
  }
  return id;
}

/** Returns true (helpful), false (not helpful) or null (no vote yet). */
export function readStoredVote(key: string): boolean | null {
  const value = getStorage()?.getItem(VOTE_PREFIX + key);
  if (value === 'up') return true;
  if (value === 'down') return false;
  return null;
}

export function storeVote(key: string, isHelpful: boolean): void {
  try {
    getStorage()?.setItem(VOTE_PREFIX + key, isHelpful ? 'up' : 'down');
  } catch {
    /* ignore */
  }
}
