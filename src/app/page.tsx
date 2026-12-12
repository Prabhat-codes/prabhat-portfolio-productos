import Link from "next/link";
import TabTitle from "@/components/TabTitle";
import Appearance from "@/components/Appearance";
import FeatureFlags from "@/components/FeatureFlags";
import MetricTree from "@/components/MetricTree";
import StatusStrip from "@/components/StatusStrip";
import HeroHeadline from "@/components/HeroHeadline";
import Terminal from "@/components/Terminal";
import Shortcuts from "@/components/Shortcuts";
import { getContent } from "@/lib/data";
import QuickView from "@/components/QuickView";
import JsonLd from "@/components/JsonLd";
import Extras from "@/components/Extras";
import SelectShare from "@/components/SelectShare";
import NavSpy from "@/components/NavSpy";
import LocalTime from "@/components/LocalTime";
import BackToTop from "@/components/BackToTop";
import AskBot from "@/components/AskBot";
import { Counter, Reveal } from "@/components/motion";
import CommandPalette, { PaletteButton } from "@/components/CommandPalette";
import CaseTabs from "@/components/CaseTabs";
import Icon from "@/components/Icon";
import BuildPopup from "@/components/BuildPopup";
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


  return (
    <main id="top" className="relative overflow-x-clip">
      <TabTitle titles={{ top: "Prabhat OS", cases: "PRDs · Prabhat OS", changelog: "Release notes · Prabhat OS", builds: "Shipped · Prabhat OS", benchmarks: "Benchmarks · Prabhat OS", plans: "Say hello · Prabhat OS" }} away={"Build paused…"} awayIcon={'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#8b7bff"/><rect x="10" y="9" width="4" height="14" rx="1" fill="#fff"/><rect x="18" y="9" width="4" height="14" rx="1" fill="#fff"/></svg>'} />
      <JsonLd content={c} />
      <QuickView position="bottom-left" name={c.name} avatar={c.avatar} headline={c.headline} heroStats={c.heroStats} email={c.email} resumeUrl={c.resumeUrl} links={c.links} openTo={c.openTo} location={c.location} />
      <Extras email={c.email} resumeUrl={c.resumeUrl} />
      <SelectShare name={c.name} />
      <BackToTop />
      <NavSpy />
      <AskBot content={c} />
      <CommandPalette email={c.email} resume={c.resumeUrl} links={c.links} />
      <Terminal c={c} />
      <Shortcuts />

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
            <Appearance />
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
            <HeroHeadline />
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

      {/* case studies */}
      <section id="cases" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-14 md:py-20">
        <Reveal>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Case studies</p>
              <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">Four problems I solved.</h2>
              <p className="mt-4 max-w-sm text-[var(--muted)]">Pick one to see the problem, what I did, and what changed.</p>
            </div>
            {/* Figma-drawn: wireframe → spec → shipped */}
            <div className="art-float hidden w-[340px] lg:block" aria-hidden>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/art/frames-dark.webp" alt="" width={910} height={530} loading="lazy" className="art-dark w-full" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/art/frames-light.webp" alt="" width={910} height={530} loading="lazy" className="art-light w-full" />
            </div>
          </div>
        </Reveal>
        <Reveal><CaseTabs cases={c.caseStudies} /></Reveal>
      </section>

      {/* logos strip */}
      <section data-extra className="border-y border-white/[0.06] py-10">
        <p className="text-center text-xs uppercase tracking-[0.2em] text-[#5d626c]">Worked with teams at</p>
        <div className="mx-auto mt-6 flex max-w-5xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-5 text-lg font-semibold tracking-tight text-white/40 md:text-2xl">
          {["Wells Fargo", "Pidilite", "XLRI", "FlaskAI", "IAESTE", "MIT Manipal"].map((n) => (
            <span key={n} className="transition hover:text-white">{n}</span>
          ))}
        </div>
      </section>

      {/* principles */}
      <section data-extra className="mx-auto max-w-6xl px-5 py-14 md:py-20">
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

      {/* changelog */}
      <section id="changelog" className="scroll-mt-20 border-y border-white/[0.06] bg-[#090a0d] py-14 md:py-20">
        <div className="mx-auto max-w-4xl px-5">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Changelog</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">Release history.</h2>
          </Reveal>
          <ol className="relative mt-10 border-l border-white/10">
            {changelog.map((e, i) => (
              <Reveal key={e.title} delay={0.04}>
                <li className={`relative pl-8 md:grid md:grid-cols-[150px_1fr] md:gap-8 md:pl-10 ${i === changelog.length - 1 ? "pb-1" : "pb-10"}`}>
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
      <section id="builds" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-14 md:py-20">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Shipped</p>
          <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">Side projects that real people use.</h2>
        </Reveal>
        <div className="mt-12 grid auto-rows-[minmax(220px,auto)] gap-4 md:grid-cols-6">
          {c.builds.map((b, i) => {
            const span = i === 0 ? "md:col-span-4 md:row-span-2" : i < 3 ? "md:col-span-2" : "md:col-span-2";
            return (
              <Reveal key={b.name} delay={(i % 3) * 0.05} className={span}>
                <BuildPopup build={b} className="h-full">
                <Spot className="group relative flex h-full flex-col justify-between overflow-hidden p-6 md:p-7">
                  {b.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={b.image} alt="" loading="lazy" className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top opacity-25 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-45" />
                  )}
                  {b.image && <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--card)] via-[var(--card)]/80 to-transparent" />}
                  <div className="relative flex items-center justify-between gap-3">
                    <span className="rounded-md border border-white/10 px-2 py-0.5 font-mono text-[11px] text-[var(--muted)]">{b.category} · {b.year}</span>
                    <span className="text-[var(--muted)] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white">{b.href ? "View ↗" : <Icon name="lock" size={14} weight="bold" />}</span>
                  </div>
                  <div className={`relative ${i === 0 ? "mt-24" : "mt-10"}`}>
                    <h3 className={`${i === 0 ? "text-4xl md:text-6xl" : "text-xl"} font-semibold tracking-tight`}>{b.name}</h3>
                    <p className={`mt-2 ${i === 0 ? "text-lg" : "text-sm"} text-[#b3a9ff]`}>{b.tagline}</p>
                    <p className={`mt-3 leading-relaxed text-[var(--muted)] ${i === 0 ? "max-w-md" : "text-sm"}`}>{b.description}</p>
                    <p className="mt-4 font-mono text-[11px] text-[#5d626c]">{b.stack.join(" / ")}</p>
                  </div>
                </Spot>
                </BuildPopup>
              </Reveal>
            );
          })}
        </div>
      </section>

      <GitHubLive />

      {/* leadership */}
      <section data-extra className="mx-auto max-w-6xl px-5 py-14 md:py-20">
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
      <section id="benchmarks" className="scroll-mt-20 border-y border-white/[0.06] bg-[#090a0d] py-14 md:py-20">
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
      <section data-extra className="mx-auto grid max-w-6xl gap-4 px-5 py-14 md:grid-cols-2 md:py-20">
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
                  <span className="text-[var(--accent)]"><Icon name={l.icon} size={28} /></span>
                  <p className="mt-2 text-sm font-medium">{l.title}</p>
                  <p className="mt-1 text-xs leading-snug text-[var(--muted)]">{l.detail}</p>
                </div>
              ))}
            </div>
          </Spot>
        </Reveal>
      </section>

      <MetricTree />
      <FeatureFlags />
      <StatusStrip />

      {/* plans: 2x2 on laptop, heading takes the first tile */}
      <section id="plans" className="relative scroll-mt-20 overflow-hidden py-14 md:py-20">
        <div className="glow pointer-events-none absolute inset-0 rotate-180 opacity-70" />
        <div className="relative mx-auto max-w-5xl px-5">
          <div className="grid gap-4 md:grid-cols-2">
            <Reveal className="flex flex-col justify-center md:pr-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Say hello</p>
              <h2 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl">Start with a conversation.</h2>
              <LocalTime className="mt-3 font-mono text-xs text-[var(--muted)]" />
            </Reveal>
            {[
              { name: "Coffee chat", line: "20 minutes. Free. No slides.", cta: "Ask for a chat", href: `mailto:${c.email}?subject=Coffee%20chat`, icon: "coffee", hi: false },
              { name: "Work together", line: "Product roles, starting 2027.", cta: "Start the conversation", href: `mailto:${c.email}?subject=PM%20role`, icon: "briefcase", hi: true },
              { name: "Build something", line: "A weekend prototype with a clear user.", cta: "Pitch me an idea", href: `mailto:${c.email}?subject=Let%27s%20build`, icon: "idea", hi: false },
            ].map((p, i) => (
              <Reveal key={p.name} delay={i * 0.08}>
                <div
                  className={`border-gradient group relative grid h-full grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 rounded-2xl p-6 transition duration-300 hover:-translate-y-1.5 md:p-7 ${p.hi ? "bg-gradient-to-br from-[#2a2170] to-[#151233] shadow-[0_0_60px_-15px_rgba(139,123,255,.6)]" : "bg-[var(--card)]"}`}
                >
                  <p className="text-2xl font-semibold tracking-tight">{p.name}</p>
                  <span className={`row-span-2 grid h-14 w-14 place-items-center rounded-2xl ${p.hi ? "bg-white/15 text-white" : "bg-white/[0.06] text-[var(--accent)]"}`}>
                    <Icon name={p.icon} size={30} />
                  </span>
                  <p className="text-sm text-[var(--muted)]">{p.line}</p>
                  <a
                    href={p.href}
                    className={`col-span-2 mt-5 rounded-xl px-4 py-3 text-center text-sm font-medium transition ${p.hi ? "bg-white text-black hover:bg-white/85" : "border border-white/10 hover:bg-white/[0.06]"}`}
                  >
                    {p.cta}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-10 flex justify-center gap-3">
              {[
                { label: "Email", href: `mailto:${c.email}`, icon: "mail", brand: "#ea4335", ext: false },
                { label: `Call ${c.phone}`, href: `tel:${c.phone.replace(/\s/g, "")}`, icon: "phone", brand: "#22c55e", ext: false },
                ...c.links.filter((l) => !l.href.startsWith("mailto")).map((l) => {
                  const gh = l.label.toLowerCase().includes("git");
                  return { label: l.label, href: l.href, icon: gh ? "github" : "linkedin", brand: gh ? "#e6edf3" : "#0a66c2", ext: true };
                }),
              ].map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.ext ? "_blank" : undefined}
                  rel={l.ext ? "noreferrer" : undefined}
                  aria-label={l.label}
                  title={l.label}
                  style={{ ["--brand" as string]: l.brand }}
                  className="grid h-13 w-13 place-items-center rounded-full border border-white/10 bg-white/[0.03] p-3.5 text-[var(--muted)] transition hover:-translate-y-0.5 hover:border-[var(--brand)] hover:text-[var(--brand)]"
                >
                  <Icon name={l.icon} size={22} />
                </a>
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
