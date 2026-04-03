export type H2Item = { id: string; text: string };
export type H1Section = { id: string; text: string; h2: H2Item[] };

export type ModuleMeta = {
  slug: string;
  title: string;
  tags: string[];
};

export type ParsedModule = {
  slug: string;
  title: string;
  tags: string[];
  bodyMarkdown: string;
  html: string;
  h1Sections: H1Section[];
};
