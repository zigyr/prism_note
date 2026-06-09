/* ============================================
   Landing View — 主页
   目录列表布局：品牌头部 + 模块文件列表 + 状态指示
   ============================================ */

import { router } from "../core/router";
import { MODULE_ICON_IDS, getModuleIcon } from "../ui/icons";
import { MODULE_META } from "../data/mock";
import { getModuleStatus, getSelectedDate } from "../core/state";
import type { ModuleMeta, ModuleStatus } from "../core/types";

export function renderLanding(container: HTMLElement): void {
  const entries = MODULE_ICON_IDS.map((id) =>
    renderModuleEntry(id, MODULE_META[id]!)
  ).join("");

  container.innerHTML = `
    <div class="directory-page">
      <!-- 头部 -->
      <header class="dir-header">
        <div class="dir-header__icon">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5">
            <polygon points="12 2 22 20 2 20" />
          </svg>
        </div>
        <div class="dir-header__info">
          <h1 class="dir-header__name">Prism</h1>
          <p class="dir-header__desc">冷静、精密、暗夜中的棱镜</p>
        </div>
      </header>

      <!-- 简介 -->
      <div class="dir-bio">
        <p>将琐碎笔记折射为结构化认知资产。6 个模块，按目录浏览。</p>
      </div>

      <!-- 模块列表 -->
      <div class="dir-list">
        ${entries}
      </div>
    </div>
  `;

  // 绑定点击
  MODULE_ICON_IDS.forEach((id) => {
    const el = container.querySelector(`[data-module="${id}"]`);
    if (el) {
      el.addEventListener("click", () => router.go(`/module/${id}`));
    }
  });
}

function renderModuleEntry(id: string, meta: ModuleMeta): string {
  const status = getModuleStatus(id);
  return `
    <button class="dir-entry" data-module="${id}">
      <span class="dir-entry__icon">
        ${getModuleIcon(id as "1-1" | "1-2" | "1-3" | "2-1" | "2-2" | "3-1")}
      </span>
      <span class="dir-entry__body">
        <span class="dir-entry__title">${escapeHtml(meta.title)}</span>
        <span class="dir-entry__desc">${escapeHtml(meta.description)}</span>
      </span>
      <span class="dir-entry__status">
        ${renderStatusDot(status)}
      </span>
      <span class="dir-entry__arrow">→</span>
    </button>
  `;
}

function renderStatusDot(status: ModuleStatus): string {
  const labels: Record<ModuleStatus, string> = {
    ready:      "数据就绪",
    processing: "处理中",
    stale:      "数据已过时",
    error:      "处理失败",
    empty:      "暂无数据",
  };
  return `<span class="status-dot status-dot--${status}" title="${labels[status]}" aria-label="${labels[status]}"></span>`;
}

function escapeHtml(text: string): string {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}
