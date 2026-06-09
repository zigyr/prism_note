# Prism — 数据架构设计书

冷静、精密、暗夜中的棱镜。将琐碎笔记折射为结构化认知资产。

本文档定义 Prism 的完整数据模型、分类体系、流转链路及存储策略。是 `PLAN.md` 数据层的展开实现规范。

---

## 一、数据分类体系

### 1.1 三层数据边界（核心架构）

```
┌─────────────────────────────────────────────┐
│  一级文本 · RawNote                          │
│  - 原始纯文本笔记，不可变                      │
│  - 可编辑: 否   可消费: 否（仅 Orchestrator）  │
│  - 存储: raw_notes 表                        │
└──────────────────┬──────────────────────────┘
                   │ Orchestrator 消费
                   ▼
┌─────────────────────────────────────────────┐
│  二级文本 · StructuredData                    │
│  - AI 产出的结构化数据，用户可修正               │
│  - 可编辑: 是   可消费: 是（模块核心数据源）     │
│  - 存储: 每个模块独立表，禁止 JSON blob         │
└──────┬──────────────────┬───────────────────┘
       │                  │
       ▼                  ▼
┌─────────────┐   ┌─────────────────────────────┐
│  渲染型模块   │   │  认知型模块                   │
│  无 AI 调用   │   │  以认知画像为输入，调用 AI     │
│  纯展示+操作  │   │  每次独立分析                 │
│              │   │                             │
│  2-1 Todo    │   │  1-1 逻辑分析 · 写作指导       │
│  2-2 时间线   │   │  1-2 认知提升文章（手动触发）   │
│              │   │  1-3 事实回望（每日午夜自动）    │
└──────┬───────┘   └──────────┬──────────────────┘
       │                      │
       └──────────┬───────────┘
                  ▼
┌─────────────────────────────────────────────┐
│  模块输出记录 · ModuleOutputRecord             │
│  - 各模块独立的历史分析结果，仅可回溯翻阅          │
│  - 可编辑: 否   可消费: 否（不可作为数据源）       │
│  - 存储: 每模块独立表，带时间戳和版本号             │
└─────────────────────────────────────────────┘
```

### 1.2 模块按数据依赖分类

| 编号 | 模块 | 数据依赖类型 | 触发 | 输入源 | 产出 |
|---|---|---|---|---|---|
| **1-1** | 逻辑分析 · 写作指导 | 认知型 | 自动 | 二级文本（认知画像） | 分析报告 |
| **1-2** | 认知提升文章 | 认知型 | 手动 | 二级文本（认知画像） | 长篇文章 |
| **1-3** | 事实回望 | 认知型 | 定时（午夜） | 二级文本 + 历史笔记 | 逐日回望条目 |
| **2-1** | 待办事项 | 渲染型 | 自动 | 二级文本（时间线） | 可操作 Todo 列表 |
| **2-2** | 时间线 | 渲染型 | 自动 | 二级文本（时间线） | 事件时间线视图 |
| **3-1** | 寓言故事 | 独立型 | 手动 | 无（独立模块） | 寓言内容 |

### 1.3 各模块输出数据结构定义

