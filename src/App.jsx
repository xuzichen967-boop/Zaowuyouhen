import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";

const projects = [
  ["Louis Vuitton VIA", "Web Experience", "Explore the Maison's Web3 vision through its first digital trunk.", "/media/project-1.jpg"],
  ["David Whyte Experience", "Web Experience", "Step into poetry through a journey capturing life's profound moments.", "/media/project-2.jpg"],
  ["Cartier Above the Clouds", "E-Shop", "Redefining elegance with an immersive end-of-year campaign.", "/media/project-3.jpg"],
  ["Chartogne Taillet", "Web Experience", "A tactile story through the heritage and vineyards of Champagne.", "/media/project-4.jpg"],
  ["Cartier in Time", "Web Experience", "A timeless digital journey shaped around precision and memory.", "/media/project-5.jpg"],
  ["Aten7 Archives", "Web Experience", "An atmospheric archive uncovering the rise of an artificial intelligence.", "/media/project-2.jpg"],
  ["Dioriviera", "Web Experience", "An exquisite 3D journey where visionary designs come to life.", "/media/project-7.jpg"],
  ["Longines Spirit", "Web Experience", "Aviation pioneers, precision and innovation in motion.", "/media/project-8.jpg"],
];

function Mark({ light = false }) {
  return <span className={`mark ${light ? "mark--light" : ""}`} aria-hidden="true">IG</span>;
}

function FixedUi({ page, setPage, sound, setSound }) {
  if (page === "projects") return null;
  return (
    <>
      <button className="nav-about" onClick={() => setPage(page === "studio" ? "home" : "studio")}>
        {page === "studio" ? "Close" : "About"} <Mark light={page === "studio"} />
      </button>
      {page === "home" && (
        <button className="projects-link" onClick={() => setPage("projects")}>
          See all projects <span>↗</span>
        </button>
      )}
      <button className={`sound ${page === "studio" ? "light" : ""}`} onClick={() => setSound(!sound)}>
        {sound ? "On" : "Off"} <i />
      </button>
    </>
  );
}

function Intro({ done }) {
  return (
    <div className={`intro ${done ? "intro--done" : ""}`}>
      <div className="brand"><Mark /><span>IMMERSIVE GARDEN</span></div>
    </div>
  );
}

