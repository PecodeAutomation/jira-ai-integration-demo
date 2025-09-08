import { DocxReader } from "./DocxReader";
import { ContentCache } from "./ContentCache";
import { DocumentManager } from "./DocumentManager";

const reader = new DocxReader();
const cache = new ContentCache();
export const docxService = new DocumentManager(reader, cache);
