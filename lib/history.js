/**
 * TextBolt — User History (localStorage)
 * Saves last N repeats for quick re-use.
 */

const HISTORY_KEY = 'textbolt-history';
const MAX_ITEMS = 10;

export const History = {
  getAll() {
    try {
      const data = localStorage.getItem(HISTORY_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  add(entry) {
    try {
      const history = this.getAll();
      // Remove duplicate if same text+count exists
      const filtered = history.filter(h => !(h.text === entry.text && h.count === entry.count));
      filtered.unshift({
        ...entry,
        id: Date.now(),
        timestamp: new Date().toLocaleString(),
      });
      // Keep only last N
      const trimmed = filtered.slice(0, MAX_ITEMS);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(trimmed));
      return trimmed;
    } catch {
      return [];
    }
  },

  remove(id) {
    try {
      const history = this.getAll().filter(h => h.id !== id);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
      return history;
    } catch {
      return [];
    }
  },

  clear() {
    try {
      localStorage.removeItem(HISTORY_KEY);
    } catch {}
  },
};
