export const chapters = [
  {
    slug: "patterns", number: "壹", label: "纹样", title: "纹以载道", profile: "order",
    text: "纹样不是装饰的附属，而是古人理解天地秩序、生命循环与礼制边界的视觉方法。",
    source: "商周青铜云雷纹、明清缠枝莲与如意纹样", shape: "回旋、连续、对称与反复构成可阅读的秩序。",
    meaning: "把自然力量、生命绵延与吉祥愿望压缩进线条。", digitalMethod: "将连续线势转译为流动浮雕路径，由触摸唤醒隐没的纹理。",
    terms: ["云雷", "缠枝", "莲花", "如意"], image: "/assets/culture/home-patterns-v2.png", detailImage: "/assets/culture/detail-patterns.png",
    alt: "传统云纹、莲纹与回旋纹样组成的纸石浮雕画面",
    stages: [
      { id: "line", label: "线势", title: "循线辨形", text: "观察线条如何回旋、延伸与相接。", image: "/assets/culture/layer-patterns-line.png" },
      { id: "order", label: "秩序", title: "以复沓成章", text: "连续与对称让图案获得可阅读的节奏。", image: "/assets/culture/layer-patterns-order.png" },
      { id: "meaning", label: "寓意", title: "由形入意", text: "选择最能代表你观看方式的一种纹样。", image: "/assets/culture/layer-patterns-meaning.png" },
    ],
  },
  {
    slug: "vessels", number: "贰", label: "器物", title: "器以藏礼", profile: "ritual",
    text: "器物承载使用，也承载礼序。材料、比例与表面痕迹共同记录一件物如何进入日常与仪式。",
    source: "商周青铜礼器、宋代瓷器、明清漆器与玉作", shape: "腹、口、足、耳与釉裂形成稳定而含蓄的比例。",
    meaning: "以可持、可盛、可陈设的形制组织人与物的关系。", digitalMethod: "将器物层次转译为光影厚度，让平面图像呈现可触摸的体积。",
    terms: ["青铜", "陶瓷", "漆器", "玉作"], image: "/assets/culture/home-vessels-v2.png", detailImage: "/assets/culture/detail-vessels.png",
    alt: "青铜、陶瓷、漆器和玉器围合成的器物材质画面",
    stages: [
      { id: "material", label: "材料", title: "辨材知性", text: "比较不同材料的光泽、温度与时间痕迹。", image: "/assets/culture/layer-vessels-material.png" },
      { id: "shape", label: "形制", title: "因用成器", text: "器物的比例回应持、盛、陈设与礼仪。", image: "/assets/culture/layer-vessels-shape.png" },
      { id: "use", label: "传用", title: "由器见礼", text: "选择一种最吸引你的造物材料。", image: "/assets/culture/layer-vessels-use.png" },
    ],
  },
  {
    slug: "architecture", number: "叁", label: "营造", title: "木以成境", profile: "space",
    text: "营造不是单一建筑，而是构件、尺度、路径和观看秩序共同形成的空间经验。",
    source: "榫卯、斗拱、瓦当、园林叠景与木构秩序", shape: "构件层层承接，虚实相生，形成可停留的节奏。",
    meaning: "在结构中安放秩序，在留白中安放人与自然。", digitalMethod: "将落地、承力与借景转译为三个观察案例，让观看从构件进入空间。",
    terms: ["尺度", "承力", "借景"], selectionPrompt: "哪一种营造关系最打动你？",
    selectionInsights: {
      尺度: "你更关注建筑如何落在土地上，并以尺度建立秩序。",
      承力: "你更关注构件如何传递重量，并把力量转化为秩序。",
      借景: "你更关注边界如何框取自然，并让留白成为空间。",
    },
    image: "/assets/culture/home-architecture-v2.png", detailImage: "/assets/culture/detail-architecture.png",
    alt: "木构建筑、斗拱与园林空间形成的营造画面",
    stages: [
      { id: "ground", label: "落地", title: "落地定尺度", text: "台基、柱础与柱网共同确定建筑如何落位，以及人与建筑之间的尺度。", focus: "观察柱础与地面的接触关系：建筑先回答如何站立，才开始组织内部空间。", caseStudy: "佛光寺东大殿", period: "唐代 · 857年", evidence: "以台基、柱础和柱网建立清晰的落位与开间秩序。", sourceName: "国家文物局资料入口", sourceUrl: "https://www.ncha.gov.cn/", image: "/assets/culture/layer-architecture-base.png" },
      { id: "bearing", label: "承力", title: "构件传重量", text: "柱、梁、枋与斗拱彼此承接，把屋面的重量有层次地传向地面。", focus: "观察构件的出挑与叠合：木构之美首先来自真实的受力关系。", caseStudy: "故宫太和殿", period: "明清宫殿木构", evidence: "斗拱位于柱头、额枋与屋檐之间，兼具承托、出挑与秩序表达。", sourceName: "故宫博物院资料入口", sourceUrl: "https://www.dpm.org.cn/", image: "/assets/culture/layer-architecture-support.png" },
      { id: "borrowed-view", label: "借景", title: "借景成空间", text: "门洞、廊窗与路径不是空间的终点，而是组织观看、停留与转折的边界。", focus: "观察墙、窗、树石之间的虚实：边界框住景物，也把人的移动带入画面。", caseStudy: "苏州古典园林", period: "明清园林传统", evidence: "以借景、对景与障景组织有限园地中的层次和深远感。", sourceName: "UNESCO 世界遗产资料", sourceUrl: "https://whc.unesco.org/en/list/813/", image: "/assets/culture/layer-architecture-space.png" },
    ],
  },
  {
    slug: "craft", number: "肆", label: "技艺", title: "手以传心", profile: "craft",
    text: "手工技艺保存的是动作的痕迹。雕、刻、织、染，每一次重复都让经验进入材料。",
    source: "雕版、织造、髹漆、金工与传统表面处理", shape: "刀痕、织纹、漆层与金属敲击留下细密时间感。",
    meaning: "时间不只流逝，也被手保存、覆盖、打磨与传递。", digitalMethod: "将手工痕迹转译为显影反馈，鼠标经过处像光掠过材料表面。",
    terms: ["雕版", "织造", "髹漆", "金工"], image: "/assets/culture/home-craft-v2.png", detailImage: "/assets/culture/detail-craft.png",
    alt: "雕版、织物、髹漆与金工工具形成的手工技艺画面",
    stages: [
      { id: "observe", label: "观物", title: "察材识性", text: "先理解材料的纹理、性情与边界。", image: "/assets/culture/layer-craft-observe.png" },
      { id: "shape", label: "制形", title: "以手成形", text: "重复的动作让经验进入材料。", image: "/assets/culture/layer-craft-shape.png" },
      { id: "transmit", label: "传用", title: "因用而传", text: "选择一种你愿意带入当代生活的技艺。", image: "/assets/culture/layer-craft-transmit.png" },
    ],
  },
];

