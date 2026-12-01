import { getAllApps } from "@/lib/apps";
import { appBaseUrl } from "@/lib/app-url";
import { getAppDocsSource } from "@/lib/app-docs-source";
import { blogPagePath, getBlogPageCount } from "@/lib/blog-pagination";
import { appHasChangelog, getBlogPosts } from "@/lib/content";

export function getSiteMapSections() {
  const pages = Array.from({ length: getBlogPageCount() - 1 }, (_, index) => ({
    title: `博客 · 第 ${index + 2} 页`,
    href: blogPagePath(index + 2),
  }));
  return [
    { title: "站内导航", links: [
      { title: "首页", href: "/" }, { title: "项目", href: "/apps" },
      { title: "博客", href: "/blog" }, ...pages, { title: "友链", href: "/friends" },
      { title: "站点地图", href: "/sitemap" },
    ] },
    { title: "博客文章", links: getBlogPosts().map(post => ({ title: post.title, href: `/blog/${post.slug}` })) },
    ...getAllApps().map(app => {
      const base = appBaseUrl(app.slug);
      const docs = getAppDocsSource(app.slug)?.getPages() ?? [];
      return { title: app.name, links: [
        { title: "项目介绍", href: base },
        ...docs.map(page => ({ title: page.data.title, href: page.url })),
        ...(appHasChangelog(app.slug) ? [{ title: "更新记录", href: `${base}/changelog` }] : []),
      ] };
    }),
  ];
}
