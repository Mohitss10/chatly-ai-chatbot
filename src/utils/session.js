const SESSION_STORAGE_KEY = 'chatly_session_id';

let memorySessionId = null;

export function getOrCreateSessionId() {
  try {
    const existingId = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (existingId && existingId.trim()) {
      return existingId;
    }

    const newId = crypto.randomUUID();
    window.localStorage.setItem(SESSION_STORAGE_KEY, newId);
    return newId;
  } catch {
    if (!memorySessionId) {
      memorySessionId = crypto.randomUUID();
    }
    return memorySessionId;
  }
}
