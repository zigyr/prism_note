/* ============================================
   Module Icons — minimal geometric SVG
   单色、无填充、stroke-only，符合"克制"品牌
   ============================================ */

type IconName = "1-1" | "1-2" | "1-3" | "2-1" | "2-2" | "3-1";

const icons: Record<IconName, string> = {
  /** 1-1 逻辑分析+写作 — 棱镜折射 / 分叉 */
  "1-1": `<svg viewBox="0 0 24 24">
    <polyline points="12 3 3 21" />
    <polyline points="12 3 21 21" />
    <line x1="12" y1="13" x2="12" y2="21" />
  </svg>`,

  /** 1-2 认知文章 — 页面 + 折角 */
  "1-2": `<svg viewBox="0 0 24 24">
    <path d="M6 3h9l6 6v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
    <polyline points="15 3 15 9 21 9" />
    <line x1="8" y1="14" x2="16" y2="14" />
    <line x1="8" y1="17" x2="13" y2="17" />
  </svg>`,

  /** 1-3 Trace — 回溯踪迹 / 时间涟漪 */
  "1-3": `<svg viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="3" />
    <circle cx="12" cy="12" r="7" opacity="0.5" />
    <circle cx="12" cy="12" r="11" opacity="0.25" />
  </svg>`,

  /** 2-1 Todo — 复选框 + 对勾 */
  "2-1": `<svg viewBox="0 0 24 24">
    <rect x="4" y="4" width="16" height="16" rx="2" />
    <polyline points="8 12 11 15 17 9" />
  </svg>`,

  /** 2-2 时间线 — 竖线 + 节点 */
  "2-2": `<svg viewBox="0 0 24 24">
    <line x1="12" y1="4" x2="12" y2="20" />
    <circle cx="12" cy="8" r="2" />
    <circle cx="12" cy="16" r="2" />
  </svg>`,

  /** 3-1 寓言故事 — 展开的书页 */
  "3-1": `<svg viewBox="0 0 24 24">
    <path d="M2 6h8l2 2 2-2h8v14H12l-2-2-2 2H2z" />
    <line x1="8" y1="10" x2="16" y2="10" />
    <line x1="8" y1="13" x2="14" y2="13" />
  </svg>`,
};

export function getModuleIcon(id: IconName): string {
  return icons[id];
}

export const MODULE_ICON_IDS: IconName[] = [
  "1-1",
  "1-3",
  "2-2",
  "2-1",
  "1-2",
  "3-1",
];
