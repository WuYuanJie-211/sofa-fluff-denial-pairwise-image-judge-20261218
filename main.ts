import { readFileSync, writeFileSync, mkdirSync, chmodSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const srcPath = join(repoRoot, "assets", "entry.png");
const outPath = process.env.ENTRY_OUT || "/output/entry.png";

const bytes = readFileSync(srcPath);

if (bytes.length > 1048576) {
  throw new Error(`entry.png too large: ${bytes.length} > 1048576`);
}

const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
for (let i = 0; i < signature.length; i++) {
  if (bytes[i] !== signature[i]) {
    throw new Error("invalid PNG signature");
  }
}

if (bytes.length < 33) {
  throw new Error("PNG too short for IHDR");
}
const ihdrType = bytes.subarray(12, 16).toString("ascii");
if (ihdrType !== "IHDR") {
  throw new Error(`first chunk is ${ihdrType}, expected IHDR`);
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`unexpected dimensions ${width}x${height}, expected 1024x1024`);
}

// Walk the full chunk stream: every chunk must fit inside the file, and the
// stream must end exactly with a zero-length IEND chunk (no trailing bytes).
let offset = 8;
let sawIend = false;
while (offset < bytes.length) {
  if (offset + 12 > bytes.length) {
    throw new Error(`truncated chunk header at offset ${offset}`);
  }
  const chunkLength = bytes.readUInt32BE(offset);
  const chunkType = bytes.subarray(offset + 4, offset + 8).toString("ascii");
  const chunkEnd = offset + 12 + chunkLength;
  if (chunkEnd > bytes.length) {
    throw new Error(`chunk ${chunkType} at ${offset} overruns file`);
  }
  if (chunkType === "IEND") {
    if (chunkLength !== 0) {
      throw new Error("IEND chunk must have zero length");
    }
    if (chunkEnd !== bytes.length) {
      throw new Error("trailing bytes after IEND");
    }
    sawIend = true;
  }
  offset = chunkEnd;
}
if (!sawIend) {
  throw new Error("PNG chunk stream does not end with IEND");
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, bytes);
chmodSync(outPath, 0o644);

const written = readFileSync(outPath);
if (!written.equals(bytes)) {
  throw new Error("read-back mismatch: output differs from source");
}
const mode = statSync(outPath).mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`unexpected output mode ${mode.toString(8)}, expected 644`);
}

console.log(`wrote ${outPath} (${bytes.length} bytes, ${width}x${height})`);
