"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { marked } from "marked";
import type { Session } from "@supabase/supabase-js";
import { defaultContent } from "@/content/content";
import type { Post } from "@/content/types";
import { getBrowserClient, supabaseConfigured } from "@/lib/supabase";
import { CONTENT_TABLE, POSTS_TABLE, SITE_KEY } from "@/lib/site";
import { FieldEditor, prettyLabel, type Json } from "./FieldEditor";

const ADMIN_EMAILS = (process.env.NEXT_PUBLIC_ADMIN_EMAILS || "prabhat.namdharani@gmail.com")
  .split(",")
  .map((s) => s.trim().toLowerCase())
  .filter(Boolean);

type Content = { [k: string]: Json };

function mergeDefaults(saved: Content | null): Content {
  const base = JSON.parse(JSON.stringify(defaultContent)) as Content;
  if (!saved) return base;
  for (const [k, v] of Object.entries(saved)) base[k] = v;
  return base;
}

const slugify = (s: string) =>
  s.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").slice(0, 80);

const blankPost = (): Post => ({ slug: "", title: "", excerpt: "", content: "", cover: "", tags: [], published: false, published_at: null });

export default function AdminApp() {
  const sb = getBrowserClient();
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!sb) { setReady(true); return; }
    sb.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true); });
    const { data: sub } = sb.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, [sb]);

  if (!supabaseConfigured || !sb) return <Setup />;
  if (!ready) return <div className="adm-shell adm-center">Loading…</div>;
  if (!session) return <Login />;
  const email = session.user.email?.toLowerCase() || "";
  if (!ADMIN_EMAILS.includes(email)) {
    return (
      <div className="adm-shell adm-center">
        <div className="adm-card">
          <h1>Not an admin</h1>
          <p className="adm-muted">{email} isn&apos;t on the admin list for this site.</p>
          <button className="adm-btn" onClick={() => sb.auth.signOut()}>Sign out</button>
        </div>
      </div>
    );
  }
  return <Dashboard email={email} />;
}

function Setup() {
  return (
    <div className="adm-shell adm-center">
      <div className="adm-card adm-wide">
        <p className="adm-pill">Admin · {SITE_KEY}</p>
        <h1>Connect Supabase to start editing</h1>
        <ol className="adm-steps">
          <li>Run <code>supabase/schema.sql</code> in the Supabase SQL editor.</li>
          <li>Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code> to the Vercel project.</li>
          <li>Redeploy, then sign in here with your admin email.</li>
        </ol>
        <p className="adm-muted">Until then the site shows the built-in content from <code>src/content/content.ts</code>.</p>
        <Link className="adm-btn" href="/">← Back to site</Link>
      </div>
    </div>
  );
}

function Login() {
  const sb = getBrowserClient()!;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const signIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true); setMsg(null);
    const { error } = await sb.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) setMsg(error.message);
  };
  const signUp = async () => {
    setBusy(true); setMsg(null);
    const { error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: window.location.href } });
    setBusy(false);
    setMsg(error ? error.message : "Account created. Check your inbox to confirm, then sign in.");
  };
  const magic = async () => {
    setBusy(true); setMsg(null);
    const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: window.location.href, shouldCreateUser: false } });
    setBusy(false);
    setMsg(error ? error.message : "Magic link sent. Check your inbox.");
  };

  return (
    <div className="adm-shell adm-center">
      <form className="adm-card" onSubmit={signIn}>
        <p className="adm-pill">Admin · {SITE_KEY}</p>
        <h1>Sign in</h1>
        <label className="adm-field"><span className="adm-label">Email</span>
          <input className="adm-input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" />
        </label>
        <label className="adm-field"><span className="adm-label">Password</span>
          <input className="adm-input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
        </label>
        <div className="adm-row">
          <button className="adm-btn adm-primary" disabled={busy}>Sign in</button>
          <button type="button" className="adm-btn" disabled={busy || !email} onClick={magic}>Email me a link</button>
          <button type="button" className="adm-btn adm-ghost" disabled={busy || !email || password.length < 6} onClick={signUp}>First time? Create account</button>
        </div>
        {msg && <p className="adm-msg">{msg}</p>}
        <Link href="/" className="adm-muted adm-small">← Back to site</Link>
      </form>
    </div>
  );
}

