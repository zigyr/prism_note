/* ============================================
   Prism Type System
   三层数据边界：一级文本 → 二级文本 → 模块输出
   ============================================ */

// ---- 一级文本 ----
export interface RawNote {
  id: string;
  text: string;          // 纯文本，非 Markdown
  createdAt: Date;
}

// ---- 二级文本 ----
export interface StructuredData {
  sourceNoteId: string;
  processedAt: Date;
  version: number;

  /** 1-1: 逻辑分析 + 写作指导 */
  logicWriting: LogicWritingOutput;

  /** 2-2: 时间线 */
  timeline: TimelineOutput;

  /** 2-1: Todo */
  todos: TodoOutput;
}

// ---- 各模块输出 ----

/** 1-1: 逻辑分析 + 写作指导 */
export interface LogicWritingOutput {
  logicAnalysis: {
    coreClaims: string[];
    hiddenAssumptions: string[];
    reasoningQuality: string;
    biasesDetected: string[];
  };
  writingAnalysis: {
    styleNotes: string;
    crossDayTrend: string;
  };
}

/** 2-2: 时间线 */
export interface TimelineOutput {
  items: TimelineEntry[];
}

export interface TimelineEntry {
  time: string;
  event: string;
}

/** 2-1: Todo */
export interface TodoOutput {
  items: TodoEntry[];
}

export interface TodoEntry {
  text: string;
  done: boolean;
}

/** 1-3: 事实回望 */
export interface FactEcho {
  date: string;
  fact: string;
  sourceNoteRef: string;
}

/** 1-2: 认知提升文章 (手动触发) */
export interface CognitionArticle {
  title: string;
  content: string;
  generatedAt: Date;
}

/** 3-1: 寓言故事 (独立模块) */
export interface FableStory {
  title: string;
  story: string;
  concept: string;
  domain: string;
}

// ---- 模块元数据 ----
export interface ModuleMeta {
  id: string;
  title: string;
  type: "cognitive" | "render" | "standalone";
  trigger: "auto" | "manual";
  description: string;
}
