"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { SiteShell } from "@/components/layout/site-shell";
import { createPost, fetchPosts } from "@/lib/api";
import { getToken } from "@/lib/auth";
import type { PostSummary } from "@/types";

const fallbackPosts: PostSummary[] = [
  {
    id: 301,
    title: "如何安排期末周自习时间更高效？",
    excerpt: "分享我的三段式自习计划，欢迎补充自己的方法。",
    category: "学习交流",
    tags: ["期末", "学习方法"],
    authorName: "王同学",
    createdAt: new Date().toISOString(),
    viewCount: 182,
    likeCount: 49,
    commentCount: 16,
    status: "PUBLISHED",
    isPinned: true,
  },
  {
    id: 302,
    title: "校内活动报名总抢不到名额怎么办？",
    excerpt: "总结了常见活动报名时间规律和提醒工具配置方式。",
    category: "校园活动",
    tags: ["活动", "实用技巧"],
    authorName: "刘同学",
    createdAt: new Date().toISOString(),
    viewCount: 156,
    likeCount: 37,
    commentCount: 12,
    status: "PUBLISHED",
    isPinned: false,
  },
];

export default function CommunityPage() {
  const [posts, setPosts] = useState<PostSummary[]>(fallbackPosts);
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("latest");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchPosts({ size: 12 })
      .then((res) => setPosts(res.content))
      .catch(() => setPosts(fallbackPosts));
  }, []);

  const handleFilter = (event: FormEvent) => {
    event.preventDefault();
    fetchPosts({ keyword, category, sort, size: 12 })
      .then((res) => setPosts(res.content))
      .catch(() => setPosts(fallbackPosts));
  };

  const handlePublish = async (event: FormEvent) => {
    event.preventDefault();
    const token = getToken();
    if (!token) {
      setMessage("请先登录后再发帖。");
      return;
    }
    if (!title.trim() || !content.trim()) {
      setMessage("标题和内容不能为空。");
      return;
    }
    setSubmitting(true);
    try {
      await createPost(token, {
        title,
        content,
        category: category || "校园交流",
        tags: tags
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
      });
      setMessage("发布成功，等待审核或已上线。");
      setTitle("");
      setContent("");
      setTags("");
      fetchPosts({ keyword, category, sort, size: 12 })
        .then((res) => setPosts(res.content))
        .catch(() => setPosts(fallbackPosts));
    } catch {
      setMessage("发布失败，请确认登录状态后重试。");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SiteShell>
      <div className="mx-auto w-full max-w-6xl px-4 py-12 md:px-6 md:py-18">
        <section className="rounded-3xl border border-[color:var(--border-soft)] bg-white p-6">
          <h1 className="text-3xl font-bold">用户交流社区</h1>
          <p className="mt-3 max-w-3xl text-[color:var(--text-muted)]">
            浏览校园经验内容，支持关键词搜索、分类筛选与发帖互动。管理员可在后台审核和运营内容。
          </p>
          <form onSubmit={handleFilter} className="mt-5 grid gap-3 md:grid-cols-[1fr_180px_160px_120px]">
            <input
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="input-surface rounded-xl px-3 py-2 text-sm"
              placeholder="搜索标题或内容"
            />
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="input-surface rounded-xl px-3 py-2 text-sm"
              placeholder="分类"
            />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="input-surface rounded-xl px-3 py-2 text-sm"
            >
              <option value="latest">最新</option>
              <option value="hot">最热</option>
              <option value="comments">最多评论</option>
            </select>
            <button type="submit" className="uiverse-button uiverse-button-primary py-2 text-sm">
              筛选
            </button>
          </form>
        </section>

        <section className="mt-6 grid gap-6 md:grid-cols-[1fr_340px]">
          <div className="space-y-4">
            {posts.map((post) => (
              <article key={post.id} className="glass-card rounded-2xl p-5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[color:var(--text-muted)]">
                  <span className="rounded-full bg-[color:var(--muted-surface)] px-2 py-1">{post.category}</span>
                  {post.isPinned ? (
                    <span className="rounded-full bg-[#fff5e7] px-2 py-1 text-[#c46b00]">置顶</span>
                  ) : null}
                </div>
                <Link href={`/community/${post.id}`} className="mt-3 block text-xl font-semibold hover:text-[color:var(--brand-primary)]">
                  {post.title}
                </Link>
                <p className="mt-2 line-clamp-2 text-sm leading-7 text-[color:var(--text-muted)]">{post.excerpt}</p>
                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[color:var(--text-muted)]">
                  <span>{post.authorName}</span>
                  <span>浏览 {post.viewCount}</span>
                  <span>评论 {post.commentCount}</span>
                  <span>点赞 {post.likeCount}</span>
                </div>
              </article>
            ))}
          </div>

          <aside className="rounded-3xl border border-[color:var(--border-soft)] bg-white p-5">
            <h2 className="text-xl font-semibold">发布帖子</h2>
            <p className="mt-2 text-sm text-[color:var(--text-muted)]">
              需登录后发布，内容将进入管理员审核流程。
            </p>
            <form onSubmit={handlePublish} className="mt-4 space-y-3">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="input-surface w-full rounded-xl px-3 py-2 text-sm"
                placeholder="帖子标题"
              />
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={5}
                className="input-surface w-full rounded-xl px-3 py-2 text-sm"
                placeholder="帖子正文"
              />
              <input
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className="input-surface w-full rounded-xl px-3 py-2 text-sm"
                placeholder="标签，逗号分隔"
              />
              <button
                type="submit"
                disabled={submitting}
                className="uiverse-button uiverse-button-primary w-full py-2 text-sm disabled:opacity-60"
              >
                {submitting ? "发布中..." : "立即发布"}
              </button>
            </form>
            {message ? <p className="mt-3 text-xs text-[color:var(--brand-strong)]">{message}</p> : null}
          </aside>
        </section>
      </div>
    </SiteShell>
  );
}
