# src

应用全部运行时代码。浏览器从 `main.jsx` 挂载 `Site`。

## 文件职责

- `main.jsx`：React 根节点与全局样式入口。
- `Site.jsx`：轻量路由、首页、章节、典藏、档案和关于页组件。
- `GuideContext.jsx`：导览进度、选择、典藏足迹和档案判定。
- `App.jsx`：Three.js 浮雕渲染器，按需懒加载。
- `useSoundscape.js`：用户开启后的程序化环境声。
- `styles.css`：字体、重置和浮雕基础样式。
- `site.css`：网站视觉系统及所有页面布局。
- `data/`：策展内容和档案规则。

## AI 修改边界

保持路由与会话状态的现有轻量实现。新增内容优先进入 `data/culture.js`；只有出现可复用行为时才新增组件。不要把生成图片、QA 截图或临时脚本放入此目录。
