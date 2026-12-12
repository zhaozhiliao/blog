import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "友链",
  description: "朋友们的小站，欢迎去逛逛。",
  path: "/friends",
});

export default function FriendsPage() {
  return (
    <div className="reading-width index-page">
      <header className="page-heading">
        <h1>友链</h1>
        <p>朋友们的小站，欢迎去逛逛。</p>
      </header>
      <ul className="project-list">
        <li>
          <a href="https://qiuqiu.pet/" target="_blank" rel="noopener noreferrer" className="project-link">
            <div>
              <h2 className="text-base font-medium">球球 <span aria-hidden="true">↗</span></h2>
              <p>陪你自在一点。一个 macOS 桌面伙伴。</p>
            </div>
          </a>
        </li>
        <li>
          <a href="http://lianke.work" target="_blank" rel="noopener noreferrer" className="project-link">
            <div>
              <h2 className="text-base font-medium">练刻 <span aria-hidden="true">↗</span></h2>
              <p>为教练设计的训练日历，方便排课、管理学员和记录课时。</p>
            </div>
          </a>
        </li>
      </ul>
    </div>
  );
}
