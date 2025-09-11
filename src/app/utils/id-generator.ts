/**
 * Generates a unique ID based on current timestamp with optional prefix
 */
export function generateId(prefix?: string): string {
  return (prefix ?? '') + Date.now();
}
