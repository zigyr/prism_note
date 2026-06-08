/* ============================================
   2-2: 时间线
   顶栏日期标签 → 点击展开下拉选择器
   ============================================ */

import { router } from "../core/router";
import { getSelectedDate, setSelectedDate } from "../core/state";
import { STRUCTURED_DATA_BY_DATE } from "../data/mock";
import { renderDatePicker, bindDatePicker } from "../ui/date-picker";
import type { TimelineOutput } from "../core/types";

export function renderTimeline(container: HTMLElement): void {
  const date = getSelectedDate();
  const data = STRUCTURED_DATA_BY_DATE[date]?.timeline ?? null;

  container.innerHTML = `
    <div class="top-bar">
      <button class="top-bar__back" aria-label="返回">←</button>
      <span class="top-bar__title">时间线</span>
      ${renderDatePicker(date)}
    </div>
    <div class="module-content">
      ${contentHtml(data)}
    </div>
  `;

  bindBack(container);

  bindDatePicker(container, {
    onChange: (newDate) => {
      setSelectedDate(newDate);
      const area = container.querySelector<HTMLElement>(".module-content");
      if (area) {
        const fresh = STRUCTURED_DATA_BY_DATE[newDate]?.timeline ?? null;
        area.innerHTML = contentHtml(fresh);
      }
    },
  });
}

function contentHtml(data: TimelineOutput | null): string {
  if (!data || data.items.length === 0) {
    return `<div class="date-bar__hint">该日暂无时间线数据。</div>`;
  }
  const items = data.items
    .map(
      (t) => `
      <div class="timeline-item">
        <span class="timeline-item__time">${esc(t.time)}</span>
        <span class="timeline-item__text">${esc(t.event)}</span>
      </div>
    `
    )
    .join("");
  return `<div class="module-view"><div class="module-view__body">${items}</div></div>`;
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
