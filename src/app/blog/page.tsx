import Link from "next/link";
import { getPosts } from "@/lib/data";

export const revalidate = 60;
export const metadata = { title: "Writing · Prabhat Namdharani" };

export default async function BlogIndex() {
  const posts = await getPosts();
  return (
    <main className="core-page">
      <div className="core-wrap">
        <Link href="/" className="core-back">← Back home</Link>
        <p className="core-kicker">Writing</p>
        <h1 className="core-title">Notes on products, people and building things.</h1>
        {posts.length === 0 ? (
          <div className="core-empty">
            <p className="core-empty-big">The first essays are being drafted.</p>
            <p>Product teardowns, lessons from engineering-to-PM, and things I learn at XLRI. Check back soon.</p>
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <span style={{ color: "var(--muted)" }}>Meanwhile:</span>
              <Link href="/#cases" className="underline underline-offset-4">Read the PRDs →</Link>
              <Link href="/#metric-tree" className="underline underline-offset-4">Build the metric tree →</Link>
            </p>
          </div>
        ) : (
          <ul className="core-list">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="core-post-card">
                  <span className="core-date">
                    {p.published_at ? new Date(p.published_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : ""}
                  </span>
                  <span className="core-post-title">{p.title}</span>
                  {p.excerpt && <span className="core-excerpt">{p.excerpt}</span>}
                  {p.tags?.length > 0 && (
                    <span className="core-tags">{p.tags.map((t) => <span key={t}>#{t}</span>)}</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
