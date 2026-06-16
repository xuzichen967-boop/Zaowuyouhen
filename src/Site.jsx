import { useEffect, useMemo, useRef, useState } from "react";
import { Relief } from "./App.jsx";
import "./site.css";

const chapters = [
  {
    slug: "patterns",
    number: "壹",
    label: "纹样",
    title: "纹以载道",
    subtitle: "在重复、转折与留白中，读懂古人对天地秩序的想象。",
    text: "古人把对天地、秩序与生命的理解，藏进一条曲线、一朵花和一次重复之中。",
    terms: ["云雷", "缠枝", "莲花", "如意"],
    image: "/assets/culture/patterns.webp",
    detailImage: "/assets/culture/detail-patterns.png",
    accent: "纹",
    focus: "从符号到秩序",
    specimens: [
      ["云雷纹", "连续回旋的线条，像云气与雷声，也像无限延展的时间。"],
      ["缠枝莲", "枝蔓不断转折，花叶相生，寓意生命绵延。"],
      ["如意云头", "柔软的边界把祝愿、权威与装饰合为一体。"],
    ],
    layers: [
      ["线", "先看轮廓的起伏，理解纹样如何组织视线。"],
      ["序", "观察重复单元，寻找对称、错位与节奏。"],
      ["意", "把图形放回器物、建筑与生活场景里阅读。"],
    ],
  },
  {
    slug: "vessels",
    number: "贰",
    label: "器物",
    title: "器以藏礼",
    subtitle: "器物不只盛放日常，也保存时代的尺度、礼序与审美。",
    text: "形制、材料与用途共同构成生活的礼序，器物也因此成为可以触摸的历史。",
    terms: ["青铜", "陶瓷", "漆器", "玉作"],
    image: "/assets/culture/vessels.webp",
    detailImage: "/assets/culture/detail-vessels.png",
    accent: "器",
    focus: "从形制到日用",
    specimens: [
      ["青铜礼器", "厚重的体量和铭文，把权力、祭祀与家族记忆凝结在一起。"],
      ["瓷器雅玩", "釉色、胎体与曲线建立轻盈的观看节奏。"],
      ["漆器日用", "在层层髹饰中，让生活器具拥有温润的光泽。"],
    ],
    layers: [
      ["形", "辨认口沿、腹部、足部的比例关系。"],
      ["材", "切换材料视角，理解青铜、瓷、漆、玉的性格。"],
      ["用", "从使用动作出发，看器物如何进入日常。"],
    ],
  },
  {
    slug: "architecture",
    number: "叁",
    label: "营造",
    title: "木以成境",
    subtitle: "从一榫一卯到屋宇层叠，结构本身就是秩序的语言。",
    text: "中国营造在结构中建立秩序，也在留白中安放人与自然。",
    terms: ["榫卯", "斗拱", "瓦当", "园林"],
    image: "/assets/culture/architecture.webp",
    detailImage: "/assets/culture/detail-architecture.png",
    accent: "构",
    focus: "从构件到空间",
    specimens: [
      ["榫卯结构", "以咬合替代钉接，让木材之间形成稳定而可拆解的关系。"],
      ["斗拱层叠", "承托、出挑、转折，让力学结构成为可观看的节奏。"],
      ["园林借景", "借山、借水、借天光，把有限空间引向无限想象。"],
    ],
    layers: [
      ["基", "先读台基与柱网，确认建筑的骨架。"],
      ["承", "观察梁架与斗拱，理解力量如何被分散。"],
      ["境", "进入院落与园林，看结构如何转化为空间体验。"],
    ],
  },
  {
    slug: "craft",
    number: "肆",
    label: "技艺",
    title: "手以传心",
    subtitle: "雕、刻、织、染，每一次重复都让经验变成可传递的记忆。",
    text: "时间被手艺保留下来。材料的阻力、工具的痕迹和人的判断，共同塑造作品。",
    terms: ["雕版", "织造", "髹漆", "金工"],
    image: "/assets/culture/craft.webp",
    detailImage: "/assets/culture/detail-craft.png",
    accent: "手",
    focus: "从材料到传承",
    specimens: [
      ["雕版印痕", "刀锋在木面留下方向，拓印让一次刻痕被反复唤醒。"],
      ["织造经纬", "经线与纬线交错，把图案、触感和耐用性编织在一起。"],
      ["髹漆层叠", "以时间换光泽，一层一层建立深沉的表面。"],
    ],
    layers: [
      ["观物", "理解材料的纹理、性情与边界。"],
      ["制形", "用尺度、工具和手势建立基本形态。"],
      ["传用", "在使用和流传中，让技艺成为活的记忆。"],
    ],
  },
];

