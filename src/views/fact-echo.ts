/* ============================================
   1-3: 事实回望
   认知型模块，每日午夜自动生成，逐日累积为列表
   ============================================ */

import { router } from "../core/router";
import { FACT_ECHOES } from "../data/mock";
import type { FactEcho } from "../core/types";

export function renderFactEcho(container: HTMLElement): void {
  container.innerHTML = `
    <div class="top-bar">
      <button class="top-bar__back" aria-label="返回">←</button>
      <span class="top-bar__title">事实回望</span>
    </div>
    ${renderContent()}
  `;

  bindBack(container);
}

function renderContent(): string {
  if (FACT_ECHOES.length === 0) {
    return `
      <div class="date-bar__hint">暂无回望记录，每日午夜自动生成。</div>
    `;
  }

  const items = FACT_ECHOES.map(
    (e) => `
      <li class="echo-list__item">
        <span class="echo-list__date">${esc(e.date)}</span>
        <p class="echo-list__text">${esc(e.fact)}</p>
      </li>
    `
  ).join("");

  return `
    <div class="module-view">
      <ul class="echo-list">${items}</ul>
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
