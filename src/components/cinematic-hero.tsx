"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SCENE_DURATION = 6000;
const CROSSFADE_DURATION = 1.2;

const scenes = [
  {
    id: "travel",
    label: "TOURS & TRAVELS",
    poster: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2200&q=90",
    video: "scene-travel",
    accent: "#9bccee",
    button: "#246188",
    alt: "Misty mountains reflected in a lake",
  },
  {
    id: "wood",
    label: "WOODEN BOXES",
    poster: "/images/hero-wood-crate.webp",
    video: "scene-wood",
    accent: "#e0b58d",
    button: "#7e4f2e",
    alt: "Custom timber crate, a placeholder poster for woodworking footage",
  },
  {
    id: "farm",
    label: "NO-CHEMICAL FARMING",
    poster: "/images/hero-farm-sunrise.webp",
    video: "scene-farm",
    accent: "#a8d7a8",
    button: "#2f6940",
    alt: "Green fields at sunrise, a placeholder poster for farming footage",
  },
] as const;

type Scene = (typeof scenes)[number];
type SceneContextValue = { scene: Scene };
const SceneContext = createContext<SceneContextValue | null>(null);

export function CinematicSceneLabel() {
  const context = useContext(SceneContext);
  if (!context) throw new Error("CinematicSceneLabel must be inside CinematicHero.");
  const { scene } = context;
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={scene.id}
        className="eyebrow cinematic-label"
        style={{ color: scene.accent }}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.28 }}
        aria-live="polite"
      >
        {scene.label}
      </motion.span>
    </AnimatePresence>
  );
}

function DustCanvas({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const particles = Array.from({ length: 24 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.8 + 0.5,
      vx: (Math.random() * 0.00005) + 0.000015,
      vy: (Math.random() - 0.5) * 0.000035,
      alpha: Math.random() * 0.2 + 0.08,
    }));
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = () => {
      context.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x > 1.03) p.x = -0.03;
        if (p.y < -0.03) p.y = 1.03;
        if (p.y > 1.03) p.y = -0.03;
        context.beginPath();
        context.fillStyle = `rgba(255, 245, 226, ${p.alpha})`;
        context.arc(p.x * width, p.y * height, p.r, 0, Math.PI * 2);
        context.fill();
      }
      frame = window.requestAnimationFrame(draw);
    };
    resize();
    draw();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [active]);
  return <canvas ref={canvasRef} aria-hidden="true" className="cinematic-dust" />;
}

function isLowBandwidthOrMotionSensitive() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  const slowNetwork = connection?.saveData || ["slow-2g", "2g", "3g"].includes(connection?.effectiveType ?? "");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobileOrTouch = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
  return Boolean(slowNetwork || reducedMotion || mobileOrTouch);
}

