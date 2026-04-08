"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "@/components/layout/admin-shell";
import { deleteAdminComment, fetchAdminComments, fetchAdminPosts, pinAdminPost, reviewAdminPost } from "@/lib/api";
import { getRole, getToken } from "@/lib/auth";
import type { AdminComment, AdminPost } from "@/types";

export default function AdminCommunityPage() {
  const [status, setStatus] = useState("PENDING");
  const [commentStatus, setCommentStatus] = useState("VISIBLE");
  const [posts, setPosts] = useState<AdminPost[]>([]);
  const [comments, setComments] = useState<AdminComment[]>([]);
  const [expandedPostId, setExpandedPostId] = useState<number | null>(null);
  const [message, setMessage] = useState("");

  const refreshPosts = (targetStatus: string) => {
    const token = getToken();
    if (!token) {
      setMessage("请先登录管理员账号。");
      return;
    }
    fetchAdminPosts(token, targetStatus)
      .then((res) => setPosts(res))
      .catch(() => setMessage("社区数据加载失败。"));
  };

  const refreshComments = (targetStatus: string) => {
    const token = getToken();
    if (!token) {
      return;
    }
    fetchAdminComments(token, targetStatus)
      .then((res) => setComments(res))
      .catch(() => setMessage("评论列表加载失败。"));
  };

  useEffect(() => {
    if (getRole() !== "ADMIN") {
      return;
    }
    const token = getToken();
    if (!token) {
      return;
    }
    fetchAdminPosts(token, status)
      .then((res) => setPosts(res))
      .catch(() => setMessage("社区数据加载失败。"));
  }, [status]);

  useEffect(() => {
    if (getRole() !== "ADMIN") {
      return;
    }
    const token = getToken();
    if (!token) {
      return;
    }
    fetchAdminComments(token, commentStatus)
      .then((res) => setComments(res))
      .catch(() => setMessage("评论列表加载失败。"));
  }, [commentStatus]);

  return (
    <AdminShell title="社区管理" subtitle="帖子审核、全文查看与评论一键删除">
      {message ? <p className="mb-4 rounded-xl bg-[#fff8ec] px-4 py-3 text-sm text-[#b06600]">{message}</p> : null}
      <section className="rounded-2xl bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">帖子审核列表</h2>
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="input-surface rounded-xl px-3 py-2 text-sm"
          >
            <option value="PENDING">待审核</option>
            <option value="PUBLISHED">已发布</option>
            <option value="REJECTED">已驳回</option>
            <option value="HIDDEN">已隐藏</option>
          </select>
        </div>
        <div className="mt-4 space-y-3">
          {posts.map((post) => (
            <article key={post.id} className="rounded-2xl border border-[#e7ebf3] p-4">
              <h3 className="text-lg font-semibold">{post.title}</h3>
              <p className="mt-2 text-sm text-[#5f726b]">{post.excerpt}</p>
              {expandedPostId === post.id ? (
                <div className="mt-3 rounded-xl bg-[#f8fbfa] p-3 text-sm leading-7 text-[#3f534c]">
                  {post.content}
                </div>
              ) : null}
              <p className="mt-2 text-xs text-[#5f726b]">
                作者 {post.authorName} · 分类 {post.category} · 当前状态 {post.status}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setExpandedPostId((prev) => (prev === post.id ? null : post.id))}
                  className="rounded-lg border border-[#dce3f2] px-3 py-1 text-xs hover:bg-[#f6f8fc]"
                >
                  {expandedPostId === post.id ? "收起全文" : "查看全文"}
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    const token = getToken();
                    if (!token) return;
                    await reviewAdminPost(token, post.id, { status: "PUBLISHED" });
                    setMessage("帖子已发布。");
                    refreshPosts(status);
                  }}
                  className="rounded-lg border border-[#ccf0db] bg-[#effcf4] px-3 py-1 text-xs text-[#1a7a4d]"
                >
                  审核通过
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    const token = getToken();
                    if (!token) return;
                    await reviewAdminPost(token, post.id, { status: "REJECTED" });
                    setMessage("帖子已驳回。");
                    refreshPosts(status);
                  }}
                  className="rounded-lg border border-[#ffe3cc] bg-[#fff8ef] px-3 py-1 text-xs text-[#bd6a06]"
                >
                  驳回
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    const token = getToken();
                    if (!token) return;
                    await reviewAdminPost(token, post.id, { status: "HIDDEN" });
                    setMessage("帖子已隐藏。");
                    refreshPosts(status);
                  }}
                  className="rounded-lg border border-[#ffd9d9] bg-[#fff5f5] px-3 py-1 text-xs text-[#9a2828]"
                >
                  隐藏
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    const token = getToken();
                    if (!token) return;
                    await pinAdminPost(token, post.id);
                    setMessage("帖子已置顶。");
                    refreshPosts(status);
                  }}
                  className="rounded-lg border border-[#d8e4fd] bg-[#f3f7ff] px-3 py-1 text-xs text-[#2f5fbb]"
                >
                  置顶
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-6 rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold">评论管理</h2>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-[#5f726b]">无需输入 ID，直接在评论列表点击删除。</p>
          <select
            value={commentStatus}
            onChange={(event) => setCommentStatus(event.target.value)}
            className="input-surface rounded-xl px-3 py-2 text-sm"
          >
            <option value="VISIBLE">显示中</option>
            <option value="HIDDEN">已隐藏</option>
          </select>
        </div>
        <div className="mt-4 space-y-3">
          {comments.map((comment) => (
            <article key={comment.id} className="rounded-2xl border border-[#e7ebf3] p-4">
              <p className="text-sm leading-7 text-[#3f534c]">{comment.content}</p>
              <p className="mt-2 text-xs text-[#5f726b]">
                评论ID {comment.id} · 作者 {comment.authorName} · 帖子 {comment.postTitle} (#{comment.postId})
              </p>
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    const token = getToken();
                    if (!token) return;
                    await deleteAdminComment(token, comment.id);
                    setMessage("评论已删除。");
                    refreshComments(commentStatus);
                    refreshPosts(status);
                  }}
                  className="rounded-lg border border-[#ffd9d9] bg-[#fff5f5] px-3 py-1 text-xs text-[#9a2828]"
                >
                  删除评论
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </AdminShell>
  );
}
