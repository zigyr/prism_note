/* ============================================
   Date Picker — 顶栏日期标签 + 下拉列表
   标准 mobile 交互：点击展开 / 点击选中 / 点击外部关闭
   ============================================ */

import { availableDates, getSelectedDate } from "../core/state";

export interface DatePickerOptions {
  onChange: (date: string) => void;
}

/**
 * 渲染日期标签（顶栏右侧）+ 下拉面板
 */
export function renderDatePicker(currentDate: string): string {
  const items = availableDates
    .map((d) => {
      const sel = d === currentDate ? " date-picker__item--active" : "";
      return `<button class="date-picker__item${sel}" data-date="${d}">${d}</button>`;
    })
    .join("");

  return `
    <button class="top-bar__date" data-date-toggle>
      <span data-date-label>${currentDate}</span>
      <span class="top-bar__date-caret" data-date-caret>▼</span>
    </button>
    <div class="date-picker hidden" data-date-picker>
      <div class="date-picker__backdrop" data-date-backdrop></div>
      <div class="date-picker__panel">
        <div class="date-picker__header">选择日期</div>
        ${items}
      </div>
    </div>
  `;
}

/**
 * 绑定事件：切换 / 选择 / 关闭
 */
export function bindDatePicker(
  container: HTMLElement,
  opts: DatePickerOptions
): void {
  const toggle = container.querySelector("[data-date-toggle]") as HTMLElement | null;
  const picker = container.querySelector("[data-date-picker]") as HTMLElement | null;
  const backdrop = container.querySelector("[data-date-backdrop]") as HTMLElement | null;
  const label = container.querySelector("[data-date-label]") as HTMLElement | null;
  const caret = container.querySelector("[data-date-caret]") as HTMLElement | null;

  if (!toggle || !picker || !backdrop || !label || !caret) return;

  // 打开/关闭
  const open = () => {
    picker.classList.remove("hidden");
    caret.textContent = "▲";
  };

  const close = () => {
    picker.classList.add("hidden");
    caret.textContent = "▼";
  };

  toggle.addEventListener("click", () => {
    picker.classList.contains("hidden") ? open() : close();
  });

  // 点击遮罩关闭
  backdrop.addEventListener("click", close);

  // 点击日期项：选中、更新、关闭
  picker.querySelectorAll<HTMLElement>(".date-picker__item").forEach((item) => {
    item.addEventListener("click", () => {
      const date = item.dataset["date"];
      if (!date || date === getSelectedDate()) {
        close();
        return;
      }

      // 更新 active 样式
      picker
        .querySelectorAll(".date-picker__item")
        .forEach((el) => el.classList.remove("date-picker__item--active"));
      item.classList.add("date-picker__item--active");

      // 更新标签文字
      label.textContent = date;

      close();
      opts.onChange(date);
    });
  });
}
