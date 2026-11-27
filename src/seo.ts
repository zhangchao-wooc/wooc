export const siteOrigin = "https://wooc.top";

const pages: Record<string, [string, string, string]> = {
  "/": ["WOOC · 张超的技术博客", "张超的个人技术站，记录前端与 Node.js 开发、源码阅读和系统配置，整理常用网站与开发工具。", "张超, WOOC, 前端开发, Node.js, 技术博客"],
  "/about": ["关于 WOOC", "了解 WOOC（张超）的个人技术站，浏览技术博客、开发资源和站内工具。", "WOOC, 张超, 关于"],
  "/blog": ["技术博客", "浏览 WOOC 的技术文章，涵盖前端工程、Node.js、开源库源码分析和系统配置。", "技术博客, 前端工程, Node.js, 源码分析, 系统配置"],
  "/website": ["网站导航", "按分类浏览开发资源，查找前端框架、构建工具、技术博客、社区和设计工具。", "网站导航, 开发资源, 前端框架, 构建工具"],
  "/tools": ["开发工具", "WOOC 的在线开发工具入口，包含 App Link 和 URL Scheme 唤醒测试工具。", "在线开发工具, App Link, URL Scheme"],
  "/tools/wake_up": ["App 唤醒测试工具", "输入 App Link 或 URL Scheme，添加查询参数，并在浏览器中测试应用唤醒链接。", "App 唤醒, App Link, URL Scheme, Deep Link"],
};

const articles: Record<string, [string, string]> = {
  block: ["通过一道区块题目分析问题，梳理区块之间的关系和解题过程。", "区块, 前端"],
  "foundation-npm": ["整理常见 npm 包依赖的基础模块，了解这些模块在 Node.js 生态中的用途。", "npm, Node.js, 基础依赖"],
  git: ["从 Git 对象、引用和快照出发，介绍 .git 目录的结构与常用 Git 命令。", "Git, Git 对象, refs, 版本控制"],
  gateway: ["记录 API 网关的搭建过程和配置，了解如何通过网关转发服务请求。", "API 网关, 服务转发, Node.js"],
  "mac-command": ["整理 macOS 终端中常用的命令与用法，便于开发时查找。", "macOS, 终端, Shell"],
  "npm-warehouse": ["记录搭建 npm 私有仓库的流程，涵盖仓库配置、用户管理和包发布。", "npm 私有仓库, npm publish, Node.js"],
  configure: ["整理前端项目常用的配置文件及其用途，了解项目初始化时需要配置哪些工具。", "前端工程化, 项目配置"],
  "responsive-layout": ["梳理响应式布局的实现方式，以及如何让网页适配不同尺寸的设备。", "响应式布局, CSS, 移动端"],
  "vs-code": ["整理 VS Code 开发中常用的编辑器配置，便于配置和备查。", "VS Code, 编辑器配置"],
  weakup: ["比较 URL Scheme、App Link 与 Intent，并分析 H5 唤醒 App 时的浏览器兼容性与实现方式。", "H5 唤醒 App, URL Scheme, App Link, Intent"],
  webssh: ["介绍 WebSSH 的实现思路，让浏览器通过网页终端连接远程服务器。", "WebSSH, SSH, 浏览器终端"],
  "website-perf": ["梳理网站首屏渲染的性能问题与优化方法，减少用户等待首屏内容的时间。", "首屏渲染, Web 性能, 前端优化"],
  seo: ["介绍如何编写网站地图与 robots.txt，以及如何向搜索引擎提交站点地图。", "SEO, sitemap.xml, robots.txt"],
  "npm-package": ["整理常用 npm 包，包含 Monaco Editor 及相关扩展包的使用入口。", "npm, Monaco Editor, JavaScript"],
  "cli-spinners": ["阅读 cli-spinners 的源码，了解命令行加载动画的帧数据及其在 Ora 中的使用。", "cli-spinners, Ora, 命令行动画"],
  husky: ["从源码分析 Husky 如何安装并执行 Git hooks，理解提交前检查的工作方式。", "Husky, Git hooks, 源码分析"],
  ora: ["从源码拆解 Ora 的命令行加载动画，了解 Spinner 的运行方式。", "Ora, Spinner, Node.js, 源码分析"],
  i18next: ["阅读 i18next 的源码并实现简化版本，了解国际化库的工作方式。", "i18next, 国际化, 源码分析"],
  "read-source-code": ["记录阅读开源项目源码的思路，介绍如何从项目入口和配置文件定位实现。", "阅读源码, 开源项目"],
  "mac-config": ["整理 macOS 开发环境的安装与配置过程。", "macOS, 开发环境, 系统配置"],
  nginx: ["记录 Nginx 的安装流程和常用配置，便于部署和排查 Web 服务。", "Nginx, Web 服务器, 反向代理"],
  ubuntu: ["记录 Ubuntu 的安装过程，以及软件源、无线网络等常见问题的解决方法。", "Ubuntu, Linux, 安装, 无线网络"],
  "web-server-configuration": ["记录搭建基础 Web 服务器的步骤与常用配置。", "Web 服务器, Linux, 服务部署"],
};

type Article = { route: string; title: string; type: string };

export function seoPaths(entries: Article[]) {
  return [...Object.keys(pages), ...entries.map(({ route }) => route)];
}

export function pageSeo(path: string, entries: Article[]) {
  const pathname = path.replace(/\/+$/, "") || "/";
  const article = entries.find(({ route }) => route === pathname);
  const articleTitle = pathname === "/blog/front-end/seo" ? "SEO 入门：网站地图与 robots.txt"
    : pathname === "/blog/front-end/npm-package" ? "常用的 npm 包" : article?.title;
  const [title, description, keywords] = article
    ? [articleTitle!, ...(articles[pathname.split("/").pop()!] ?? [`WOOC 技术博客文章《${articleTitle}》，分类为${article.type}。`, article.type])]
    : (Object.hasOwn(pages, pathname) ? pages[pathname] : undefined) ?? (pathname === "/home"
      ? ["首页", "WOOC 技术博客首页。", ""]
      : ["页面未找到", "该页面不存在。你可以返回首页或浏览 WOOC 的技术博客。", ""]);
  const canonical = article || Object.hasOwn(pages, pathname) ? siteOrigin + pathname : undefined;
  return {
    title: pathname === "/" ? title : `${title} | WOOC`,
    meta: [
      { name: "description", content: description },
      { name: "keywords", content: keywords },
      { name: "robots", content: canonical ? "index, follow" : "noindex, follow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: article ? "article" : "website" },
      { property: "og:locale", content: "zh_CN" },
      { property: "og:site_name", content: "WOOC" },
      ...(canonical ? [{ property: "og:url", content: canonical }] : []),
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    link: canonical ? [{ rel: "canonical" as const, href: canonical }] : [],
  };
}
