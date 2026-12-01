import { getAllApps, type AppConfig } from "@/lib/apps";
import { appBaseUrl } from "@/lib/app-url";
import { getAppChangelog } from "@/lib/content";

const websites = [
  { name: "Reqlit", tagline: "收集用户反馈，分享产品计划与更新", logo: "/apps/reqlit/icon.svg", href: "https://reqlit.com/", platform: "Web" },
  { name: "Piezora", tagline: "创作与发行小册、订阅小报的平台", logo: "/apps/piezora/icon.svg", href: "https://piezora.com/", platform: "Web" },
];

type Project = Pick<AppConfig, "name" | "tagline" | "logo" | "platform"> & {
  href: string;
  version?: string;
};

export function getProjects(): Project[] {
  return getAllApps().flatMap<Project>(app => {
    if (app.slug === "echokit") return websites;
    return [{ ...app, href: appBaseUrl(app.slug), version: getAppChangelog(app.slug)[0]?.version }];
  });
}
