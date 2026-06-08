/* ============================================
   1-1: 逻辑分析 + 写作指导
   顶栏日期标签 → 点击展开下拉选择器
   ============================================ */

import { router } from "../core/router";
import { getSelectedDate, setSelectedDate } from "../core/state";
import { STRUCTURED_DATA_BY_DATE } from "../data/mock";
import { renderDatePicker, bindDatePicker } from "../ui/date-picker";
import type { LogicWritingOutput } from "../core/types";

export function renderLogicWriting(container: HTMLElement): void {
  const date = getSelectedDate();
  const data = STRUCTURED_DATA_BY_DATE[date]?.logicWriting ?? null;

  container.innerHTML = `
    <div class="top-bar">
      <button class="top-bar__back" aria-label="返回">←</button>
      <span class="top-bar__title">逻辑分析 · 写作指导</span>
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
      // 局部刷新内容区
      const area = container.querySelector<HTMLElement>(".module-content");
      if (area) {
        const fresh = STRUCTURED_DATA_BY_DATE[newDate]?.logicWriting ?? null;
        area.innerHTML = contentHtml(fresh);
      }
    },
  });
}

function contentHtml(data: LogicWritingOutput | null): string {
  if (!data) {
    return `<div class="date-bar__hint">该日暂无笔记分析。</div>`;
  }

  const { logicAnalysis, writingAnalysis } = data;
  const claims = logicAnalysis.coreClaims.map((c) => `<li>${esc(c)}</li>`).join("");
  const assumptions = logicAnalysis.hiddenAssumptions.map((a) => `<li>${esc(a)}</li>`).join("");
  const biases = logicAnalysis.biasesDetected.map((b) => `<li>${esc(b)}</li>`).join("");

  return `
    <div class="module-view">
      <div class="module-view__body">
        <div class="analysis-block">
          <span class="analysis-block__label">核心断言</span>
          <ul class="analysis-block__content">${claims}</ul>
        </div>
        <div class="analysis-block">
          <span class="analysis-block__label">隐藏假设</span>
          <ul class="analysis-block__content">${assumptions}</ul>
        </div>
        <div class="analysis-block">
          <span class="analysis-block__label">推理质量</span>
          <p class="analysis-block__content">${esc(logicAnalysis.reasoningQuality)}</p>
        </div>
        <div class="analysis-block">
          <span class="analysis-block__label">认知偏差</span>
          <ul class="analysis-block__content">${biases}</ul>
        </div>
        <div class="analysis-block">
          <span class="analysis-block__label">写作分析</span>
          <p class="analysis-block__content">${esc(writingAnalysis.styleNotes)}</p>
        </div>
        <div class="analysis-block">
          <span class="analysis-block__label">跨日趋势</span>
          <p class="analysis-block__content">${esc(writingAnalysis.crossDayTrend)}</p>
        </div>
      </div>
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
