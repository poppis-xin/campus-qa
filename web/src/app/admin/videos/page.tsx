"use client";

import { FormEvent, useEffect, useState } from "react";
import { AdminShell } from "@/components/layout/admin-shell";
import {
  createAdminVideo,
  deleteAdminVideo,
  fetchAdminVideos,
  setFeaturedVideo,
  updateAdminVideo,
} from "@/lib/api";
import { getRole, getToken } from "@/lib/auth";
import type { DemoVideo } from "@/types";

const emptyVideoForm = {
  title: "",
  subtitle: "",
  description: "",
  coverUrl: "",
  videoUrl: "",
  demoType: "流程演示",
  status: "PUBLISHED",
  isFeatured: false,
  sortOrder: 1,
};

type VideoForm = typeof emptyVideoForm;

export default function AdminVideosPage() {
  const [videos, setVideos] = useState<DemoVideo[]>([]);
  const [form, setForm] = useState<VideoForm>(emptyVideoForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [message, setMessage] = useState("");

  const refreshVideos = () => {
    const token = getToken();
    if (!token) {
      setMessage("请先登录管理员账号。");
      return;
    }
    fetchAdminVideos(token)
      .then((res) => setVideos(res))
      .catch(() => setMessage("视频列表加载失败。"));
  };

  useEffect(() => {
    if (getRole() !== "ADMIN") {
      return;
    }
    const token = getToken();
    if (!token) {
      return;
    }
    fetchAdminVideos(token)
      .then((res) => setVideos(res))
      .catch(() => setMessage("视频列表加载失败。"));
  }, []);

  const resetForm = () => {
    setForm(emptyVideoForm);
    setEditingId(null);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const token = getToken();
    if (!token) {
      setMessage("登录态失效，请重新登录。");
      return;
    }
    try {
      if (editingId) {
        await updateAdminVideo(token, editingId, form);
        setMessage("视频更新成功。");
      } else {
        await createAdminVideo(token, form);
        setMessage("视频创建成功。");
      }
      resetForm();
      refreshVideos();
    } catch {
      setMessage("保存失败，请检查输入内容。");
    }
  };

  return (
    <AdminShell title="视频管理" subtitle="可直接替换小程序演示视频、封面和文案">
      {message ? <p className="mb-4 rounded-xl bg-[#fff8ec] px-4 py-3 text-sm text-[#b06600]">{message}</p> : null}
      <section className="grid gap-5 md:grid-cols-[360px_1fr]">
        <article className="rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold">{editingId ? "编辑视频" : "新增视频"}</h2>
          <form onSubmit={handleSubmit} className="mt-4 space-y-3">
            <input
              value={form.title}
              onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
              className="input-surface w-full rounded-xl px-3 py-2 text-sm"
              placeholder="标题"
            />
            <input
              value={form.subtitle}
              onChange={(event) => setForm((prev) => ({ ...prev, subtitle: event.target.value }))}
              className="input-surface w-full rounded-xl px-3 py-2 text-sm"
              placeholder="副标题"
            />
            <textarea
              value={form.description}
              onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
              rows={4}
              className="input-surface w-full rounded-xl px-3 py-2 text-sm"
              placeholder="描述"
            />
            <input
              value={form.coverUrl}
              onChange={(event) => setForm((prev) => ({ ...prev, coverUrl: event.target.value }))}
              className="input-surface w-full rounded-xl px-3 py-2 text-sm"
              placeholder="封面 URL"
            />
            <input
              value={form.videoUrl}
              onChange={(event) => setForm((prev) => ({ ...prev, videoUrl: event.target.value }))}
              className="input-surface w-full rounded-xl px-3 py-2 text-sm"
              placeholder="视频 URL"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={form.status}
                onChange={(event) => setForm((prev) => ({ ...prev, status: event.target.value }))}
                className="input-surface rounded-xl px-3 py-2 text-sm"
              >
                <option value="PUBLISHED">上线</option>
                <option value="DRAFT">草稿</option>
                <option value="ARCHIVED">下线</option>
              </select>
              <input
                type="number"
                value={form.sortOrder}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, sortOrder: Number(event.target.value) || 1 }))
                }
                className="input-surface rounded-xl px-3 py-2 text-sm"
                placeholder="排序"
              />
            </div>
            <label className="flex items-center gap-2 text-sm text-[#4b5f58]">
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={(event) => setForm((prev) => ({ ...prev, isFeatured: event.target.checked }))}
              />
              设为推荐视频
            </label>
            <div className="flex gap-2">
              <button type="submit" className="uiverse-button uiverse-button-primary flex-1 py-2 text-sm">
                {editingId ? "保存修改" : "新增视频"}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="uiverse-button uiverse-button-secondary py-2 text-sm"
              >
                重置
              </button>
            </div>
          </form>
        </article>

        <article className="rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold">视频列表</h2>
          <div className="mt-4 space-y-3">
            {videos.map((video) => (
              <div key={video.id} className="rounded-2xl border border-[#e7ebf3] p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold">{video.title}</h3>
                    <p className="mt-1 text-xs text-[#5f726b]">
                      {video.subtitle} · 状态 {video.status} · 排序 {video.sortOrder}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(video.id);
                        setForm({
                          title: video.title,
                          subtitle: video.subtitle,
                          description: video.description,
                          coverUrl: video.coverUrl,
                          videoUrl: video.videoUrl,
                          demoType: video.demoType,
                          status: video.status,
                          isFeatured: video.isFeatured,
                          sortOrder: video.sortOrder,
                        });
                      }}
                      className="rounded-lg border border-[#dce3f2] px-3 py-1 text-xs hover:bg-[#f6f8fc]"
                    >
                      编辑
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        const token = getToken();
                        if (!token) return;
                        await setFeaturedVideo(token, video.id);
                        setMessage("推荐视频已更新。");
                        refreshVideos();
                      }}
                      className="rounded-lg border border-[#dce3f2] px-3 py-1 text-xs hover:bg-[#f6f8fc]"
                    >
                      设为推荐
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        const token = getToken();
                        if (!token) return;
                        await deleteAdminVideo(token, video.id);
                        setMessage("视频已删除。");
                        refreshVideos();
                      }}
                      className="rounded-lg border border-[#ffd9d9] px-3 py-1 text-xs text-[#9a2828] hover:bg-[#fff5f5]"
                    >
                      删除
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>
    </AdminShell>
  );
}
