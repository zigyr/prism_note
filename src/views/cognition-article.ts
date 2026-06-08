/* ============================================
   1-2: 认知提升文章
   认知型模块，手动触发，长文本生成
   ============================================ */

import { router } from "../core/router";
import type { CognitionArticle } from "../core/types";

export function renderCognitionArticle(
  container: HTMLElement,
  data: CognitionArticle | null
): void {
  if (!data) {
    renderEmpty(container);
    return;
  }

  container.innerHTML = `
    <div class="top-bar">
      <button class="top-bar__back" aria-label="返回">←</button>
      <span class="top-bar__title">认知提升文章</span>
    </div>
    <div class="module-view">
      <div class="module-view__body">
        <h2>${escapeHtml(data.title)}</h2>
        <p>${escapeHtml(data.content)}</p>
      </div>
    </div>
  `;

  bindBack(container);
}

function renderEmpty(container: HTMLElement): void {
  container.innerHTML = `
    <div class="top-bar">
      <button class="top-bar__back" aria-label="返回">←</button>
      <span class="top-bar__title">认知提升文章</span>
    </div>
    <div class="empty-state">
      <p class="empty-state__icon">◇</p>
      <p>手动触发后生成</p>
      <button class="btn" style="margin-top:16px">生成文章</button>
    </div>
  `;

  // 占位按钮，后续接入真实 API
  container.querySelector(".btn")?.addEventListener("click", () => {
    // TODO: 触发 DeepSeek API 生成长文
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