const archive = [
  ["先秦", "云雷纹", "以连续回旋的线条象征自然力量与绵延秩序。"],
  ["汉代", "四神纹", "青龙、白虎、朱雀、玄武构成古人的空间想象。"],
  ["魏晋", "忍冬纹", "沿丝路传播，并在本土造物中不断变形。"],
  ["唐代", "宝相花", "融合多种花草形态，呈现开放丰盛的时代气象。"],
  ["宋代", "冰裂纹", "从烧造痕迹中发现自然、不规则与时间之美。"],
  ["明代", "缠枝莲", "枝叶连续回转，寓意生生不息、绵延不断。"],
  ["清代", "海水江崖", "山海、祥云与瑞兽共同构成宏大的秩序图景。"],
  ["当代", "数字浮雕", "以实时运算重新感知传统造物中的形、光与触感。"],
];

const archiveRecords = [
  {
    era: "先秦",
    name: "云雷纹",
    type: "纹样",
    chapter: "纹样",
    material: "青铜 / 陶器",
    image: "/assets/culture/archive-yunlei.png",
    text: "以连续回旋的线条象征自然力量与绵延秩序，是早期礼器与日用器上常见的精神图式。",
    detail: "云雷纹的观看重点不在单个图形，而在循环、转折和扩散。它把对天象、雷声与秩序的感知压缩进线条，形成可被反复阅读的装饰系统。",
    tags: ["回旋", "秩序", "青铜"],
  },
  {
    era: "汉代",
    name: "四神纹",
    type: "神兽",
    chapter: "纹样",
    material: "画像砖 / 瓦当",
    image: "/assets/culture/archive-sishen.png",
    text: "青龙、白虎、朱雀、玄武共同构成古人的方位观、宇宙观与守护想象。",
    detail: "四神纹将空间方向与神话形象结合，让建筑、墓室与器物拥有超越装饰的象征结构。它适合在数字展中作为空间导航和方位叙事的入口。",
    tags: ["方位", "神话", "守护"],
  },
  {
    era: "魏晋",
    name: "忍冬纹",
    type: "纹样",
    chapter: "纹样",
    material: "石刻 / 金银器",
    image: "/assets/culture/archive-rendong.png",
    text: "沿丝路传播，并在本土造物中不断变形，呈现文化交流后的植物化曲线。",
    detail: "忍冬纹的价值在于流动性：它不是固定模板，而是在地域、材料与工匠手势中持续变体。它适合表现传统纹样的开放性。",
    tags: ["丝路", "植物", "变体"],
  },
  {
    era: "唐代",
    name: "宝相花",
    type: "纹样",
    chapter: "纹样",
    material: "织物 / 壁画",
    image: "/assets/culture/archive-baoxianghua.png",
    text: "融合多种花草形态，呈现开放丰盛的时代气象。",
    detail: "宝相花不是对单一花卉的摹写，而是理想化的复合花形。层层花瓣与对称构图让它成为盛唐审美、宗教图像与装饰系统的交汇点。",
    tags: ["盛唐", "花卉", "复合"],
  },
  {
    era: "宋代",
    name: "冰裂纹",
    type: "器物",
    chapter: "器物",
    material: "瓷器",
    image: "/assets/culture/archive-binglie.png",
    text: "从烧造痕迹中发现自然、不规则与时间之美。",
    detail: "冰裂纹把偶然的窑变转化为审美对象。裂纹既是工艺结果，也是观看者感知时间、温度和材料张力的入口。",
    tags: ["瓷器", "窑变", "时间"],
  },
  {
    era: "明代",
    name: "缠枝莲",
    type: "纹样",
    chapter: "纹样",
    material: "瓷器 / 木作",
    image: "/assets/culture/archive-chanzhilian.png",
    text: "枝叶连续回转，寓意生生不息、绵延不断。",
    detail: "缠枝莲以藤蔓的连续关系组织画面，使单个花形变成整体节奏。它的价值在于“不断”：纹样在器物表面生长，也在日常使用中延续祝愿。",
    tags: ["莲花", "连续", "吉祥"],
  },
  {
    era: "清代",
    name: "海水江崖",
    type: "纹样",
    chapter: "营造",
    material: "织绣 / 服饰",
    image: "/assets/culture/archive-haishuijiangya.png",
    text: "山海、祥云与瑞兽共同构成宏大的秩序图景。",
    detail: "海水江崖把宇宙边界、权力秩序与装饰节奏统一在同一图像中。它适合被数字化拆解为山、水、云、兽等多层关系。",
    tags: ["山海", "服饰", "秩序"],
  },
  {
    era: "当代",
    name: "数字浮雕",
    type: "数字",
    chapter: "技艺",
    material: "WebGL / 实时交互",
    image: "/assets/culture/archive-digital-relief.png",
    text: "以实时运算重新感知传统造物中的形、光与触感。",
    detail: "数字浮雕不是传统纹样的简单展示，而是把“触摸”转化为交互语言。观众移动鼠标时，图像从纸面浮起，传统也从观看对象变成可参与的经验。",
    tags: ["实时", "交互", "触感"],
  },
];

