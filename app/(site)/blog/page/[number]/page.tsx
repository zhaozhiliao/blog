import { notFound } from "next/navigation";
import { BlogArchive } from "@/components/blog/blog-archive";
import { blogPagePath, getBlogPageCount } from "@/lib/blog-pagination";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ number: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from({ length: getBlogPageCount() - 1 }, (_, i) => ({ number: String(i + 2) }));
}

export async function generateMetadata({ params }: Props) {
  const { number } = await params;
  return buildMetadata({ title: `博客 · 第 ${number} 页`, path: blogPagePath(Number(number)) });
}

export default async function BlogArchivePage({ params }: Props) {
  const { number } = await params;
  const page = Number(number);
  if (!Number.isInteger(page) || String(page) !== number || page < 2 || page > getBlogPageCount()) notFound();
  return <BlogArchive page={page} />;
}
