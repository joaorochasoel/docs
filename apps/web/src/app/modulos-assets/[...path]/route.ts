import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { assertUnderRoot, getAssetsDir } from "@/lib/modulos/paths";

function contentType(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  const map: Record<string, string> = {
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".webp": "image/webp",
    ".svg": "image/svg+xml",
    ".ico": "image/x-icon",
  };
  return map[ext] ?? "application/octet-stream";
}

export async function GET(
  _request: Request,
  segmentData: { params: Promise<{ path: string[] }> },
) {
  const { path: segments } = await segmentData.params;
  const root = await getAssetsDir();
  if (!root || segments.length === 0) {
    return new NextResponse(null, { status: 404 });
  }
  if (segments.some((s) => !s || s === "." || s === "..")) {
    return new NextResponse(null, { status: 400 });
  }
  const filePath = path.join(root, ...segments);
  if (!assertUnderRoot(filePath, root)) {
    return new NextResponse(null, { status: 400 });
  }

  let buf: Buffer;
  try {
    const stat = await fs.stat(filePath);
    if (!stat.isFile()) {
      return new NextResponse(null, { status: 404 });
    }
    buf = await fs.readFile(filePath);
  } catch {
    return new NextResponse(null, { status: 404 });
  }

  return new NextResponse(new Uint8Array(buf), {
    headers: {
      "Content-Type": contentType(filePath),
      "Cache-Control": "public, max-age=3600",
    },
  });
}
