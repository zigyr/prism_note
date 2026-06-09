/* ============================================
   3-1: 寓言故事
   独立模块，手动触发，与数据层无关联
   独立存储：FABLE_STORIES 数组
   条目切换：支持浏览历史生成的寓言
   ============================================ */

import { router } from "../core/router";
import { FABLE_STORIES } from "../data/mock";
import type { FableStory } from "../core/types";

/** 当前选中的寓言索引（最新 = length-1） */
let selectedIndex = -1;

export function renderFable(container: HTMLElement): void {
  if (FABLE_STORIES.length === 0) {
    selectedIndex = -1;
    renderEmpty(container);
    return;
  }

  // 默认选中最新
  if (selectedIndex < 0 || selectedIndex >= FABLE_STORIES.length) {
    selectedIndex = FABLE_STORIES.length - 1;
  }

  const data = FABLE_STORIES[selectedIndex]!;
  renderStory(container, data);
}

function renderStory(container: HTMLElement, data: FableStory): void {
  const dateStr = formatDate(data.generatedAt);

  // 条目选择器
  const tabs = FABLE_STORIES.map((a, i) => {
    const d = formatDate(a.generatedAt);
    const active = i === selectedIndex ? " item-tab--active" : "";
    return `<button class="item-tab${active}" data-fable-index="${i}">${esc(d)} ${esc(truncate(a.title, 12))}</button>`;
  }).join("");

  container.innerHTML = `
    <div class="top-bar">
      <button class="top-bar__back" aria-label="返回">←</button>
      <span class="top-bar__title">寓言故事</span>
    </div>
    ${FABLE_STORIES.length > 1 ? `<div class="item-tabs">${tabs}</div>` : ""}
    <div class="module-content">
      <div class="module-view">
        <div class="module-view__body">
          <div class="analysis-block">
            <span class="analysis-block__label">${esc(data.domain)} · ${dateStr}</span>
          </div>
          <div class="analysis-block">
            <span class="analysis-block__label">${esc(data.title)}</span>
            <div class="analysis-block__content" style="white-space:pre-wrap;font-style:italic;">${esc(data.story)}</div>
          </div>
          <div class="analysis-block" style="margin-top:var(--space-lg);padding-top:var(--space-md);border-top:1px solid var(--border-subtle);">
            <span class="analysis-block__label">概念解析</span>
            <p class="analysis-block__content">${esc(data.concept)}</p>
          </div>
        </div>
        <div style="margin-top:var(--space-lg);padding-top:var(--space-md);border-top:1px solid var(--border-subtle);">
          <button class="btn btn-generate-fable" style="width:100%;">生成新寓言</button>
          <p style="font-size:var(--text-xs);color:var(--text-muted);text-align:center;margin-top:var(--space-xs);">
            ${selectedIndex + 1} / ${FABLE_STORIES.length} 则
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
      <span class="top-bar__title">寓言故事</span>
    </div>
    <div class="empty-state">
      <p class="empty-state__icon">◇</p>
      <p>从知识领域中挑选概念，以寓言形式表达</p>
      <p style="font-size:var(--text-xs);color:var(--text-muted);margin-top:4px;">
        与数据层无关联，纯知识增强
      </p>
      <button class="btn btn--primary btn-generate-fable" style="margin-top:16px">生成寓言</button>
    </div>
  `;

  bindBack(container);
  bindGenerate(container);
}

function bindTabs(container: HTMLElement): void {
  container.querySelectorAll<HTMLButtonElement>("[data-fable-index]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.fableIndex ?? "0", 10);
      if (!isNaN(idx) && idx >= 0 && idx < FABLE_STORIES.length) {
        selectedIndex = idx;
        renderFable(container);
      }
    });
  });
}

function bindGenerate(container: HTMLElement): void {
  const btn = container.querySelector<HTMLButtonElement>(".btn-generate-fable");
  if (!btn) return;

  btn.addEventListener("click", () => {
    btn.disabled = true;
    btn.textContent = "生成中…";
    btn.classList.add("btn--generating");

    setTimeout(() => {
      const fables: FableStory[] = [
        {
          id: `fable-${Date.now()}`,
          title: "制图师与迷雾",
          story: `一位制图师受命绘制一片从未被完整测绘的海岸线。

他驾船沿着海岸航行，每到一处就停下来绘制。但海岸线是弯曲的——一个海湾接着一个海湾，一个半岛接着一个半岛。

"我需要画得多精确？"制图师问。

"越精确越好。\n\n他画了第一版，比例尺 1:100,000。海岸线长度 120 公里。

有人不满意。"海湾里的那些小湾呢？\n\n他画了第二版，比例尺 1:10,000。海岸线长度 340 公里。

还是有人不满意。"岩石的轮廓呢？\n\n他画了第三版，比例尺 1:1,000。海岸线长度 1,180 公里。

制图师终于明白了：他画的不是海岸线，而是在画一个问题——你越精确地观察，边界就越长。完美精确的地图与领土一样大，因此毫无用处。

他把笔放下，在地图底部写了一行字："此海岸线的长度取决于你选择的测量单位。但无论如何，它都比你能走完的要长。\n\n他交出了地图。这一次，没有人不满意——因为没有人再问"有多长"这个问题。`,
          concept: `地图-领土关系（Map–Territory Relation）。源自 Korzybski 的著名断言“地图不等于领土”。在认知层面：我们对自己的评价、对他人行为的归因、对未来的预测——全部是地图，不是领土。完美的自我认知是不存在的，也是无用的。一张“足够好”的地图比一张“精确但不可用”的地图更有价值。`,
          domain: "认知哲学 / 语义学",
          generatedAt: new Date(),
        },
        {
          id: `fable-${Date.now()}`,
          title: "天平与河流",
          story: `一个人站在河边，手里拿着一架天平。

"我要测量这条河，"他说。

他把天平的一端浸入水中，另一端放上砝码。天平倾斜，他记下数字。然后他走到下游十步，又测量了一次。数字不同。

"这条河在变，"他得出结论，"它不稳定，不可靠。\n\n一位老妇人经过，看到了他的困惑。

"你用天平测量河流，"她说，"但你有没有想过——也许不是河在变，而是你的工具只能测量静止的东西？\n\n她弯下腰，把一片树叶放在水面上。树叶顺流而下，不偏不倚，不加速也不减速。

"你看，"她说，"河流不是不稳定的——它是一贯的。它一直在流动。是你坚持用天平的思维来理解它。\n\n那人放下天平，看了很久。

他第一次注意到河流的声音。`,
          concept: `工具决定认知。当我们用“意志力”框架理解拖延时，我们只能看到意志力的失败。当我们用“信息结构”框架理解同一行为时，我们看到了合理延迟。换工具，不是换意志。`,
          domain: "认知心理学 / 思维框架",
          generatedAt: new Date(),
        },
      ];
      const pick = fables[Math.floor(Math.random() * fables.length)]!;
      FABLE_STORIES.push(pick);
      // 自动选中新生成的
      selectedIndex = FABLE_STORIES.length - 1;

      renderFable(container);
    }, 900);
  });
}

function bindBack(container: HTMLElement): void {
  container.querySelector(".top-bar__back")?.addEventListener("click", () => {
    router.back();
  });
}

function formatDate(d: Date): string {
  return d.toLocaleDateString("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit" });
}

function truncate(text: string, max: number): string {
  return text.length > max ? text.slice(0, max) + "…" : text;
}

function esc(text: string): string {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}
