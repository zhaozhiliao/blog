import { getAllApps, type AppConfig } from "@/lib/apps";
import { appBaseUrl } from "@/lib/app-url";
import { getAppChangelog } from "@/lib/content";

const websites = [
  { name: "Reqlit", tagline: "收集用户反馈、梳理需求优先级，发布产品路线图与更新", logo: "/apps/reqlit/icon.png", href: "https://reqlit.com/", platform: "Web" },
  { name: "Piezora", unreleasedStatus: "Building", tagline: "创作与发行小册、订阅小报的平台", logo: "/apps/piezora/icon.png", platform: "Web" },
];

type Project = Pick<AppConfig, "name" | "tagline" | "logo" | "platform"> & {
  unreleasedStatus?: string;
  href?: string;
  version?: string;
};

export function getProjects(): Project[] {
  return getAllApps().flatMap<Project>(app => {
    if (app.slug === "keyword-volume-lab") return [];
    if (app.slug === "echokit") return websites;
    return [{ ...app, href: appBaseUrl(app.slug), version: getAppChangelog(app.slug)[0]?.version }];
  });
}
