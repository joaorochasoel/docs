import { findAndReplace } from "mdast-util-find-and-replace";
import type { Root } from "mdast";

const WIKI = /\[\[([^\]]+)\]\]/g;

function resolveWiki(raw: string): { label: string; href: string } {
  const pipe = raw.indexOf("|");
  const page = (pipe === -1 ? raw : raw.slice(0, pipe)).trim();
  const label = (pipe === -1 ? raw : raw.slice(pipe + 1)).trim();
  const slug = page.toLowerCase().replace(/\s+/g, "-");
  return { label: label || page, href: `/${slug}` };
}

/** Wikilinks estilo Obsidian: `[[nota]]`, `[[nota|texto]]` → link interno. */
export function remarkWikiLinks() {
  return (tree: Root) => {
    findAndReplace(tree, [
      [
        WIKI,
        (_m: string, inner: string) => {
          const { label, href } = resolveWiki(inner);
          return {
            type: "link" as const,
            url: href,
            children: [{ type: "text" as const, value: label }],
          };
        },
      ],
    ]);
  };
}
