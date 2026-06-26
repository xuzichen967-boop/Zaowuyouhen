import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { toBlob } from "html-to-image";
import { GuideProvider, useGuide } from "./GuideContext.jsx";
import { archiveItems, chapters, profiles, sourceRefs, translationSteps } from "./data/culture.js";
import { useSoundscape } from "./useSoundscape.js";
import "./site.css";

const Relief = lazy(() => import("./App.jsx").then((module) => ({ default: module.Relief })));

function parseRoute() {
  const parts = location.pathname.split("/").filter(Boolean);
  if (parts[0] === "chapters") return { name: "chapter", slug: parts[1] };
  if (parts[0] === "archive" && parts[1]) return { name: "archive-detail", slug: parts[1] };
  if (parts[0] === "archive") return { name: "archive" };
  if (parts[0] === "profile") return { name: "profile" };
  if (parts[0] === "about") return { name: "about" };
  return { name: "home" };
}

function useRoute() {
  const [route, setRoute] = useState(parseRoute);
  useEffect(() => {
    const update = () => setRoute(parseRoute());
    addEventListener("popstate", update);
    return () => removeEventListener("popstate", update);
  }, []);
  const go = (path) => {
    history.pushState({}, "", path);
    setRoute(parseRoute());
    const anchor = path.includes("#") ? path.split("#")[1] : "";
    if (anchor) requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth" })));
    else scrollTo({ top: 0, behavior: "instant" });
  };
  return [route, go];
}

function Mark() { return <span className="culture-mark" aria-hidden="true">痕</span>; }

function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    const move = (event) => ref.current?.style.setProperty("transform", `translate3d(${event.clientX}px,${event.clientY}px,0)`);
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);
  return <span ref={ref} className="culture-cursor" />;
}

function ProgressRail({ go }) {
  const { progress, state } = useGuide();
  return (
    <button className="guide-progress" onClick={() => go(progress === 4 ? "/profile/" : "/#guide-path")} aria-label={`导览进度 ${progress}/4`}>
      <span>导览进度</span><b>{String(progress).padStart(2, "0")} / 04</b>
      <i>{chapters.map((chapter) => <em className={state.completed.includes(chapter.slug) ? "done" : ""} key={chapter.slug} />)}</i>
    </button>
  );
}

function Header({ route, go, sound }) {
  const { progress } = useGuide();
  const solid = route.name !== "home";
  return (
    <header className={`culture-header ${solid ? "culture-header--solid" : "culture-header--blend"}`}>
      <button className="culture-brand" onClick={() => go("/")} aria-label="返回首页"><Mark /><span><b>造物有痕</b><small>博物馆数字导览</small></span></button>
      <ProgressRail go={go} />
      <nav aria-label="主要导航">
        <button onClick={() => go("/#guide-path")}>探索路径</button>
        <button className={route.name.startsWith("archive") ? "active" : ""} onClick={() => go("/archive/")}>数字典藏</button>
        <button className={route.name === "profile" ? "active" : ""} onClick={() => go("/profile/")}>我的档案 {progress === 4 ? "· 已解锁" : ""}</button>
        <button className={route.name === "about" ? "active" : ""} onClick={() => go("/about/")}>关于展览</button>
        <button className="sound-toggle" onClick={sound.toggle} aria-pressed={sound.enabled} aria-label={sound.enabled ? "关闭声音" : "开启声音"}>{sound.enabled ? "声音 ON" : "开启声音"}</button>
      </nav>
    </header>
  );
}

function ReliefLayer({ progress = 0, className = "" }) {
  return <div className={`global-relief ${className}`}><Suspense fallback={null}><Relief progress={progress} /></Suspense></div>;
}

function Hero({ go }) {
  const { start } = useGuide();
  const begin = () => { start(); document.querySelector("#guide-path")?.scrollIntoView({ behavior: "smooth" }); };
  return (
    <section className="culture-hero">
      <div className="hero-copy"><p>中国传统造物博物馆数字导览</p><h1 className="hero-title-art"><img src="/assets/culture/hero-title-art.png" alt="造物有痕" /></h1><div className="hero-note"><span>以数字浮雕</span><span>唤醒形与意</span></div></div>
      <button className="primary-pill hero-start" onClick={begin}>开始导览 <span>01—04</span></button>
      <div className="hero-flow-brief" aria-label="导览主线"><span>导览主线</span><p>完成四章观察，浏览数字典藏，生成你的个人造物档案。</p></div>
      <div className="hero-instruction"><span>移动鼠标，触摸沉睡的纹理</span><i /></div>
      <div className="hero-manifesto"><span>序</span><p>传统并非静止的遗产。<br />它在每一次观看、触摸与创造中，重新发生。</p></div>
    </section>
  );
}

