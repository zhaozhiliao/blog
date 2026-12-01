import Link from "next/link";
import { BlogList } from "@/components/blog/blog-list";
import { getBlogPosts } from "@/lib/content";
import { BLOG_PAGE_SIZE, blogPagePath, getBlogPageCount } from "@/lib/blog-pagination";

export function BlogArchive({ page }: { page: number }) {
  const start = (page - 1) * BLOG_PAGE_SIZE;
  const count = getBlogPageCount();
  return (
    <div className="reading-width index-page">
      <header className="page-heading"><h1>文字</h1><p>一些思考，一些实践，还有沿途的发现。</p></header>
      <BlogList posts={getBlogPosts().slice(start, start + BLOG_PAGE_SIZE)} />
      {count > 1 && (
        <nav aria-label="文章分页" className="blog-pagination">
          {page > 1 && <Link rel="prev" href={blogPagePath(page - 1)}>上一页</Link>}
          <span aria-current="page">第 {page} 页，共 {count} 页</span>
          {page < count && <Link rel="next" href={blogPagePath(page + 1)}>下一页</Link>}
        </nav>
      )}
    </div>
  );
}
