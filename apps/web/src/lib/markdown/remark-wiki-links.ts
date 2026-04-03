import { findAndReplace } from "mdast-util-find-and-replace";
import type { Root } from "mdast";

const WIKI = /\[\[([^\]]+)\]\]/g;

function splitAlias(inner: string): { page: string; label: string } {
  const pipe = inner.indexOf("|");
  const page = (pipe === -1 ? inner : inner.slice(0, pipe)).trim();
  const label = (pipe === -1 ? inner : inner.slice(pipe + 1)).trim();
  return { page, label: label || page };
}

/** Wikilinks estilo Obsidian; `resolver` recebe só o alvo (antes do `|`). */
export function remarkWikiLinks(resolver: (pageTarget: string) => string) {
  return (tree: Root) => {
    findAndReplace(tree, [
      [
        WIKI,
        (_m: string, inner: string) => {
          const { page, label } = splitAlias(inner);
          const href = resolver(page);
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
