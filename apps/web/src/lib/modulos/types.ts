export type TocEntry = {
  depth: 1 | 2 | 3;
  id: string;
  text: string;
};

export type ModuleMeta = {
  /** Segmentos de URL / caminho relativo a Documentos (sem `.md`). */
  pathSegments: string[];
  pathKey: string;
  href: string;
  title: string;
  tags: string[];
};

export type ParsedModule = {
  pathSegments: string[];
  pathKey: string;
  href: string;
  title: string;
  tags: string[];
  bodyMarkdown: string;
  html: string;
  toc: TocEntry[];
};
