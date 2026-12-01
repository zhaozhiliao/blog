import Link from "next/link";
import { AppLogo } from "@/components/app/app-logo";
import { getProjects } from "@/lib/projects";

export function ProjectList() {
  return (
    <ul className="project-list">
      {getProjects().map((app) => (
        <li key={app.href}>
          <Link href={app.href} className="project-link">
            <AppLogo app={app} size="lg" />
            <div className="min-w-0 flex-1">
              <h3>{app.name}<span aria-hidden="true">↗</span></h3>
              <p>{app.tagline}</p>
            </div>
            <div className="project-meta">
              {app.version && <span className="project-version">{app.version}</span>}
              <span className="project-platform">{app.platform}</span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