export const archiveItems = [
  ["yunlei", "先秦", "云雷纹", "青铜", "秩序", "patterns", "商周青铜礼器上的连续方折回旋纹。", "方圆相生、线条盘绕。", "自然力量、祭祀秩序与礼制边界。", "连续路径低浮雕", "archive-yunlei.png"],
  ["sishen", "汉代", "四神纹", "砖石", "方位", "patterns", "汉代画像石、瓦当与墓室图像中的方位神兽系统。", "四神组织为方向与守护图式。", "天象、方位与生命想象。", "环形方向性浮雕", "archive-sishen.png"],
  ["rendong", "魏晋南北朝", "忍冬纹", "石刻", "生命", "patterns", "佛教造像与器物边饰中不断本土化的卷草纹样。", "卷草舒展、叶片翻转。", "生命延展与文化传播。", "缓慢生长曲线", "archive-rendong.png"],
  ["baoxianghua", "唐代", "宝相花", "织物", "开放", "patterns", "唐代织物、金银器与建筑装饰中的复合花卉。", "花瓣层层外放，中心稳定。", "开放、丰盈与兼收并蓄。", "层叠花瓣高度", "archive-baoxianghua.png"],
  ["binglie", "宋代", "冰裂纹", "陶瓷", "时间", "vessels", "宋瓷及后世仿古陶瓷中的釉面开片。", "裂线自然分叉、疏密不一。", "把烧造偶然转化为时间美感。", "浅层裂隙纹理", "archive-binglie.png"],
  ["chanzhilian", "明代", "缠枝莲", "瓷器", "生命", "patterns", "明代瓷器、织物与建筑装饰中的连续花枝。", "枝叶回环、莲花相接。", "生生不息、连绵不断。", "横向延展浮雕带", "archive-chanzhilian.png"],
  ["haishui", "清代", "海水江崖", "织物", "山海", "architecture", "清代服饰与宫廷装饰中的山海祥云图式。", "波涛、山崖、云气层层上升。", "江山永固与天地秩序。", "由下而上的数字地形", "archive-haishui.png"],
  ["digital-relief", "当代", "数字浮雕", "数字媒介", "再生", "craft", "基于传统纹样与实时图形技术的原创数字转译。", "传统线条与计算网格叠合。", "让传统成为可参与的经验。", "WebGL流动高度场", "archive-digital-relief.png"],
].map(([slug, era, name, material, theme, chapter, source, shape, meaning, digitalMethod, image]) => ({
  slug, era, name, material, theme, chapter, source, shape, meaning, digitalMethod,
  image: `/assets/culture/${image}`,
  alt: `${era}${name}的数字化造物视觉`,
}));

