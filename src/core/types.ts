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
  id: string;
  text: string;
  done: boolean;
  sourceNoteId: string;
  createdAt: Date;
  completedAt: Date | null;
}

/** 1-3: Trace — 跨日事实回溯 */
export interface Trace {
  id: string;
  date: string;
  fact: string;
  sourceNoteRefs: string[];
  spanDays: number;
}

/** 模块数据状态 */
export type ModuleStatus = "ready" | "processing" | "stale" | "error" | "empty";

export interface ModuleStatusMap {
  [moduleId: string]: ModuleStatus;
}

/** 1-2: 认知提升文章 (手动触发) */
export interface CognitionArticle {
  id: string;
  title: string;
  content: string;
  generatedAt: Date;
  sourceNoteIds: string[];
}

/** 3-1: 寓言故事 (独立模块) */
export interface FableStory {
  id: string;
  title: string;
  story: string;
  concept: string;
  domain: string;
  generatedAt: Date;
}

// ---- 模块元数据 ----
export interface ModuleMeta {
  id: string;
  title: string;
  type: "cognitive" | "render" | "standalone";
  trigger: "auto" | "manual" | "scheduled";
  description: string;
}
