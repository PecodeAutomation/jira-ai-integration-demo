import mammoth from "mammoth";
import path from "path";

export class DocxReader {
  constructor(
    protected docsPath: string = path.join(__dirname, "../../docs")
  ) {}

  async readFile(filename: string): Promise<string> {
    const filePath = path.join(this.docsPath, filename);
    const { value } = await mammoth.extractRawText({ path: filePath });
    return value.trim();
  }
}