const layerImages = {
  patterns: [
    "/assets/culture/layer-patterns-line.png",
    "/assets/culture/layer-patterns-order.png",
    "/assets/culture/layer-patterns-meaning.png",
  ],
  vessels: [
    "/assets/culture/layer-vessels-shape.png",
    "/assets/culture/layer-vessels-material.png",
    "/assets/culture/layer-vessels-use.png",
  ],
  architecture: [
    "/assets/culture/layer-architecture-base.png",
    "/assets/culture/layer-architecture-support.png",
    "/assets/culture/layer-architecture-space.png",
  ],
  craft: [
    "/assets/culture/layer-craft-observe.png",
    "/assets/culture/layer-craft-shape.png",
    "/assets/culture/layer-craft-transmit.png",
  ],
};

const makerOptions = {
  pattern: [
    { name: "云雷", meaning: "秩序与回旋", image: "/assets/culture/archive-yunlei.png" },
    { name: "缠枝莲", meaning: "生生不息", image: "/assets/culture/archive-chanzhilian.png" },
    { name: "海水江崖", meaning: "山海边界", image: "/assets/culture/archive-haishuijiangya.png" },
  ],
  vessel: [
    { name: "瓷瓶", meaning: "清润含蓄" },
    { name: "礼器", meaning: "庄重有序" },
    { name: "木匣", meaning: "收纳记忆" },
  ],
  material: [
    { name: "瓷", meaning: "温润" },
    { name: "漆", meaning: "深沉" },
    { name: "铜", meaning: "厚重" },
  ],
  craft: [
    { name: "雕刻", meaning: "以刀留痕" },
    { name: "髹漆", meaning: "以层积光" },
    { name: "织造", meaning: "以线成序" },
  ],
};

function Mark() {
  return <span className="culture-mark" aria-hidden="true">痕</span>;
}

function routeFromPath() {
  const match = location.pathname.match(/^\/chapters\/([^/]+)/);
  if (match) return `chapter:${match[1]}`;
  if (location.pathname.startsWith("/archive")) return "archive";
  if (location.pathname.startsWith("/about")) return "about";
  return "home";
}

