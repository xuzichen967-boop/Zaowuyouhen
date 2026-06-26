# 造物有痕

面向博物馆电脑端与展厅屏幕的中国传统造物互动数字导览。核心体验是：开始导览 -> 探索纹样、器物、营造、技艺四章 -> 浏览数字典藏 -> 生成本次访问的个人造物档案。

## AI 快速上下文

- 技术栈：Vite 6、React 19、Three.js、原生轻量路由。
- 入口：`src/main.jsx` -> `src/Site.jsx`。
- 内容数据：`src/data/culture.js`。
- 会话状态：`src/GuideContext.jsx`，只存在内存中；禁止增加账号、后端或 `localStorage`，除非需求明确改变。
- 浮雕：`src/App.jsx`，模型与贴图位于 `public/assets/`。
- 声音：`src/useSoundscape.js`，必须由用户主动开启。
- 视觉：暖灰纸石背景、朱砂点色、克制宋体、圆角面板；设计约束见 `AGENTS.md`。

## 路由

- `/`：首页与四章入口。
- `/chapters/:slug/`：四章互动详情。
- `/archive/`、`/archive/:slug/`：典藏列表与详情。
- `/profile/`：完成四章后生成的会话档案。
- `/about/`：展览场景、机制与创作边界。

## 常用命令

```bash
npm run dev
npm run build
npm run preview
```

## 修改原则

优先修改结构化数据和现有组件，不复制页面。图片是策展性原创生成视觉，不应描述为具体文物或建筑复原。提交前至少运行 `npm run build`，视觉改动应在 1440x900 及项目要求的其他桌面视口检查。

各子目录的用途与边界见目录内 `README.md`。
