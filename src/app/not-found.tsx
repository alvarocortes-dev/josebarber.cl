import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <section className="container-main flex min-h-screen flex-col items-center justify-center py-24 text-center">
        <p className="font-display text-sm tracking-[0.25em] text-[var(--color-accent)]">
          ERROR 404
        </p>
        <h1 className="mt-3 text-hero font-bold leading-[0.9]">NO ENCONTRADA</h1>
        <p className="mt-6 max-w-2xl font-serif text-body-lg leading-[1.35] text-[var(--color-muted)]">
          La página que buscas no existe o fue movida. Puedes volver al inicio
          o ir directo a la agenda.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-w-56 items-center justify-center rounded-xl border-2 border-[var(--color-accent)] bg-[var(--color-accent)] px-6 py-3 font-display text-sm tracking-[0.16em] text-white transition-colors hover:bg-[var(--color-accent-hover)] hover:border-[var(--color-accent-hover)]"
          >
            VOLVER AL INICIO
          </Link>
          <Link
            href="/#cta"
            className="inline-flex min-w-56 items-center justify-center rounded-xl border-2 border-[var(--color-text)] px-6 py-3 font-display text-sm tracking-[0.16em] text-[var(--color-text)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
          >
            AGENDAR CITA
          </Link>
        </div>
      </section>
    </main>
  );
}
