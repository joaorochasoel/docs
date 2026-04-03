import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { getModulosDir } from "./path";
import { markdownToHtml, extractDocStructure } from "../markdown";
import type { ModuleMeta, ParsedModule } from "./types";

export type { ModuleMeta, ParsedModule, H1Section, H2Item } from "./types";

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function isValidSlug(slug: string) {
  return SLUG_RE.test(slug);
}

export async function listModuleSlugs(): Promise<string[]> {
  const dir = getModulosDir();
  let entries;
  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    return [];
  }
  return entries
    .filter((e) => e.isFile() && e.name.toLowerCase().endsWith(".md"))
    .map((e) => e.name.replace(/\.md$/i, "").toLowerCase())
    .sort((a, b) => a.localeCompare(b));
}

function normalizeTags(data: Record<string, unknown>): string[] {
  const raw = data.tags ?? data.tag;
  if (raw == null) return [];
  if (Array.isArray(raw)) {
    return raw.map((t) => String(t).trim()).filter(Boolean);
  }
  if (typeof raw === "string") {
    return raw
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
  }
  return [];
}

export async function loadModule(slug: string): Promise<ParsedModule | null> {
  const key = slug.toLowerCase();
  if (!isValidSlug(key)) return null;

  const filePath = path.join(getModulosDir(), `${key}.md`);
  let raw: string;
  try {
    raw = await fs.readFile(filePath, "utf8");
  } catch {
    return null;
  }

  const { data, content } = matter(raw);
  const dm = data as Record<string, unknown>;
  const title =
    typeof dm.title === "string" && dm.title.trim()
      ? dm.title.trim()
      : key;
  const tags = normalizeTags(dm);

  const html = await markdownToHtml(content);
  const h1Sections = extractDocStructure(content);

  return {
    slug: key,
    title,
    tags,
    bodyMarkdown: content,
    html,
    h1Sections,
  };
}

export async function listModuleSummaries(): Promise<ModuleMeta[]> {
  const slugs = await listModuleSlugs();
  const out: ModuleMeta[] = [];
  for (const slug of slugs) {
    const filePath = path.join(getModulosDir(), `${slug}.md`);
    const raw = await fs.readFile(filePath, "utf8");
    const { data } = matter(raw);
    const dm = data as Record<string, unknown>;
    const title =
      typeof dm.title === "string" && dm.title.trim()
        ? dm.title.trim()
        : slug;
    const tags = normalizeTags(dm);
    out.push({ slug, title, tags });
  }
  return out.sort((a, b) => a.title.localeCompare(b.title, "pt-BR"));
}