export default function CinematicHero({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const touchStartX = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [videoEnabled, setVideoEnabled] = useState(false);
  const [otherVideosReady, setOtherVideosReady] = useState(false);
  const [finePointer, setFinePointer] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const parallaxX = useSpring(rawX, { stiffness: 48, damping: 22, mass: 0.7 });
  const parallaxY = useSpring(rawY, { stiffness: 48, damping: 22, mass: 0.7 });
  const scene = scenes[activeIndex];
  const isRunning = !userPaused && inView && tabVisible;
  const contextValue = useMemo(() => ({ scene }), [scene]);

  const changeScene = useCallback((next: number) => {
    setActiveIndex((next + scenes.length) % scenes.length);
    setProgress(0);
    setCycleKey(key => key + 1);
  }, []);

  useEffect(() => {
    setVideoEnabled(!isLowBandwidthOrMotionSensitive());
    setFinePointer(window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const visibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", visibility);
    return () => document.removeEventListener("visibilitychange", visibility);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.05 });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.fromTo(root, { scale: 1, y: 0, opacity: 1 }, {
        scale: 0.96,
        y: -34,
        opacity: 0.58,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.7 },
      });
    }, root);
    return () => context.revert();
  }, []);

  useEffect(() => {
    if (!isRunning) return;
    let startedAt = performance.now() - (progress / 100) * SCENE_DURATION;
    const timer = window.setInterval(() => {
      const elapsed = performance.now() - startedAt;
      if (elapsed >= SCENE_DURATION) {
        changeScene(activeIndex + 1);
      } else {
        setProgress((elapsed / SCENE_DURATION) * 100);
      }
    }, 50);
    return () => window.clearInterval(timer);
  }, [activeIndex, changeScene, cycleKey, isRunning]);

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (videoEnabled && isRunning && index === activeIndex && (index === 0 || otherVideosReady)) {
        void video.play().catch(() => undefined);
      } else {
        video.pause();
      }
    });
  }, [activeIndex, inView, isRunning, otherVideosReady, tabVisible, videoEnabled]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!inView || event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.matches("input, textarea, select, [contenteditable='true']")) return;
      if (event.key === "ArrowRight") { event.preventDefault(); changeScene(activeIndex + 1); }
      if (event.key === "ArrowLeft") { event.preventDefault(); changeScene(activeIndex - 1); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, changeScene, inView]);

  const onPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (!finePointer) return;
    const rect = event.currentTarget.getBoundingClientRect();
    rawX.set(-((event.clientX - rect.left) / rect.width - 0.5) * 24);
    rawY.set(-((event.clientY - rect.top) / rect.height - 0.5) * 24);
  };
  const onPointerLeave = () => { rawX.set(0); rawY.set(0); };
  const onTouchStart = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") touchStartX.current = event.clientX;
  };
  const onTouchEnd = (event: ReactPointerEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const delta = event.clientX - touchStartX.current;
    if (Math.abs(delta) > 55) changeScene(activeIndex + (delta < 0 ? 1 : -1));
    touchStartX.current = null;
  };

  return (
    <section
      ref={rootRef}
      className="hero cinematic-hero relative flex min-h-[calc(100svh-76px)] items-center overflow-hidden bg-[#17211d] text-white"
      style={{ "--scene-accent": scene.accent, "--scene-button": scene.button } as React.CSSProperties}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onPointerDown={onTouchStart}
      onPointerUp={onTouchEnd}
      aria-label="Perfect Industrial Services featured divisions"
    >
      <div className="cinematic-background absolute inset-0" aria-hidden="true">
        {scenes.map((item, index) => {
          const sourceReady = index === 0 || otherVideosReady;
          return <motion.div key={item.id} className={`cinematic-scene ${index === activeIndex ? "is-active" : ""}`} initial={false} animate={{ opacity: index === activeIndex ? 1 : 0 }} transition={{ duration: CROSSFADE_DURATION, ease: "easeInOut" }}>
            <motion.div className="cinematic-parallax" style={{ x: parallaxX, y: parallaxY }}>
              <div className="cinematic-media" style={{ backgroundImage: `url("${item.poster}")` }} />
              {videoEnabled && sourceReady && <video
                ref={node => { videoRefs.current[index] = node; }}
                className="cinematic-video"
                muted
                loop
                playsInline
                autoPlay={index === 0}
                preload={index === 0 ? "auto" : "none"}
                poster={item.poster}
                aria-label={`${item.label} background video`}
                onPlaying={() => { if (index === 0) setOtherVideosReady(true); }}
              >
                <source src={`/videos/${item.video}.webm`} type="video/webm" />
                <source src={`/videos/${item.video}.mp4`} type="video/mp4" />
              </video>}
            </motion.div>
          </motion.div>;
        })}
        <div className="cinematic-darken" />
        <div className="cinematic-vignette" />
        <div className="cinematic-grain" />
        <DustCanvas active={inView && tabVisible && !userPaused}/>
      </div>
      <SceneContext.Provider value={contextValue}>
        {children}
        <div className="cinematic-controls container absolute inset-x-0 bottom-6 z-20 flex items-center gap-3" aria-label="Hero scene controls">
          <button type="button" className="cinematic-toggle" aria-label={userPaused ? "Play hero scenes" : "Pause hero scenes"} aria-pressed={userPaused} onClick={() => setUserPaused(value => !value)}>{userPaused ? <Play size={15} fill="currentColor"/> : <Pause size={15} fill="currentColor"/>}</button>
          <div className="grid w-[min(330px,62vw)] grid-cols-3 gap-3" role="group" aria-label="Choose hero scene">
            {scenes.map((item, index) => <div key={item.id} className="cinematic-progress-item"><span className={`cinematic-progress-label ${index === activeIndex ? "is-current" : ""}`} style={index === activeIndex ? { color: item.accent } : undefined}>{item.id === "travel" ? "TRAVEL" : item.id === "wood" ? "WOODEN BOXES" : "FARMING"}</span><button type="button" onClick={() => changeScene(index)} aria-label={`Show scene ${index + 1}: ${item.label}`} aria-current={index === activeIndex ? "step" : undefined} className="cinematic-progress-track"><span className="cinematic-progress-fill" role={index === activeIndex ? "progressbar" : undefined} aria-label={index === activeIndex ? `${item.label} scene progress` : undefined} aria-valuemin={index === activeIndex ? 0 : undefined} aria-valuemax={index === activeIndex ? 100 : undefined} aria-valuenow={index === activeIndex ? Math.round(progress) : undefined} style={{ width: index < activeIndex ? "100%" : index === activeIndex ? `${progress}%` : "0%", backgroundColor: item.accent, transition: "width 60ms linear" }}/></button></div>)}
          </div>
          <span className="sr-only" aria-live="polite">Scene {activeIndex + 1} of 3: {scene.label}{userPaused ? ", paused" : ""}</span>
          <div className="ml-auto flex gap-2"><button type="button" className="cinematic-arrow" aria-label="Previous hero scene" onClick={() => changeScene(activeIndex - 1)}><ArrowLeft size={16}/></button><button type="button" className="cinematic-arrow" aria-label="Next hero scene" onClick={() => changeScene(activeIndex + 1)}><ArrowRight size={16}/></button></div>
        </div>
      </SceneContext.Provider>
    </section>
  );
}
