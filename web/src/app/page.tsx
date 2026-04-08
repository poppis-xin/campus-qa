"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SiteShell } from "@/components/layout/site-shell";
import { fetchHomeData } from "@/lib/api";
import type { SiteHomeData } from "@/types";

const fallbackData: SiteHomeData = {
  heroTitle: "校园交流与小程序演示平台",
  heroSubtitle: "聚焦 Campus QA 项目成果展示、演示内容管理和校园社区互动。",
  primaryButtonText: "查看演示",
  secondaryButtonText: "进入社区",
  featuredVideo: {
    id: 1,
    title: "AI 助手演示总览",
    subtitle: "从首页浏览到发帖互动的完整流程",
    description: "演示小程序中的核心交互流程。",
    coverUrl: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop",
    videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    demoType: "流程演示",
    status: "PUBLISHED",
    isFeatured: true,
    sortOrder: 1,
    updatedAt: new Date().toISOString(),
  },
  hotPosts: [
    {
      id: 101,
      title: "图书馆周末自习座位怎么更容易抢到？",
      excerpt: "整理了一套从预约到实地签到的经验贴，欢迎补充。",
      category: "图书馆",
      tags: ["经验分享", "自习室"],
      authorName: "林同学",
      createdAt: new Date().toISOString(),
      viewCount: 256,
      likeCount: 73,
      commentCount: 24,
      status: "PUBLISHED",
      isPinned: true,
    },
    {
      id: 102,
      title: "食堂高峰期如何避开排队？",
      excerpt: "基于过去两周观察，给出每个时段的窗口推荐。",
      category: "食堂",
      tags: ["校园生活", "效率"],
      authorName: "周同学",
      createdAt: new Date().toISOString(),
      viewCount: 190,
      likeCount: 51,
      commentCount: 18,
      status: "PUBLISHED",
      isPinned: false,
    },
  ],
};

const featureCards = [
  {
    title: "演示内容可配置",
    desc: "管理员后台可随时替换主页和演示页视频，支持封面、文案与排序管理。",
  },
  {
    title: "校园交流社区",
    desc: "用户可以围绕课程、图书馆、食堂、活动进行交流，形成真实校园经验库。",
  },
  {
    title: "项目结构透明",
    desc: "官网展示系统架构和功能流程，适合课程答辩与成果展示。",
  },
  {
    title: "运营后台闭环",
    desc: "提供帖子审核、评论管理、站点文案配置，让内容维护可持续。",
  },
];

const flowSteps = ["浏览项目与演示", "进入社区查看经验", "登录后发布内容", "后台审核与配置更新"];

export default function HomePage() {
  const [data, setData] = useState<SiteHomeData>(fallbackData);

  useEffect(() => {
    fetchHomeData()
      .then((res) => setData(res))
      .catch(() => setData(fallbackData));
  }, []);

  return (
    <SiteShell>
      <section className="soft-grid border-b border-[color:var(--border-soft)]">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1.08fr_0.92fr] md:px-6 md:py-24">
          <div className="fade-up">
            <p className="inline-flex rounded-full border border-[color:var(--border-soft)] bg-white/85 px-3 py-1 text-xs font-semibold text-[color:var(--brand-strong)]">
              Campus QA 官方门户
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">{data.heroTitle}</h1>
            <p className="mt-4 max-w-xl text-lg leading-8 text-[color:var(--text-muted)]">
              {data.heroSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/demo" className="uiverse-button uiverse-button-primary">
                {data.primaryButtonText}
              </Link>
              <Link href="/community" className="uiverse-button uiverse-button-secondary">
                {data.secondaryButtonText}
              </Link>
            </div>
          </div>

          <div className="glass-card rounded-3xl p-4 fade-up [animation-delay:100ms]">
            <div className="rounded-2xl border border-white/70 bg-[#0f172a] p-3 text-white shadow-2xl">
              <div className="mb-3 flex items-center justify-between text-xs text-slate-300">
                <span>小程序演示实时预览</span>
                <span>
                  {data.featuredVideo?.updatedAt
                    ? new Date(data.featuredVideo.updatedAt).toLocaleDateString()
                    : "暂无时间"}
                </span>
              </div>
              <video
                controls
                poster={data.featuredVideo?.coverUrl}
                className="h-[220px] w-full rounded-xl bg-black object-cover md:h-[260px]"
                src={data.featuredVideo?.videoUrl}
              />
              <h3 className="mt-4 text-lg font-semibold">{data.featuredVideo?.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">{data.featuredVideo?.subtitle}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 md:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold">平台亮点</h2>
            <p className="mt-2 text-[color:var(--text-muted)]">采用官网叙事风格和高反馈组件交互，突出演示与运营价值。</p>
          </div>
          <Link href="/features" className="uiverse-button uiverse-button-secondary text-sm">
            查看全部功能
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {featureCards.map((card, idx) => (
            <article
              key={card.title}
              className="glass-card stagger-in rounded-2xl p-6"
              style={{ animationDelay: `${120 + idx * 80}ms` }}
            >
              <h3 className="font-heading text-xl font-semibold">{card.title}</h3>
              <p className="mt-3 leading-7 text-[color:var(--text-muted)]">{card.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[color:var(--border-soft)] bg-white/84">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 md:px-6">
          <h2 className="text-3xl font-bold">平台流程</h2>
          <div className="mt-7 grid gap-3 md:grid-cols-4">
            {flowSteps.map((step, idx) => (
              <div key={step} className="rounded-2xl border border-[color:var(--border-soft)] bg-white p-5">
                <span className="text-xs font-semibold text-[color:var(--brand-secondary)]">STEP {idx + 1}</span>
                <p className="mt-3 font-medium">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 md:px-6">
        <h2 className="text-3xl font-bold">社区热帖</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {data.hotPosts.map((post) => (
            <Link
              key={post.id}
              href={`/community/${post.id}`}
              className="glass-card rounded-2xl p-5 transition hover:-translate-y-1"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full bg-[color:var(--muted-surface)] px-2 py-1">{post.category}</span>
                {post.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-[color:var(--border-soft)] px-2 py-1 text-[color:var(--text-muted)]">
                    #{tag}
                  </span>
                ))}
              </div>
              <h3 className="mt-3 text-lg font-semibold">{post.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm leading-7 text-[color:var(--text-muted)]">{post.excerpt}</p>
              <p className="mt-4 text-xs text-[color:var(--text-muted)]">
                {post.authorName} · 浏览 {post.viewCount} · 评论 {post.commentCount}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
