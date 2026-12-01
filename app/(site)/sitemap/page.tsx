import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { getSiteMapSections } from "@/lib/site-map";

export const metadata = buildMetadata({ title: "站点地图", path: "/sitemap" });

export default function SiteMapPage() {
  return (
    <div className="reading-width index-page">
      <header className="page-heading"><h1>站点地图</h1></header>
      {getSiteMapSections().map(section => (
        <section key={section.title} className="sitemap-group">
          <h2 className="section-label">{section.title}</h2>
          <ul>
            {section.links.map(({ href, title }) => (
              <li key={href}><Link href={href}>{title}</Link></li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
