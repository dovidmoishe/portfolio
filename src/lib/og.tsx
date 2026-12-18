import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const ogSize = { width: 1200, height: 630 };

const paper = "#f4f1ea";
const ink = "#1c1a16";

async function file(path: string) {
  try {
    return await readFile(join(process.cwd(), "public", path));
  } catch {
    return null;
  }
}

function toArrayBuffer(data: Buffer) {
  return data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength) as ArrayBuffer;
}

export async function ogFonts() {
  const fontDir = join(process.cwd(), "src/lib/og-fonts");
  const [serifFile, monoFile] = await Promise.all([
    readFile(join(fontDir, "instrument-serif.ttf")).catch(() => null),
    readFile(join(fontDir, "geist-mono.ttf")).catch(() => null),
  ]);
  const serif = serifFile && toArrayBuffer(serifFile);
  const mono = monoFile && toArrayBuffer(monoFile);
  return [
    ...(serif ? [{ name: "Serif", data: serif, style: "normal" as const, weight: 400 as const }] : []),
    ...(mono ? [{ name: "Mono", data: mono, style: "normal" as const, weight: 400 as const }] : []),
  ];
}

export async function ogImage(path: string | undefined) {
  if (!path) return null;
  const data = await file(path.replace(/^\//, ""));
  if (!data) return null;
  const ext = path.split(".").pop()?.toLowerCase();
  const mime = ext === "svg" ? "image/svg+xml" : ext === "jpg" || ext === "jpeg" ? "image/jpeg" : ext === "png" ? "image/png" : null;
  if (!mime) return null;
  return `data:${mime};base64,${data.toString("base64")}`;
}

export function OgFrame({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", background: paper, color: ink, fontFamily: "Mono", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 64, borderLeft: "2px dashed rgba(60,45,20,0.18)" }} />
      <div style={{ position: "absolute", top: 0, bottom: 0, right: 64, borderLeft: "2px dashed rgba(60,45,20,0.18)" }} />
      {children}
      <div style={{ position: "absolute", left: 104, bottom: 44, display: "flex", fontSize: 20, color: "rgba(28,26,22,0.5)" }}>Dave Baiye · itsdavetech.me</div>
    </div>
  );
}
