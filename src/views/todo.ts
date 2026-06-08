/* ============================================
   2-1: 待办事项
   顶栏日期标签 → 点击展开下拉选择器
   ============================================ */

import { router } from "../core/router";
import { getSelectedDate, setSelectedDate } from "../core/state";
import { STRUCTURED_DATA_BY_DATE } from "../data/mock";
import { renderDatePicker, bindDatePicker } from "../ui/date-picker";
import type { TodoOutput } from "../core/types";

export function renderTodo(container: HTMLElement): void {
  const date = getSelectedDate();
  const data = STRUCTURED_DATA_BY_DATE[date]?.todos ?? null;

  container.innerHTML = `
    <div class="top-bar">
      <button class="top-bar__back" aria-label="返回">←</button>
      <span class="top-bar__title">待办事项</span>
      ${renderDatePicker(date)}
    </div>
    <div class="module-content">
      ${contentHtml(data)}
    </div>
  `;

  bindBack(container);
  bindCheckboxes(container);

  bindDatePicker(container, {
    onChange: (newDate) => {
      setSelectedDate(newDate);
      const area = container.querySelector<HTMLElement>(".module-content");
      if (area) {
        const fresh = STRUCTURED_DATA_BY_DATE[newDate]?.todos ?? null;
        area.innerHTML = contentHtml(fresh);
        bindCheckboxes(area);
      }
    },
  });
}

function contentHtml(data: TodoOutput | null): string {
  if (!data || data.items.length === 0) {
    return `<div class="date-bar__hint">该日暂无待办事项。</div>`;
  }
  const items = data.items
    .map(
      (t, i) => `
      <div class="todo-item">
        <input type="checkbox" class="todo-item__checkbox" id="todo-${i}" ${t.done ? "checked" : ""} />
        <label for="todo-${i}" class="todo-item__text ${t.done ? "todo-item__text--done" : ""}">${esc(t.text)}</label>
      </div>
    `
    )
    .join("");
  return `<div class="module-view"><div class="module-view__body">${items}</div></div>`;
}

function bindCheckboxes(root: HTMLElement): void {
  root.querySelectorAll(".todo-item__checkbox").forEach((cb) => {
    cb.addEventListener("change", (e) => {
      const input = e.target as HTMLInputElement;
      const label = input.nextElementSibling as HTMLElement;
      if (label) {
        label.classList.toggle("todo-item__text--done", input.checked);
      }
    });
  });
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
