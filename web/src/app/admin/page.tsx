"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "@/components/layout/admin-shell";
import { fetchAdminDashboard } from "@/lib/api";
import { getRole, getToken } from "@/lib/auth";
import type { AdminDashboard } from "@/types";

const fallbackDashboard: AdminDashboard = {
  postCount: 0,
  commentCount: 0,
  onlineVideoCount: 0,
  featuredVideoTitle: "暂无推荐视频",
  pendingPostCount: 0,
};

export default function AdminDashboardPage() {
  const [data, setData] = useState<AdminDashboard>(fallbackDashboard);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const role = getRole();
    const token = getToken();
    if (!token || role !== "ADMIN") {
      return;
    }

    fetchAdminDashboard(token)
      .then((res) => setData(res))
      .catch(() => setMessage("仪表盘数据加载失败，已显示默认值。"));
  }, []);

  return (
    <AdminShell title="控制台" subtitle="查看站点运营状态与快速操作入口">
      {message ? <p className="mb-4 rounded-xl bg-[#fff8ec] px-4 py-3 text-sm text-[#b06600]">{message}</p> : null}
      <section className="grid gap-4 md:grid-cols-5">
        <article className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-xs text-[#5f726b]">帖子总数</p>
          <h2 className="mt-2 text-3xl font-bold">{data.postCount}</h2>
        </article>
        <article className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-xs text-[#5f726b]">评论总数</p>
          <h2 className="mt-2 text-3xl font-bold">{data.commentCount}</h2>
        </article>
        <article className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-xs text-[#5f726b]">上线视频</p>
          <h2 className="mt-2 text-3xl font-bold">{data.onlineVideoCount}</h2>
        </article>
        <article className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-xs text-[#5f726b]">待审核帖子</p>
          <h2 className="mt-2 text-3xl font-bold">{data.pendingPostCount}</h2>
        </article>
        <article className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-xs text-[#5f726b]">推荐视频</p>
          <h2 className="mt-2 line-clamp-2 text-lg font-bold">{data.featuredVideoTitle}</h2>
        </article>
      </section>

      <section className="mt-6 rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="text-xl font-semibold text-[#10201b]">后台操作建议</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <div className="rounded-xl border border-[#e7ebf3] p-4">
            <h3 className="font-semibold">1. 更新演示内容</h3>
            <p className="mt-2 text-sm text-[#5f726b]">进入视频管理页上传新版本演示并设置推荐位。</p>
          </div>
          <div className="rounded-xl border border-[#e7ebf3] p-4">
            <h3 className="font-semibold">2. 审核社区帖子</h3>
            <p className="mt-2 text-sm text-[#5f726b]">优先处理待审核内容，避免前台出现无效信息。</p>
          </div>
          <div className="rounded-xl border border-[#e7ebf3] p-4">
            <h3 className="font-semibold">3. 调整首页文案</h3>
            <p className="mt-2 text-sm text-[#5f726b]">通过站点设置更新标题与按钮文案，保持叙事一致。</p>
          </div>
        </div>
      </section>
    </AdminShell>
  );
}