function Dashboard({ email }: { email: string }) {
  const sb = getBrowserClient()!;
  const [tab, setTab] = useState<"content" | "posts">("content");
  return (
    <div className="adm-shell">
      <header className="adm-top">
        <div>
          <strong>Portfolio admin</strong> <span className="adm-pill">{SITE_KEY}</span>
        </div>
        <nav className="adm-tabs">
          <button className={tab === "content" ? "on" : ""} onClick={() => setTab("content")}>Content</button>
          <button className={tab === "posts" ? "on" : ""} onClick={() => setTab("posts")}>Blog</button>
        </nav>
        <div className="adm-row">
          <a className="adm-btn adm-ghost" href="/" target="_blank" rel="noreferrer">View site ↗</a>
          <span className="adm-muted adm-small adm-hide-sm">{email}</span>
          <button className="adm-btn" onClick={() => sb.auth.signOut()}>Sign out</button>
        </div>
      </header>
      {tab === "content" ? <ContentEditor /> : <PostsEditor />}
    </div>
  );
}

function ContentEditor() {
  const sb = getBrowserClient()!;
  const [content, setContent] = useState<Content | null>(null);
  const [section, setSection] = useState<string>("headline");
  const [status, setStatus] = useState<string>("");
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    sb.from(CONTENT_TABLE).select("data").eq("id", "main").maybeSingle().then(({ data, error }) => {
      if (error) setStatus(`Couldn't load: ${error.message}. Did you run schema.sql?`);
      setContent(mergeDefaults((data?.data as Content) || null));
    });
  }, [sb]);

  const groups = useMemo(() => {
    if (!content) return [] as string[];
    return Object.keys(content);
  }, [content]);

  const save = async () => {
    if (!content) return;
    setStatus("Saving…");
    const { error } = await sb.from(CONTENT_TABLE).upsert({ id: "main", data: content, updated_at: new Date().toISOString() });
    if (error) setStatus(`Error: ${error.message}`);
    else { setStatus("Saved. The live site refreshes within a minute."); setDirty(false); }
  };

  if (!content) return <div className="adm-center adm-pad">Loading content…</div>;

  return (
    <div className="adm-split">
      <aside className="adm-side">
        {groups.map((g) => (
          <button key={g} className={g === section ? "on" : ""} onClick={() => setSection(g)}>{prettyLabel(g)}</button>
        ))}
      </aside>
      <section className="adm-main">
        <div className="adm-main-head">
          <h2>{prettyLabel(section)}</h2>
          <div className="adm-row">
            <button className="adm-btn adm-ghost" onClick={() => {
              const d = JSON.parse(JSON.stringify(defaultContent)) as Content;
              setContent({ ...content, [section]: d[section] }); setDirty(true);
            }}>Reset section</button>
            <button className="adm-btn adm-primary" onClick={save} disabled={!dirty}>{dirty ? "Save changes" : "Saved"}</button>
          </div>
        </div>
        {status && <p className="adm-msg">{status}</p>}
        <FieldEditor
          name={section}
          value={content[section]}
          onChange={(v) => { setContent({ ...content, [section]: v }); setDirty(true); }}
        />
      </section>
    </div>
  );
}

