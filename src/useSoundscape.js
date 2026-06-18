import { useCallback, useEffect, useRef, useState } from "react";

const chapterVoices = [
  { name: "纹样", drone: 146.83, overtone: 293.66, filter: 1500, color: "丝线与纸面" },
  { name: "器物", drone: 98, overtone: 196, filter: 820, color: "陶瓷与青铜" },
  { name: "营造", drone: 73.42, overtone: 146.83, filter: 540, color: "木构与空间" },
  { name: "技艺", drone: 110, overtone: 220, filter: 1120, color: "刻刀与织机" },
];

function noiseBuffer(context) {
  const length = context.sampleRate * 2;
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let index = 0; index < length; index += 1) {
    const white = Math.random() * 2 - 1;
    last = last * 0.985 + white * 0.015;
    data[index] = last * 2.2;
  }
  return buffer;
}

function makeOscillator(context, destination, frequency, type, level) {
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.value = level;
  oscillator.connect(gain).connect(destination);
  oscillator.start();
  return { oscillator, gain };
}

export function useSoundscape({ activeChapter, active }) {
  const [enabled, setEnabled] = useState(false);
  const [volume, setVolumeState] = useState(0.42);
  const engineRef = useRef(null);
  const enabledRef = useRef(false);
  const volumeRef = useRef(volume);
  const energyRef = useRef(0);
  const previousPointer = useRef({ x: 0, y: 0, time: performance.now() });
  const previousScroll = useRef({ y: scrollY, time: performance.now() });

  const setVisualEnergy = useCallback((value) => {
    const energy = Math.max(0, Math.min(1, value));
    energyRef.current = Math.max(energyRef.current, energy);
    const root = document.documentElement;
    root.style.setProperty("--sound-energy", energyRef.current.toFixed(3));
    root.style.setProperty("--relief-contrast", (1.08 + energyRef.current * 0.34).toFixed(3));
    root.style.setProperty("--relief-brightness", (1 + energyRef.current * 0.1).toFixed(3));
    root.style.setProperty("--relief-scale", (1 + energyRef.current * 0.008).toFixed(4));
  }, []);

  const createEngine = useCallback(() => {
    if (engineRef.current) return engineRef.current;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;

    const context = new AudioContext();
    const master = context.createGain();
    const compressor = context.createDynamicsCompressor();
    compressor.threshold.value = -28;
    compressor.knee.value = 18;
    compressor.ratio.value = 4;
    compressor.attack.value = 0.025;
    compressor.release.value = 0.4;
    master.gain.value = 0;
    master.connect(compressor).connect(context.destination);

    const ambientFilter = context.createBiquadFilter();
    const ambientGain = context.createGain();
    ambientFilter.type = "lowpass";
    ambientFilter.frequency.value = 950;
    ambientFilter.Q.value = 0.6;
    ambientGain.gain.value = 0.13;
    ambientFilter.connect(ambientGain).connect(master);

    const ambientSource = context.createBufferSource();
    ambientSource.buffer = noiseBuffer(context);
    ambientSource.loop = true;
    ambientSource.connect(ambientFilter);
    ambientSource.start();

    const touchFilter = context.createBiquadFilter();
    const touchGain = context.createGain();
    const touchSource = context.createBufferSource();
    touchFilter.type = "bandpass";
    touchFilter.frequency.value = 1200;
    touchFilter.Q.value = 1.8;
    touchGain.gain.value = 0;
    touchSource.buffer = noiseBuffer(context);
    touchSource.loop = true;
    touchSource.connect(touchFilter).connect(touchGain).connect(master);
    touchSource.start();

    const droneBus = context.createGain();
    droneBus.gain.value = 0.12;
    droneBus.connect(master);
    const low = makeOscillator(context, droneBus, chapterVoices[0].drone, "sine", 0.46);
    const high = makeOscillator(context, droneBus, chapterVoices[0].overtone, "triangle", 0.08);

    const engine = {
      context,
      master,
      ambientFilter,
      ambientGain,
      ambientSource,
      touchFilter,
      touchGain,
      touchSource,
      droneBus,
      low,
      high,
    };
    engineRef.current = engine;
    return engine;
  }, []);

  const playTransition = useCallback((voiceIndex) => {
    const engine = engineRef.current;
    if (!engine || !enabledRef.current) return;
    const voice = chapterVoices[Math.max(0, voiceIndex)] || chapterVoices[0];
    const { context, master } = engine;
    const now = context.currentTime;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = voiceIndex === 1 ? "sine" : "triangle";
    oscillator.frequency.setValueAtTime(voice.overtone, now);
    oscillator.frequency.exponentialRampToValueAtTime(voice.overtone * 1.5, now + 0.8);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);
    oscillator.connect(gain).connect(master);
    oscillator.start(now);
    oscillator.stop(now + 1.2);
  }, []);

  const toggle = useCallback(async () => {
    const engine = createEngine();
    if (!engine) return;
    if (engine.context.state === "suspended") await engine.context.resume();
    const next = !enabledRef.current;
    enabledRef.current = next;
    setEnabled(next);
    const now = engine.context.currentTime;
    engine.master.gain.cancelScheduledValues(now);
    engine.master.gain.setTargetAtTime(next && active ? volumeRef.current : 0, now, 0.18);
    if (next) playTransition(Math.max(0, activeChapter));
  }, [active, activeChapter, createEngine, playTransition]);

  const setVolume = useCallback((nextValue) => {
    const next = Number(nextValue);
    volumeRef.current = next;
    setVolumeState(next);
    const engine = engineRef.current;
    if (engine && enabledRef.current) {
      engine.master.gain.setTargetAtTime(active ? next : 0, engine.context.currentTime, 0.08);
    }
  }, [active]);

  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;
    const target = enabledRef.current && active ? volumeRef.current : 0;
    engine.master.gain.setTargetAtTime(target, engine.context.currentTime, 0.2);
  }, [active]);

  useEffect(() => {
    const engine = engineRef.current;
    if (!engine || activeChapter < 0) return;
    const voice = chapterVoices[activeChapter] || chapterVoices[0];
    const now = engine.context.currentTime;
    engine.low.oscillator.frequency.exponentialRampToValueAtTime(voice.drone, now + 1.4);
    engine.high.oscillator.frequency.exponentialRampToValueAtTime(voice.overtone, now + 1.1);
    engine.ambientFilter.frequency.exponentialRampToValueAtTime(voice.filter, now + 1.2);
    playTransition(activeChapter);
  }, [activeChapter, playTransition]);

  useEffect(() => {
    const onPointerMove = (event) => {
      const now = performance.now();
      const previous = previousPointer.current;
      const distance = Math.hypot(event.clientX - previous.x, event.clientY - previous.y);
      const elapsed = Math.max(16, now - previous.time);
      const speed = Math.min(1, distance / elapsed / 1.25);
      previousPointer.current = { x: event.clientX, y: event.clientY, time: now };
      setVisualEnergy(speed);

      const engine = engineRef.current;
      if (!engine || !enabledRef.current || !active) return;
      const time = engine.context.currentTime;
      engine.touchFilter.frequency.setTargetAtTime(420 + speed * 3200, time, 0.035);
      engine.touchGain.gain.setTargetAtTime(speed * 0.19, time, 0.035);
      engine.touchGain.gain.setTargetAtTime(0, time + 0.06, 0.14);
    };

    const onScroll = () => {
      const now = performance.now();
      const previous = previousScroll.current;
      const speed = Math.min(1, Math.abs(scrollY - previous.y) / Math.max(16, now - previous.time) / 1.8);
      previousScroll.current = { y: scrollY, time: now };
      setVisualEnergy(speed * 0.75);
      const engine = engineRef.current;
      if (!engine || !enabledRef.current || !active) return;
      engine.droneBus.gain.setTargetAtTime(0.1 + speed * 0.15, engine.context.currentTime, 0.12);
    };

    addEventListener("pointermove", onPointerMove, { passive: true });
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("pointermove", onPointerMove);
      removeEventListener("scroll", onScroll);
    };
  }, [active, setVisualEnergy]);

  useEffect(() => {
    let frame;
    const decay = () => {
      energyRef.current *= 0.92;
      if (energyRef.current < 0.004) energyRef.current = 0;
      const root = document.documentElement;
      root.style.setProperty("--sound-energy", energyRef.current.toFixed(3));
      root.style.setProperty("--relief-contrast", (1.08 + energyRef.current * 0.34).toFixed(3));
      root.style.setProperty("--relief-brightness", (1 + energyRef.current * 0.1).toFixed(3));
      root.style.setProperty("--relief-scale", (1 + energyRef.current * 0.008).toFixed(4));
      frame = requestAnimationFrame(decay);
    };
    decay();
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => () => {
    const engine = engineRef.current;
    if (engine) engine.context.close();
  }, []);

  return {
    enabled,
    toggle,
    volume,
    setVolume,
    voice: activeChapter >= 0 ? chapterVoices[activeChapter] : null,
  };
}
