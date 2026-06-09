/* ============================================
   1-3: Trace
   认知型模块，每日午夜自动生成，逐日累积为列表
   ============================================ */

import { router } from "../core/router";
import { TRACES } from "../data/mock";
import type { Trace } from "../core/types";

export function renderTrace(container: HTMLElement): void {
  container.innerHTML = `
    <div class="top-bar">
      <button class="top-bar__back" aria-label="返回">←</button>
      <span class="top-bar__title">Trace</span>
    </div>
    ${renderContent()}
  `;

  bindBack(container);
}

function renderContent(): string {
  if (TRACES.length === 0) {
    return `
      <div class="date-bar__hint">
        暂无回溯记录。<br/>
        <span style="font-size:var(--text-xs);color:var(--text-muted);">
          每日午夜自动生成，至少需要 3 天数据。
        </span>
      </div>
    `;
  }

  const items = TRACES.map(
    (e) => `
      <li class="trace-list__item">
        <div class="trace-list__meta">
          <span class="trace-list__date">${esc(e.date)}</span>
          <span class="trace-list__span">回溯 ${e.spanDays} 天</span>
        </div>
        <p class="trace-list__text">${esc(e.fact)}</p>
      </li>
    `
  ).join("");

  return `
    <div class="module-view">
      <ul class="trace-list">${items}</ul>
    </div>
  `;
}

function bindBack(container: HTMLElement): void {
  container.querySelector(".top-bar__back")?.addEventListener("click", () => {
    router.back();
  });
}

function esc(text: string): string {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}
