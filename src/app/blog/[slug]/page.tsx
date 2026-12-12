import Link from "next/link";
import { notFound } from "next/navigation";
import { marked } from "marked";
import { getPost } from "@/lib/data";
import ReadProgress from "@/components/ReadProgress";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  return { title: post ? `${post.title} · Prabhat Namdharani` : "Post not found", description: post?.excerpt };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const html = await marked.parse(post.content || "");
  return (
    <main className="core-page">
      <ReadProgress />
      <article className="core-wrap core-article">
        <Link href="/blog" className="core-back">← All writing</Link>
        <p className="core-kicker">
          {post.published_at ? new Date(post.published_at).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : ""}
        </p>
        <h1 className="core-title">{post.title}</h1>
        {post.excerpt && <p className="core-lede">{post.excerpt}</p>}
        {post.cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.cover} alt="" className="core-cover" />
        )}
        <div className="core-prose" dangerouslySetInnerHTML={{ __html: html }} />
      </article>
    </main>
  );
}