function ChapterCard({ chapter, index, go, active }) {
  const { state, select } = useGuide();
  const done = state.completed.includes(chapter.slug);
  const enter = () => go(`/chapters/${chapter.slug}/`);
  const chooseTerm = (term) => {
    select(chapter.slug, term);
    enter();
  };
  return (
    <article className={`culture-chapter ${index % 2 ? "reverse" : ""} ${active ? "is-audible" : ""}`} data-chapter-index={index}>
      <button className="chapter-visual" onClick={enter} aria-label={`进入${chapter.label}导览`}>
        <img src={chapter.image} alt={chapter.alt} loading="lazy" /><span>{done ? "已阅" : chapter.number}</span><i>进入导览</i>
      </button>
      <div className="chapter-copy"><span className="eyebrow">第 {String(index + 1).padStart(2, "0")} 章 · {chapter.label}</span><button className="chapter-title-link" onClick={enter}><h2>{chapter.title}</h2><span>进入本章 ↗</span></button><p>{chapter.text}</p>
        <dl><div><dt>来源</dt><dd>{chapter.source}</dd></div><div><dt>造型</dt><dd>{chapter.shape}</dd></div><div><dt>寓意</dt><dd>{chapter.meaning}</dd></div></dl>
        <ul>{chapter.terms.map((term) => <li key={term}><button onClick={() => chooseTerm(term)} aria-label={`选择${term}并进入${chapter.label}导览`}>{term}</button></li>)}</ul>
      </div>
    </article>
  );
}