export const sourceRefs = [
  { name: "故宫博物院数字文物库", url: "https://digicol.dpm.org.cn/" },
  { name: "中国非物质文化遗产网", url: "https://www.ihchina.cn/" },
  { name: "国家文物局", url: "https://www.ncha.gov.cn/" },
  { name: "联合国教科文组织非遗名录", url: "https://ich.unesco.org/" },
];

export const profiles = {
  order: { name: "秩序观者", line: "你从线条与重复中辨认世界。", terms: ["循线", "秩序", "绵延"], chapter: "patterns", image: "/assets/culture/profile-order.webp", posterImage: "/assets/culture/poster-order.webp", posterLabel: "ORDER / 纹样秩序", posterCode: "ZA-01" },
  ritual: { name: "礼器知者", line: "你通过材料与尺度理解人与物的关系。", terms: ["辨材", "持用", "礼序"], chapter: "vessels", image: "/assets/culture/profile-ritual.webp", posterImage: "/assets/culture/poster-ritual.webp", posterLabel: "RITUAL / 器物礼序", posterCode: "ZA-02" },
  space: { name: "空间营造者", line: "你在结构与留白之间寻找可停留的秩序。", terms: ["层构", "尺度", "虚实"], chapter: "architecture", image: "/assets/culture/profile-space.webp", posterImage: "/assets/culture/poster-space.webp", posterLabel: "SPACE / 营造空间", posterCode: "ZA-03" },
  craft: { name: "手作传习者", line: "你相信知识会在动作和时间中被保存。", terms: ["手感", "工序", "传用"], chapter: "craft", image: "/assets/culture/profile-craft.webp", posterImage: "/assets/culture/poster-craft.webp", posterLabel: "CRAFT / 手作传习", posterCode: "ZA-04" },
};

export const translationSteps = [
  ["01", "采样", "从传统造物中提取线条、肌理、层次与时间痕迹。"],
  ["02", "建模", "把纹样、浮雕高度和材料粗粝感转化为视觉参数。"],
  ["03", "唤醒", "通过鼠标与滚动，让静态纹理产生实时浮现与沉降。"],
];
