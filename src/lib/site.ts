// Each portfolio version has its own tables: <SITE_KEY>_content and <SITE_KEY>_posts.
export const SITE_KEY = process.env.NEXT_PUBLIC_SITE_KEY || "v2_productos";
export const CONTENT_TABLE = `${SITE_KEY}_content`;
export const POSTS_TABLE = `${SITE_KEY}_posts`;
