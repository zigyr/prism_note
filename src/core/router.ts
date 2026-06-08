/* ============================================
   Hash SPA Router
   轻量实现，无依赖。适配 Capacitor file:// 环境
   ============================================ */

type RouteHandler = () => void;

export class Router {
  private routes = new Map<string, RouteHandler>();
  private fallback: RouteHandler | null = null;
  private currentPath: string = "/";

  /** 注册路由 */
  on(path: string, handler: RouteHandler): Router {
    this.routes.set(path, handler);
    return this;
  }

  /** 404 fallback */
  otherwise(handler: RouteHandler): Router {
    this.fallback = handler;
    return this;
  }

  /** 导航到指定路径 */
  go(path: string): void {
    window.location.hash = path;
  }

  /** 返回上一页 */
  back(): void {
    window.history.back();
  }

  /** 获取当前路径 */
  getPath(): string {
    return this.currentPath;
  }

  /** 启动路由监听 */
  start(): void {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || "/"; // 去掉 #
      this.currentPath = hash;

      const handler = this.routes.get(hash) ?? this.fallback;

      if (handler) {
        handler();
      }
    };

    window.addEventListener("hashchange", handleHashChange);

    // 首次加载
    if (window.location.hash) {
      handleHashChange();
    } else {
      // 无 hash 时手动设为 /
      window.location.hash = "#/";
      // handleHashChange 会被 hashchange 触发
    }
  }
}

/** 单例 */
export const router = new Router();
