/**
 * Removes a key from localStorage.
 * @param {string} key - The key to remove from storage.
 */
function removeStorageKey(key) {
  if (typeof key !== "string" || key.length === 0) {
    throw new Error("key must be a non-empty string");
  }
  try {
    localStorage.removeItem(key);
  } catch (e) {
    console.error("Failed to remove key from localStorage:", e);
  }
}
