import { useState, useEffect, useRef } from "react";
import { playSelectSound } from "./utils/audio.js";
import './P5Menu.css';

const ITEMS = [
  { id: "about",    label: "ABOUT ME",  page: "about",    fontSize: 62, offsetX: 0,  offsetY: 0,  skew: -6,  skewY: 10  },
  { id: "resume",   label: "RESUME",    page: "resume",   fontSize: 52, offsetX: 24, offsetY: 50, skew: -11, skewY: -10 },
  { id: "socials",  label: "SOCIALS",   page: "socials",  fontSize: 59, offsetX: 19, offsetY: 30, skew: -3,  skewY: 5   },
  { id: "sideproj", label: "PROJECTS",  page: "sideproj", fontSize: 45, offsetX: 12, offsetY: 28, skew: -11, skewY: -11 },
];

const CLIP_SHAPES = [
  () => "polygon(0% 44%, 24% 6%, 82% 0%, 100% 36%, 82% 100%, 18% 94%)",
  () => "polygon(0% 44%, 24% 6%, 82% 0%, 100% 36%, 82% 100%, 18% 94%)",
  () => "polygon(0% 44%, 24% 6%, 82% 0%, 100% 36%, 82% 100%, 18% 94%)",
  () => "polygon(0% 44%, 24% 6%, 82% 0%, 100% 36%, 82% 100%, 18% 94%)",
];

export default function P5Menu({ onNavigate }) {
  const [active, setActive] = useState(() => {
    const saved = sessionStorage.getItem('p5-menu-active');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [mounted, setMounted] = useState(false);
  const [vw, setVw] = useState(window.innerWidth);
  const isFirstRenderAudio = useRef(true);
  const [animKey, setAnimKey] = useState(0);

  // scale: 1 on desktop, shrinks to 0.45 on small screens
  const scale = Math.min(1, Math.max(0.45, vw / 768));

  const activate = (idx) => {
    setActive(idx);
    setAnimKey(k => k + 1);
  };

  useEffect(() => {
    const onResize = () => setVw(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (isFirstRenderAudio.current) {
      isFirstRenderAudio.current = false;
      return;
    }
    sessionStorage.setItem('p5-menu-active', active);
    playSelectSound();
  }, [active]);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 1000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowUp")   activate(Math.max(0, active - 1));
      if (e.key === "ArrowDown") activate(Math.min(ITEMS.length - 1, active + 1));
      if (e.key === "Enter")     onNavigate?.(ITEMS[active].page);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <div className="p5-overlay">
      <div className="p5-name-tag">
        <span>Dylan's</span>
        <span>Portfolio</span>
      </div>

      <nav className="p5-menu">
        {ITEMS.map((item, i) => {
          const isActive = active === i;
          const dist = Math.abs(i - active);
          const opacity = isActive ? 1 : Math.max(0.5, 1 - dist * 0.2);
          const scaledFont = item.fontSize * scale;
          const scaledOffsetX = item.offsetX * scale;
          const scaledOffsetY = item.offsetY * scale;
          const estW = item.label.length * scaledFont * 0.6 + 80;
          const estH = scaledFont * 0.94;
          const clipFn = CLIP_SHAPES[i] ?? CLIP_SHAPES[0];

          return (
            <a
              key={item.id}
              href="#"
              className={`p5-row ${isActive ? "active" : ""} ${mounted ? "mounted" : ""}`}
              style={{
                marginRight: scaledOffsetX,
                marginTop: scaledOffsetY,
                transitionDelay: mounted ? `${i * 80}ms` : "0ms",
              }}
              onClick={(e) => { e.preventDefault(); onNavigate?.(item.page); }}
              onMouseEnter={() => activate(i)}
              aria-current={isActive ? "page" : undefined}
            >
              <div className="p5-glow" />
              <div
                className="p5-skew-wrap"
                style={{ transform: `skewX(${item.skew}deg) skewY(${item.skewY}deg)` }}
              >
                <div
                  key={isActive ? `pop-${i}-${animKey}` : `idle-${i}`}
                  className={`p5-shadow-tri${isActive ? ' pop' : ''}`}
                  style={{ width: estW, height: estH, clipPath: clipFn() }}
                />
                <div
                  className="p5-highlight"
                  style={{
                    width: estW,
                    height: estH,
                    clipPath: clipFn(),
                    transform: `translateY(-50%) scaleX(${isActive ? 1 : 0})`,
                  }}
                />
                <div className="p5-label-wrap" style={{ opacity }}>
                  <span className="p5-label-base p5-label-dark" style={{ fontSize: scaledFont }}>
                    {item.label}
                  </span>
                  <span
                    className="p5-label-base p5-label-bright"
                    style={{ fontSize: scaledFont, clipPath: clipFn() }}
                  >
                    {item.label}
                  </span>
                </div>
              </div>
            </a>
          );
        })}
      </nav>

      <div className={`sc-footer ${mounted ? "mounted" : ""}`}>
        <div className="bg-black/35 backdrop-blur-sm border border-white/25 p-1 rounded-md flex flex-row items-end gap-1.5">
          <div className="sc-footer-row"><span className="sc-footer-key">↑↓</span><span>NAVIGATE</span></div>
          <div className="sc-footer-row"><span className="sc-footer-key">↵</span><span>CONFIRM</span></div>
        </div>
      </div>
    </div>
  );
}