function useRoute() {
  const [route, setRoute] = useState(routeFromPath);
  useEffect(() => {
    const onPopState = () => setRoute(routeFromPath());
    addEventListener("popstate", onPopState);
    return () => removeEventListener("popstate", onPopState);
  }, []);
  const go = (path) => {
    history.pushState({}, "", path);
    setRoute(routeFromPath());
    scrollTo({ top: 0, behavior: "instant" });
  };
  return [route, go];
}

function Cursor() {
  const cursor = useRef(null);
  useEffect(() => {
    const move = (event) => {
      cursor.current?.style.setProperty("transform", `translate3d(${event.clientX}px,${event.clientY}px,0)`);
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);
  return <span ref={cursor} className="culture-cursor" />;
}

function Header({ route, go }) {
  const chapterSlug = route.startsWith("chapter:") ? route.split(":")[1] : "";
  return (
    <header className={`culture-header ${route === "home" ? "culture-header--blend" : "culture-header--solid"}`}>
      <button className="culture-brand" onClick={() => go("/")} aria-label="返回首页">
        <Mark />
        <span><b>造物有痕</b><small>传统造物数字展</small></span>
      </button>
      <nav aria-label="主要导航">
        {chapters.map((chapter) => (
          <button
            key={chapter.slug}
            className={chapterSlug === chapter.slug ? "active" : ""}
            onClick={() => go(`/chapters/${chapter.slug}/`)}
          >
            {chapter.label}
          </button>
        ))}
        <button className={route === "archive" ? "active" : ""} onClick={() => go("/archive/")}>典藏</button>
        <button className={route === "about" ? "active" : ""} onClick={() => go("/about/")}>关于</button>
      </nav>
    </header>
  );
}

function Hero({ scroll }) {
  const progress = Math.min(scroll / innerHeight, 1);
  return (
    <section className="culture-hero">
      <div className="hero-copy" style={{ opacity: Math.max(0, 1 - progress * 2.6) }}>
        <p>中国传统造物与纹样数字展</p>
        <h1>造物<br />有痕</h1>
        <div className="hero-note">
          <span>以数字浮雕</span>
          <span>唤醒形与意</span>
        </div>
      </div>
      <div className="hero-instruction">
        <span>移动鼠标，触摸沉睡的纹理</span>
        <i />
      </div>
      <div className="hero-manifesto" style={{ opacity: Math.max(0, Math.min(1, (progress - 0.35) * 3)) }}>
        <span>序</span>
        <p>传统并非静止的遗产。<br />它在每一次观看、触摸与创造中，重新发生。</p>
      </div>
    </section>
  );
}

function Chapter({ chapter, index, go }) {
  return (
    <article className={`culture-chapter ${index % 2 ? "reverse" : ""}`}>
      <button className="chapter-visual reveal-media" onClick={() => go(`/chapters/${chapter.slug}/`)}>
        <img className="reveal-media-base" src={chapter.image} alt="" />
        <img className="reveal-media-color" src={chapter.image} alt="" />
        <span>{chapter.number}</span>
      </button>
      <div className="chapter-copy">
        <span className="eyebrow">第 {String(index + 1).padStart(2, "0")} 章 · {chapter.label}</span>
        <h2>{chapter.title}</h2>
        <p>{chapter.text}</p>
        <ul>{chapter.terms.map((term) => <li key={term}>{term}</li>)}</ul>
        <button className="chapter-open" onClick={() => go(`/chapters/${chapter.slug}/`)}>
          进入{chapter.label}章节 <span>→</span>
        </button>
      </div>
    </article>
  );
}

function useRevealMedia() {
  useEffect(() => {
    const media = [...document.querySelectorAll(".reveal-media")];
    const updateReveal = (event) => {
      media.forEach((element) => {
        const rect = element.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const dx = Math.max(rect.left - event.clientX, 0, event.clientX - rect.right);
        const dy = Math.max(rect.top - event.clientY, 0, event.clientY - rect.bottom);
        const distance = Math.hypot(dx, dy);
        const strength = Math.max(0, 1 - distance / 260);
        element.style.setProperty("--reveal-x", `${x}px`);
        element.style.setProperty("--reveal-y", `${y}px`);
        element.style.setProperty("--reveal-strength", strength.toFixed(3));
      });
    };
    addEventListener("pointermove", updateReveal, { passive: true });
    return () => removeEventListener("pointermove", updateReveal);
  }, []);
}

function Home({ go }) {
  const [scroll, setScroll] = useState(0);
  useRevealMedia();
  useEffect(() => {
    const update = () => setScroll(scrollY);
    addEventListener("scroll", update, { passive: true });
    update();
    return () => removeEventListener("scroll", update);
  }, []);
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  const reliefProgress = (scroll / maxScroll) * 56;

  return (
    <main>
      <div className={`global-relief ${scroll > innerHeight * 1.7 ? "global-relief--overlay" : ""}`}>
        <Relief progress={reliefProgress} />
      </div>
      <Hero scroll={scroll} />
      <section className="culture-intro">
        <span>形 · 意 · 工 · 时</span>
        <h2>一部造物史，<br />也是中国人理解世界的方式。</h2>
        <p>我们从纹样、器物、营造与技艺出发，以当代数字语言重新观看那些被双手、材料与时间共同塑造的文化痕迹。</p>
      </section>
      <section className="chapter-list">
        {chapters.map((chapter, index) => <Chapter chapter={chapter} index={index} key={chapter.slug} go={go} />)}
      </section>
      <section className="craft-process">
        <div className="process-image reveal-media">
          <img className="reveal-media-base" src="/assets/culture/process.webp" alt="" />
          <img className="reveal-media-color" src="/assets/culture/process.webp" alt="" />
        </div>
        <div>
          <span>工艺路径</span>
          <h2>一物之成，<br />始于材料，终于时间。</h2>
        </div>
        <ol>
          <li><span>01</span><b>观物</b><p>理解材料的纹理、性情与边界。</p></li>
          <li><span>02</span><b>制形</b><p>以尺度和结构建立器物的秩序。</p></li>
          <li><span>03</span><b>饰纹</b><p>让意义依附于形，进入日常生活。</p></li>
          <li><span>04</span><b>传用</b><p>在使用与流传中留下时间的痕迹。</p></li>
        </ol>
      </section>
      <section className="culture-ending">
        <span>数字典藏 · 八则</span>
        <h2>在传统留下的痕迹里，<br />看见仍在发生的创造。</h2>
        <button onClick={() => go("/archive/")}>进入数字典藏 <span>→</span></button>
      </section>
    </main>
  );
}

function ChapterDetail({ chapter, go }) {
  const [activeSpecimen, setActiveSpecimen] = useState(0);
  const [activeLayer, setActiveLayer] = useState(0);
  const [scroll, setScroll] = useState(0);
  const index = chapters.findIndex((item) => item.slug === chapter.slug);
  const prev = chapters[(index + chapters.length - 1) % chapters.length];
  const next = chapters[(index + 1) % chapters.length];
  useRevealMedia();
  useEffect(() => {
    const update = () => setScroll(scrollY);
    addEventListener("scroll", update, { passive: true });
    update();
    return () => removeEventListener("scroll", update);
  }, [chapter.slug]);
  useEffect(() => {
    setActiveLayer(0);
    setActiveSpecimen(0);
  }, [chapter.slug]);
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  const virtualHomeScroll = Math.max(maxScroll, innerHeight * 8.5);
  const reliefProgress = (scroll / virtualHomeScroll) * 56;
  const activeLayerImage = layerImages[chapter.slug]?.[activeLayer] || chapter.detailImage;

  return (
    <main className="chapter-detail">
      <div className="detail-relief-bg global-relief">
        <Relief progress={reliefProgress} interactive />
      </div>
      <section className="detail-hero">
        <div className="detail-hero-copy">
          <span>第 {String(index + 1).padStart(2, "0")} 章 · {chapter.label}</span>
          <h1>{chapter.title}</h1>
          <p>{chapter.subtitle}</p>
          <button onClick={() => document.querySelector(".detail-lab")?.scrollIntoView({ behavior: "smooth" })}>
            开始研读 <span>↓</span>
          </button>
        </div>
        <div className="detail-plate reveal-media">
          <img className="reveal-media-base" src={chapter.detailImage} alt="" />
          <img className="reveal-media-color" src={chapter.detailImage} alt="" />
          <strong>{chapter.accent}</strong>
        </div>
      </section>

      <nav className="detail-switcher" aria-label="章节切换">
        {chapters.map((item) => (
          <button key={item.slug} className={item.slug === chapter.slug ? "active" : ""} onClick={() => go(`/chapters/${item.slug}/`)}>
            <span>{item.number}</span>{item.label}
          </button>
        ))}
      </nav>

      <section className="detail-lab">
        <div className="detail-heading">
          <span>{chapter.focus}</span>
          <h2>像策展人一样拆解这一章。</h2>
          <p>点击标本卡和观察层级，页面会同步切换说明、索引与显影强度，模拟一张可被翻阅的数字展签。</p>
        </div>
        <div className="specimen-grid">
          {chapter.specimens.map(([name, description], specimenIndex) => (
            <button
              key={name}
              className={activeSpecimen === specimenIndex ? "active" : ""}
              onClick={() => setActiveSpecimen(specimenIndex)}
            >
              <span>{String(specimenIndex + 1).padStart(2, "0")}</span>
              <h3>{name}</h3>
              <p>{description}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="detail-inspector">
        <div className="inspector-image reveal-media" style={{ "--reveal-strength": activeSpecimen ? 0.75 : 0.45 }}>
          <img className="reveal-media-base" src={activeLayerImage} alt="" />
          <img className="reveal-media-color" src={activeLayerImage} alt="" />
        </div>
        <div className="inspector-panel">
          <span>观察层级</span>
          <h2>{chapter.layers[activeLayer][0]}</h2>
          <p>{chapter.layers[activeLayer][1]}</p>
          <div className="layer-controls">
            {chapter.layers.map(([name], layerIndex) => (
              <button
                key={name}
                className={activeLayer === layerIndex ? "active" : ""}
                onClick={() => setActiveLayer(layerIndex)}
              >
                {String(layerIndex + 1).padStart(2, "0")} · {name}
              </button>
            ))}
          </div>
          <div className="term-row">
            {chapter.terms.map((term) => <span key={term}>{term}</span>)}
          </div>
        </div>
      </section>

      <section className="detail-notes">
        <article>
          <span>展签</span>
          <h2>{chapter.specimens[activeSpecimen][0]}</h2>
          <p>{chapter.specimens[activeSpecimen][1]}</p>
        </article>
        <article>
          <span>互动提示</span>
          <h2>触摸显影</h2>
          <p>移动鼠标靠近图像，灰度底图会被彩色纹理唤醒，回应首页“触摸痕迹”的核心体验。</p>
        </article>
      </section>

      <section className="detail-next">
        <button onClick={() => go(`/chapters/${prev.slug}/`)}><span>上一章</span>{prev.label}</button>
        <button onClick={() => go(`/chapters/${next.slug}/`)}><span>下一章</span>{next.label}</button>
      </section>
      <section className="detail-archive-link">
        <span>档案呼应</span>
        <h2>把这一章放回时间线中阅读。</h2>
        <button onClick={() => go(`/archive/?chapter=${encodeURIComponent(chapter.label)}`)}>
          查看{chapter.label}相关典藏 <span>→</span>
        </button>
      </section>
    </main>
  );
}

function DigitalMaker() {
  const [selection, setSelection] = useState({
    pattern: makerOptions.pattern[0],
    vessel: makerOptions.vessel[0],
    material: makerOptions.material[0],
    craft: makerOptions.craft[0],
  });
  const title = `${selection.pattern.name}${selection.material.name}${selection.vessel.name}`;
  const code = [selection.pattern.name, selection.vessel.name, selection.material.name, selection.craft.name]
    .map((item) => item.slice(0, 1))
    .join("");
  const description = `以“${selection.pattern.meaning}”为纹样意象，借“${selection.vessel.meaning}”的器型气质，结合${selection.material.name}的${selection.material.meaning}与${selection.craft.name}工艺，生成一件可被阅读的数字造物。`;
  const update = (group, option) => setSelection((current) => ({ ...current, [group]: option }));

  return (
    <section className="maker-panel">
      <div className="maker-copy">
        <span>参与式创作</span>
        <h2>数字造物生成器</h2>
        <p>选择纹样、器型、材料与技艺，系统会即时生成一张属于你的数字展签。它把前面四章的知识重新组合成一次可参与的创作。</p>
      </div>
      <div className="maker-controls">
        {[
          ["pattern", "纹样"],
          ["vessel", "器型"],
          ["material", "材料"],
          ["craft", "技艺"],
        ].map(([group, label]) => (
          <div className="maker-group" key={group}>
            <span>{label}</span>
            <div>
              {makerOptions[group].map((option) => (
                <button
                  className={selection[group].name === option.name ? "active" : ""}
                  onClick={() => update(group, option)}
                  key={option.name}
                >
                  {option.name}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <article className="maker-result">
        <div className="maker-result-image reveal-media">
          <img className="reveal-media-base" src={selection.pattern.image} alt="" />
          <img className="reveal-media-color" src={selection.pattern.image} alt="" />
        </div>
        <span>生成编号 · ZW-{code}</span>
        <h3>{title}</h3>
        <p>{description}</p>
        <div>
          <small>{selection.pattern.name}</small>
          <small>{selection.vessel.name}</small>
          <small>{selection.material.name}</small>
          <small>{selection.craft.name}</small>
        </div>
      </article>
    </section>
  );
}

function Archive() {
  const initialChapter = new URLSearchParams(location.search).get("chapter") || "全部";
  const [query, setQuery] = useState("");
  const [activeChapter, setActiveChapter] = useState(initialChapter);
  const [activeEra, setActiveEra] = useState("全部");
  const archiveChapters = ["全部", ...new Set(archiveRecords.map((item) => item.chapter))];
  const eras = ["全部", ...archiveRecords.map((item) => item.era)];
  const filteredRecords = archiveRecords.filter((item) => {
    const haystack = [item.era, item.name, item.type, item.chapter, item.material, item.text, item.detail, ...item.tags].join(" ");
    const matchesQuery = haystack.toLowerCase().includes(query.trim().toLowerCase());
    const matchesChapter = activeChapter === "全部" || item.chapter === activeChapter;
    const matchesEra = activeEra === "全部" || item.era === activeEra;
    return matchesQuery && matchesChapter && matchesEra;
  });
  const [selectedName, setSelectedName] = useState(archiveRecords[0].name);
  const selected = filteredRecords.find((item) => item.name === selectedName) || filteredRecords[0] || archiveRecords[0];

  useEffect(() => {
    if (!filteredRecords.some((item) => item.name === selectedName)) {
      setSelectedName(filteredRecords[0]?.name || archiveRecords[0].name);
    }
  }, [activeChapter, activeEra, query]);

  return (
    <main className="archive-page">
      <header>
        <span>数字典藏 · 可检索档案</span>
        <h1>纹样有源，<br />造物有序。</h1>
        <p>以时间为线索，阅读传统纹样在材料、器物与生活中的流变。点击任一档案，可查看文化释义、材料线索与数字化再现方式。</p>
      </header>
      <section className="archive-console" aria-label="数字典藏检索">
        <div className="archive-search">
          <span>检索</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索纹样、材料、时代或关键词"
            aria-label="搜索数字典藏"
          />
        </div>
        <div className="archive-filter">
          <span>关联章节</span>
          <div>{archiveChapters.map((chapter) => <button className={activeChapter === chapter ? "active" : ""} onClick={() => setActiveChapter(chapter)} key={chapter}>{chapter}</button>)}</div>
        </div>
        <div className="archive-filter archive-filter--era">
          <span>年代时间轴</span>
          <div>{eras.map((era) => {
            const eraRecord = archiveRecords.find((item) => item.era === era);
            return (
              <button className={activeEra === era ? "active" : ""} onClick={() => setActiveEra(era)} key={era}>
                <b>{era}</b>{eraRecord && <small>{eraRecord.chapter}</small>}
              </button>
            );
          })}</div>
        </div>
      </section>
      <DigitalMaker />
      <section className="archive-workbench">
        <div className="archive-grid">
          {filteredRecords.map((item, index) => (
            <button
              className={`archive-card ${selected.name === item.name ? "active" : ""}`}
              key={item.name}
              onClick={() => setSelectedName(item.name)}
            >
              <div className="archive-thumb reveal-media">
                <img className="reveal-media-base" src={item.image} alt="" />
                <img className="reveal-media-color" src={item.image} alt="" />
              </div>
              <span>{String(index + 1).padStart(2, "0")} · {item.era} · {item.chapter}</span>
              <h2>{item.name}</h2>
              <p>{item.text}</p>
            </button>
          ))}
          {!filteredRecords.length && <p className="archive-empty">没有找到匹配的典藏项，试试清空搜索或切换筛选。</p>}
        </div>
        <aside className="archive-drawer">
          <div className="archive-drawer-image reveal-media">
            <img className="reveal-media-base" src={selected.image} alt="" />
            <img className="reveal-media-color" src={selected.image} alt="" />
          </div>
          <span>{selected.era} · {selected.type}</span>
          <h2>{selected.name}</h2>
          <p>{selected.detail}</p>
          <dl>
            <div><dt>材料线索</dt><dd>{selected.material}</dd></div>
            <div><dt>关联章节</dt><dd>{selected.chapter}</dd></div>
            <div><dt>数字策略</dt><dd>显影、筛选、档案展开、时间轴阅读</dd></div>
          </dl>
          <div className="archive-tags">{selected.tags.map((tag) => <small key={tag}>{tag}</small>)}</div>
        </aside>
      </section>
    </main>
  );
}

function About() {
  return (
    <main className="about-culture">
      <div className="about-seal"><Mark /></div>
      <img className="about-culture-image" src="/assets/culture/about.webp" alt="" />
      <section>
        <span>关于展览</span>
        <h1>让传统从被观看的对象，<br />变成可以被感知的经验。</h1>
      </section>
      <section className="about-columns">
        <p>“造物有痕”是一场关于中国传统造物的数字叙事实验。我们不复刻某一件具体文物，而是从纹样、器物、建筑与手工技艺中提取共同的文化线索。</p>
        <p>首页的实时浮雕回应“触摸”这一最原始的认知方式。鼠标经过之处，形体从平面中浮现，观看者也由旁观者成为唤醒纹理的人。</p>
      </section>
      <footer>
        <span>策展关键词</span>
        <p>传统 / 造物 / 手工 / 秩序 / 数字感知</p>
      </footer>
    </main>
  );
}

export function Site() {
  const [route, go] = useRoute();
  const page = useMemo(() => {
    if (route === "archive") return <Archive />;
    if (route === "about") return <About />;
    if (route.startsWith("chapter:")) {
      const chapter = chapters.find((item) => item.slug === route.split(":")[1]);
      return chapter ? <ChapterDetail chapter={chapter} go={go} /> : <Home go={go} />;
    }
    return <Home go={go} />;
  }, [route]);

  return (
    <div className={`culture-site route-${route.replace(":", "-")}`}>
      <Header route={route} go={go} />
      {page}
      <Cursor />
    </div>
  );
}
