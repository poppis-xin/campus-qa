"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { SiteShell } from "@/components/layout/site-shell";
import { createComment, fetchPostDetail } from "@/lib/api";
import { getToken } from "@/lib/auth";
import type { PostDetail } from "@/types";

const fallbackDetail: PostDetail = {
  id: 0,
  title: "帖子详情加载中",
  content: "内容暂未加载",
  category: "默认分类",
  tags: [],
  authorName: "系统",
  createdAt: new Date().toISOString(),
  viewCount: 0,
  likeCount: 0,
  commentCount: 0,
  status: "PUBLISHED",
  comments: [],
};

export default function CommunityDetailPage() {
  const params = useParams<{ id: string }>();
  const postId = Number(params.id);
  const [post, setPost] = useState<PostDetail>(fallbackDetail);
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (Number.isNaN(postId)) {
      return;
    }
    fetchPostDetail(postId)
      .then((res) => setPost(res))
      .catch(() => setPost(fallbackDetail));
  }, [postId]);

  const handleComment = async (event: FormEvent) => {
    event.preventDefault();
    const token = getToken();
    if (!token) {
      setMessage("请先登录后再评论。");
      return;
    }
    if (!content.trim()) {
      setMessage("评论不能为空。");
      return;
    }
    try {
      await createComment(token, post.id, { content });
      setMessage("评论提交成功。");
      setContent("");
      fetchPostDetail(post.id)
        .then((res) => setPost(res))
        .catch(() => setPost(fallbackDetail));
    } catch {
      setMessage("评论失败，请稍后再试。");
    }
  };

  return (
    <SiteShell>
      <div className="mx-auto w-full max-w-5xl px-4 py-12 md:px-6 md:py-18">
        <Link href="/community" className="text-sm text-[color:var(--brand-secondary)]">
          ← 返回社区列表
        </Link>

        <article className="mt-4 rounded-3xl border border-[color:var(--border-soft)] bg-white p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-[color:var(--muted-surface)] px-2 py-1">{post.category}</span>
            {post.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-[color:var(--border-soft)] px-2 py-1 text-[color:var(--text-muted)]">
                #{tag}
              </span>
            ))}
          </div>
          <h1 className="mt-4 text-3xl font-bold">{post.title}</h1>
          <p className="mt-3 text-sm text-[color:var(--text-muted)]">
            {post.authorName} · {new Date(post.createdAt).toLocaleString()}
          </p>
          <p className="mt-5 whitespace-pre-line leading-8 text-[color:var(--foreground)]">{post.content}</p>
          <div className="mt-5 flex flex-wrap gap-3 text-xs text-[color:var(--text-muted)]">
            <span>浏览 {post.viewCount}</span>
            <span>点赞 {post.likeCount}</span>
            <span>评论 {post.commentCount}</span>
          </div>
        </article>

        <section className="mt-6 rounded-3xl border border-[color:var(--border-soft)] bg-white p-6">
          <h2 className="text-xl font-semibold">评论区</h2>
          <form onSubmit={handleComment} className="mt-4">
            <textarea
              value={content}
              onChange={(event) => setContent(event.target.value)}
              rows={4}
              className="input-surface w-full rounded-xl px-3 py-2 text-sm"
              placeholder="写下你的看法..."
            />
            <button type="submit" className="uiverse-button uiverse-button-primary mt-3 text-sm">
              提交评论
            </button>
            {message ? <p className="mt-3 text-xs text-[color:var(--brand-strong)]">{message}</p> : null}
          </form>
          <div className="mt-6 space-y-3">
            {post.comments.length === 0 ? (
              <p className="text-sm text-[color:var(--text-muted)]">还没有评论，来抢沙发吧。</p>
            ) : (
              post.comments.map((comment) => (
                <article key={comment.id} className="rounded-2xl border border-[color:var(--border-soft)] p-4">
                  <p className="text-sm leading-7">{comment.content}</p>
                  <p className="mt-2 text-xs text-[color:var(--text-muted)]">
                    {comment.authorName} · {new Date(comment.createdAt).toLocaleString()}
                  </p>
                </article>
              ))
            )}
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
