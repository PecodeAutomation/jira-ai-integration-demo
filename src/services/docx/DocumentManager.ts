import { ContentCache } from "./ContentCache";
import { DocxReader } from "./DocxReader";

export class DocumentManager {
  constructor(
    private reader: DocxReader,
    private cache: ContentCache
  ) {}

  async getContent(
    filename: string,
    maxLength: number = 3000
  ): Promise<string> {
    const cacheKey = `${filename}:${maxLength}`;
    const cached = this.cache.get(cacheKey);

    if (cached) return cached;

    const content = (await this.reader.readFile(filename)).slice(0, maxLength);
    this.cache.set(cacheKey, content);

    return content;
  }
}
