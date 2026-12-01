import { getBlogPosts } from "@/lib/content";

export const BLOG_PAGE_SIZE = 10;

export function getBlogPageCount() {
  return Math.max(1, Math.ceil(getBlogPosts().length / BLOG_PAGE_SIZE));
}

export function blogPagePath(page: number) {
  return page === 1 ? "/blog" : `/blog/page/${page}`;
}
