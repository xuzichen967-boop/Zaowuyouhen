# public/assets

Three.js 浮雕与网站基础视觉资源。

- `reliefs*.glb`、`about-bg.glb`、`footer.glb`：三维模型。
- `plaster.jpg`、matcap、roughness、noise：材质与噪声。
- `PSTimes-Regular.woff2`、Helvetica 字体：站点字体。
- `culture/`：当前博物馆导览的主要图片素材。

模型和贴图由 `src/App.jsx` 使用。避免无验证地替换模型比例、DRACO 设置或材质通道；大型资源应控制首屏加载。