```typescript
// ==========================================
// 一级文本
// ==========================================
interface RawNote {
  id: string;              // "note-YYYYMMDD-NNN"
  text: string;            // 纯文本，非 Markdown
  createdAt: Date;         // 创建时间戳
  revisionNotes: RevisionNote[];  // 修订注释（append-only）
}

interface RevisionNote {
  appendedAt: Date;
  text: string;            // 修订说明
  // 注意：Orchestrator 不消费此字段，仅 UI 展示
}

// ==========================================
// 二级文本 — Orchestrator 产出
// ==========================================
interface StructuredData {
  sourceNoteId: string;    // FK → raw_notes.id
  processedAt: Date;       // Orchestrator 处理时间
  version: number;         // 修正计数器，每次用户编辑 +1

  // 以下按模块独立存储，非 JSON blob
  logicWriting: LogicWritingOutput;
  timeline: TimelineOutput;
  todos: TodoOutput;
}

// ------ 1-1 产出 ------
interface LogicWritingOutput {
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

// ------ 2-2 产出 ------
interface TimelineOutput {
  items: TimelineEntry[];
}

interface TimelineEntry {
  time: string;            // "HH:mm"
  event: string;
}

// ------ 2-1 产出 ------
interface TodoOutput {
  items: TodoEntry[];
}

interface TodoEntry {
  id: string;              // UUID，跨日追踪必需
  text: string;
  done: boolean;
  sourceNoteId: string;    // 首次出现的 note
  createdAt: Date;
  completedAt: Date | null;
}

// ==========================================
// 模块输出记录（三级数据）
// ==========================================

// ------ 1-3 产出 ------
interface FactEcho {
  id: string;
  date: string;            // 生成日期 "YYYY-MM-DD"
  fact: string;            // 跨日事实关联文本
  sourceNoteRefs: string[]; // 关联的历史笔记 ID 列表
  spanDays: number;        // 回溯跨度（天数）
}

// ------ 1-2 产出 ------
interface CognitionArticle {
  id: string;
  title: string;
  content: string;
  generatedAt: Date;
  sourceNoteIds: string[];  // 引用的笔记 ID
}

// ------ 3-1 产出 ------
interface FableStory {
  id: string;
  title: string;
  story: string;
  concept: string;
  domain: string;
  generatedAt: Date;
}

// ==========================================
// 元数据
// ==========================================
interface ModuleMeta {
  id: string;
  title: string;
  type: "cognitive" | "render" | "standalone";
  trigger: "auto" | "manual" | "scheduled";
  description: string;
}
```

---

## 二、数据流转链路

### 2.1 完整管道（端到端）

```
用户输入笔记（纯文本）
    │
    ▼
┌─────────────────────────────────────────┐
│  STEP 0: RawNote 持久化                   │
│  写入 raw_notes 表，id = note-YYYYMMDD-NNN│
│  状态: 已保存，未分析                        │
└──────────────────┬──────────────────────┘
                   │ 触发 Orchestrator
                   ▼
┌─────────────────────────────────────────┐
│  STEP 1: Orchestrator（单次 API 调用）     │
│  - 语义拆解 → 识别事实 / 决策 / 情绪          │
│  - 分类分发 → 时间线 / Todo / 认知画像        │
│  - 产出: 结构化 JSON（按模块拆分）            │
│  失败策略: 3 次重试，间隔 2s/4s/8s          │
└──────┬──────────────┬───────────────────┘
       │              │
       ▼              ▼
┌─────────────┐ ┌─────────────────────────┐
│ STEP 2a:    │ │ STEP 2b:                │
│ 即时管道     │ │ 延迟管道                 │
│             │ │                         │
│ → timeline  │ │ → logicWriting          │
│   表        │ │   .logicAnalysis        │
│             │ │   表                    │
│ → todos     │ │                         │
│   表        │ │ → logicWriting          │
│             │ │   .writingAnalysis      │
│ 笔记提交后   │ │   表                    │
│ 立即执行     │ │                         │
│             │ │ 笔记提交后 2-4 小时        │
└──────┬──────┘ │ （利用用户离开窗口）        │
       │        └──────────┬──────────────┘
       │                   │
       └─────────┬─────────┘
                 │ 写入完成后
                 ▼
┌─────────────────────────────────────────┐
│  STEP 3: 模块输出生成                      │
│                                         │
│  ┌─ 2-1 Todo 视图 ← todos 表（渲染型）    │
│  ┌─ 2-2 时间线视图 ← timeline 表（渲染型） │
│  ┌─ 1-1 逻辑写作 ← logicWriting 表 + AI  │
│  └─ 1-3 事实回望 ← 跨日查询 + AI（午夜）   │
│                                         │
│  渲染型: 直接消费二级文本，无 AI             │
│  认知型: 以二级文本为 input，调用 AI 后写入  │
│          模块输出表                        │
└─────────────────────────────────────────┘
```

### 2.2 管道分解（避免单点故障）

当前 PLAN.md 的 Orchestrator 为单次调用。建议拆分为独立管道：

```
笔记提交
    │
    ├── Pipeline A: 时间线提取 ──────→ timeline 表
    │   失败: 独立重试，不阻塞 B/C
    │
    ├── Pipeline B: Todo 提取 ──────→ todos 表
    │   失败: 独立重试，不阻塞 A/C
    │
    └── Pipeline C: 认知画像 ────────→ logicWriting 表
        失败: 独立重试，不阻塞 A/B
        可延迟执行（笔记提交后 2-4h）
```

