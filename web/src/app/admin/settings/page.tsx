"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "@/components/layout/admin-shell";
import { fetchAdminSettings, updateAdminSettings } from "@/lib/api";
import { getRole, getToken } from "@/lib/auth";
import type { SiteSetting } from "@/types";

const fallbackSettings: SiteSetting[] = [
  { id: 1, settingKey: "home.hero.title", settingValue: "校园交流与小程序演示平台" },
  { id: 2, settingKey: "home.hero.subtitle", settingValue: "展示 Campus QA 项目成果和社区互动能力" },
  { id: 3, settingKey: "home.hero.primaryButton", settingValue: "查看演示" },
  { id: 4, settingKey: "home.hero.secondaryButton", settingValue: "进入社区" },
  { id: 5, settingKey: "footer.contact", settingValue: "support@campus-qa.demo" },
];

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSetting[]>(fallbackSettings);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (getRole() !== "ADMIN") {
      return;
    }
    const token = getToken();
    if (!token) {
      return;
    }
    fetchAdminSettings(token)
      .then((res) => {
        if (res.length) {
          setSettings(res);
        }
      })
      .catch(() => setSettings(fallbackSettings));
  }, []);

  return (
    <AdminShell title="站点设置" subtitle="维护首页文案、按钮文案和页脚配置">
      {message ? <p className="mb-4 rounded-xl bg-[#fff8ec] px-4 py-3 text-sm text-[#b06600]">{message}</p> : null}
      <section className="rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold">可配置项</h2>
        <div className="mt-4 space-y-3">
          {settings.map((setting) => (
            <article key={setting.id} className="rounded-2xl border border-[#e7ebf3] p-4">
              <p className="text-xs font-semibold text-[#3a4d46]">{setting.settingKey}</p>
              <textarea
                rows={3}
                value={setting.settingValue}
                onChange={(event) =>
                  setSettings((prev) =>
                    prev.map((item) =>
                      item.id === setting.id ? { ...item, settingValue: event.target.value } : item,
                    ),
                  )
                }
                className="input-surface mt-2 w-full rounded-xl px-3 py-2 text-sm"
              />
            </article>
          ))}
        </div>
        <button
          type="button"
          onClick={async () => {
            const token = getToken();
            if (!token) {
              setMessage("登录态已失效，请重新登录。");
              return;
            }
            try {
              const result = await updateAdminSettings(
                token,
                settings.map((item) => ({
                  settingKey: item.settingKey,
                  settingValue: item.settingValue,
                })),
              );
              setSettings(result);
              setMessage("站点配置保存成功。");
            } catch {
              setMessage("保存失败，请稍后再试。");
            }
          }}
          className="uiverse-button uiverse-button-primary mt-5 py-2 text-sm"
        >
          保存配置
        </button>
      </section>
    </AdminShell>
  );
}
