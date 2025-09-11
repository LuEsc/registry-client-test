export class LocalStorageUtil {
  /**
   * Utility method to check if the current execution environment is a browser.
   * This prevents accessing `window` or `localStorage` during server-side rendering (SSR),
   * where those objects are not available.
   *
   * @returns {boolean} True if running in a browser environment, otherwise false.
   */
  private static isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  static save<T>(key: string, data: T): void {
    if (!this.isBrowser()) return;

    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error(`Error saving to localStorage: ${key}`, error);
    }
  }

  static get<T>(key: string): T | null {
    if (!this.isBrowser()) return null;

    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error(`Error reading from localStorage: ${key}`, error);
      return null;
    }
  }

  static remove(key: string): void {
    if (!this.isBrowser()) return;

    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing from localStorage: ${key}`, error);
    }
  }

  static exists(key: string): boolean {
    if (!this.isBrowser()) return false;
    return localStorage.getItem(key) !== null;
  }
}
