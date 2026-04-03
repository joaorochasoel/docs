import Link from "next/link";
import { listModuleSummaries } from "@/lib/modulos";
import { DocFooter } from "@/components/DocFooter";
import { DocHeader } from "@/components/DocHeader";

export default async function HomePage() {
  const modules = await listModuleSummaries();

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-background)]">
      <DocHeader />
      <main className="flex-1 px-8 py-14">
        <div className="mx-auto max-w-[720px]">
          <h1 className="text-2xl font-semibold text-[var(--color-text-primary)]">
            Módulos
          </h1>
          <p className="mt-2 text-[14px] text-[var(--color-text-secondary)]">
            Cada item corresponde a um arquivo em{" "}
            <code className="rounded border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-1 py-0.5 text-[13px]">
              /modulos
            </code>
            . Novos <code className="text-[13px]">.md</code> aparecem aqui após
            reconstruir o app.
          </p>
          <ul className="mt-10 space-y-3">
            {modules.map((m) => (
              <li key={m.slug}>
                <Link
                  href={`/${m.slug}`}
                  className="group block rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4 shadow-[var(--shadow-soft)] transition-colors hover:border-[var(--color-text-tertiary)]"
                >
                  <span className="text-[16px] font-semibold text-[var(--color-text-primary)] group-hover:underline">
                    {m.title}
                  </span>
                  <span className="mt-1 block text-[12px] text-[var(--color-text-tertiary)]">
                    /{m.slug}
                    {m.tags.length > 0
                      ? ` · ${m.tags.join(", ")}`
                      : ""}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <DocFooter />
    </div>
  );
}
