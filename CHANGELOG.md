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
