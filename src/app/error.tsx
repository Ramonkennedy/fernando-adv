"use client";
export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6">
      <h1>Não foi possível carregar esta página.</h1>
      <button onClick={reset} className="rounded bg-primary px-6 py-3 text-primary-foreground">
        Tentar novamente
      </button>
    </main>
  );
}
