/* ============================================
   3-1: 寓言故事
   独立模块，手动触发，与数据层无关联
   ============================================ */

import { router } from "../core/router";
import type { FableStory } from "../core/types";

export function renderFable(
  container: HTMLElement,
  data: FableStory | null
): void {
  if (!data) {
    renderEmpty(container);
    return;
  }

  container.innerHTML = `
    <div class="top-bar">
      <button class="top-bar__back" aria-label="返回">←</button>
      <span class="top-bar__title">寓言故事</span>
    </div>
    <div class="module-view">
      <div class="module-view__body">
        <div class="analysis-block">
          <span class="analysis-block__label">领域</span>
          <p class="analysis-block__content">${escapeHtml(data.domain)}</p>
        </div>
        <div class="analysis-block">
          <span class="analysis-block__label">寓言</span>
          <p class="analysis-block__content">${escapeHtml(data.story)}</p>
        </div>
        <div class="analysis-block">
          <span class="analysis-block__label">解析</span>
          <p class="analysis-block__content">${escapeHtml(data.concept)}</p>
        </div>
      </div>
    </div>
  `;

  bindBack(container);
}

function renderEmpty(container: HTMLElement): void {
  container.innerHTML = `
    <div class="top-bar">
      <button class="top-bar__back" aria-label="返回">←</button>
      <span class="top-bar__title">寓言故事</span>
    </div>
    <div class="empty-state">
      <p class="empty-state__icon">◇</p>
      <p>手动触发后生成</p>
      <button class="btn" style="margin-top:16px">生成寓言</button>
    </div>
  `;

  container.querySelector(".btn")?.addEventListener("click", () => {
    // TODO: 触发 DeepSeek API 生成寓言
  });

  bindBack(container);
}

function bindBack(container: HTMLElement): void {
  container.querySelector(".top-bar__back")?.addEventListener("click", () => {
    router.back();
  });
}

function escapeHtml(text: string): string {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}
