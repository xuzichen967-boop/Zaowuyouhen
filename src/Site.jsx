import { useEffect, useMemo, useRef, useState } from "react";
import { Relief } from "./App.jsx";
import { useSoundscape } from "./useSoundscape.js";
import "./site.css";

const chapters = [
  {
    number: "壹",
    label: "纹样",
    title: "纹以载道",
    text: "纹样不是装饰的附属，而是古人理解天地秩序、生命循环与礼制边界的视觉方法。",
    source: "商周青铜云雷纹、明清缠枝莲与如意纹样",
    shape: "回旋、连续、对称与反复构成可阅读的秩序。",
    meaning: "把自然力量、生命绵延与吉祥愿望压缩进线条。",
    digitalMethod: "将连续线势转译为流动浮雕路径，由触摸唤醒隐没的纹理。",
    terms: ["云雷", "缠枝", "莲花", "如意"],
    position: "18% 35%",
    image: "/assets/culture/home-patterns-v2.png",
  },
  {
    number: "贰",
    label: "器物",
    title: "器以藏礼",
    text: "器物承载使用，也承载礼序。材料、比例与表面痕迹共同记录一件物如何进入日常与仪式。",
    source: "商周青铜礼器、宋代瓷器、明清漆器与玉作",
    shape: "腹、口、足、耳与釉裂形成稳定而含蓄的比例。",
    meaning: "以可持、可盛、可陈设的形制组织人与物的关系。",
    digitalMethod: "将器物层次转译为光影厚度，让平面图像呈现可触摸的体积。",
    terms: ["青铜", "陶瓷", "漆器", "玉作"],
    position: "48% 42%",
    image: "/assets/culture/home-vessels-v2.png",
  },
  {
    number: "叁",
    label: "营造",
    title: "木以成境",
    text: "营造不是单一建筑，而是构件、尺度、路径和观看秩序共同形成的空间经验。",
    source: "榫卯、斗拱、瓦当、园林叠景与木构秩序",
    shape: "构件层层承接，虚实相生，形成可停留的节奏。",
    meaning: "在结构中安放秩序，在留白中安放人与自然。",
    digitalMethod: "将构件叠合关系转译为滚动章节，让观看像穿行于层层空间。",
    terms: ["榫卯", "斗拱", "瓦当", "园林"],
    position: "76% 58%",
    image: "/assets/culture/home-architecture-v2.png",
  },
  {
    number: "肆",
    label: "技艺",
    title: "手以传心",
    text: "手工技艺保存的是动作的痕迹。雕、刻、织、染，每一次重复都让经验进入材料。",
    source: "雕版、织造、髹漆、金工与传统表面处理",
    shape: "刀痕、织纹、漆层与金属敲击留下细密时间感。",
    meaning: "时间不只流逝，也被手保存、覆盖、打磨与传递。",
    digitalMethod: "将手工痕迹转译为显影反馈，鼠标经过处像光掠过材料表面。",
    terms: ["雕版", "织造", "髹漆", "金工"],
    position: "35% 78%",
    image: "/assets/culture/home-craft-v2.png",
  },
];

const translationSteps = [
  ["01", "采样", "从传统纹样、器物、营造和技艺中提取线条、肌理、层次与时间痕迹。"],
  ["02", "建模", "把连续纹样、浮雕高度和材料粗粝感转化为可被计算的视觉参数。"],
  ["03", "唤醒", "通过鼠标触摸和滚动，让静态纹样产生实时浮现、流动与沉降。"],
];

