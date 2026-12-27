const storage = {
  get<T>(key: string): T | null {
    if (typeof window === "undefined") return null;

    try {
      const value = sessionStorage.getItem(key);
      return value ? (JSON.parse(value) as T) : null;
    } catch {
      return null;
    }
  },

  set<T>(key: string, value: T): void {
    if (typeof window === "undefined") return;

    try {
      sessionStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Failed to save data to sessionStorage:", error);
    }
  },

  remove(key: string): void {
    if (typeof window === "undefined") return;
    try {
      sessionStorage.removeItem(key);
    } catch (error) {
      console.error("Failed to remove data from sessionStorage:", error);
    }
  },
};

export default storage;
