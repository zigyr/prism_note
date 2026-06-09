/* ============================================
   App State — 日期选择 + 模块状态
   各模块视图读取此状态决定展示哪天的数据
   ============================================ */

import type { ModuleStatus, ModuleStatusMap } from "./types";
import { MODULE_STATUS, COGNITION_ARTICLES, FABLE_STORIES } from "../data/mock";

/** 可用日期列表（格式 YYYY-MM-DD，按日期倒序） */
export const availableDates: string[] = [
  "2026-06-08",
  "2026-06-07",
  "2026-06-06",
];

/** 当前选中日期 */
let _selectedDate: string = availableDates[0]!;

export function getSelectedDate(): string {
  return _selectedDate;
}

export function setSelectedDate(date: string): void {
  if (availableDates.includes(date)) {
    _selectedDate = date;
  }
}

/** 模块状态（动态检测数据集合是否为空） */
export function getModuleStatus(moduleId: string): ModuleStatus {
  // 1-2: 检查认知文章集合
  if (moduleId === "1-2") {
    return COGNITION_ARTICLES.length > 0 ? "ready" : "empty";
  }
  // 3-1: 检查寓言故事集合
  if (moduleId === "3-1") {
    return FABLE_STORIES.length > 0 ? "ready" : "empty";
  }
  return MODULE_STATUS[moduleId] ?? "empty";
}

export function getModuleStatuses(): ModuleStatusMap {
  return {
    "1-1": getModuleStatus("1-1"),
    "1-2": getModuleStatus("1-2"),
    "1-3": getModuleStatus("1-3"),
    "2-1": getModuleStatus("2-1"),
    "2-2": getModuleStatus("2-2"),
    "3-1": getModuleStatus("3-1"),
  };
}

/** 按日期获取模块状态（日期非今日时，历史数据视为 ready） */
export function getModuleStatusForDate(moduleId: string, date: string): ModuleStatus {
  if (date !== availableDates[0]) {
    // 历史日期：1-2 和 3-1 仍然检查集合
    if (moduleId === "1-2") return COGNITION_ARTICLES.length > 0 ? "ready" : "empty";
    if (moduleId === "3-1") return FABLE_STORIES.length > 0 ? "ready" : "empty";
    return "ready";
  }
  return getModuleStatus(moduleId);
}

/** 订阅者：日期变化时重新渲染 */
type Listener = () => void;
const listeners: Listener[] = [];

export function onDateChange(fn: Listener): void {
  listeners.push(fn);
}

export function notifyDateChange(): void {
  listeners.forEach((fn) => fn());
}
