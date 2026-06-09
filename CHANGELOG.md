# Changelog — Prism 决策时间线

## 2025-06-07

- 项目命名：Prism（原代号 寒星）
- 确立品牌人格：冷静 · 精密 · 克制
- 确立反参照：无社交、无游戏化、无 AI 拟人化、无 SaaS 奶油色
- 确立交付路径：Web 前端 → Capacitor → APK + 静态部署
- 确立数据主权：SQLite 本地，API Key 不出手机
- 确立 AI Pipeline：Orchestrator 单次调用 + Router/Expert Agents 模式
- 确立色彩策略：Restrained — 深色底，单一强调色
- 确立可访问性：深色唯一，≥18px，≥4.5:1 对比度
- 产出 PRODUCT.md、Design Brief

## 2026-06-08

- 确立三层数据边界：一级文本（只读）→ 二级文本（可修正）→ 模块输出记录（只回溯）
- 一级文本：纯文本格式（非 Markdown）
- 二级文本存储：独立表结构，禁止 JSON blob
- 模块定型：6 模块（1-1/1-2/1-3/2-1/2-2/3-1）
- "抱一抱" → 事实回望（AI 不做情绪按摩）
- UI 交互：Hash SPA 路由 + 目录列表主页 + 模块独立页 + 日期下拉选择器
- 技术栈：JS → TypeScript strict，serve → Vite
- 建立三层验证工作流：浏览器 → ADB 真机 → APK 构建
- 搭建正式骨架（Vite + TS + 6 模块视图 + 多日 Mock 数据）
- 产出 PLAN.md

---

详情见 [PLAN.md](PLAN.md)

## 2026-06-09

### 设计决策

- **强调色确认**：冷蓝 `#6cb8c0` → 浅紫 `#b39ddb`
- **笔记输入方式**：粘贴外部 + 内部编辑，一级文本从不可变调整为可调正
- **1-3 正式命名**：Trace（事实回望 → Trace，语义：回溯时间印迹，纯事实关联）
- **LAN 访问**：无需密码验证
- **导出格式**：PDF
- **搜索方案**：SQLite FTS5 + 结构化查询
- **修正传播**：脏标记 + 按需重建（用户手动触发重新生成）
- **管道分解**：Orchestrator 单次调用 → 三条独立管道（时间线/Todo 即时，认知分析延迟 2-4h）
- 产出 DATA_ARCHITECTURE.md（完整数据模型、SQLite 表结构、Repository 模式、管道策略、空状态语义）

### 实施

- **UI 重构**：全站强调色切换为浅紫 `#b39ddb`，替换全部 CSS 变量
- **1-3 重命名**：`fact-echo.ts` → `trace.ts`，更新路由、类型、Mock 数据、图标
- **模块状态指示**：Landing 页新增四色状态圆点（绿/灰/黄/红），含 pulse 呼吸动画
- **1-2 认知提升文章**：独立存储 `COGNITION_ARTICLES[]`，预置 1 篇示例文章，支持点击生成新文章（800ms 模拟延迟）
- **3-1 寓言故事**：独立存储 `FABLE_STORIES[]`，预置 1 则寓言（钟表匠与沙漏），支持点击生成（随机 2 选 1）
- **类型完善**：`TodoEntry` 补全跨日追踪字段，`CognitionArticle`/`FableStory` 补全 id 和时间戳，`ModuleMeta.trigger` 增加 `scheduled`
- **状态管理**：1-2/3-1 模块状态动态检测集合长度，生成后自动变绿

### 待决

- 一级文本编辑后的重处理策略（自动 vs 手动触发）
- 跨日期追踪窗口（7/30/全部）
- Capacitor SQLite 插件选型
- PDF 导出样式（暗色 App vs 白底导出）

