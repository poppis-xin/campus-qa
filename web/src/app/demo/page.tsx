"use client";

import { useEffect, useState } from "react";
import { SiteShell } from "@/components/layout/site-shell";
import { fetchVideos } from "@/lib/api";
import type { DemoVideo } from "@/types";

const fallbackVideos: DemoVideo[] = [
  {
    id: 1,
    title: "演示 01 · 首页浏览与导航",
    subtitle: "从项目首页进入小程序功能区域",
    description: "展示小程序首页布局、Tab 导航和快速入口。",
    coverUrl: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop",
    videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    demoType: "首页流程",
    status: "PUBLISHED",
    isFeatured: true,
    sortOrder: 1,
    updatedAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: "演示 02 · 社区发帖与互动",
    subtitle: "帖子发布、详情浏览和评论流程",
    description: "展示用户在社区页面发帖、评论、互动的完整流程。",
    coverUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200&auto=format&fit=crop",
    videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    demoType: "社区流程",
    status: "PUBLISHED",
    isFeatured: false,
    sortOrder: 2,
    updatedAt: new Date().toISOString(),
  },
];

export default function DemoPage() {
  const [videos, setVideos] = useState<DemoVideo[]>(fallbackVideos);
  const [currentId, setCurrentId] = useState<number>(fallbackVideos[0].id);

  useEffect(() => {
    fetchVideos()
      .then((res) => {
        if (!res.length) {
          setVideos(fallbackVideos);
          return;
        }
        setVideos(res);
        const featured = res.find((item) => item.isFeatured) ?? res[0];
        setCurrentId(featured.id);
      })
      .catch(() => setVideos(fallbackVideos));
  }, []);

  const currentVideo = videos.find((item) => item.id === currentId) ?? videos[0];

  return (
    <SiteShell>
      <div className="mx-auto w-full max-w-6xl px-4 py-12 md:px-6 md:py-18">
        <section className="grid gap-5 md:grid-cols-[1.3fr_0.7fr]">
          <article className="glass-card rounded-3xl p-4 md:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h1 className="text-2xl font-bold md:text-3xl">{currentVideo.title}</h1>
              <span className="rounded-full bg-[#eefaf4] px-3 py-1 text-xs font-semibold text-[#0b8050]">
                {currentVideo.demoType}
              </span>
            </div>
            <video
              key={currentVideo.id}
              controls
              poster={currentVideo.coverUrl}
              src={currentVideo.videoUrl}
              className="h-[260px] w-full rounded-2xl bg-black object-cover md:h-[420px]"
            />
            <p className="mt-4 text-sm leading-7 text-[color:var(--text-muted)]">{currentVideo.description}</p>
          </article>

          <aside className="glass-card rounded-3xl p-5">
            <h2 className="text-xl font-semibold">演示视频列表</h2>
            <div className="mt-4 space-y-3">
              {videos.map((video) => (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => setCurrentId(video.id)}
                  className={`w-full rounded-2xl border p-3 text-left transition ${
                    currentId === video.id
                      ? "border-[color:var(--brand-primary)] bg-[#effcf4]"
                      : "border-[color:var(--border-soft)] bg-white hover:bg-[#f8fbfa]"
                  }`}
                >
                  <p className="font-medium">{video.title}</p>
                  <p className="mt-1 text-xs text-[color:var(--text-muted)]">{video.subtitle}</p>
                </button>
              ))}
            </div>
          </aside>
        </section>

        <section className="mt-8 rounded-3xl border border-[color:var(--border-soft)] bg-white p-6">
          <h2 className="text-2xl font-bold">小程序截图展示</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-4">
            {[
              "首页总览",
              "问题详情",
              "发布交流",
              "个人中心",
            ].map((title, idx) => (
              <article key={title} className="rounded-2xl border border-[color:var(--border-soft)] p-3">
                <div className="aspect-[9/16] rounded-xl bg-gradient-to-br from-[#d5f1e4] to-[#d7effe]" />
                <h3 className="mt-3 text-sm font-semibold">{title}</h3>
                <p className="mt-1 text-xs text-[color:var(--text-muted)]">演示截图 {idx + 1}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-[color:var(--border-soft)] bg-white p-5">
            <h3 className="font-heading text-lg font-semibold">流程 1</h3>
            <p className="mt-2 text-sm text-[color:var(--text-muted)]">进入小程序后浏览首页模块和导航入口。</p>
          </div>
          <div className="rounded-3xl border border-[color:var(--border-soft)] bg-white p-5">
            <h3 className="font-heading text-lg font-semibold">流程 2</h3>
            <p className="mt-2 text-sm text-[color:var(--text-muted)]">查看帖子详情，参与评论互动并收藏内容。</p>
          </div>
          <div className="rounded-3xl border border-[color:var(--border-soft)] bg-white p-5">
            <h3 className="font-heading text-lg font-semibold">流程 3</h3>
            <p className="mt-2 text-sm text-[color:var(--text-muted)]">后台替换演示视频后，前台自动更新展示内容。</p>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