const archive = [
  {
    era: "先秦",
    name: "云雷纹",
    source: "常见于商周青铜礼器，以连续方折回旋构成器表秩序。",
    shape: "方圆相生、线条盘绕，像云气与雷声被压进几何格局。",
    meaning: "象征自然力量、祭祀秩序与早期礼制中的神圣边界。",
    digitalMethod: "转译为低浮雕中的连续路径，触摸时让线势从暗处显现。",
    image: "/assets/culture/archive-yunlei.png",
  },
  {
    era: "汉代",
    name: "四神纹",
    source: "来自汉代画像石、瓦当与墓室图像中的方位神兽系统。",
    shape: "青龙、白虎、朱雀、玄武被组织为方向、守护与宇宙图式。",
    meaning: "把天象、方位和生命想象转化为可观看的空间秩序。",
    digitalMethod: "转译为环形的图像场，使神兽意象从具象变为方向性的浮雕运动。",
    image: "/assets/culture/archive-sishen.png",
  },
  {
    era: "魏晋南北朝",
    name: "忍冬纹",
    source: "随丝路装饰语言传播，在佛教造像、器物边饰中不断本土化。",
    shape: "卷草舒展、叶片翻转，以连续蔓生形成柔韧的边界。",
    meaning: "象征生命延展、流动传播和异域纹样进入本土造物的过程。",
    digitalMethod: "转译为缓慢展开的曲线势能，让纹样像植物一样从表面生长。",
    image: "/assets/culture/archive-rendong.png",
  },
  {
    era: "唐代",
    name: "宝相花",
    source: "唐代织物、金银器、建筑装饰中常见的复合花卉纹样。",
    shape: "花瓣层层外放，融合莲、牡丹等形态，具有稳定的中心感。",
    meaning: "呈现盛唐开放、丰盈、兼收并蓄的审美气象。",
    digitalMethod: "转译为层叠花瓣高度，光线经过时强调向外扩张的浮雕节奏。",
    image: "/assets/culture/archive-baoxianghua.png",
  },
  {
    era: "宋代",
    name: "冰裂纹",
    source: "来自宋瓷及后世仿古陶瓷对釉面开片的审美化观看。",
    shape: "细密裂线自然分叉，疏密不一，既偶然又有秩序。",
    meaning: "把烧造中的不确定性转化为含蓄、克制的时间美感。",
    digitalMethod: "转译为浅层裂隙纹理，使数字表面保留材料生成的偶然性。",
    image: "/assets/culture/archive-binglie.png",
  },
  {
    era: "明代",
    name: "缠枝莲",
    source: "常见于明代瓷器、织物与建筑装饰中的连续花枝纹样。",
    shape: "枝叶回环、莲花相接，形成无始无终的连续生长。",
    meaning: "寓意生生不息、连绵不断，也体现装饰秩序中的生命力。",
    digitalMethod: "转译为横向延展的浮雕带，让滚动阅读与枝叶生长同步。",
    image: "/assets/culture/archive-chanzhilian.png",
  },
  {
    era: "清代",
    name: "海水江崖",
    source: "多见于清代服饰、器物与宫廷装饰，承载山海祥云图式。",
    shape: "波涛、山崖、云气层层上升，构成庄重的下缘秩序。",
    meaning: "象征江山永固、天地秩序和仪式服饰中的宏大叙事。",
    digitalMethod: "转译为起伏的底部地形，强化由下而上的视觉力量。",
    image: "/assets/culture/archive-haishui.png",
  },
  {
    era: "当代",
    name: "数字浮雕",
    source: "基于传统纹样、器物肌理和实时图形技术的原创数字转译。",
    shape: "传统线条与计算网格叠合，形成可被触摸唤醒的高度场。",
    meaning: "让传统从静态图案变成可感知、可参与、可再次发生的经验。",
    digitalMethod: "以 WebGL 生成流动显影与浮雕起伏，回应观看者的动作。",
    image: "/assets/culture/archive-digital-relief.png",
  },
];

const aboutSteps = [
  ["取形", "从纹样、器物、营造和技艺中提取可见的形：线条走向、构件层次、表面肌理和时间裂痕。"],
  ["取意", "把自然力量、礼序、生命延展、手工记忆等文化含义压缩为短促而清晰的策展语言。"],
  ["转译", "用实时浮雕、光影显影和滚动节奏重组这些语言，让观看成为一次主动触摸。"],
];

function Mark() {
  return <span className="culture-mark" aria-hidden="true">痕</span>;
}

