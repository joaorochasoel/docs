import { DocFooter } from "../DocFooter";
import { DocHeader } from "../DocHeader";
import { DocLayout } from "./DocLayout";
import type { ModuleMeta, ParsedModule } from "@/lib/modulos";

type DocShellProps = {
  module: ParsedModule | null;
  allModules: ModuleMeta[];
};

export function DocShell({ module, allModules }: DocShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-background)]">
      <DocHeader />
      <main className="flex-1">
        <DocLayout
          allModules={allModules}
          activePathKey={module?.pathKey ?? null}
          documentHref={module?.href ?? null}
          title={module?.title ?? null}
          tags={module?.tags ?? []}
          html={module?.html ?? null}
          toc={module?.toc ?? []}
        />
      </main>
      <DocFooter />
    </div>
  );
}
