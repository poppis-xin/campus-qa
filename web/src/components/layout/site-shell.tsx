"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { useSyncExternalStore } from "react";
import { clearAuth, getAuthSnapshotKey, subscribeAuth } from "@/lib/auth";

const navItems = [
  { href: "/", label: "首页" },
  { href: "/about", label: "项目介绍" },
  { href: "/features", label: "功能亮点" },
  { href: "/demo", label: "演示中心" },
  { href: "/community", label: "用户交流" },
];

interface SiteShellProps {
  children: ReactNode;
}

export function SiteShell({ children }: SiteShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const authKey = useSyncExternalStore(subscribeAuth, getAuthSnapshotKey, () => "||||");
  const [token, role, nickname] = authKey.split("||");

  const isLoggedIn = Boolean(token);

  return (
    <div className="site-gradient-bg min-h-screen text-foreground">
      <header className="sticky top-0 z-40 border-b border-[color:var(--border-soft)] bg-white/82 backdrop-blur-lg">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 md:px-6">
          <Link href="/" className="flex items-center gap-3">
            <span className="inline-flex size-9 items-center justify-center rounded-xl bg-[color:var(--brand-primary)] text-white">
              CQ
            </span>
            <span className="font-heading text-lg font-bold text-foreground">Campus QA</span>
          </Link>
          <nav className="hidden items-center gap-2 md:flex">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3 py-2 text-sm font-medium transition ${
                    active
                      ? "bg-[color:var(--brand-primary)] text-white"
                      : "text-[color:var(--text-muted)] hover:bg-[color:var(--muted-surface)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-2">
            {isLoggedIn ? (
              <>
                <span className="hidden rounded-full bg-[color:var(--muted-surface)] px-3 py-2 text-sm text-[color:var(--text-muted)] md:inline-flex">
                  {nickname || "已登录用户"}
                </span>
                <Link href="/me" className="uiverse-button uiverse-button-secondary text-sm">
                  个人中心
                </Link>
                {role === "ADMIN" ? (
                  <Link href="/admin" className="uiverse-button uiverse-button-secondary text-sm">
                    管理后台
                  </Link>
                ) : null}
                <button
                  type="button"
                  onClick={() => {
                    clearAuth();
                    router.push("/");
                  }}
                  className="uiverse-button uiverse-button-primary text-sm"
                >
                  退出
                </button>
              </>
            ) : (
              <>
                <Link href="/auth/login" className="uiverse-button uiverse-button-secondary text-sm">
                  登录
                </Link>
                <Link href="/auth/register" className="uiverse-button uiverse-button-primary text-sm">
                  注册
                </Link>
              </>
            )}
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="border-t border-[color:var(--border-soft)] bg-white/80">
        <div className="mx-auto grid w-full max-w-6xl gap-5 px-4 py-8 md:grid-cols-3 md:px-6">
          <div>
            <h3 className="font-heading text-lg font-semibold">Campus QA Portal</h3>
            <p className="mt-2 text-sm leading-7 text-[color:var(--text-muted)]">
              校园项目官网、演示中心与交流社区一体化平台，支持后台动态运营。
            </p>
          </div>
          <div>
            <h4 className="font-heading text-base font-semibold">快速入口</h4>
            <ul className="mt-2 space-y-2 text-sm text-[color:var(--text-muted)]">
              <li>
                <Link href="/demo" className="hover:text-[color:var(--brand-primary)]">
                  查看小程序演示
                </Link>
              </li>
              <li>
                <Link href="/community" className="hover:text-[color:var(--brand-primary)]">
                  进入交流社区
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="hover:text-[color:var(--brand-primary)]">
                  管理员入口
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading text-base font-semibold">技术栈</h4>
            <p className="mt-2 text-sm leading-7 text-[color:var(--text-muted)]">
              Next.js + Tailwind + Spring Boot + MySQL + JWT
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