每条管道独立成败、独立重试。管道 A 失败不阻塞管道 B 和 C。用户在时间线可用时就能看到部分结果，而非全有或全无。

### 2.3 当前实现 vs 目标架构

```
当前（mock 阶段）:
  mock.ts ──────→ state.ts (selectedDate) ──→ views
  [硬编码静态数据]   [内存变量]              [同步读取]

目标（SQLite 阶段）:
  raw_notes 表 → Orchestrator → 二级文本表 → DataAccess 层 → state.ts → views
  [SQLite]      [API 调用]      [SQLite]     [Repository]   [响应式]   [订阅]
```

### 2.4 视图 → 数据源映射

| 视图 | 数据源（目标） | 数据源（当前 mock） | 读写 |
|---|---|---|---|
| Landing | module_meta 表 | MODULE_META 常量 | 只读 |
| 1-1 逻辑写作 | logic_writing 表 + 模块输出表 | STRUCTURED_DATA_BY_DATE | 可修正二级文本 |
| 1-2 认知文章 | cognition_article 表 | null | 手动触发生成 |
| 1-3 事实回望 | fact_echo 表 | FACT_ECHOES 数组 | 只读，逐日累积 |
| 2-1 Todo | todo_items 表 | STRUCTURED_DATA_BY_DATE | 可增删改 |
| 2-2 时间线 | timeline_entries 表 | STRUCTURED_DATA_BY_DATE | 只读 |
| 3-1 寓言 | fable_stories 表 | null | 手动触发生成 |

---

## 三、修正传播模型

### 3.1 问题定义

用户修正二级文本后，基于旧数据生成的下游模块输出已过时。三种传播策略：

| 策略 | 行为 | 成本 | 一致性 |
|---|---|---|---|
| 全量级联 | 自动重建全部下游 | Token 爆炸 | 最高 |
| 仅影响未来 | 旧输出不变，新分析用新数据 | 零成本 | 低（数据矛盾） |
| 脏标记 + 按需重建 | 标记过期，用户手动触发 | 用户控制 | 可控 |

### 3.2 采用方案：脏标记 + 按需重建

```
用户修正 logicWriting 中的 coreClaims
    │
    ▼
1. 更新 logic_writing 表，version += 1
2. 查询依赖此字段的模块输出:
   - 1-1 模块输出记录 → 标记为 stale = true
   - 1-2 认知文章 → 标记为 stale = true
3. UI 渲染:
   - 模块列表页: 对应条目右侧显示 "已过时" 标记（黄点）
   - 模块内: 顶部显示 "基于旧数据处理，已过时 [重新生成]" 提示条
4. 用户点击 [重新生成]:
   - 调用 AI 管道
   - 写入新模块输出记录，stale = false
5. 旧模块输出: 保留（不删除），存入 output_archive 表
```

### 3.3 修正传播影响矩阵

| 被修正的字段 | 影响哪些模块输出 |
|---|---|
| logicWriting.logicAnalysis | 1-1 模块输出, 1-2 认知文章 |
| logicWriting.writingAnalysis | 1-1 模块输出, 1-2 认知文章 |
| timeline.items | 无下游影响（渲染型不生成输出记录） |
| todos.items | 无下游影响（渲染型，用户直接操作） |

---

## 四、存储设计

### 4.1 SQLite 表结构