export function Relief({ progress, interactive = true }) {
  const host = useRef(null);
  const progressRef = useRef(progress);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    const el = host.current;
    if (!el) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, el.clientWidth / el.clientHeight, 5, 20);
    camera.position.set(0, 0, 15);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.35));
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(renderer.domElement);

    const pointer = new THREE.Vector2();
    const pointerTarget = new THREE.Vector2();
    const flowMouse = new THREE.Vector2();
    const previousFlowMouse = new THREE.Vector2();
    const flowVelocity = new THREE.Vector2();
    const ambientMouse = new THREE.Vector2(-1, -1);
    const ambientVelocity = new THREE.Vector2(1, 1);
    const materials = [];
    const bakeTextures = new Set();
    let model = null;
    let disposed = false;
    let hasPointer = false;
    const ambientEnabled = !new URLSearchParams(location.search).has("noAmbient");
    let ambientStart = new THREE.Vector2();
    let ambientEnd = new THREE.Vector2();
    let ambientStartedAt = performance.now();
    let ambientDuration = 800;
    let ambientPauseUntil = 0;

    const plaster = new THREE.TextureLoader().load("/assets/plaster.jpg");
    plaster.wrapS = plaster.wrapT = THREE.RepeatWrapping;
    plaster.colorSpace = THREE.NoColorSpace;
    const flowNoise = new THREE.TextureLoader().load("/assets/flow-noise.png");
    flowNoise.wrapS = flowNoise.wrapT = THREE.RepeatWrapping;
    flowNoise.colorSpace = THREE.NoColorSpace;

    const flowOptions = {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.HalfFloatType,
      depthBuffer: false,
      stencilBuffer: false,
    };
    let flowRead = new THREE.WebGLRenderTarget(256, 256, flowOptions);
    let flowWrite = new THREE.WebGLRenderTarget(256, 256, flowOptions);
    const flowScene = new THREE.Scene();
    const flowCamera = new THREE.Camera();
    const flowMaterial = new THREE.ShaderMaterial({
      uniforms: {
        tPrevious: { value: flowRead.texture },
        uMouse: { value: new THREE.Vector2(-1, -1) },
        uVelocity: { value: flowVelocity },
        uMouse2: { value: ambientMouse },
        uVelocity2: { value: ambientVelocity },
        tNoise: { value: flowNoise },
        uTime: { value: 0 },
        uAspect: { value: el.clientWidth / el.clientHeight },
        uFalloff: { value: 0.095 },
        uAlpha: { value: 1 },
        uDissipation: { value: 0.953 },
        uDeltaMult: { value: 1 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D tPrevious;
        uniform sampler2D tNoise;
        uniform vec2 uMouse;
        uniform vec2 uVelocity;
        uniform vec2 uMouse2;
        uniform vec2 uVelocity2;
        uniform float uTime;
        uniform float uAspect;
        uniform float uFalloff;
        uniform float uAlpha;
        uniform float uDissipation;
        uniform float uDeltaMult;
        varying vec2 vUv;

        vec4 getStamp(vec2 velocity, vec2 mouse) {
          vec2 cursor = vUv - mouse;
          cursor.x *= uAspect;
          velocity *= 50.0;
          float magnitude = 1.0 - pow(1.0 - min(1.0, length(velocity)), 2.0);
          vec4 stamp = vec4(velocity, magnitude, 1.0);
          float falloff = smoothstep(uFalloff, 0.0, length(cursor)) * uAlpha;
          return stamp * falloff;
        }

        void main() {
          vec4 data = texture2D(tPrevious, vUv);
          float friction = (1.0 / uDissipation) - 1.0;
          float dissipation = 1.0 / (1.0 + (uDeltaMult * friction));
          data *= dissipation;
          float noise = 0.15 + 0.85 * smoothstep(
            0.4,
            1.0,
            texture2D(tNoise, (vUv * vec2(uAspect, 1.0)) * 0.8 + vec2(0.01) * uTime).g
          );
          float ambientNoise = smoothstep(
            0.4,
            1.0,
            texture2D(tNoise, (vUv * vec2(uAspect, 1.0)) * 0.35 + vec2(0.01) * uTime).g
          );
          data += getStamp(uVelocity, uMouse) * noise * uDeltaMult;
          vec4 ambientStamp = getStamp(uVelocity2, uMouse2) * 3.0;
          ambientStamp.a = ambientStamp.b;
          ambientStamp.rg *= 0.0;
          data += ambientStamp * ambientNoise * uDeltaMult;
          data = min(data, vec4(1.0));
          data.rgb = max(data.rgb, vec3(-1.0));
          gl_FragColor = data;
        }
      `,
      depthTest: false,
      depthWrite: false,
    });
    const flowGeometry = new THREE.PlaneGeometry(2, 2);
    flowScene.add(new THREE.Mesh(flowGeometry, flowMaterial));

    const vertexShader = `
      uniform sampler2D tFlow;
      varying vec2 vUv;
      varying vec3 vWorld;
      varying float vExtrude;

      void main() {
        vUv = uv;
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorld = world.xyz;
        vec4 clip = projectionMatrix * viewMatrix * world;
        vec2 screenUv = clip.xy / clip.w * 0.5 + 0.5;
        vec4 flow = texture2D(tFlow, screenUv);
        vExtrude = mix(flow.b, flow.a, 0.5) * 2.0;
        vec3 pos = position;
        pos.z *= mix(0.05, 1.0, vExtrude);
        pos.xy *= 1.004;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `;

    const fragmentShader = `
      uniform sampler2D tBake1;
      uniform sampler2D tBake2;
      uniform sampler2D tPlaster;
      uniform sampler2D tFlow;
      uniform vec2 uResolution;
      varying vec2 vUv;
      varying vec3 vWorld;
      varying float vExtrude;

      vec3 toSRGB(vec3 value) {
        return mix(
          pow(value, vec3(0.41666)) * 1.055 - vec3(0.055),
          value * 12.92,
          lessThanEqual(value, vec3(0.0031308))
        );
      }

      void main() {
        vec2 flowUv = gl_FragCoord.xy / uResolution;
        vec4 flow = texture2D(tFlow, flowUv);
        float extrude = mix(flow.b, flow.a, 0.5) * 2.0;
        vec3 bake1 = toSRGB(texture2D(tBake1, vUv).rgb);
        vec3 bake2 = toSRGB(texture2D(tBake2, vUv).rgb);
        float level1 = bake2.g;
        float level2 = bake2.r;
        float level3 = bake1.b;
        float level4 = bake1.g;
        float level5 = bake1.r;

        float o = 0.54504;
        o = mix(o, level1, smoothstep(0.0, 0.2, extrude));
        o = mix(o, level2, smoothstep(0.2, 0.4, extrude));
        o = mix(o, level3, smoothstep(0.4, 0.6, extrude));
        o = mix(o, level4, smoothstep(0.6, 0.8, extrude));
        o = mix(o, level5, smoothstep(0.8, 1.0, extrude));

        float plasterValue = texture2D(tPlaster, vWorld.xy / 10.0).g;
        vec2 screenUv = gl_FragCoord.xy / uResolution;
        float gradient = mix(1.0, 0.5, length(screenUv - vec2(0.0, 0.8)));
        vec3 color = vec3(o) * plasterValue;
        color += gradient * 0.12;
        color = color * 0.6 + 0.4;
        gl_FragColor = vec4(color, 1.0);
      }
    `;

    const backgroundMaterial = new THREE.ShaderMaterial({
      uniforms: {
        tPlaster: { value: plaster },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D tPlaster;
        varying vec2 vUv;
        void main() {
          float plasterValue = texture2D(tPlaster, vUv).g;
          float gradient = mix(1.0, 0.5, length(vUv - vec2(0.0, 0.8)));
          vec3 color = vec3(0.54504) * plasterValue;
          color += gradient * 0.12;
          color = color * 0.6 + 0.4;
          gl_FragColor = vec4(color, 1.0);
        }
      `,
      depthTest: false,
      depthWrite: false,
    });
    const backgroundGeometry = new THREE.PlaneGeometry(2, 2);
    const backgroundMesh = new THREE.Mesh(backgroundGeometry, backgroundMaterial);
    backgroundMesh.renderOrder = -1;
    scene.add(backgroundMesh);

    const draco = new DRACOLoader();
    draco.setDecoderPath("/draco/");
    const loader = new GLTFLoader();
    loader.setDRACOLoader(draco);
    loader.load("/assets/reliefs-high.glb", (gltf) => {
      if (disposed) {
        gltf.scene.traverse((child) => {
          if (!child.isMesh) return;
          child.geometry?.dispose();
          const sourceMaterials = Array.isArray(child.material) ? child.material : [child.material];
          sourceMaterials.forEach((sourceMaterial) => {
            sourceMaterial?.map?.dispose();
            sourceMaterial?.emissiveMap?.dispose();
            sourceMaterial?.dispose();
          });
        });
        return;
      }

      model = new THREE.Group();
      const rows = [];
      gltf.scene.children.forEach((sourceMesh) => {
        if (!sourceMesh.geometry) return;
        const child = new THREE.Mesh(sourceMesh.geometry);
        child.position.copy(sourceMesh.position);
        child.scale.copy(sourceMesh.scale);
        const row = Math.round(sourceMesh.position.y);
        if (!rows.includes(row)) rows.push(row);
        child.renderOrder = rows.indexOf(row);
        const sourceMaterial = sourceMesh.material;
        if (sourceMaterial.map) bakeTextures.add(sourceMaterial.map);
        if (sourceMaterial.emissiveMap) bakeTextures.add(sourceMaterial.emissiveMap);
        const material = new THREE.ShaderMaterial({
          uniforms: {
            tBake1: { value: sourceMaterial.map },
            tBake2: { value: sourceMaterial.emissiveMap },
            tPlaster: { value: plaster },
            tFlow: { value: flowRead.texture },
            uResolution: { value: new THREE.Vector2(el.clientWidth, el.clientHeight) },
          },
          vertexShader,
          fragmentShader,
          side: THREE.DoubleSide,
        });
        child.material = material;
        materials.push(material);
        model.add(child);
        sourceMaterial.dispose();
      });
      scene.add(model);
      el.classList.add("relief--loaded");
    });

    const onPointerMove = (event) => {
      if (!interactive) return;
      el.style.setProperty("--reveal-x", `${event.clientX}px`);
      el.style.setProperty("--reveal-y", `${event.clientY}px`);
      pointerTarget.set(
        (event.clientX / innerWidth) * 2 - 1,
        -(event.clientY / innerHeight) * 2 + 1,
      );
      if (!hasPointer) {
        pointer.copy(pointerTarget);
        flowMouse.set(pointer.x * 0.5 + 0.5, pointer.y * 0.5 + 0.5);
        previousFlowMouse.copy(flowMouse);
        flowVelocity.set(0, 0);
        hasPointer = true;
      }
    };
    const onPointerLeave = () => {
      hasPointer = false;
      pointerTarget.copy(pointer);
      flowVelocity.set(0, 0);
      flowMaterial.uniforms.uMouse.value.set(-1, -1);
    };
    addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onPointerLeave);

    const resize = () => {
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
      flowMaterial.uniforms.uAspect.value = el.clientWidth / el.clientHeight;
      materials.forEach((material) => {
        material.uniforms.uResolution.value.set(el.clientWidth, el.clientHeight);
      });
    };
    resize();
    addEventListener("resize", resize);

    let frame;
    let previousTime = performance.now();
    const randomDirection = (start = null) => {
      const from = start || new THREE.Vector2(Math.random(), Math.random());
      const centerAngle = Math.atan2(-((from.y * 2) - 1), -((from.x * 2) - 1));
      const angle = centerAngle + (Math.random() - 0.5) * Math.PI * 1.6;
      const radius = 0.7 + Math.random() * 0.2;
      return {
        start: from.clone(),
        end: new THREE.Vector2(
          Math.cos(angle) * radius * 0.5 + 0.5,
          Math.sin(angle) * radius * 0.5 + 0.5,
        ),
      };
    };
    const beginAmbientStroke = (now, from = null) => {
      const direction = randomDirection(from);
      ambientStart.copy(direction.start);
      ambientEnd.copy(direction.end);
      ambientStartedAt = now;
      ambientDuration = 700 + Math.random() * 300;
      ambientPauseUntil = 0;
    };
    beginAmbientStroke(previousTime);

    const render = () => {
      const now = performance.now();
      const deltaMult = Math.min(now - previousTime, 32) / 16;
      previousTime = now;
      pointer.lerp(pointerTarget, 0.72);
      flowMouse.set(pointer.x * 0.5 + 0.5, pointer.y * 0.5 + 0.5);
      const frameVelocity = flowMouse.clone().sub(previousFlowMouse);
      if (frameVelocity.length() > 0.035) frameVelocity.setLength(0.035);
      flowVelocity.lerp(frameVelocity, frameVelocity.length() ? 0.24 : 0.1);
      previousFlowMouse.copy(flowMouse);
      flowMaterial.uniforms.uMouse.value.set(
        hasPointer ? flowMouse.x : -1,
        hasPointer ? flowMouse.y : -1,
      );
      flowMaterial.uniforms.uTime.value = now / 1000;
      flowMaterial.uniforms.uDeltaMult.value = deltaMult;
      if (!ambientEnabled) {
        ambientMouse.set(-1, -1);
      } else if (ambientPauseUntil) {
        ambientMouse.set(-1, -1);
        if (now >= ambientPauseUntil) beginAmbientStroke(now);
      } else {
        const ambientProgress = Math.min((now - ambientStartedAt) / ambientDuration, 1);
        const eased = ambientProgress * ambientProgress * (3 - 2 * ambientProgress);
        ambientMouse.lerpVectors(ambientStart, ambientEnd, eased);
        if (ambientProgress === 1) {
          if (Math.random() < 0.7) {
            beginAmbientStroke(now, ambientEnd);
          } else {
            ambientPauseUntil = now + 1000 + Math.random() * 2000;
          }
        }
      }

      flowMaterial.uniforms.tPrevious.value = flowRead.texture;
      renderer.setRenderTarget(flowWrite);
      renderer.render(flowScene, flowCamera);
      renderer.setRenderTarget(null);
      [flowRead, flowWrite] = [flowWrite, flowRead];
      materials.forEach((material) => {
        material.uniforms.tFlow.value = flowRead.texture;
      });

      if (model) {
        const phase = progressRef.current;
        // Match the source: scrolling down lifts the relief grid, scrolling up reverses it.
        const targetY = phase * 3.1234 * 0.285;
        model.position.y += (targetY - model.position.y) * 0.035;
      }

      renderer.render(scene, camera);
      frame = requestAnimationFrame(render);
    };
    render();

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("mouseleave", onPointerLeave);
      if (model) {
        model.traverse((child) => {
          if (child.isMesh) child.geometry.dispose();
        });
      }
      materials.forEach((material) => material.dispose());
      bakeTextures.forEach((texture) => texture.dispose());
      flowRead.dispose();
      flowWrite.dispose();
      flowGeometry.dispose();
      flowMaterial.dispose();
      backgroundGeometry.dispose();
      backgroundMaterial.dispose();
      plaster.dispose();
      flowNoise.dispose();
      renderer.dispose();
      draco.dispose();
      renderer.domElement.remove();
    };
  }, [interactive]);

  return <div ref={host} className="relief" aria-hidden="true" />;
}

