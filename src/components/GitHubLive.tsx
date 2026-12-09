type Repo = { name: string; description: string | null; html_url: string; homepage: string | null; language: string | null; pushed_at: string; fork: boolean };

async function getRepos(): Promise<{ repos: Repo[]; total: number } | null> {
  try {
    const res = await fetch("https://api.github.com/users/Prabhat-codes/repos?per_page=100&sort=pushed", {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const all = (await res.json()) as Repo[];
    const own = all.filter((r) => !r.fork && r.description);
    return { repos: own.slice(0, 6), total: all.length };
  } catch {
    return null;
  }
}

function ago(iso: string) {
  const d = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 86400000));
  return d < 30 ? `${d}d ago` : d < 365 ? `${Math.round(d / 30)}mo ago` : `${Math.round(d / 365)}y ago`;
}

export default async function GitHubLive() {
  const data = await getRepos();
  if (!data) return null;
  return (
    <section className="mx-auto max-w-6xl px-5 pb-24 md:pb-32">
      <div className="border-gradient overflow-hidden rounded-2xl bg-[var(--card)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] px-5 py-4 md:px-7">
          <div className="flex items-center gap-3">
            <span className="pulse-dot h-2 w-2 rounded-full bg-[var(--lime)]" />
            <p className="font-medium">Live from GitHub</p>
            <span className="font-mono text-xs text-[var(--muted)]">{data.total} public repos</span>
          </div>
          <a href="https://github.com/Prabhat-codes" target="_blank" rel="noreferrer" className="text-sm text-[var(--muted)] transition hover:text-white">@Prabhat-codes ↗</a>
        </div>
        <ul className="grid divide-white/[0.06] md:grid-cols-2 md:divide-x">
          {data.repos.map((r, i) => (
            <li key={r.name} className={`${i > 1 ? "border-t border-white/[0.06]" : i === 1 ? "border-t border-white/[0.06] md:border-t-0" : ""}`}>
              <a href={r.homepage || r.html_url} target="_blank" rel="noreferrer" className="group block px-5 py-4 transition hover:bg-white/[0.03] md:px-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-sm text-white group-hover:text-[#b3a9ff]">{r.name}</span>
                  <span className="shrink-0 font-mono text-[11px] text-[#5d626c]">{r.language ?? ""} · {ago(r.pushed_at)}</span>
                </div>
                <p className="mt-1 line-clamp-1 text-sm text-[var(--muted)]">{r.description}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
