# src/data

网站的结构化策展数据层。

`culture.js` 提供：

- `chapters`：四章元数据、三段观察、选项和观看结论。
- `archiveItems`：八个典藏条目及筛选字段。
- `sourceRefs`：权威资料入口。
- `profiles`：四类个人档案角色。
- `translationSteps`：首页数字转译方法。

修改字段时同步检查 `Site.jsx` 的消费方式。史实、策展解释和 AI 生成视觉必须明确区分；新增具体年代、案例或来源时应先核验权威资料。
