import Link from "next/link";

export function DocHeader() {
  return (
    <header className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-8 py-4">
        <Link
          href="/"
          className="text-[16px] font-semibold text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-text-secondary)]"
        >
          Documentação
        </Link>
        <span className="text-[12px] text-[var(--color-text-tertiary)]">
          modulos/Documentos · rotas /documentos/…
        </span>
      </div>
    </header>
  );
}