function Home({ go, sound, activeChapter, setActiveChapter }) {
  const [scroll, setScroll] = useState(0);
  useEffect(() => {
    const update = () => setScroll(scrollY);
    addEventListener("scroll", update, { passive: true }); update();
    return () => removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    const nodes = [...document.querySelectorAll(".culture-chapter")];
    const observer = new IntersectionObserver((entries) => {
      const hit = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (hit) setActiveChapter(Number(hit.target.dataset.chapterIndex));
    }, { rootMargin: "-25% 0px -25%", threshold: [.25, .55] });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [setActiveChapter]);
  const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  return (
    <main className={`home-page ${sound.enabled ? "sound-enabled" : ""}`}>
      <ReliefLayer progress={(scroll / max) * 10} className={scroll > innerHeight * 1.6 ? "global-relief--overlay" : ""} />
      <Hero go={go} />
      <section className="culture-intro"><span>形 · 意 · 工 · 时</span><h2>一部造物史，<br />也是中国人理解世界的方式。</h2><p>从纹样、器物、营造与技艺出发，以当代数字语言重新观看那些被双手、材料与时间共同塑造的文化痕迹。</p></section>
      <section className="translation-band"><div><span>数字转译方法</span><h2>不是把传统搬到屏幕上，<br />而是让它重新产生触感。</h2></div><ol>{translationSteps.map(([n, t, p]) => <li key={t}><span>{n}</span><b>{t}</b><p>{p}</p></li>)}</ol></section>
      <section className="chapter-list" id="guide-path">{chapters.map((chapter, index) => <ChapterCard chapter={chapter} index={index} active={activeChapter === index} go={go} key={chapter.slug} />)}</section>
      <section className="culture-ending"><span>数字典藏 · 〇八则</span><h2>完成四章探索，<br />留下属于你的造物档案。</h2><button className="primary-pill" onClick={() => go("/archive/")}>进入数字典藏 <span>↗</span></button></section>
    </main>
  );
}

function ChapterDetail({ chapter, go }) {
  const { state, select, complete } = useGuide();
  const [stage, setStage] = useState(0);
  const [visited, setVisited] = useState([0]);
  if (!chapter) return <NotFound go={go} />;
  const chooseStage = (next) => { setStage(next); setVisited((items) => [...new Set([...items, next])]); };
  const selection = state.selections[chapter.slug];
  const currentStage = chapter.stages[stage];
  const isArchitecture = chapter.slug === "architecture";
  const ready = visited.length === chapter.stages.length && selection;
  const showNextStage = () => chooseStage((stage + 1) % chapter.stages.length);
  const finish = () => { complete(chapter.slug); const index = chapters.indexOf(chapter); go(index < chapters.length - 1 ? `/chapters/${chapters[index + 1].slug}/` : "/archive/"); };
  return (
    <main className="detail-page">
      <ReliefLayer progress={stage * .8} className="detail-relief" />
      <section className="detail-hero"><div><span>第 {String(chapters.indexOf(chapter) + 1).padStart(2, "0")} 章 · {chapter.label}</span><h1>{chapter.title}</h1><p>{chapter.text}</p><button className="chapter-scroll-cue" onClick={() => document.querySelector(".detail-workbench")?.scrollIntoView({ behavior: "smooth" })}>向下完成本章观察 <span>03 层 · 01 项选择</span></button></div><img src={chapter.detailImage} alt={chapter.alt} /></section>
      <section className={`detail-workbench ${isArchitecture ? "architecture-workbench" : ""}`}>
        {isArchitecture ? <figure className="stage-media stage-media-static"><img src={currentStage.image} alt={`${chapter.label}案例观察：${currentStage.title}`} /><span>{String(stage + 1).padStart(2, "0")} / 03 · 案例观察</span></figure> : <button className="stage-media" onClick={showNextStage} aria-label={`当前为${currentStage.label}，点击切换下一层观察`}><img src={currentStage.image} alt={`${chapter.label}导览：${currentStage.label}`} /><span>{String(stage + 1).padStart(2, "0")} / 03 · 点击切换</span></button>}
        <div className="stage-panel"><span className="eyebrow">{isArchitecture ? "营造三种尺度" : "交互观察台"}</span><h2>{currentStage.title}</h2><p>{currentStage.text}</p>
          {currentStage.focus && <div className="observation-focus"><span>观察重点</span><p>{currentStage.focus}</p></div>}
          <div className={`stage-tabs ${chapter.slug === "architecture" ? "structure-tabs" : ""}`} role="tablist" aria-label={`${chapter.label}观察层级`}>{chapter.stages.map((item, index) => <button role="tab" aria-selected={stage === index} disabled={chapter.slug === "craft" && index > Math.max(...visited) + 1} className={stage === index ? "active" : ""} onClick={() => chooseStage(index)} key={item.id}><span>{String(index + 1).padStart(2, "0")}</span>{item.label}</button>)}</div>
          {currentStage.evidence && <aside className="stage-evidence"><div><span>{currentStage.period}</span><b>{currentStage.caseStudy}</b><p>{currentStage.evidence}</p></div><a href={currentStage.sourceUrl} target="_blank" rel="noreferrer">{currentStage.sourceName} ↗</a><small>案例用于建立历史语境；本页图像为原创生成视觉，不作为具体建筑复原。</small></aside>}
          <div className="selection-block"><b>{chapter.selectionPrompt || "留下你的选择"}</b><div>{chapter.terms.map((term) => <button className={selection === term ? "selected" : ""} onClick={() => select(chapter.slug, term)} key={term}>{term}</button>)}</div>{chapter.selectionInsights?.[selection] && <p className="selection-insight">{chapter.selectionInsights[selection]}</p>}</div>
          <button className="primary-pill complete-button" disabled={!ready} onClick={finish}>{ready ? (isArchitecture ? "收录结论并继续" : "完成本章并继续") : `还需观察 ${chapter.stages.length - visited.length} 层并选择一项`}</button>
        </div>
      </section>
    </main>
  );
}

function Archive({ go }) {
  const [query, setQuery] = useState(""); const [era, setEra] = useState("全部"); const [material, setMaterial] = useState("全部"); const [theme, setTheme] = useState("全部");
  const eras = ["全部", ...new Set(archiveItems.map((item) => item.era))];
  const materials = ["全部", ...new Set(archiveItems.map((item) => item.material))];
  const themes = ["全部", ...new Set(archiveItems.map((item) => item.theme))];
  const items = archiveItems.filter((item) => (era === "全部" || item.era === era) && (material === "全部" || item.material === material) && (theme === "全部" || item.theme === theme) && `${item.name}${item.source}${item.meaning}`.includes(query));
  return <main className="archive-page"><section className="archive-hero"><img src="/assets/culture/hero-archive.png" alt="传统纹样数字典藏视觉" /><div><span>数字典藏 · 〇八则</span><h1>纹样有源，<br />造物有序。</h1><p>从先秦云雷到当代数字浮雕，以年代、材料和寓意重新进入传统造物。</p><div className="archive-flow-note"><span>档案线索</span><p>浏览过的典藏会成为本次档案足迹，帮助解释你的观看倾向。</p></div></div></section>
    <section className="archive-tools"><label>检索典藏<input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="输入纹样或寓意" /></label>{[["年代", eras, era, setEra], ["材料", materials, material, setMaterial], ["主题", themes, theme, setTheme]].map(([label, values, value, setter]) => <label key={label}>{label}<select value={value} onChange={(e) => setter(e.target.value)}>{values.map((item) => <option key={item}>{item}</option>)}</select></label>)}<button onClick={() => { setQuery(""); setEra("全部"); setMaterial("全部"); setTheme("全部"); }}>清空</button><span>{items.length} 则结果</span></section>
    <section className="archive-grid">{items.map((item, index) => <button className="archive-tile" onClick={() => go(`/archive/${item.slug}/`)} key={item.slug}><div><img src={item.image} alt={item.alt} loading="lazy" /><span>{String(index + 1).padStart(2, "0")}</span></div><small>{item.era} · {item.material}</small><h2>{item.name}</h2><p>{item.meaning}</p></button>)}</section></main>;
}

function ArchiveDetail({ item, go }) {
  const { visitArchive } = useGuide();
  useEffect(() => { if (item) visitArchive(item.slug); }, [item]);
  if (!item) return <NotFound go={go} />;
  const related = chapters.find((chapter) => chapter.slug === item.chapter);
  return <main className="archive-detail"><section className="archive-detail-hero"><img src={item.image} alt={item.alt} /><div><span>{item.era} · {item.material} · {item.theme}</span><h1>{item.name}</h1><p>{item.meaning}</p></div></section><section className="evidence-panel"><div><span>01</span><h2>来源</h2><p>{item.source}</p></div><div><span>02</span><h2>造型</h2><p>{item.shape}</p></div><div><span>03</span><h2>数字转译</h2><p>{item.digitalMethod}</p></div></section><section className="source-panel"><div><span>内容边界</span><h2>史实、策展与生成视觉</h2><p>本条目的历史描述用于建立文化语境；寓意为策展性解释；页面图像为原创生成视觉，不作为具体馆藏复原。</p></div><div><span>权威入口</span>{sourceRefs.map((source) => <a href={source.url} target="_blank" rel="noreferrer" key={source.name}>{source.name} ↗</a>)}</div></section><button className="primary-pill detail-next" onClick={() => go(`/chapters/${related.slug}/`)}>回到相关章节 · {related.label}</button></main>;
}

function Profile({ go }) {
  const { progress, state, result, reset } = useGuide();
  const card = useRef(null);
  const posterUrlRef = useRef("");
  const [exporting, setExporting] = useState(false);
  const [exportStatus, setExportStatus] = useState("");
  const [posterUrl, setPosterUrl] = useState("");
  const locked = progress < 4;
  const posterName = result ? `造物有痕-${result.name}-海报.png` : "造物有痕-个人档案海报.png";

  useEffect(() => () => {
    if (posterUrlRef.current) URL.revokeObjectURL(posterUrlRef.current);
  }, []);

  const download = async () => {
    if (!card.current || exporting) return;
    setExporting(true);
    setExportStatus("正在生成海报 PNG...");
    try {
      await document.fonts.ready;
      await Promise.all([...card.current.querySelectorAll("img")].map((image) => (
        image.complete && image.naturalWidth > 0 ? Promise.resolve() : image.decode()
      )));
      const blob = await toBlob(card.current, { pixelRatio: 2, cacheBust: true, backgroundColor: "#14110f" });
      if (!blob) throw new Error("海报生成失败");
      if (posterUrlRef.current) URL.revokeObjectURL(posterUrlRef.current);
      const url = URL.createObjectURL(blob);
      posterUrlRef.current = url;
      setPosterUrl(url);
      const link = document.createElement("a");
      link.href = url;
      link.download = posterName;
      link.rel = "noopener";
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setExportStatus("海报已生成。若浏览器没有自动保存，请点击备用下载。");
    } catch (error) {
      console.error(error);
      setExportStatus("导出失败：请稍后重试，或先截图当前海报。");
    } finally {
      setExporting(false);
    }
  };
  if (locked) return <main className="profile-page profile-locked"><span>个人造物档案</span><h1>尚有 {4 - progress} 章<br />等待探索。</h1><p>完成纹样、器物、营造与技艺四章，系统将依据你的选择生成一份当次导览档案。</p><button className="primary-pill" onClick={() => go("/#guide-path")}>继续探索 <span>{progress}/4</span></button></main>;
  const chapter = chapters.find((item) => item.slug === result.chapter); const recommendation = archiveItems.find((item) => item.chapter === result.chapter) || archiveItems[0];
  const conclusions = chapters.map((item) => item.selectionInsights?.[state.selections[item.slug]]).filter(Boolean);
  return <main className="profile-page"><section className="profile-heading"><span>个人造物档案 · 已生成</span><h1>你是<br />{result.name}</h1><p>{result.line}</p><div className="profile-rationale"><span>生成依据</span><p>系统依据四章完成度、你的选择和典藏足迹生成本次角色；刷新页面后档案会重置。</p></div><div className="profile-summary"><span>完成章节</span><b>04 / 04</b><span>典藏足迹</span><b>{String(state.archiveVisits.length).padStart(2, "0")}</b></div></section><section className={`profile-poster poster-${result.key}`} ref={card}><img className="poster-bg" src={result.posterImage || result.image} alt={`${result.name}专属海报主视觉`} /><div className="poster-scrim" aria-hidden="true" /><header><Mark /><span>{result.posterLabel}</span><b>{result.posterCode}</b></header><div className="poster-index" aria-hidden="true">{result.name.slice(0, 1)}</div><div className="poster-title"><small>PERSONAL ZAOWU FILE</small><h2>{result.name}</h2><p>{result.line}</p><ul>{result.terms.map((term) => <li key={term}>{term}</li>)}</ul></div><dl className="poster-meta"><div><dt>主导章节</dt><dd>{chapter.label} · {chapter.title}</dd></div><div><dt>你的选择</dt><dd>{Object.values(state.selections).join(" · ")}</dd></div>{conclusions.length > 0 && <div><dt>观看结论</dt><dd>{conclusions.slice(0, 2).join(" / ")}</dd></div>}<div><dt>推荐典藏</dt><dd>{recommendation.name}</dd></div></dl><footer><span>仅记录本次导览，不上传或长期保存</span><span>{new Date().getFullYear()} / ZAOWU TRACE</span></footer></section><div className="profile-actions"><button className="primary-pill" onClick={download} disabled={exporting}>{exporting ? "正在生成海报..." : "导出海报 PNG"}</button><button onClick={() => { reset(); go("/"); }}>重新开始</button>{exportStatus && <p className="poster-export-status" role="status">{exportStatus}</p>}{posterUrl && <a className="poster-download-link" href={posterUrl} download={posterName}>备用下载生成海报</a>}</div></main>;
}

function About() {
  return <main className="about-culture"><section className="about-hero"><img src="/assets/culture/home-about-v2.png" alt="传统造物材料与数字浮雕结合的展览视觉" /><div><span>关于展览</span><h1>让传统从被观看的对象，<br />变成可以被感知的经验。</h1></div></section><section className="about-statement"><p>“造物有痕”面向博物馆访客，将纹样、器物、营造与技艺重组为一条可参与的数字导览路径。</p><p>访客通过观察、选择和比较完成四章探索，并获得当次个人造物档案，让文化理解留下可见结果。</p></section><section className="about-method">{[["场景", "博物馆展厅大屏与电脑导览"], ["机制", "实时浮雕、分层观察与生成档案"], ["价值", "把观看转化为主动认知与复访线索"]].map(([title, text], index) => <article key={title}><span>0{index + 1}</span><h2>{title}</h2><p>{text}</p></article>)}</section><section className="about-boundary"><span>创作边界</span><p>历史描述、策展解释与原创生成视觉在内容中明确区分。图像用于说明传统造物语言的数字转译方法，不作为具体馆藏复原。</p></section></main>;
}

function NotFound({ go }) { return <main className="not-found"><span>路径未找到</span><h1>这一页尚未留下痕迹。</h1><button className="primary-pill" onClick={() => go("/")}>返回首页</button></main>; }

function SiteInner() {
  const [route, go] = useRoute(); const [activeChapter, setActiveChapter] = useState(-1);
  const chapterIndex = route.name === "chapter" ? chapters.findIndex((chapter) => chapter.slug === route.slug) : activeChapter;
  const sound = useSoundscape({ activeChapter: chapterIndex, active: route.name === "home" || route.name === "chapter" });
  let page;
  if (route.name === "chapter") page = <ChapterDetail key={route.slug} chapter={chapters.find((chapter) => chapter.slug === route.slug)} go={go} />;
  else if (route.name === "archive") page = <Archive go={go} />;
  else if (route.name === "archive-detail") page = <ArchiveDetail item={archiveItems.find((item) => item.slug === route.slug)} go={go} />;
  else if (route.name === "profile") page = <Profile go={go} />;
  else if (route.name === "about") page = <About />;
  else page = <Home go={go} sound={sound} activeChapter={activeChapter} setActiveChapter={setActiveChapter} />;
  return <div className={`culture-site route-${route.name}`}><Header route={route} go={go} sound={sound} />{page}<Cursor /></div>;
}

export function Site() { return <GuideProvider><SiteInner /></GuideProvider>; }
