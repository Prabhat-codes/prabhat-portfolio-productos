import Link from "next/link";

export default function NotFound() {
  return (
    <main className="core-page grid place-items-center text-center">
      <div>
        <p className="core-kicker">Error 404</p>
        <h1 className="core-title">This page didn&apos;t make the roadmap.</h1>
        <p style={{ color: "var(--muted)" }}>It was deprioritised, or it never existed. Either way, the good stuff is back home.</p>
        <Link href="/" className="mt-8 inline-block rounded-full px-6 py-3 font-semibold" style={{ background: "var(--fg)", color: "var(--bg)" }}>
          ← Take me home
        </Link>
      </div>
    </main>
  );
}
