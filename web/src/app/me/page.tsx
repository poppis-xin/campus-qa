"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SiteShell } from "@/components/layout/site-shell";
import { fetchMyPosts, fetchProfile } from "@/lib/api";
import { clearAuth, getToken } from "@/lib/auth";
import type { PostSummary, UserProfile } from "@/types";

const fallbackProfile: UserProfile = {
  id: 0,
  username: "guest",
  nickname: "游客",
  role: "USER",
};

export default function MePage() {
  const [profile, setProfile] = useState<UserProfile>(fallbackProfile);
  const [posts, setPosts] = useState<PostSummary[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const token = getToken();
    if (!token) {
      return;
    }

    fetchProfile(token)
      .then((res) => setProfile(res))
      .catch(() => setMessage("个人信息加载失败。"));

    fetchMyPosts(token)
      .then((res) => setPosts(res))
      .catch(() => setPosts([]));
  }, []);

  return (
    <SiteShell>
      <div className="mx-auto w-full max-w-6xl px-4 py-12 md:px-6">
        <section className="rounded-3xl border border-[color:var(--border-soft)] bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold">个人中心</h1>
              <p className="mt-2 text-sm text-[color:var(--text-muted)]">
                账号：{profile.username} · 昵称：{profile.nickname}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                clearAuth();
                setMessage("已退出登录。");
              }}
              className="uiverse-button uiverse-button-secondary text-sm"
            >
              退出登录
            </button>
          </div>
          {message ? <p className="mt-3 text-sm text-[color:var(--brand-strong)]">{message}</p> : null}
        </section>

        <section className="mt-6 rounded-3xl border border-[color:var(--border-soft)] bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">我的帖子</h2>
            <Link href="/community" className="text-sm text-[color:var(--brand-secondary)]">
              去社区发帖
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {posts.length === 0 ? (
              <p className="text-sm text-[color:var(--text-muted)]">暂无发布记录。</p>
            ) : (
              posts.map((post) => (
                <Link
                  key={post.id}
                  href={`/community/${post.id}`}
                  className="block rounded-2xl border border-[color:var(--border-soft)] p-4 transition hover:bg-[#f8fbfa]"
                >
                  <h3 className="font-medium">{post.title}</h3>
                  <p className="mt-1 text-xs text-[color:var(--text-muted)]">
                    浏览 {post.viewCount} · 评论 {post.commentCount} · 状态 {post.status}
                  </p>
                </Link>
              ))
            )}
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
