import { BLOG_POSTS } from "@shared/blogPosts";

export type { BlogPost } from "@shared/blogPosts";
export { BLOG_POSTS, getBlogPost, getRelatedPosts } from "@shared/blogPosts";

/** Re-export for backward-compatible imports from client code. */
export default BLOG_POSTS;
