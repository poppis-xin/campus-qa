"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { adminLogin } from "@/lib/api";
import { saveAuth } from "@/lib/auth";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const result = await adminLogin({ username, password });
      if (result.role !== "ADMIN") {
        setMessage("该账号不是管理员。");
        setLoading(false);
        return;
      }
      saveAuth(result.token, result.role, result.nickname);
      setMessage("登录成功，正在进入后台...");
      router.push("/admin");
    } catch {
      setMessage("管理员登录失败，请检查账号密码。");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="site-gradient-bg flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl border border-[color:var(--border-soft)] bg-white p-7 shadow-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[color:var(--brand-secondary)]">
          Campus QA Admin
        </p>
        <h1 className="mt-2 text-3xl font-bold">管理员登录</h1>
        <p className="mt-2 text-sm text-[color:var(--text-muted)]">
          请输入管理员账号和密码。未配置固定密码时，可查看 server 目录下 generated-admin-password.txt。
        </p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            className="input-surface w-full rounded-xl px-3 py-2"
            placeholder="管理员账号"
          />
          <input
            value={password}
            type="password"
            onChange={(event) => setPassword(event.target.value)}
            className="input-surface w-full rounded-xl px-3 py-2"
            placeholder="密码"
          />
          <button
            type="submit"
            disabled={loading}
            className="uiverse-button uiverse-button-primary w-full py-2 disabled:opacity-65"
          >
            {loading ? "登录中..." : "进入后台"}
          </button>
        </form>
        {message ? <p className="mt-4 text-sm text-[color:var(--brand-strong)]">{message}</p> : null}
      </div>
    </div>
  );
}
