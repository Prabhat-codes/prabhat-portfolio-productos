// One plain-text profile, generated from the same content the site renders.
// Feeds /llms.txt, /prabhat.md and the JSON-LD in the page head, so editing
// content in /admin updates every machine-readable version too.
import type { SiteContent } from "@/content/types";

export function siteUrl() {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return host ? `https://${host}` : "http://localhost:3000";
}

export function profileMarkdown(c: SiteContent) {
  const url = siteUrl();
  const lines: string[] = [
    `# ${c.name}`,
    "",
    `> ${c.headline} ${c.subhead}`,
    "",
    `- Location: ${c.location}`,
    `- Status: ${c.openTo}`,
    `- Email: ${c.email}`,
    ...c.links.filter((l) => !l.href.startsWith("mailto")).map((l) => `- ${l.label}: ${l.href}`),
    `- Website: ${url}`,
    "",
    "## About",
    ...c.about.map((p) => `${p}\n`),
    "## Experience",
    ...c.experience.flatMap((r) => [
      `### ${r.title}, ${r.company} (${r.period})`,
      r.summary,
      ...r.highlights.map((h) => `- ${h}`),
      "",
    ]),
    "## Case studies",
    ...c.caseStudies.flatMap((cs) => [
      `### ${cs.title} (${cs.org}, ${cs.year})`,
      `- Problem: ${cs.problem}`,
      `- Approach: ${cs.approach}`,
      `- Outcome: ${cs.outcome}`,
      `- Numbers: ${cs.metrics.map((m) => `${m.value} ${m.label}`).join("; ")}`,
      "",
    ]),
    "## Projects",
    ...c.builds.map((b) => `- **${b.name}** (${b.year}): ${b.tagline}. ${b.description}${b.href ? ` Live: ${b.href}` : ""}`),
    "",
    "## Leadership",
    ...c.leadership.flatMap((l) => [`### ${l.role}, ${l.org} (${l.period})`, ...l.points.map((p) => `- ${p}`), ""]),
    "## Honours",
    ...c.achievements.map((a) => `- ${a.title} (${a.year}): ${a.detail}`),
    "",
    "## Education",
    ...c.education.map((e) => `- ${e.degree}, ${e.school} (${e.period}). ${e.score}`),
    "",
    "## Skills",
    ...c.skills.map((s) => `- ${s.group}: ${s.items.join(", ")}`),
    "",
  ];
  return lines.join("\n");
}

export function llmsTxt(c: SiteContent) {
  const url = siteUrl();
  return [
    `# ${c.name}`,
    "",
    `> ${c.role}. ${c.subhead}`,
    "",
    "Portfolio of a software engineer turned MBA student, looking for product management roles.",
    "",
    "## Full profile",
    `- [Complete profile in Markdown](${url}/prabhat.md): roles, case studies, projects, honours, education and contact`,
    "",
    "## Highlights",
    ...c.heroStats.map((s) => `- ${s.value} ${s.label} (${s.detail ?? ""})`),
    "",
    "## Contact",
    `- Email: ${c.email}`,
    ...c.links.filter((l) => !l.href.startsWith("mailto")).map((l) => `- ${l.label}: ${l.href}`),
    "",
  ].join("\n");
}

export function personJsonLd(c: SiteContent) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: c.name,
    url: siteUrl(),
    email: `mailto:${c.email}`,
    jobTitle: c.role,
    description: c.subhead,
    image: `${siteUrl()}${c.avatar}`,
    address: { "@type": "PostalAddress", addressLocality: c.location },
    alumniOf: c.education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
    worksFor: c.experience.map((r) => ({ "@type": "Organization", name: r.company })),
    award: c.achievements.map((a) => a.title),
    knowsAbout: c.skills.flatMap((s) => s.items),
    sameAs: c.links.filter((l) => l.href.startsWith("http")).map((l) => l.href),
  };
}
