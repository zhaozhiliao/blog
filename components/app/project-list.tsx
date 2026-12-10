import Link from "next/link";
import { AppLogo } from "@/components/app/app-logo";
import { getProjects } from "@/lib/projects";

export function ProjectList() {
  return (
    <ul className="project-list">
      {getProjects().map((app) => {
        const content = (
          <>
            <AppLogo app={app} size="lg" />
            <div className={app.unreleasedStatus ? "min-w-0 flex-1 select-none blur-[6px]" : "min-w-0 flex-1"}>
              <h3>{app.name}{app.href && <span aria-hidden="true">↗</span>}</h3>
              <p>{app.tagline}</p>
            </div>
            <div className="project-meta">
              {app.version && <span className="project-version">{app.version}</span>}
              <span className={app.unreleasedStatus ? "project-version" : "project-platform"}>{app.platform}</span>
              {app.unreleasedStatus && <span className="project-status">{app.unreleasedStatus}</span>}
            </div>
          </>
        );

        return (
          <li key={app.name}>
            {app.href ? (
              <Link href={app.href} className="project-link">{content}</Link>
            ) : (
              <div className="project-link">{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