function Home({ setPage, progress, scrollPosition }) {
  const featured = projects.slice(0, 6);
  const stageProgress = Math.min(scrollPosition / (innerHeight * 1.25), 1);

  return (
    <main className="home">
      <div className="home-stage" style={{ "--stage-progress": stageProgress }}>
        <Relief progress={stageProgress} />
        <div className="hero-row" aria-hidden={stageProgress > 0.24}>
          <div className="brand"><Mark /><span>IMMERSIVE GARDEN</span></div>
          <h1>Innovative digital experiences studio</h1>
          <span className="scroll-cue">Scroll down</span>
        </div>
        <section className="manifesto">
          <h2>Transcend anything seen or<br />felt before by crafting<br />unparalleled experiences for<br />ambitious brands.</h2>
        </section>
      </div>

      <div className="stage-scroll" aria-hidden="true" />

      <section className="approach section home-content">
        <span>Our approach</span>
        <h2>A global leader in groundbreaking digital<br />design and strategy, we help<br />forward-thinking clients achieve impact<br />and growth.</h2>
      </section>

      <section className="work">
        {featured.map((project, index) => (
          <article className={`project project--${index % 3}`} key={project[0]}>
            <div className="project-media"><img src={project[3]} alt="" /></div>
            <div className="project-copy">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div><h3>{project[0]}</h3><small>{project[1]}</small></div>
              <p>{project[2]}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="outro section">
        <p>We make digital experiences<br />worth remembering.</p>
        <button onClick={() => setPage("projects")}>See all projects <span>(51)</span></button>
      </section>
      <div className="progress" style={{ transform: `scaleX(${Math.min(stageProgress / 0.7, 1)})` }} />
    </main>
  );
}

function Projects({ setPage }) {
  return (
    <main className="projects-page">
      <header>
        <button className="brand" onClick={() => setPage("home")}><Mark /><span>IMMERSIVE GARDEN</span></button>
        <h1>Projects</h1>
        <button onClick={() => setPage("home")}>Close</button>
      </header>
      <div className="project-grid">
        {projects.map((project, index) => (
          <article key={project[0]}>
            <div className="grid-image"><img src={project[3]} alt="" /></div>
            <div><span>{String(index + 1).padStart(2, "0")}</span><h2>{project[0]}</h2><small>{project[1]}</small></div>
          </article>
        ))}
      </div>
    </main>
  );
}

function Studio({ setPage }) {
  return (
    <main className="studio">
      <header><button className="brand light" onClick={() => setPage("home")}><Mark light /><span>IMMERSIVE GARDEN</span></button></header>
      <section className="studio-hero">
        <p>Paris · Dubai · Worldwide</p>
        <h1>We shape new<br />digital worlds.</h1>
      </section>
      <section className="studio-copy">
        <p>Immersive Garden is an award-winning digital production studio. We combine strategy, design, technology and storytelling to create experiences that move people and ambitious brands forward.</p>
        <div>
          <span>Expertise</span>
          <ul><li>Strategy & Art Direction</li><li>Creative Development</li><li>3D & Interactive Design</li><li>Digital Experiences</li></ul>
        </div>
      </section>
      <footer><span>Let's create something memorable.</span><a href="mailto:hello@immersive-g.com">hello@immersive-g.com</a></footer>
    </main>
  );
}

export function App() {
  const [page, setPage] = useState("home");
  const [sound, setSound] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scrollPosition, setScrollPosition] = useState(0);
  const cursor = useRef(null);
  const isTouch = useMemo(() => "ontouchstart" in window, []);

  useEffect(() => {
    const timer = setTimeout(() => setIntroDone(true), 1300);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    setScrollPosition(0);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max ? scrollY / max : 0);
      setScrollPosition(scrollY);
    };
    const onMove = (event) => {
      if (cursor.current) cursor.current.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`;
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("mousemove", onMove);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("mousemove", onMove);
    };
  }, [page]);

  return (
    <div className={`app page-${page}`}>
      <Intro done={introDone} />
      <FixedUi page={page} setPage={setPage} sound={sound} setSound={setSound} />
      <div className="page-transition" key={page}>
        {page === "home" && <Home setPage={setPage} progress={progress} scrollPosition={scrollPosition} />}
        {page === "projects" && <Projects setPage={setPage} />}
        {page === "studio" && <Studio setPage={setPage} />}
      </div>
      {!isTouch && (
        <div className="cursor" ref={cursor}>
          {!sound && page === "home" && <span>Click to enable sound</span>}
        </div>
      )}
    </div>
  );
}
