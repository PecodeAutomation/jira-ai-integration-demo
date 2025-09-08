export class ContentCache {
  private cache: Map<string, string> = new Map();

  get(key: string): string | null {
    return this.cache.get(key) || null;
  }

  set(key: string, content: string): void {
    this.cache.set(key, content);
  }

  clear(): void {
    this.cache.clear();
  }
}
