import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";

export function ModelScene({ src, mode = "about", phase = 0 }) {
  const host = useRef(null);
  const phaseRef = useRef(phase);
  useEffect(() => { phaseRef.current = phase; }, [phase]);

  useEffect(() => {
    const el = host.current;
    if (!el) return undefined;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(mode === "about" ? 34 : 30, el.clientWidth / el.clientHeight, .1, 100);
    camera.position.set(0, 0, mode === "about" ? 5.8 : 7);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.35));
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = mode === "about" ? 1.05 : 1.15;
    el.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);
    const warm = new THREE.PointLight(0xffe2a3, mode === "about" ? 38 : 18, 20);
    warm.position.set(-2.8, -2.2, 3);
    scene.add(warm);
    const fill = new THREE.DirectionalLight(0xc8d0db, mode === "about" ? 2.8 : 4);
    fill.position.set(2, 3, 4);
    scene.add(fill);
    scene.add(new THREE.AmbientLight(0xffffff, mode === "about" ? .32 : .45));

    let model;
    const draco = new DRACOLoader();
    draco.setDecoderPath("/draco/");
    const loader = new GLTFLoader();
    loader.setDRACOLoader(draco);
    loader.load(src, (gltf) => {
      model = gltf.scene;
      const box = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      model.position.sub(center);
      model.scale.setScalar((mode === "about" ? 7.2 : 8.2) / Math.max(size.x, size.y));
      model.traverse((child) => {
        if (!child.isMesh) return;
        child.material.side = THREE.DoubleSide;
        child.material.roughness = mode === "about" ? .9 : .8;
        child.material.metalness = .03;
      });
      group.add(model);
    });

    const pointer = new THREE.Vector2();
    const target = new THREE.Vector2();
    const move = (event) => target.set(event.clientX / innerWidth - .5, event.clientY / innerHeight - .5);
    addEventListener("pointermove", move, { passive: true });
    const resize = () => {
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
    };
    addEventListener("resize", resize);
    let frame;
    const render = () => {
      pointer.lerp(target, .035);
      const p = phaseRef.current;
      group.rotation.y += ((pointer.x * .16 + p * .34) - group.rotation.y) * .025;
      group.rotation.x += ((pointer.y * .1 - .1 + p * .08) - group.rotation.x) * .025;
      group.position.x += (((p - 2) * -.18) - group.position.x) * .025;
      group.position.y += (((mode === "about" ? -.12 : 0) + Math.sin(p * 1.7) * .18) - group.position.y) * .025;
      warm.position.x = -2.8 + pointer.x * 3 + Math.sin(p) * 1.5;
      warm.position.y = -2.2 - pointer.y * 2;
      renderer.render(scene, camera);
      frame = requestAnimationFrame(render);
    };
    render();
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", move);
      removeEventListener("resize", resize);
      if (model) model.traverse((child) => {
        if (child.isMesh) {
          child.geometry.dispose();
          child.material.dispose();
        }
      });
      draco.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [src, mode]);

  return <div ref={host} className={`model-scene model-scene--${mode}`} aria-hidden="true" />;
}
