import { BlogArchive } from "@/components/blog/blog-archive";
import { buildMetadata } from "@/lib/seo";
export const metadata = buildMetadata({ title: "博客", description: "产品、设计与开发中的思考和记录。", path: "/blog" });
export default function BlogIndexPage() {
  return <BlogArchive page={1} />;
}