function PostsEditor() {
  const sb = getBrowserClient()!;
  const [posts, setPosts] = useState<Post[]>([]);
  const [edit, setEdit] = useState<Post | null>(null);
  const [status, setStatus] = useState("");
  const [preview, setPreview] = useState(false);

  const load = useCallback(async () => {
    const { data, error } = await sb.from(POSTS_TABLE).select("*").order("created_at", { ascending: false });
    if (error) setStatus(`Couldn't load posts: ${error.message}`);
    setPosts((data as Post[]) || []);
  }, [sb]);

  useEffect(() => { load(); }, [load]);

  const save = async () => {
    if (!edit) return;
    if (!edit.title.trim()) { setStatus("Add a title first."); return; }
    const row = {
      ...edit,
      slug: edit.slug || slugify(edit.title),
      published_at: edit.published ? edit.published_at || new Date().toISOString() : null,
      updated_at: new Date().toISOString(),
    };
    setStatus("Saving…");
    const { data, error } = await sb.from(POSTS_TABLE).upsert(row, { onConflict: "slug" }).select().single();
    if (error) { setStatus(`Error: ${error.message}`); return; }
    setStatus("Saved.");
    setEdit(data as Post);
    load();
  };

  const remove = async (p: Post) => {
    if (!p.id || !confirm(`Delete "${p.title}"? This can't be undone.`)) return;
    const { error } = await sb.from(POSTS_TABLE).delete().eq("id", p.id);
    if (error) setStatus(`Error: ${error.message}`);
    else { setEdit(null); load(); }
  };

  if (edit) {
    return (
      <div className="adm-pad adm-post">
        <div className="adm-main-head">
          <button className="adm-btn adm-ghost" onClick={() => { setEdit(null); setStatus(""); }}>← All posts</button>
          <div className="adm-row">
            <label className="adm-check"><input type="checkbox" checked={edit.published} onChange={(e) => setEdit({ ...edit, published: e.target.checked })} /> Published</label>
            <button className="adm-btn" onClick={() => setPreview(!preview)}>{preview ? "Edit" : "Preview"}</button>
            {edit.id && <button className="adm-btn adm-danger" onClick={() => remove(edit)}>Delete</button>}
            <button className="adm-btn adm-primary" onClick={save}>Save</button>
          </div>
        </div>
        {status && <p className="adm-msg">{status}</p>}
        {preview ? (
          <article className="adm-preview">
            <h1>{edit.title}</h1>
            <p className="adm-muted">{edit.excerpt}</p>
            <div dangerouslySetInnerHTML={{ __html: marked.parse(edit.content || "") as string }} />
          </article>
        ) : (
          <div className="adm-object">
            <label className="adm-field"><span className="adm-label">Title</span>
              <input className="adm-input adm-big" value={edit.title} onChange={(e) => setEdit({ ...edit, title: e.target.value, slug: edit.id ? edit.slug : slugify(e.target.value) })} />
            </label>
            <label className="adm-field"><span className="adm-label">Slug (URL)</span>
              <input className="adm-input" value={edit.slug} onChange={(e) => setEdit({ ...edit, slug: slugify(e.target.value) })} />
            </label>
            <label className="adm-field"><span className="adm-label">Excerpt</span>
              <textarea className="adm-input adm-textarea" rows={2} value={edit.excerpt} onChange={(e) => setEdit({ ...edit, excerpt: e.target.value })} />
            </label>
            <label className="adm-field"><span className="adm-label">Tags (comma separated)</span>
              <input className="adm-input" value={edit.tags.join(", ")} onChange={(e) => setEdit({ ...edit, tags: e.target.value.split(",").map((t) => t.trim()).filter(Boolean) })} />
            </label>
            <label className="adm-field"><span className="adm-label">Cover image URL (optional)</span>
              <input className="adm-input" value={edit.cover || ""} onChange={(e) => setEdit({ ...edit, cover: e.target.value })} />
            </label>
            <label className="adm-field"><span className="adm-label">Content (Markdown)</span>
              <textarea className="adm-input adm-textarea adm-mono" rows={20} value={edit.content} onChange={(e) => setEdit({ ...edit, content: e.target.value })} />
            </label>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="adm-pad">
      <div className="adm-main-head">
        <h2>Blog posts</h2>
        <button className="adm-btn adm-primary" onClick={() => setEdit(blankPost())}>+ New post</button>
      </div>
      {status && <p className="adm-msg">{status}</p>}
      {posts.length === 0 ? (
        <p className="adm-muted">No posts yet. Your first one will appear at /blog once published.</p>
      ) : (
        <ul className="adm-postlist">
          {posts.map((p) => (
            <li key={p.slug}>
              <button onClick={() => setEdit({ ...p, tags: p.tags || [] })}>
                <span className={`adm-dot ${p.published ? "pub" : ""}`} />
                <strong>{p.title}</strong>
                <span className="adm-muted adm-small">/{p.slug} · {p.published ? "Published" : "Draft"}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
