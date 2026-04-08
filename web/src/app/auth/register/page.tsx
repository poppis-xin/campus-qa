"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { SiteShell } from "@/components/layout/site-shell";
import { registerUser } from "@/lib/api";
import { saveAuth } from "@/lib/auth";

export default function RegisterPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const result = await registerUser({ username, email, password });
      saveAuth(result.token, result.role, result.nickname);
      setMessage("注册成功，正在跳转...");
      router.push("/community");
    } catch {
      setMessage("注册失败，请检查输入信息。");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SiteShell>
      <div className="mx-auto flex min-h-[72vh] w-full max-w-6xl items-center px-4 py-12 md:px-6">
        <div className="mx-auto w-full max-w-md rounded-3xl border border-[color:var(--border-soft)] bg-white p-7">
          <h1 className="text-3xl font-bold">用户注册</h1>
          <p className="mt-2 text-sm text-[color:var(--text-muted)]">注册后可在社区发布内容并参与讨论。</p>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <input
              className="input-surface w-full rounded-xl px-3 py-2"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="用户名"
            />
            <input
              className="input-surface w-full rounded-xl px-3 py-2"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="邮箱"
            />
            <input
              className="input-surface w-full rounded-xl px-3 py-2"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="密码"
            />
            <button
              type="submit"
              disabled={loading}
              className="uiverse-button uiverse-button-primary w-full py-2 disabled:opacity-65"
            >
              {loading ? "提交中..." : "注册"}
            </button>
          </form>
          {message ? <p className="mt-3 text-sm text-[color:var(--brand-strong)]">{message}</p> : null}
          <p className="mt-5 text-sm text-[color:var(--text-muted)]">
            已有账号？{" "}
            <Link href="/auth/login" className="text-[color:var(--brand-secondary)]">
              去登录
            </Link>
          </p>
        </div>
      </div>
    </SiteShell>
  );
}
