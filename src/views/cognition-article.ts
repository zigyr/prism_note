/* ============================================
   1-2: 认知提升文章
   认知型模块，手动触发，长文本生成
   独立存储：COGNITION_ARTICLES 数组
   条目切换：支持浏览历史生成的文章
   ============================================ */

import { router } from "../core/router";
import { COGNITION_ARTICLES } from "../data/mock";
import type { CognitionArticle } from "../core/types";

/** 当前选中的文章索引（最新 = length-1） */
let selectedIndex = -1;

export function renderCognitionArticle(container: HTMLElement): void {
  if (COGNITION_ARTICLES.length === 0) {
    selectedIndex = -1;
    renderEmpty(container);
    return;
  }

  // 默认选中最新
  if (selectedIndex < 0 || selectedIndex >= COGNITION_ARTICLES.length) {
    selectedIndex = COGNITION_ARTICLES.length - 1;
  }

  const data = COGNITION_ARTICLES[selectedIndex]!;
  renderArticle(container, data);
}

function renderArticle(container: HTMLElement, data: CognitionArticle): void {
  const dateStr = formatDate(data.generatedAt);
  const timeStr = formatTime(data.generatedAt);

  // 条目选择器
  const tabs = COGNITION_ARTICLES.map((a, i) => {
    const d = formatDate(a.generatedAt);
    const active = i === selectedIndex ? " item-tab--active" : "";
    return `<button class="item-tab${active}" data-cog-index="${i}">${esc(d)} ${esc(truncate(a.title, 14))}</button>`;
  }).join("");

  container.innerHTML = `
    <div class="top-bar">
      <button class="top-bar__back" aria-label="返回">←</button>
      <span class="top-bar__title">认知提升文章</span>
    </div>
    ${COGNITION_ARTICLES.length > 1 ? `<div class="item-tabs">${tabs}</div>` : ""}
    <div class="module-content">
      <div class="module-view">
        <div class="module-view__body">
          <div class="analysis-block">
            <span class="analysis-block__label">标题</span>
            <h2 style="font-size:1.05rem;font-weight:500;color:var(--text-primary);margin:0;line-height:var(--leading);">${esc(data.title)}</h2>
          </div>
          <div class="analysis-block">
            <span class="analysis-block__label">
              生成时间 · ${dateStr} ${timeStr}
            </span>
          </div>
          <div class="analysis-block">
            <span class="analysis-block__label">分析正文</span>
            <div class="analysis-block__content" style="white-space:pre-wrap;">${esc(data.content)}</div>
          </div>
        </div>
        <div style="margin-top:var(--space-lg);padding-top:var(--space-md);border-top:1px solid var(--border-subtle);">
          <button class="btn btn-generate-cog" style="width:100%;">生成新文章</button>
          <p style="font-size:var(--text-xs);color:var(--text-muted);text-align:center;margin-top:var(--space-xs);">
            ${selectedIndex + 1} / ${COGNITION_ARTICLES.length} 篇
          </p>
        </div>
      </div>
    </div>
  `;

  bindBack(container);
  bindTabs(container);
  bindGenerate(container);
}

function renderEmpty(container: HTMLElement): void {
  container.innerHTML = `
    <div class="top-bar">
      <button class="top-bar__back" aria-label="返回">←</button>
      <span class="top-bar__title">认知提升文章</span>
    </div>
    <div class="empty-state">
      <p class="empty-state__icon">◇</p>
      <p>基于认知画像生成深度分析文章</p>
      <p style="font-size:var(--text-xs);color:var(--text-muted);margin-top:4px;">
        需要至少 7 天笔记数据
      </p>
      <button class="btn btn--primary btn-generate-cog" style="margin-top:16px">生成文章</button>
    </div>
  `;

  bindBack(container);
  bindGenerate(container);
}

function bindTabs(container: HTMLElement): void {
  container.querySelectorAll<HTMLButtonElement>("[data-cog-index]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.cogIndex ?? "0", 10);
      if (!isNaN(idx) && idx >= 0 && idx < COGNITION_ARTICLES.length) {
        selectedIndex = idx;
        renderCognitionArticle(container);
      }
    });
  });
}

function bindGenerate(container: HTMLElement): void {
  const btn = container.querySelector<HTMLButtonElement>(".btn-generate-cog");
  if (!btn) return;

  btn.addEventListener("click", () => {
    btn.disabled = true;
    btn.textContent = "生成中…";
    btn.classList.add("btn--generating");

    setTimeout(() => {
      const newArticle: CognitionArticle = {
        id: `cog-${Date.now()}`,
        title: generateTitle(),
        content: generateContent(),
        generatedAt: new Date(),
        sourceNoteIds: ["note-20260607-001", "note-20260606-001"],
      };
      COGNITION_ARTICLES.push(newArticle);
      // 自动选中新生成的
      selectedIndex = COGNITION_ARTICLES.length - 1;

      renderCognitionArticle(container);
    }, 800);
  });
}

function generateTitle(): string {
  const titles = [
    "认知回避的隐性成本：为什么我们宁愿不去想",
    "从日记模式看思维习惯的固化与松动",
    "自我叙事的一致性幻觉：你的故事在骗你",
  ];
  return titles[Math.floor(Math.random() * titles.length)]!;
}

function generateContent(): string {
  return `这是一篇新生成的分析文章。

基于你近期的笔记数据，AI 识别出一个值得关注的认知模式：你在面对模糊情境时倾向于快速寻求闭合（need for cognitive closure），但这一倾向与你对"深思熟虑"的自我期待之间存在明显张力。

具体表现为：笔记中频繁出现"也许"、"可能"、"不确定"等缓冲词，但它们的位置不是在推理过程中，而是在结论之后——这说明你并非缺乏判断力，而是在做出判断后习惯性地软化自己的立场。

这种模式在你的工作笔记中比在生活笔记中更为显著（频次比约 2.4:1），暗示这是一个场景依赖的行为模式，而非性格特质。`;
}

function bindBack(container: HTMLElement): void {
  container.querySelector(".top-bar__back")?.addEventListener("click", () => {
    router.back();
  });
}

function formatDate(d: Date): string {
  return d.toLocaleDateString("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit" });
}

function formatTime(d: Date): string {
  return d.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
}

function truncate(text: string, max: number): string {
  return text.length > max ? text.slice(0, max) + "…" : text;
}

function esc(text: string): string {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}
