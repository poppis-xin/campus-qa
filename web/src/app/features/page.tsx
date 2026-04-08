import { SiteShell } from "@/components/layout/site-shell";

const sections = [
  {
    title: "官网叙事展示",
    desc: "首页采用分段产品叙事，强化项目价值表达与成果呈现。",
    points: ["首屏价值主张", "架构流程拆解", "项目成果分区", "引导至演示和社区"],
  },
  {
    title: "演示中心管理",
    desc: "后台可维护视频标题、封面、排序、上下线状态和首页推荐位。",
    points: ["主演示视频", "多视频切换", "截图墙与流程说明", "二维码展示区"],
  },
  {
    title: "社区内容体系",
    desc: "支持帖子、评论、标签筛选、排序和状态管理。",
    points: ["关键词搜索", "分类过滤", "发帖评论", "审核与置顶"],
  },
  {
    title: "管理后台闭环",
    desc: "管理员可一站式完成运营动作，不需要改前端代码。",
    points: ["视频管理", "帖子审核", "评论处置", "首页文案配置"],
  },
];

export default function FeaturesPage() {
  return (
    <SiteShell>
      <div className="mx-auto w-full max-w-6xl px-4 py-12 md:px-6 md:py-20">
        <section className="rounded-3xl border border-[color:var(--border-soft)] bg-white p-7 md:p-10">
          <p className="text-sm font-semibold text-[color:var(--brand-secondary)]">Feature Matrix</p>
          <h1 className="mt-3 text-4xl font-bold">核心功能清单</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-[color:var(--text-muted)]">
            该站点不包含在线 AI 问答，重点围绕官网展示、演示管理、用户交流和后台运营能力构建。
          </p>
        </section>

        <section className="mt-8 grid gap-5 md:grid-cols-2">
          {sections.map((section) => (
            <article
              key={section.title}
              className="glass-card rounded-3xl p-7 transition duration-200 hover:-translate-y-1"
            >
              <h2 className="text-2xl font-semibold">{section.title}</h2>
              <p className="mt-3 leading-7 text-[color:var(--text-muted)]">{section.desc}</p>
              <ul className="mt-5 grid gap-2 text-sm text-[color:var(--text-muted)]">
                {section.points.map((point) => (
                  <li key={point} className="rounded-xl bg-white/80 px-3 py-2">
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className="mt-8 rounded-3xl border border-[color:var(--border-soft)] bg-white p-7">
          <h2 className="text-2xl font-bold">管理端能力覆盖</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-4">
            <div className="rounded-2xl bg-[#eefaf4] p-4 text-sm">
              <p className="font-semibold">登录鉴权</p>
              <p className="mt-2 text-[color:var(--text-muted)]">管理员账号独立登录，API 权限隔离。</p>
            </div>
            <div className="rounded-2xl bg-[#edf8fd] p-4 text-sm">
              <p className="font-semibold">视频维护</p>
              <p className="mt-2 text-[color:var(--text-muted)]">支持新增、编辑、删除、推荐、排序。</p>
            </div>
            <div className="rounded-2xl bg-[#f6f1fd] p-4 text-sm">
              <p className="font-semibold">社区审核</p>
              <p className="mt-2 text-[color:var(--text-muted)]">帖子状态流转，敏感内容即时处理。</p>
            </div>
            <div className="rounded-2xl bg-[#fff5ea] p-4 text-sm">
              <p className="font-semibold">站点配置</p>
              <p className="mt-2 text-[color:var(--text-muted)]">首页文案与页脚信息后台可修改。</p>
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
