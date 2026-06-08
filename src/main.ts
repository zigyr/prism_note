/* ============================================
   Prism — 主入口
   路由绑定 + 视图渲染
   ============================================ */

// ---- Styles ----
import "./styles/tokens.css";
import "./styles/reset.css";
import "./styles/app.css";
import "./styles/modules.css";

// ---- Core ----
import { router } from "./core/router";
import { setSelectedDate } from "./core/state";

// ---- Views ----
import { renderLanding } from "./views/landing";
import { renderLogicWriting } from "./views/logic-writing";
import { renderCognitionArticle } from "./views/cognition-article";
import { renderFactEcho } from "./views/fact-echo";
import { renderTodo } from "./views/todo";
import { renderTimeline } from "./views/timeline";
import { renderFable } from "./views/fable";

// ---- App Container ----
const app = document.getElementById("app")!;

function mount(): HTMLElement {
  app.innerHTML = "";
  return app;
}

// ---- Routes ----

router.on("/", () => {
  // 回到主页时重置日期为最新
  setSelectedDate("2026-06-08");
  renderLanding(mount());
});

router.on("/module/1-1", () => {
  renderLogicWriting(mount());
});

router.on("/module/1-2", () => {
  renderCognitionArticle(mount(), null);
});

router.on("/module/1-3", () => {
  renderFactEcho(mount());
});

router.on("/module/2-1", () => {
  renderTodo(mount());
});

router.on("/module/2-2", () => {
  renderTimeline(mount());
});

router.on("/module/3-1", () => {
  renderFable(mount(), null);
});

router.otherwise(() => {
  router.go("/");
});

router.start();
