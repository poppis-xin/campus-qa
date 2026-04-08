"use client";

import { useEffect, useState } from "react";
import { SiteShell } from "@/components/layout/site-shell";
import { fetchAboutData } from "@/lib/api";
import type { SiteAboutData } from "@/types";

const fallbackData: SiteAboutData = {
  title: "Campus QA 项目介绍",
  summary:
    "Campus QA 是面向校园场景的项目展示与互动平台，聚焦成果讲解、小程序演示、用户交流与后台运营。",
  scenarios: ["课程设计答辩展示", "校园活动问答讨论", "小程序交互体验分享", "项目阶段成果归档"],
  stack: ["Next.js + Tailwind", "Spring Boot", "Spring Security + JWT", "MySQL"],
};

export default function AboutPage() {
  const [data, setData] = useState<SiteAboutData>(fallbackData);

  useEffect(() => {
    fetchAboutData()
      .then((res) => setData(res))
      .catch(() => setData(fallbackData));
  }, []);

  return (
    <SiteShell>
      <div className="mx-auto w-full max-w-6xl px-4 py-12 md:px-6 md:py-20">
        <section className="glass-card rounded-3xl p-7 md:p-10">
          <p className="text-sm font-semibold text-[color:var(--brand-secondary)]">Project Profile</p>
          <h1 className="mt-3 text-4xl font-bold">{data.title}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-[color:var(--text-muted)]">{data.summary}</p>
        </section>

        <section className="mt-10 grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl border border-[color:var(--border-soft)] bg-white p-7">
            <h2 className="text-2xl font-bold">应用场景</h2>
            <ul className="mt-4 space-y-3 text-[color:var(--text-muted)]">
              {data.scenarios.map((item) => (
                <li key={item} className="rounded-2xl bg-[color:var(--muted-surface)] px-4 py-3">
                  {item}
                </li>
              ))}
            </ul>
          </article>
          <article className="rounded-3xl border border-[color:var(--border-soft)] bg-white p-7">
            <h2 className="text-2xl font-bold">技术栈</h2>
            <div className="mt-4 grid grid-cols-1 gap-3">
              {data.stack.map((item) => (
                <div key={item} className="rounded-2xl border border-[color:var(--border-soft)] px-4 py-3 text-sm font-medium">
                  {item}
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm leading-7 text-[color:var(--text-muted)]">
              项目采用前后端分离架构，前台与后台共用一套前端工程，支持演示内容和站点配置动态管理。
            </p>
          </article>
        </section>

        <section className="mt-10 rounded-3xl border border-[color:var(--border-soft)] bg-white p-7">
          <h2 className="text-2xl font-bold">成果价值</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-[#f4fbf8] p-5">
              <h3 className="font-heading text-lg font-semibold">官网展示</h3>
              <p className="mt-2 text-sm leading-7 text-[color:var(--text-muted)]">对外清晰说明项目定位、架构与成果，适合答辩和路演。</p>
            </div>
            <div className="rounded-2xl bg-[#f0f8fd] p-5">
              <h3 className="font-heading text-lg font-semibold">演示中心</h3>
              <p className="mt-2 text-sm leading-7 text-[color:var(--text-muted)]">小程序视频与截图统一归档，方便版本迭代和内容复用。</p>
            </div>
            <div className="rounded-2xl bg-[#fff6ed] p-5">
              <h3 className="font-heading text-lg font-semibold">社区互动</h3>
              <p className="mt-2 text-sm leading-7 text-[color:var(--text-muted)]">沉淀校园经验内容，促进用户讨论和运营闭环。</p>
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
