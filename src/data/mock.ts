/* ============================================
   Mock Data — 多日模拟数据
   场景：用户今天未写笔记，可回溯前几日分析结果
   ============================================ */

import type {
  StructuredData,
  LogicWritingOutput,
  TimelineOutput,
  TodoOutput,
  FactEcho,
  CognitionArticle,
  FableStory,
  ModuleMeta,
} from "../core/types";

// ---- 模块元数据 ----
export const MODULE_META: Record<string, ModuleMeta> = {
  "1-1": {
    id: "1-1",
    title: "逻辑分析 · 写作指导",
    type: "cognitive",
    trigger: "auto",
    description: "对笔记进行认知反思与写作风格分析",
  },
  "1-2": {
    id: "1-2",
    title: "认知提升文章",
    type: "cognitive",
    trigger: "manual",
    description: "基于认知画像生成长篇分析文章，需手动触发",
  },
  "1-3": {
    id: "1-3",
    title: "事实回望",
    type: "cognitive",
    trigger: "auto",
    description: "每日午夜自动生成，跨日事实对照，逐日累积",
  },
  "2-1": {
    id: "2-1",
    title: "待办事项",
    type: "render",
    trigger: "auto",
    description: "从笔记中提取行动项，跨日追踪",
  },
  "2-2": {
    id: "2-2",
    title: "时间线",
    type: "render",
    trigger: "auto",
    description: "按时间顺序还原当日事件链",
  },
  "3-1": {
    id: "3-1",
    title: "寓言故事",
    type: "standalone",
    trigger: "manual",
    description: "从特定领域挑选概念，以寓言形式表达",
  },
};

// ============================================================
// 多日结构化数据
// ============================================================

/** 2026-06-08 (今天) — 尚未写笔记，无分析数据 */
const DATA_20260608: StructuredData | null = null;

/** 2026-06-07 (昨天) — 有完整分析 */
const DATA_20260607: StructuredData = {
  sourceNoteId: "note-20260607-001",
  processedAt: new Date("2026-06-07T23:14:00"),
  version: 1,

  logicWriting: {
    logicAnalysis: {
      coreClaims: [
        "今天的工作会议没有解决根本问题，只是在推迟决定",
        "我对自己的拖延感到沮丧，但这可能不是意志力的问题",
      ],
      hiddenAssumptions: [
        "默认「快速决策 = 好决策」，未考虑复杂问题的审慎延迟是合理的",
        "将「未达成结论」等同于「会议失败」——信息同步本身可能已经是进展",
      ],
      reasoningQuality:
        "线性为主，在「拖延 → 意志力」链条上有一次自我反驳（二阶思考），但未继续深化——在「为什么延迟决策也可能合理」这一点上戛然而止。整体推理链条偏短，对自己的质疑不够彻底。",
      biasesDetected: [
        "过度自责倾向 — 将结构性/信息不足导致的延迟归因为个人意志力缺陷",
        "二分思维 — 将会议结果简化为「解决 / 未解决」，忽略了部分进展的可能性",
      ],
    },
    writingAnalysis: {
      styleNotes:
        "句子偏长（平均 45 字/句），有堆砌从句的趋势。中段「但后来我想了想，其实大家都没有足够的数据来做这个决定」是全文最清晰的一句——主语明确、逻辑完整。结尾处连用三个「也许」，削弱了结论的确定性。",
      crossDayTrend:
        "本周句子长度波动较大（对比前 3 天：32 / 38 / 45 字/句），疲劳度可能是影响因素。主动语态占比本周持续下降。",
    },
  },

  timeline: {
    items: [
      { time: "09:15", event: "到达公司，查看邮件 — 项目延期通知" },
      { time: "10:00", event: "项目复盘会议（90 分钟）— 未达成明确结论" },
      { time: "12:30", event: "独自午餐，刷手机回避复盘带来的沮丧感" },
      { time: "14:00", event: "处理积压的审批流程 — 完成了 3 项" },
      { time: "17:30", event: "同事临时拉会讨论下周排期" },
      { time: "20:00", event: "晚饭后写日记，重新审视今天的会议" },
      { time: "22:00", event: "阅读 40 分钟 —《思考，快与慢》第 5 章" },
    ],
  },

  todos: {
    items: [
      { text: "明天早会重新提出数据缺口问题", done: false },
      { text: "回复项目经理的排期邮件，明确风险", done: false },
      { text: "完成审批流程中剩下 2 项", done: false },
    ],
  },
};

