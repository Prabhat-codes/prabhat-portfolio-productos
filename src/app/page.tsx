import Link from "next/link";
import { getContent } from "@/lib/data";
import QuickView from "@/components/QuickView";
import Extras from "@/components/Extras";
import AskBot from "@/components/AskBot";
import { Counter, Reveal } from "@/components/motion";
import CommandPalette, { PaletteButton } from "@/components/CommandPalette";
import CaseTabs from "@/components/CaseTabs";
import Spot from "@/components/Spot";
import GitHubLive from "@/components/GitHubLive";

export const revalidate = 60;

function lastYear(period: string) {
  const ys = period.match(/(20\d\d|\d\d)(?!\d)/g) || [];
  const nums = ys.map((y) => (y.length === 2 ? 2000 + Number(y) : Number(y)));
  return nums.length ? Math.max(...nums) : 0;
}

export default async function Home() {
  const c = await getContent();

  const changelog = [
    ...c.experience.map((r) => ({ title: `${r.title} · ${r.company}`, period: r.period, body: r.summary, notes: r.highlights.slice(0, 3), tags: r.tags.slice(0, 4), type: "Release" })),
    ...c.education.slice(0, 2).map((e) => ({ title: `${e.degree} · ${e.school.split(",")[0].split("–")[0].trim()}`, period: e.period, body: `${e.score}${e.note ? ` · ${e.note}` : ""}`, notes: [] as string[], tags: ["Education"], type: "Major upgrade" })),
  ].sort((a, b) => lastYear(b.period) - lastYear(a.period));

  const specs: [string, string][] = [
    ["Core", "B.Tech Computer Science (9.06) + MBA, XLRI Jamshedpur"],
    ["Shipping record", "21 months as a Software Engineer at Wells Fargo"],
    ["Reach", "Platforms touching 68M customer data syncs"],
    ["Reliability", "99% uptime across 6 apps"],
    ["Integrations", "400+ APIs across 8 teams"],
    ["Stakeholder bandwidth", "40+ US–India stakeholders and vendors"],
    ["Promotion speed", "Fast-track promotion in under a year"],
    ["Certified", "Microsoft AZ-900 · AI-900"],
    ["Extras", "Taekwondo black belt · Kedarkantha summit"],
  ];

  return (
    <main id="top" className="relative overflow-x-clip">
      <QuickView position="bottom-left" name={c.name} avatar={c.avatar} headline={c.headline} heroStats={c.heroStats} email={c.email} resumeUrl={c.resumeUrl} links={c.links} openTo={c.openTo} location={c.location} />
      <Extras email={c.email} />
      <AskBot content={c} />
      <CommandPalette email={c.email} resume={c.resumeUrl} links={c.links} />

      {/* nav */}
      <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[var(--bg)]/70 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5">
          <a href="#top" className="flex items-center gap-2 font-medium">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-gradient-to-br from-[var(--accent)] to-[#4c3df0] text-xs font-bold">P</span>
            <span>Prabhat<span className="text-[var(--muted)]"> OS</span></span>
          </a>
          <nav className="hidden items-center gap-6 text-sm text-[var(--muted)] md:flex">
            <a href="#cases" className="transition hover:text-white">Case studies</a>
            <a href="#changelog" className="transition hover:text-white">Changelog</a>
            <a href="#builds" className="transition hover:text-white">Builds</a>
            <Link href="/blog" className="transition hover:text-white">Blog</Link>
          </nav>
          <div className="flex items-center gap-2">
            <PaletteButton />
            <a href="#plans" className="hidden rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-black transition hover:bg-white/85 sm:inline-block">Hire me</a>
          </div>
        </div>
      </header>

      {/* hero */}
      <section className="relative">
        <div className="glow pointer-events-none absolute inset-0" />
        <div className="grid-bg pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-20 text-center md:pb-28 md:pt-28">
          <div className="hero-in" style={{ ["--d" as string]: "0s" }}>
            <a href="#plans" className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-1 pl-1 pr-3 text-xs text-[#c9cdd5] backdrop-blur transition hover:border-white/20 sm:text-sm">
              <span className="rounded-full bg-[var(--lime)] px-2 py-0.5 text-[11px] font-semibold text-black">v27.0</span>
              Now available for Product Manager roles
              <span className="transition group-hover:translate-x-0.5">→</span>
            </a>
          </div>
          <div className="hero-in" style={{ ["--d" as string]: "0.1s" }}>
            <h1 className="text-gradient mx-auto mt-8 max-w-4xl text-[13vw] font-semibold leading-[0.95] tracking-[-0.045em] sm:text-7xl md:text-[88px]">
              The PM who already knows how it gets built.
            </h1>
          </div>
          <div className="hero-in" style={{ ["--d" as string]: "0.2s" }}>
            <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-[var(--muted)] md:text-lg">{c.subhead}</p>
          </div>
          <div className="hero-in" style={{ ["--d" as string]: "0.3s" }}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <a href="#cases" className="rounded-xl bg-white px-5 py-3 text-sm font-medium text-black shadow-[0_0_0_1px_rgba(255,255,255,.1),0_8px_30px_rgba(139,123,255,.35)] transition hover:-translate-y-0.5">Read the PRDs</a>
              <a href={c.resumeUrl} target="_blank" className="rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm transition hover:bg-white/[0.07]">Download résumé ↓</a>
            </div>
          </div>

          {/* product shot */}
          <div className="hero-in" style={{ ["--d" as string]: "0.4s" }}>
            <div className="relative mx-auto mt-16 max-w-4xl md:mt-20">
              <div className="absolute -inset-x-10 -top-10 bottom-0 bg-[radial-gradient(closest-side,rgba(139,123,255,.25),transparent)] blur-2xl" />
              <div className="border-gradient relative overflow-hidden rounded-2xl bg-[#0b0d10]/90 text-left shadow-2xl">
                <div className="relative flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
                  <span className="beam bottom-0" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="ml-3 font-mono text-xs text-[var(--muted)]">prabhat.os / dashboard</span>
                </div>
                <div className="grid gap-px bg-white/[0.06] sm:grid-cols-[200px_1fr]">
                  <div className="hidden flex-col gap-1 bg-[#0b0d10] p-4 text-sm sm:flex">
                    {[["◆", "Overview"], ["▲", "Impact"], ["●", "Projects"], ["■", "Leadership"], ["✦", "Life"]].map(([i, l], k) => (
                      <span key={l} className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${k === 0 ? "bg-white/[0.06] text-white" : "text-[var(--muted)]"}`}><span className="text-[10px]">{i}</span>{l}</span>
                    ))}
                    <div className="mt-auto rounded-lg border border-white/[0.06] p-3 text-xs text-[var(--muted)]">
                      <span className="mb-1 flex items-center gap-2 text-white"><span className="pulse-dot h-2 w-2 rounded-full bg-[var(--lime)]" />Status</span>
                      {c.openTo}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-px bg-white/[0.06]">
                    {c.heroStats.map((s, i) => (
                      <div key={s.label} className="bg-[#0b0d10] p-5 md:p-7">
                        <p className="text-xs text-[var(--muted)]">{s.label}</p>
                        <Counter value={s.value} className="mt-2 block text-3xl font-semibold tracking-tight md:text-5xl" />
                        <div className="mt-4 flex h-8 items-end gap-1">
                          {Array.from({ length: 14 }).map((_, j) => (
                            <span key={j} className="flex-1 rounded-sm" style={{ height: `${20 + ((j * 37 + i * 17) % 80)}%`, background: j > 9 ? "var(--accent)" : "rgba(255,255,255,.08)" }} />
                          ))}
                        </div>
                        <p className="mt-2 text-[11px] text-[#5d626c]">{s.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* logos strip */}
      <section className="border-y border-white/[0.06] py-10">
        <p className="text-center text-xs uppercase tracking-[0.2em] text-[#5d626c]">Worked with teams at</p>
        <div className="mx-auto mt-6 flex max-w-5xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-5 text-lg font-semibold tracking-tight text-white/40 md:text-2xl">
          {["Wells Fargo", "Pidilite", "XLRI", "FlaskAI", "IAESTE", "Tata Consumer", "MIT Manipal"].map((n) => (
            <span key={n} className="transition hover:text-white">{n}</span>
          ))}
        </div>
      </section>

      {/* principles */}
      <section className="mx-auto max-w-6xl px-5 py-24 md:py-32">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Operating principles</p>
          <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">Built on four defaults.</h2>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {c.principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <Spot className="h-full p-7 md:p-8">
                <span className="font-mono text-xs text-[var(--muted)]">0{i + 1}</span>
                <h3 className="mt-4 text-xl font-medium">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-[var(--muted)]">{p.body}</p>
              </Spot>
            </Reveal>
          ))}
        </div>
      </section>

      {/* case studies */}
      <section id="cases" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24 md:py-32">
        <Reveal>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Case studies</p>
              <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">Every project, written up as a PRD.</h2>
            </div>
            <p className="max-w-sm text-[var(--muted)]">Pick a document, then switch between problem, approach and outcome.</p>
          </div>
        </Reveal>
        <Reveal><CaseTabs cases={c.caseStudies} /></Reveal>
      </section>

      {/* spec sheet */}
      <section id="specs" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Tech specs</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">Full spec sheet.</h2>
            <p className="mt-4 max-w-sm leading-relaxed text-[var(--muted)]">Everything a hiring manager scans for, in one table.</p>
            <div className="mt-8 flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.avatar} alt={c.name} className="h-16 w-16 rounded-2xl object-cover ring-1 ring-white/10" />
              <div>
                <p className="font-medium">{c.name}</p>
                <p className="text-sm text-[var(--muted)]">{c.location}</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="border-gradient overflow-hidden rounded-2xl bg-[var(--card)]">
              {specs.map(([k, v], i) => (
                <div key={k} className={`grid grid-cols-[130px_1fr] gap-4 px-5 py-4 text-sm sm:grid-cols-[200px_1fr] md:px-7 ${i ? "border-t border-white/[0.06]" : ""}`}>
                  <dt className="text-[var(--muted)]">{k}</dt>
                  <dd className="text-white">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* changelog */}
      <section id="changelog" className="scroll-mt-20 border-y border-white/[0.06] bg-[#090a0d] py-24 md:py-32">
        <div className="mx-auto max-w-4xl px-5">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Changelog</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">Release history.</h2>
          </Reveal>
          <ol className="relative mt-14 border-l border-white/10">
            {changelog.map((e, i) => (
              <Reveal key={e.title} delay={0.04}>
                <li className="relative pb-14 pl-8 md:grid md:grid-cols-[150px_1fr] md:gap-8 md:pl-10">
                  <span className={`absolute -left-[5px] top-1.5 h-[9px] w-[9px] rounded-full ${i === 0 ? "pulse-dot bg-[var(--lime)]" : "bg-[var(--accent)]"}`} />
                  <div className="mb-3 md:mb-0">
                    <p className="font-mono text-sm text-white">v{String(lastYear(e.period)).slice(2)}.{changelog.length - i - 1}</p>
                    <p className="mt-1 text-xs text-[var(--muted)]">{e.period}</p>
                  </div>
                  <div>
                    <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-medium ${e.type === "Release" ? "bg-[var(--accent)]/15 text-[#b3a9ff]" : "bg-[var(--lime)]/10 text-[var(--lime)]"}`}>{e.type}</span>
                    <h3 className="mt-3 text-xl font-medium">{e.title}</h3>
                    <p className="mt-2 leading-relaxed text-[var(--muted)]">{e.body}</p>
                    {e.notes.length > 0 && (
                      <ul className="mt-4 space-y-2 text-sm text-[#c4c8cf]">
                        {e.notes.map((n) => (
                          <li key={n} className="flex gap-3"><span className="text-[var(--lime)]">+</span>{n}</li>
                        ))}
                      </ul>
                    )}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {e.tags.map((t) => <span key={t} className="rounded-md border border-white/10 px-2 py-0.5 font-mono text-[11px] text-[var(--muted)]">{t}</span>)}
                    </div>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* builds */}
      <section id="builds" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24 md:py-32">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Shipped</p>
          <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">Side projects that real people use.</h2>
        </Reveal>
        <div className="mt-12 grid auto-rows-[minmax(220px,auto)] gap-4 md:grid-cols-6">
          {c.builds.map((b, i) => {
            const span = i === 0 ? "md:col-span-4 md:row-span-2" : i < 3 ? "md:col-span-2" : "md:col-span-2";
            return (
              <Reveal key={b.name} delay={(i % 3) * 0.05} className={span}>
                <Spot href={b.href} className="group flex h-full flex-col justify-between p-6 md:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-md border border-white/10 px-2 py-0.5 font-mono text-[11px] text-[var(--muted)]">{b.category} · {b.year}</span>
                    <span className="text-[var(--muted)] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white">{b.href ? "↗" : "🔒"}</span>
                  </div>
                  <div className={i === 0 ? "mt-24" : "mt-10"}>
                    <h3 className={`${i === 0 ? "text-4xl md:text-6xl" : "text-xl"} font-semibold tracking-tight`}>{b.name}</h3>
                    <p className={`mt-2 ${i === 0 ? "text-lg" : "text-sm"} text-[#b3a9ff]`}>{b.tagline}</p>
                    <p className={`mt-3 leading-relaxed text-[var(--muted)] ${i === 0 ? "max-w-md" : "text-sm"}`}>{b.description}</p>
                    <p className="mt-4 font-mono text-[11px] text-[#5d626c]">{b.stack.join(" / ")}</p>
                  </div>
                </Spot>
              </Reveal>
            );
          })}
        </div>
      </section>

      <GitHubLive />

      {/* leadership */}
      <section className="mx-auto max-w-6xl px-5 py-24 md:py-32">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Team leadership</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">Scaling people, not just code.</h2>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {c.leadership.map((l, i) => (
            <Reveal key={l.org} delay={i * 0.06}>
              <Spot className="h-full p-7">
                <p className="font-mono text-xs text-[var(--muted)]">{l.period}</p>
                <h3 className="mt-3 text-xl font-medium">{l.role}</h3>
                <p className="text-sm text-[#b3a9ff]">{l.org}</p>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[var(--muted)]">
                  {l.points.map((p) => <li key={p} className="flex gap-2"><span className="text-[var(--lime)]">›</span>{p}</li>)}
                </ul>
              </Spot>
            </Reveal>
          ))}
        </div>
      </section>

      {/* benchmarks */}
      <section id="benchmarks" className="scroll-mt-20 border-y border-white/[0.06] bg-[#090a0d] py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Benchmarks</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">Independently tested.</h2>
          </Reveal>
          <div className="mt-12 overflow-hidden rounded-2xl border border-white/[0.07]">
            {c.achievements.map((a, i) => (
              <Reveal key={a.title} delay={0.02}>
                <div className={`grid grid-cols-[1fr_auto] items-center gap-4 px-5 py-4 transition hover:bg-white/[0.03] md:grid-cols-[140px_1fr_1fr_60px] md:px-7 ${i ? "border-t border-white/[0.06]" : ""}`}>
                  <span className="hidden font-mono text-xs text-[var(--muted)] md:block">{a.category}</span>
                  <span className="font-medium">{a.title}</span>
                  <span className="col-span-2 row-start-2 text-sm text-[var(--muted)] md:col-span-1 md:row-start-auto">{a.detail}</span>
                  <span className="col-start-2 row-start-1 text-right font-mono text-xs text-[var(--muted)] md:col-start-auto md:row-start-auto">{a.year}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* stack + life */}
      <section className="mx-auto grid max-w-6xl gap-4 px-5 py-24 md:grid-cols-2 md:py-32">
        <Reveal>
          <Spot className="h-full p-7 md:p-9">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Integrations</p>
            <h3 className="mt-3 text-2xl font-semibold">Toolkit</h3>
            <div className="mt-6 space-y-5">
              {c.skills.map((s) => (
                <div key={s.group}>
                  <p className="mb-2 text-xs text-[var(--muted)]">{s.group}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {s.items.map((it) => <span key={it} className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-sm">{it}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </Spot>
        </Reveal>
        <Reveal delay={0.08}>
          <Spot className="h-full p-7 md:p-9">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Easter eggs</p>
            <h3 className="mt-3 text-2xl font-semibold">Off-duty features</h3>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {c.life.map((l) => (
                <div key={l.title} className="rounded-xl border border-white/[0.06] bg-black/30 p-4">
                  <span className="text-2xl">{l.emoji}</span>
                  <p className="mt-2 text-sm font-medium">{l.title}</p>
                  <p className="mt-1 text-xs leading-snug text-[var(--muted)]">{l.detail}</p>
                </div>
              ))}
            </div>
          </Spot>
        </Reveal>
      </section>

      {/* plans */}
      <section id="plans" className="relative scroll-mt-20 overflow-hidden py-24 md:py-32">
        <div className="glow pointer-events-none absolute inset-0 rotate-180 opacity-70" />
        <div className="relative mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="text-center">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Pricing</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">Pick a plan. Every one starts with a conversation.</h2>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {[
              { name: "Coffee chat", price: "Free", per: "20 minutes", items: ["Talk product, careers or XLRI", "Any time zone", "No slides, I promise"], cta: "Book a chat", href: `mailto:${c.email}?subject=Coffee%20chat`, hi: false },
              { name: "Full-time PM", price: "2027", per: "start date", items: ["Engineering depth + MBA toolkit", "Comfortable with ambiguity and stakeholders", "Ships from week one"], cta: "Start the conversation", href: `mailto:${c.email}?subject=PM%20role`, hi: true },
              { name: "Build together", price: "Weekend", per: "prototype", items: ["Side projects and hackathons", "Case competitions", "Anything with a clear user"], cta: "Pitch me an idea", href: `mailto:${c.email}?subject=Let%27s%20build`, hi: false },
            ].map((p, i) => (
              <Reveal key={p.name} delay={i * 0.08}>
                <div className={`border-gradient relative flex h-full flex-col rounded-2xl p-7 md:p-8 ${p.hi ? "bg-gradient-to-b from-[#1a1640] to-[var(--card)] shadow-[0_0_60px_-15px_rgba(139,123,255,.6)]" : "bg-[var(--card)]"}`}>
                  {p.hi && <span className="absolute right-5 top-5 rounded-full bg-[var(--lime)] px-2.5 py-0.5 text-[11px] font-semibold text-black">Most popular</span>}
                  <p className="font-medium">{p.name}</p>
                  <p className="mt-6 text-5xl font-semibold tracking-tight">{p.price}</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">{p.per}</p>
                  <ul className="mt-8 flex-1 space-y-3 text-sm">
                    {p.items.map((it) => <li key={it} className="flex gap-3"><span className="text-[var(--lime)]">✓</span><span className="text-[#c9cdd5]">{it}</span></li>)}
                  </ul>
                  <a href={p.href} className={`mt-8 rounded-xl px-4 py-3 text-center text-sm font-medium transition ${p.hi ? "bg-white text-black hover:bg-white/85" : "border border-white/10 hover:bg-white/[0.06]"}`}>{p.cta}</a>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-14 flex flex-col items-center gap-3 text-center text-sm text-[var(--muted)] md:flex-row md:justify-center md:gap-8">
              <a href={`mailto:${c.email}`} className="transition hover:text-white">{c.email}</a>
              <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="transition hover:text-white">{c.phone}</a>
              {c.links.filter((l) => !l.href.startsWith("mailto")).map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="transition hover:text-white">{l.label} ↗</a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-[var(--muted)]">
          <span className="flex items-center gap-2"><span className="pulse-dot h-2 w-2 rounded-full bg-[var(--lime)]" /> All systems operational</span>
          <span>© {new Date().getFullYear()} {c.name}</span>
          <span className="flex items-center gap-2">Press <span className="kbd">Ctrl</span><span className="kbd">K</span> anywhere</span>
        </div>
      </footer>
    </main>
  );
}
