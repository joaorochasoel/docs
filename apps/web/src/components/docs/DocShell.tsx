import { DocFooter } from "../DocFooter";
import { DocHeader } from "../DocHeader";
import { DocLayout } from "./DocLayout";
import type { ParsedModule } from "@/lib/modulos";

export function DocShell({ module }: { module: ParsedModule }) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-background)]">
      <DocHeader />
      <main className="flex-1">
        <DocLayout
          slug={module.slug}
          title={module.title}
          tags={module.tags}
          html={module.html}
          h1Sections={module.h1Sections}
        />
      </main>
      <DocFooter />
    </div>
  );
}