/** 2026-06-06 (前天) — 有完整分析 */
const DATA_20260606: StructuredData = {
  sourceNoteId: "note-20260606-001",
  processedAt: new Date("2026-06-06T23:08:00"),
  version: 1,

  logicWriting: {
    logicAnalysis: {
      coreClaims: [
        "周末阅读让我意识到自己的决策模式偏向短期规避",
        "我需要建立一套机制来追踪长期决策的效果",
      ],
      hiddenAssumptions: [
        "默认「意识到问题 = 能解决问题」——忽略了行为改变的难度",
      ],
      reasoningQuality:
        "跳跃式思维，从阅读内容直接跳到了自我诊断，中间缺少「这本书的框架是否适用于我的具体情况」的检验环节。整体偏积极，但反思深度不如昨日。",
      biasesDetected: [
        "新近效应 — 刚读完的书对自我评估产生了不成比例的影响",
      ],
    },
    writingAnalysis: {
      styleNotes:
        "今天句子明显变短（平均 32 字/句），读起来节奏轻快。但段落之间的逻辑衔接较弱，像是几个独立片段的拼接。建议用过渡句连接各段。",
      crossDayTrend: "较前日，句子长度下降 29%，主动语态比例回升至 68%。",
    },
  },

  timeline: {
    items: [
      { time: "08:00", event: "晨跑 5 公里" },
      { time: "09:30", event: "阅读《思考，快与慢》第 3-4 章，做笔记" },
      { time: "12:00", event: "和朋友午餐，讨论了职业规划的话题" },
      { time: "15:00", event: "整理一周的工作笔记，发现几个反复出现的焦虑点" },
      { time: "17:00", event: "去超市采购一周食材" },
      { time: "19:30", event: "看电影《奥本海默》，对「决定带来的连锁反应」感触很深" },
      { time: "22:30", event: "写日记，反思自己的决策模式" },
    ],
  },

  todos: {
    items: [
      { text: "设计一套个人决策追踪表格", done: true },
      { text: "给朋友发职业规划的参考链接", done: false },
      { text: "预约下周的牙科检查", done: true },
    ],
  },
};

// ============================================================
// 按日期索引
// ============================================================
export const STRUCTURED_DATA_BY_DATE: Record<string, StructuredData | null> = {
  "2026-06-08": DATA_20260608,
  "2026-06-07": DATA_20260607,
  "2026-06-06": DATA_20260606,
};

// ============================================================
// 事实回望 — 每日午夜自动生成，逐日累积为列表
// ============================================================
export const FACT_ECHOES: FactEcho[] = [
  {
    date: "2026-06-08",
    fact: "一周前你写道：「担心项目方向不清晰，自己只是在瞎忙」。6 月 7 日的会议笔记显示你已经是唯一提出数据缺口的人——你对方向模糊的敏感度，在 7 天内从焦虑变成了行动。",
    sourceNoteRef: "note-20260531-001",
  },
  {
    date: "2026-06-07",
    fact: "6 月 1 日你写下「感觉自己在重复犯同样的错误」。今天的时间线显示你主动花了 40 分钟阅读认知心理学——你已经在对那个模糊的「错误」进行系统性的溯源。",
    sourceNoteRef: "note-20260601-001",
  },
  {
    date: "2026-06-06",
    fact: "5 月 30 日你提到「很久没有为自己做顿饭了」。今天的日记记录了完整的购物清单和做饭过程——你回应了自己三周前的那个信号。",
    sourceNoteRef: "note-20260530-001",
  },
];

// ---- 1-2 / 3-1 手动触发模块，初始为空 ----
export const MOCK_COGNITION_ARTICLE: CognitionArticle | null = null;
export const MOCK_FABLE: FableStory | null = null;
