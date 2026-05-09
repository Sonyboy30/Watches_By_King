// Shared storage layer. Wraps localStorage with namespaced keys.
// To swap to a real backend later, replace the bodies of these functions.

const NS = 'wbk_';

const Storage = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem(NS + key);
      return v === null ? fallback : JSON.parse(v);
    } catch { return fallback; }
  },
  set(key, value) { localStorage.setItem(NS + key, JSON.stringify(value)); },
  remove(key) { localStorage.removeItem(NS + key); },
};

// Hash helper (not real security — frontend hashing is for obfuscation only)
async function sha256(str) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}

// Watches: load from watches.json (source of truth committed to repo),
// merged with any unsaved owner edits in localStorage.
async function loadWatches() {
  let baseline = [];
  try {
    const r = await fetch('watches.json', { cache: 'no-store' });
    if (r.ok) baseline = await r.json();
  } catch {}
  const draft = Storage.get('watches_draft', null);
  return draft || baseline;
}

function saveWatchesDraft(arr) { Storage.set('watches_draft', arr); }
function clearWatchesDraft() { Storage.remove('watches_draft'); }
function hasWatchesDraft() { return Storage.get('watches_draft', null) !== null; }
