import { useState, useEffect, useRef } from "react";
import { playSelectSound } from "./utils/audio.js";
import { useNavigate } from "react-router-dom";
import { useBackgroundVideo } from "./hooks/useBackgroundVideo";

import aboutBg from "./assets/about-bg.mp4";
import char1 from "./assets/char1.png";
import char2 from "./assets/char2.png";
import char3 from "./assets/char3.png";
import icon1 from "./assets/icon1.png";
import icon2 from "./assets/icon2.png";
import icon3 from "./assets/icon3.png";
import mainm from "./assets/mainm.jpeg";
import mainm2 from "./assets/mainm2.jpeg";
import mainf from "./assets/mainf.jpeg";

import './AboutMe.css'

const CHARS = [char1, char2, char3];
const MAIN_IMAGES = [mainm, mainm2, mainf];

const REVEAL_CONTENT = [
  {
    upper: ["name: Dylan Ngo", "age: 24 years ", "location: Sydney"],
    lower: "Software Engineer",
  },
  {
    upper: [
      "Bachelor of Engineering (Honours)",
      "Software",
    ],
    lower: "C++ | Python | SQL",
  },
  {
    upper: [
      "Focused in backend development",
      "Driven by cognition.",
    ],
    lower: "github: github.com/ffaneto",
  },
];

const ITEMS = [
  {
    id: "about", label: "ABOUT ME", handle: "@ffaneto", href: "https://github.com/ffaneto", icon: "👤", barIcon: icon1, bars: 1, newBars: [0], counts: ["16"],
    links: ["github.com/ffaneto"],
    stats: [
      { tag: "AGE", value: "16", color: "#d92323" },
      { tag: "YEAR", value: "3rd IFPB",  color: "#7b7b7b" },
    ],
  },
  {
    id: "fun", label: "EDUCATION", handle: "@ffaneto", href: "https://github.com/ffaneto", icon: "🏫", barIcon: icon2, bars: 2, newBars: [0, 1], counts: ["IFPB", "TECH"],
    links: ["ifpb/itaporanga", "it/course"],
    stats: [
      { tag: "MAJOR", value: "IT", color: "#d92323" },
      { tag: "CAMPUS", value: "ITAPORANGA",  color: "#732424" },
    ],
  },
  {
    id: "weird", label: "LANGUAGES", handle: "@ffaneto", href: "https://github.com/ffaneto", icon: "💻", barIcon: icon3, bars: 3, newBars: [0, 1, 2], counts: ["JAVA", "JS", "WEB"],
    links: ["learning/java", "learning/javascript", "web/development"],
    stats: [
      { tag: "FAV", value: "JAVA", color: "#ffffff" },
      { tag: "FAV", value: "JS",  color: "#d92323" },
    ],
  },
];

export default function AboutMe() {
  const [active, setActive]   = useState(0);
  const [mounted, setMounted] = useState(false);
  const isFirstRenderAudio = useRef(true);
  const [revealed, setRevealed] = useState(false);
  const navigate = useNavigate();
  useBackgroundVideo(aboutBg)
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (isFirstRenderAudio.current) {
      isFirstRenderAudio.current = false;
      return;
    }
    playSelectSound();
  }, [active]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowUp") setActive(i => Math.max(0, i - 1));
      if (e.key === "ArrowDown") setActive(i => Math.min(ITEMS.length - 1, i + 1));
      if (e.key === "Enter") setRevealed(true);
      if (e.key === "ArrowRight") if (revealed) setActive(i => Math.min(ITEMS.length - 1, i + 1));
      if (e.key === "ArrowLeft") {
        if (revealed) setActive(i => Math.max(0, i - 1));
      }
      if (e.key === "Escape" || e.key === "Backspace") {
        if (revealed) setRevealed(false);
        else navigate(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, navigate, revealed]);

  
  return (
    <div id="menu-screen">
      {/* <video src={bgVideo} autoPlay loop muted playsInline /> */}
      {revealed && <div key={`dim-${active}`} className="sc-dim" />}
      {revealed && (
        <div key={`panel-${active}`} className={`sc-reveal-panel${mounted ? " mounted" : ""}`}>
          <div className="sc-reveal-upper-bar">
            {REVEAL_CONTENT[active].upper.map((line) => (
              <div className="sc-reveal-upper-line" key={line}>{line}</div>
            ))}
          </div>
          <div className="sc-reveal-lower-bar">{REVEAL_CONTENT[active].lower}</div>
        </div>
      )}
      {revealed && (
        <div key={`nav-${active}`} className="sc-right-nav">
          <span className="sc-nav-arrow left">◄</span>
          <span className="sc-nav-btn">LB</span>
          <span className="sc-nav-dot" />
          <span className="sc-nav-btn">RB</span>
          <span className="sc-nav-arrow right">►</span>
        </div>
      )}
      {revealed && (
        <div key={`portrait-${active}`} className={`sc-main-portrait-shell${mounted ? " mounted" : ""}`}>
          <img
            className="sc-main-portrait"
            src={MAIN_IMAGES[active]}
            alt=""
          />
        </div>
      )}
      
      <div className="sc-root" role="navigation">
        {ITEMS.map((item, i) => (
          <div
            key={item.id}
            className={`sc-bar-outer${active === i ? " active" : ""}${mounted ? " mounted" : ""}`}
            onClick={(e) => {
              console.log("clicked", i);
              setActive(i);
              setRevealed(true);
            }}
            onMouseEnter={() => {
              setActive(i);
            }}
            style={{ pointerEvents: "all" }}
          >
            <div className="sc-bar-red" />
            <div className="sc-bar">
              <img className="sc-char" src={CHARS[i]} alt="" />
              <div className="sc-bar-fill" />
              <div className="sc-bar-shade" />
              <div className="sc-bar-content">
                <div className="sc-main">
                  <div className="sc-main-top">
                    <div className="sc-label">{item.label}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
       
      <div className={`sc-footer${mounted ? " mounted" : ""}`}>
        <div className="bg-black/40 backdrop-blur-sm border border-white/25 rounded-md p-0.5 flex flex-row items-end gap-1.5">
          <div className="sc-footer-row"><span className="sc-footer-key">↑↓</span><span>SELECT</span></div>
          <div className="sc-footer-row"><span className="sc-footer-key">↵</span><span>REVEAL</span></div>
          <div className="sc-footer-row"><span className="sc-footer-key">ESC</span><span>BACK</span></div>
        </div>
      </div>
    </div>

  );
}
