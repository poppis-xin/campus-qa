"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { useSyncExternalStore } from "react";
import { clearAuth, getAuthSnapshotKey, subscribeAuth } from "@/lib/auth";

const links = [
  { href: "/admin", label: "控制台" },
  { href: "/admin/videos", label: "视频管理" },
  { href: "/admin/community", label: "社区管理" },
  { href: "/admin/settings", label: "站点设置" },
];

interface AdminShellProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
}

export function AdminShell({ children, title, subtitle }: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const authKey = useSyncExternalStore(subscribeAuth, getAuthSnapshotKey, () => "||||");
  const [token, role, nickname] = authKey.split("||");
  const isAdmin = Boolean(token) && role === "ADMIN";
  const displayName = nickname || "管理员";

  if (!isAdmin) {
    return (
      <div className="site-gradient-bg flex min-h-screen items-center justify-center px-4">
        <div className="w-full max-w-md rounded-3xl border border-[color:var(--border-soft)] bg-white p-7 shadow-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[color:var(--brand-secondary)]">
            Access Control
          </p>
          <h1 className="mt-2 text-2xl font-bold">管理员权限不足</h1>
          <p className="mt-3 text-sm leading-7 text-[color:var(--text-muted)]">
            当前账号不是管理员，无法访问后台管理页面。请使用管理员账号登录。
          </p>
          <div className="mt-5 flex gap-2">
            <button
              type="button"
              onClick={() => {
                clearAuth();
                router.push("/admin/login");
              }}
              className="uiverse-button uiverse-button-primary text-sm"
            >
              去管理员登录
            </button>
            <button
              type="button"
              onClick={() => router.push("/")}
              className="uiverse-button uiverse-button-secondary text-sm"
            >
              返回首页
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f8fb]">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-[#e7ebf3] bg-white p-5 lg:block">
        <Link href="/admin" className="flex items-center gap-3">
          <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-[#10201b] text-sm font-bold text-white">
            CQ
          </span>
          <span className="font-heading text-lg font-semibold text-[#10201b]">Admin Studio</span>
        </Link>
        <nav className="mt-8 space-y-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`block rounded-xl px-3 py-2 text-sm font-medium transition ${
                pathname === link.href
                  ? "bg-[#10201b] text-white"
                  : "text-[#4b5f58] hover:bg-[#eef4f2]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </aside>

      <div className="lg:pl-64">
        <header className="border-b border-[#e7ebf3] bg-white/92 px-4 py-4 backdrop-blur md:px-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-heading text-2xl font-semibold text-[#10201b]">{title}</h1>
              {subtitle ? <p className="mt-1 text-sm text-[#5f726b]">{subtitle}</p> : null}
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-[#edf7f4] px-3 py-1 text-xs font-medium text-[#0b8050]">
                当前用户: {displayName}
              </span>
              <button
                type="button"
                onClick={() => {
                  clearAuth();
                  router.push("/admin/login");
                }}
                className="uiverse-button uiverse-button-secondary text-sm"
              >
                退出
              </button>
            </div>
          </div>
        </header>
        <main className="p-4 md:p-7">{children}</main>
      </div>
    </div>
  );
}
