/* ============================================
   App State — 当前选中日期 + 可用日期列表
   各模块视图读取此状态决定展示哪天的数据
   ============================================ */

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

/** 订阅者：日期变化时重新渲染 */
type Listener = () => void;
const listeners: Listener[] = [];

export function onDateChange(fn: Listener): void {
  listeners.push(fn);
}

export function notifyDateChange(): void {
  listeners.forEach((fn) => fn());
}