```sql
-- ==========================================
-- 一级文本
-- ==========================================
CREATE TABLE raw_notes (
    id              TEXT PRIMARY KEY,          -- "note-YYYYMMDD-NNN"
    text            TEXT NOT NULL,             -- 纯文本笔记
    created_at      TEXT NOT NULL DEFAULT (datetime('now')),
    word_count      INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE revision_notes (
    id              TEXT PRIMARY KEY,
    raw_note_id     TEXT NOT NULL REFERENCES raw_notes(id),
    text            TEXT NOT NULL,
    appended_at     TEXT NOT NULL DEFAULT (datetime('now'))
);

-- ==========================================
-- 二级文本 — 每模块独立表
-- 公共字段: source_note_id, created_at, module_id, version
-- ==========================================

-- 时间线条目（模块 2-2）
CREATE TABLE timeline_entries (
    id              TEXT PRIMARY KEY,
    source_note_id  TEXT NOT NULL REFERENCES raw_notes(id),
    created_at      TEXT NOT NULL DEFAULT (datetime('now')),
    module_id       TEXT NOT NULL DEFAULT '2-2',
    version         INTEGER NOT NULL DEFAULT 1,
    time            TEXT NOT NULL,             -- "HH:mm"
    event           TEXT NOT NULL,
    sort_order      INTEGER NOT NULL
);

-- Todo 条目（模块 2-1）
CREATE TABLE todo_items (
    id              TEXT PRIMARY KEY,
    source_note_id  TEXT NOT NULL REFERENCES raw_notes(id),
    created_at      TEXT NOT NULL DEFAULT (datetime('now')),
    module_id       TEXT NOT NULL DEFAULT '2-1',
    version         INTEGER NOT NULL DEFAULT 1,
    text            TEXT NOT NULL,
    done            INTEGER NOT NULL DEFAULT 0,
    completed_at    TEXT,
    is_user_added   INTEGER NOT NULL DEFAULT 0  -- 用户手动添加的 todo
);

-- 逻辑分析输出（模块 1-1）— 结构化子表，非 JSON
CREATE TABLE logic_core_claims (
    id              TEXT PRIMARY KEY,
    source_note_id  TEXT NOT NULL REFERENCES raw_notes(id),
    created_at      TEXT NOT NULL DEFAULT (datetime('now')),
    module_id       TEXT NOT NULL DEFAULT '1-1',
    version         INTEGER NOT NULL DEFAULT 1,
    claim           TEXT NOT NULL,
    sort_order      INTEGER NOT NULL
);

CREATE TABLE logic_hidden_assumptions (
    id              TEXT PRIMARY KEY,
    source_note_id  TEXT NOT NULL REFERENCES raw_notes(id),
    created_at      TEXT NOT NULL DEFAULT (datetime('now')),
    module_id       TEXT NOT NULL DEFAULT '1-1',
    version         INTEGER NOT NULL DEFAULT 1,
    assumption      TEXT NOT NULL,
    sort_order      INTEGER NOT NULL
);

CREATE TABLE logic_bias_detected (
    id              TEXT PRIMARY KEY,
    source_note_id  TEXT NOT NULL REFERENCES raw_notes(id),
    created_at      TEXT NOT NULL DEFAULT (datetime('now')),
    module_id       TEXT NOT NULL DEFAULT '1-1',
    version         INTEGER NOT NULL DEFAULT 1,
    bias            TEXT NOT NULL,
    sort_order      INTEGER NOT NULL
);

CREATE TABLE logic_reasoning_quality (
    id              TEXT PRIMARY KEY,
    source_note_id  TEXT NOT NULL REFERENCES raw_notes(id),
    created_at      TEXT NOT NULL DEFAULT (datetime('now')),
    module_id       TEXT NOT NULL DEFAULT '1-1',
    version         INTEGER NOT NULL DEFAULT 1,
    assessment      TEXT NOT NULL
);

CREATE TABLE writing_analysis (
    id              TEXT PRIMARY KEY,
    source_note_id  TEXT NOT NULL REFERENCES raw_notes(id),
    created_at      TEXT NOT NULL DEFAULT (datetime('now')),
    module_id       TEXT NOT NULL DEFAULT '1-1',
    version         INTEGER NOT NULL DEFAULT 1,
    style_notes     TEXT NOT NULL,
    cross_day_trend TEXT NOT NULL
);

-- ==========================================
-- 模块输出记录（三级数据）
-- ==========================================

CREATE TABLE fact_echoes (
    id              TEXT PRIMARY KEY,
    generated_at    TEXT NOT NULL DEFAULT (datetime('now')),
    date            TEXT NOT NULL,             -- 所属日期 "YYYY-MM-DD"
    fact            TEXT NOT NULL,
    source_note_refs TEXT NOT NULL,            -- JSON array of note IDs
    span_days       INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE cognition_articles (
    id              TEXT PRIMARY KEY,
    generated_at    TEXT NOT NULL DEFAULT (datetime('now')),
    title           TEXT NOT NULL,
    content         TEXT NOT NULL,
    source_note_ids TEXT NOT NULL,             -- JSON array
    is_stale        INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE fable_stories (
    id              TEXT PRIMARY KEY,
    generated_at    TEXT NOT NULL DEFAULT (datetime('now')),
    title           TEXT NOT NULL,
    story           TEXT NOT NULL,
    concept         TEXT NOT NULL,
    domain          TEXT NOT NULL
);

-- ==========================================
-- 修正追踪
-- ==========================================
CREATE TABLE field_dependency_map (
    table_name      TEXT NOT NULL,
    field_name      TEXT NOT NULL,
    dependent_output_table TEXT NOT NULL,
    PRIMARY KEY (table_name, field_name, dependent_output_table)
);

CREATE TABLE stale_outputs (
    output_table    TEXT NOT NULL,
    output_id       TEXT NOT NULL,
    stale_since     TEXT NOT NULL DEFAULT (datetime('now')),
    PRIMARY KEY (output_table, output_id)
);

-- ==========================================
-- 全文搜索
-- ==========================================
CREATE VIRTUAL TABLE raw_notes_fts USING fts5(
    text,
    content=raw_notes,
    content_rowid=rowid
);
```