function routeFromPath() {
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

function Header({ route, go, sound }) {
  return (
    <header className={`culture-header ${route === "home" ? "culture-header--blend" : "culture-header--solid"}`}>
      <button className="culture-brand" onClick={() => go("/")} aria-label="返回首页">
        <Mark />
        <span><b>造物有痕</b><small>传统造物数字展</small></span>
      </button>
      <nav aria-label="主要导航">
        <button className={route === "archive" ? "active" : ""} onClick={() => go("/archive/")}>数字典藏</button>
        <button className={route === "about" ? "active" : ""} onClick={() => go("/about/")}>关于展览</button>
        <div className={`sound-control ${sound.enabled ? "is-on" : ""}`}>
          <button className="sound-toggle" onClick={sound.toggle} aria-pressed={sound.enabled} aria-label={sound.enabled ? "关闭声音" : "开启声音"}>
            <span>{sound.enabled ? "声音 ON" : "开启声音"}</span>
            <i><b /><b /><b /></i>
          </button>
          <label className="sound-volume" aria-label="音量">
            <input type="range" min="0" max="0.8" step="0.01" value={sound.volume} onChange={(event) => sound.setVolume(event.target.value)} />
          </label>
        </div>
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
      <div className="hero-manifesto" style={{ opacity: Math.max(0, Math.min(1, (progress - .35) * 3)) }}>
        <span>序</span>
        <p>传统并非静止的遗产。<br />它在每一次观看、触摸与创造中，重新发生。</p>
      </div>
    </section>
  );
}

function MethodBand() {
  return (
    <section className="translation-band">
      <div>
        <span>数字转译方法</span>
        <h2>不是把传统搬到屏幕上，<br />而是让它重新产生触感。</h2>
      </div>
      <ol>
        {translationSteps.map(([number, title, text]) => (
          <li key={title}>
            <span>{number}</span>
            <b>{title}</b>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Chapter({ chapter, index, active }) {
  return (
    <article className={`culture-chapter ${index % 2 ? "reverse" : ""} ${active ? "is-audible" : ""}`} data-chapter-index={index}>
      <div className="chapter-visual" style={{ "--crop": chapter.position }}>
        <img src={chapter.image} alt="" />
        <span>{chapter.number}</span>
      </div>
      <div className="chapter-copy">
        <span className="eyebrow">第 {String(index + 1).padStart(2, "0")} 章 · {chapter.label}</span>
        <h2>{chapter.title}</h2>
        <p>{chapter.text}</p>
        <dl>
          <div><dt>来源</dt><dd>{chapter.source}</dd></div>
          <div><dt>造型</dt><dd>{chapter.shape}</dd></div>
          <div><dt>寓意</dt><dd>{chapter.meaning}</dd></div>
          <div><dt>转译</dt><dd>{chapter.digitalMethod}</dd></div>
        </dl>
        <ul>{chapter.terms.map((term) => <li key={term}>{term}</li>)}</ul>
      </div>
    </article>
  );
}

function Home({ go, sound, activeChapter, onChapterChange }) {
  const [scroll, setScroll] = useState(0);
  useEffect(() => {
    const update = () => setScroll(scrollY);
    addEventListener("scroll", update, { passive: true });
    update();
    return () => removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    const sections = [...document.querySelectorAll(".culture-chapter")];
    const resetPrelude = () => {
      const chapterList = document.querySelector(".chapter-list");
      if (chapterList && scrollY < chapterList.offsetTop - innerHeight * 0.45) onChapterChange(-1);
    };
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) onChapterChange(Number(visible.target.dataset.chapterIndex));
    }, { rootMargin: "-22% 0px -22%", threshold: [0.2, 0.42, 0.65] });
    sections.forEach((section) => observer.observe(section));
    addEventListener("scroll", resetPrelude, { passive: true });
    return () => {
      observer.disconnect();
      removeEventListener("scroll", resetPrelude);
    };
  }, [onChapterChange]);
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  const reliefProgress = (scroll / maxScroll) * 10;

  return (
    <main className={`home-page ${sound.enabled ? "sound-enabled" : ""}`}>
      <div className={`global-relief ${scroll > innerHeight * 1.7 ? "global-relief--overlay" : ""} ${sound.enabled ? "is-listening" : ""}`}>
        <Relief progress={reliefProgress} />
      </div>
      <Hero scroll={scroll} />
      <aside className={`soundscape-status ${sound.enabled ? "is-visible" : ""}`} aria-live="polite">
        <span>{sound.voice ? `正在聆听 · ${sound.voice.name}` : "环境声场"}</span>
        <small>{sound.voice?.color || "移动鼠标，唤醒浮雕声纹"}</small>
        <i><b /><b /><b /><b /><b /></i>
      </aside>
      <section className="culture-intro">
        <span>形 · 意 · 工 · 时</span>
        <h2>一部造物史，<br />也是中国人理解世界的方式。</h2>
        <p>我们从纹样、器物、营造与技艺出发，以当代数字语言重新观看那些被双手、材料与时间共同塑造的文化痕迹。</p>
      </section>
      <MethodBand />
      <section className="chapter-list">
        {chapters.map((chapter, index) => <Chapter chapter={chapter} index={index} active={activeChapter === index} key={chapter.title} />)}
      </section>
      <section className="craft-process">
        <div className="process-image">
          <img src="/assets/culture/home-process-v2.png" alt="" />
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
        <span>数字典藏 · 〇八则</span>
        <h2>在传统留下的痕迹里，<br />看见仍在发生的创造。</h2>
        <button onClick={() => go("/archive/")}>进入数字典藏 <span>↗</span></button>
      </section>
    </main>
  );
}

function Archive() {
  return (
    <main className="archive-page">
      <section className="archive-hero">
        <img src="/assets/culture/hero-archive.png" alt="" />
        <div>
          <span>数字典藏 · 〇八则</span>
          <h1>纹样有源，<br />造物有序。</h1>
          <p>从先秦云雷到当代数字浮雕，八个条目串联传统造物的形、意、材料与转译方式。</p>
        </div>
      </section>
      <section className="archive-gallery" aria-label="数字典藏条目">
        {archive.map((item, index) => (
          <article className="archive-card" key={item.name}>
            <div className="archive-card-media">
              <img src={item.image} alt="" />
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>
            <div className="archive-card-copy">
              <small>{item.era}</small>
              <h2>{item.name}</h2>
              <dl>
                <div><dt>来源</dt><dd>{item.source}</dd></div>
                <div><dt>造型</dt><dd>{item.shape}</dd></div>
                <div><dt>寓意</dt><dd>{item.meaning}</dd></div>
                <div><dt>数字转译</dt><dd>{item.digitalMethod}</dd></div>
              </dl>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

function About() {
  return (
    <main className="about-culture">
      <section className="about-hero">
        <img src="/assets/culture/home-about-v2.png" alt="" />
        <div>
          <span>关于展览</span>
          <h1>让传统从被观看的对象，<br />变成可以被感知的经验。</h1>
        </div>
      </section>
      <section className="about-statement">
        <p>“造物有痕”是一场关于中国传统造物的数字叙事实验。它不复刻某一件具体文物，而是从纹样、器物、建筑与手工技艺中提取共同的文化线索。</p>
        <p>首页的实时浮雕回应“触摸”这一最原始的认知方式。鼠标经过之处，形体从平面中浮现，观看者也由旁观者成为唤醒纹理的人。</p>
      </section>
      <section className="about-method">
        {aboutSteps.map(([title, text], index) => (
          <article key={title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h2>{title}</h2>
            <p>{text}</p>
          </article>
        ))}
      </section>
      <section className="about-boundary">
        <span>创作边界</span>
        <p>本作品中的图像素材为原创数字视觉，用于说明传统造物语言的再设计方法；它们不是文物照片，也不作为具体馆藏复原。作品重点在于把传统形态转化为可交互、可感知的当代数字体验。</p>
      </section>
    </main>
  );
}

export function Site() {
  const [route, go] = useRoute();
  const [activeChapter, setActiveChapter] = useState(-1);
  const sound = useSoundscape({ activeChapter, active: route === "home" });
  const page = useMemo(() => {
    if (route === "archive") return <Archive />;
    if (route === "about") return <About />;
    return <Home go={go} sound={sound} activeChapter={activeChapter} onChapterChange={setActiveChapter} />;
  }, [route, activeChapter, sound.enabled, sound.voice]);

  return (
    <div className={`culture-site route-${route}`}>
      <Header route={route} go={go} sound={sound} />
      {page}
      <Cursor />
    </div>
  );
}
