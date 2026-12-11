import Link from "next/link";

// Error 404, as a terminal session.
export default function NotFound() {
  return (
    <main className="core-page grid min-h-[80vh] place-items-center">
      <div className="w-full max-w-lg">
        <div className="overflow-hidden rounded-xl border border-white/10 bg-[var(--card)] font-mono text-sm">
          <div className="flex gap-1.5 border-b border-white/10 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          <div className="space-y-1.5 p-5">
            <p><span className="text-[var(--lime)]">prabhat@os</span> <span className="text-[var(--muted)]">~ $</span> open this-page</p>
            <p className="text-rose-400">error 404: route not found</p>
            <p className="text-[var(--muted)]">hint: it was deprioritised, or it never shipped.</p>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/" className="rounded-lg bg-[var(--fg)] px-4 py-2 text-sm font-medium text-[var(--bg)]">cd ~ (home)</Link>
          <Link href="/#cases" className="rounded-lg border border-white/15 px-4 py-2 text-sm">Read the PRDs</Link>
        </div>
      </div>
    </main>
  );
}