### 4.2 存储原则

1. **独立表，非 JSON blob** — 每个模块的输出拆分为独立的规范化表
2. **公共字段统一** — 所有二级文本表共享 `(source_note_id, created_at, module_id, version)`
3. **版本追踪** — 每次用户修正 `version += 1`，旧版本不删除（保留在 `_archive` 表）
4. **不可变记录** — 模块输出记录写入后即不可改，修正后生成新记录，旧记录归档

---

## 五、时间策略

### 5.1 管道执行时机

| 管道 | 触发时机 | 延迟原因 |
|---|---|---|
| 时间线提取 | 笔记提交后立即 | 结构化简单，低延迟 |
| Todo 提取 | 笔记提交后立即 | 行动项提取不依赖时间距离 |
| 认知分析 | 笔记提交后 2-4 小时 | 情绪沉淀后偏差检测更准确 |
| 写作分析 | 笔记提交后 2-4 小时 | 与认知分析同批执行 |
| 事实回望 | 每日 00:00 自动 | 跨日关联需要至少 1 天数据 |
| 跨日趋势 | 笔记数 ≥ 7 时才触发 | 样本不足时趋势无意义 |

### 5.2 最低数据阈值

| 分析类型 | 最低数据要求 | 未满足时行为 |
|---|---|---|
| 单日认知分析 | 1 条笔记 | 正常执行 |
| 写作跨日趋势 | 3 条笔记 | 显示 "数据不足，至少需要 3 天" |
| 事实回望 | 3 条笔记，且最小跨度 2 天 | 显示 "累积中…" |
| 认知提升文章 | 7 条笔记 | "数据不足" + 手动触发按钮灰显 |

---

## 六、API 降级行为

### 6.1 状态定义

每个模块在 Landing 页的状态圆点语义：

| 颜色 | 含义 | 触发条件 |
|---|---|---|
| 绿 | 数据就绪 | 模块有最新数据，无过期标记 |
| 灰 | 处理中 | 管道执行中 |
| 黄 | 部分就绪 / 已过时 | 时间线可用但认知分析未完成；或用户修正后未重建 |
| 红 | 处理失败 | 管道失败且重试耗尽 |

### 6.2 失败处理策略

```
API 调用失败
    │
    ├── 第 1 次: 2s 后重试
    ├── 第 2 次: 4s 后重试
    ├── 第 3 次: 8s 后重试
    │
    └── 全部失败:
        ├── 写入 error_log 表
        ├── 模块状态 → 红
        ├── 用户进入模块内 → 显示 "分析失败 [重试]"
        └── 不弹窗，不打断其他模块的正常展示
```

### 6.3 降级优先级

当网络不稳定或 API 配额不足时，按优先级执行：

1. **P0**: 时间线提取（渲染型基础数据）
2. **P1**: Todo 提取（用户直接操作）
3. **P2**: 认知分析（延迟执行不影响基本使用）
4. **P3**: 跨日趋势（可延后到次日午夜批处理）

