"use client";

export function ChatPlaceholder() {
  return (
    <div className="flex h-full min-h-[420px] flex-col rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-soft)]">
      <div className="mb-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-[var(--color-text-tertiary)]">
          Assistente (em breve)
        </p>
        <h2 className="mt-1 text-lg font-semibold text-[var(--color-text-primary)]">
          Pergunte sobre a documentação
        </h2>
        <p className="mt-2 text-[13px] leading-relaxed text-[var(--color-text-secondary)]">
          Aqui ficará o chat com IA, usando como base os documentos da
          esquerda. Por enquanto é só o layout: nenhuma integração de modelo
          foi ligada.
        </p>
      </div>

      <div className="mt-auto flex flex-1 flex-col gap-3">
        <label className="text-[12px] font-medium text-[var(--color-text-secondary)]">
          Sua pergunta
        </label>
        <textarea
          readOnly
          rows={5}
          placeholder="Ex.: Como configurar tipos de orçamento no Abrilar?"
          className="w-full resize-none rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-4 py-3 text-[14px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)]"
        />
        <button
          type="button"
          disabled
          className="self-end rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-[13px] font-semibold text-white opacity-50 shadow-[var(--shadow-button)]"
        >
          Enviar
        </button>
      </div>
    </div>
  );
}