---

## 七、数据访问层架构

### 7.1 Repository 模式

```typescript
// 每个数据实体对应一个 Repository
// 视图不直接访问 SQLite，通过 Repository 获取

interface Repository<T, ID> {
  getById(id: ID): Promise<T | null>;
  getByNoteId(noteId: string): Promise<T[]>;
  getByDateRange(start: string, end: string): Promise<T[]>;
  create(data: Omit<T, "id">): Promise<T>;
  update(id: ID, data: Partial<T>): Promise<T>;
  delete(id: ID): Promise<void>;
}

// 具体实现示例
class TodoRepository implements Repository<TodoEntry, string> {
  // SQLite 查询封装
}
```

### 7.2 状态管理层改造

当前 `state.ts` 为全局变量 + 订阅模式。目标改造为：

```typescript
// 响应式状态管理，每个模块订阅其依赖的数据源
// 日期切换 → 触发 Repository 查询 → 推送更新到订阅视图

class DataStore {
  private selectedDate: string;
  private cache: Map<string, StructuredData>;
  private subscribers: Map<string, Set<() => void>>;

  async setDate(date: string): Promise<void> {
    this.selectedDate = date;
    await this.prefetchDate(date);       // 异步加载
    this.notify(date);
  }

  // 按模块订阅，而非全局刷新
  subscribe(moduleId: string, callback: () => void): void { ... }
}
```

---

## 八、数据导出与迁移

### 8.1 导出格式

| 格式 | 用途 | 优先级 |
|---|---|---|
| JSON | 完整数据导出，可重新导入 | v1 |
| Markdown | 纯文本归档，人可读 | v2 |
| SQLite dump | 原始数据库备份 | v1 |

### 8.2 导出结构

```json
{
  "version": "1.0",
  "exported_at": "2026-06-09T...",
  "raw_notes": [...],
  "timeline_entries": [...],
  "todo_items": [...],
  "logic_analysis": {
    "core_claims": [...],
    "hidden_assumptions": [...],
    "biases_detected": [...],
    "reasoning_quality": [...]
  },
  "writing_analysis": [...],
  "fact_echoes": [...],
  "cognition_articles": [...],
  "fable_stories": [...]
}
```

---

## 九、冷启动与空状态语义

### 9.1 空状态分类

| 语义 | 含义 | UI 文案 | 触发条件 |
|---|---|---|---|
| `empty-source` | 无笔记 | "还没有笔记，写第一条开始分析" | raw_notes 表空 |
| `processing` | 管道进行中 | 灰态骨架 + 进度指示器 | API 调用未返回 |
| `insufficient-data` | 样本不足 | 见 5.2 阈值表 | 笔记数未达到最低要求 |
| `stale` | 数据过时 | "数据已过时 [重新生成]" | 用户修正了源数据 |
| `error` | 处理失败 | "分析失败 [重试]" | API 调用失败且重试耗尽 |

### 9.2 新用户首次体验

```
Day 0: 安装 App → Landing 空状态
Day 1: 写第 1 条笔记 → timeline + todo 立即可用, 认知分析标记为 "处理中"
       2-4h 后: 认知分析就绪，状态变绿
Day 3: Fact Echo 第一条回望生成
Day 7: 跨日写作趋势首次可用
```

---

## 十、当前实现 → 目标架构迁移路径

### Phase 1: 数据访问层（当前 → SQLite 读取）
- 创建 `src/data/repository/` 目录
- 实现 Repository 接口和 SQLite 封装
- 视图改为通过 Repository 获取数据
- mock.ts 保留为离线开发 fallback

### Phase 2: API Pipeline
- 实现管道编排器（独立管道，各自重试）
- 接入 DeepSeek API
- 实现管道执行时机调度（即时 / 延迟）

### Phase 3: 修正传播
- 实现 field_dependency_map
- 实现脏标记机制
- 实现 UI 过期提示 + 按需重建

### Phase 4: 高级特性
- 全文搜索（FTS5）
- 向量检索（Transformers.js）
- 跨日趋势分析（≥ 7 天数据）
- 数据导出（JSON / Markdown / SQLite dump）
