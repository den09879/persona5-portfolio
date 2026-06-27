import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { playSelectSound } from "./utils/audio.js";

import aboutVideo from "./assets/aboutme.mp4";

function DefaultTransition() {
  const stripes = [
    { color: "#0d0d0d", left: "72vw", width: "24vw", delay: 0 },
    { color: "#d92323", left: "80vw", width: "14vw", delay: 0.06 },
    { color: "#ffffff", left: "88vw", width: "8vw", delay: 0.12 },
  ];

  return stripes.map((stripe, i) => (
    <motion.div
      key={i}
      style={{
        position: "fixed",
        top: "-6vh",
        left: stripe.left,
        width: stripe.width,
        height: "112vh",
        background: stripe.color,
        zIndex: 999 - i,
        transform: "skewX(-16deg)",
        transformOrigin: "top",
      }}
      initial={{ y: "-110vh", opacity: 1 }}
      animate={{ y: ["-110vh", "0vh", "0vh", "110vh"] }}
      transition={{
        duration: 0.56,
        delay: stripe.delay,
        times: [0, 0.42, 0.58, 1],
        ease: [0.76, 0, 0.24, 1],
      }}
    />
  ));
}

function AboutTransition({ onDone }) {
  const videoRef = useRef(null);
  const [phase, setPhase] = useState("video"); // "video" | "wipe-in" | "wipe-out"

  // Slash data: main dark cover, red accent, white accent
  const slashes = [
    { id: "main",  left: "-5%",  width: "110%", bg: "#0d0d0d", z: 10, delay: 0     },
    { id: "red",   left: "60%",  width: "50%",  bg: "#d92323", z: 11, delay: 0.04  },
    { id: "white", left: "80%",  width: "28%",  bg: "#ffffff", z: 12, delay: 0.07  },
  ];

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    const handleEnd = () => setPhase("wipe-in");
    vid.addEventListener("ended", handleEnd);

    // Fallback: if video errors or stalls, wipe in after 4s max
    const fallback = setTimeout(() => setPhase("wipe-in"), 4000);
    // useEffect(() => {
    //   if (videoRef.current) {
    //     videoRef.current.playbackRate = 2.0; // 2x speed
    //   }
    // }, []);
    return () => {
      vid.removeEventListener("ended", handleEnd);
      clearTimeout(fallback);
    };
  }, []);

  // After wipe-in slashes cover screen, immediately start wipe-out → call onDone
  useEffect(() => {
    if (phase !== "wipe-in") return;
    // slashes take ~0.28s to cover; hold briefly then wipe out
    const t = setTimeout(() => {
      setPhase("wipe-out");
      // give wipe-out time to clear before onDone
      setTimeout(() => onDone?.(), 340);
    }, 380);
    return () => clearTimeout(t);
  }, [phase]);

  const wipeInVariants = {
    hidden:  { x: "110%", skewX: "-14deg" },
    visible: { x: "0%",   skewX: "-14deg" },
    exit:    { x: "110%", skewX: "-14deg" },
  };

  useEffect(() => {
    if (videoRef.current) {
      // Set to 2.0 for double speed, 0.5 for half speed, etc.
      videoRef.current.playbackRate = 1.1; 
    }
  }, []);
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 990,
        overflow: "hidden",
        pointerEvents: "all",
      }}
    >
      
      <motion.video
        ref={videoRef}
        src={aboutVideo}
        autoPlay
        muted
        playsInline
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: 1,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === "video" ? 1 : 0 }}
        transition={{ duration: 0.1 }}
      />
    
          
    </div>
  );
}

function ResumeTransition() {
  const cards = [
    { top: "14vh", color: "#732424", delay: 0 },
    { top: "31vh", color: "#ffffff", delay: 0.05 },
    { top: "48vh", color: "#ffffff", delay: 0.1 },
    { top: "65vh", color: "#732424", delay: 0.15 },
  ];

  return cards.map((card, i) => (
    <motion.div
      key={i}
      style={{
        position: "fixed",
        left: "-6vw",
        top: card.top,
        width: "78vw",
        height: "14vh",
        background: card.color,
        zIndex: 999 - i,
        clipPath: "polygon(0 0, 97% 0, 100% 100%, 3% 100%)",
        boxShadow: card.color === "#ffffff" ? "10px 0 0 #d92323" : "none",
      }}
      initial={{ y: "-100vh", opacity: 1 }}
      animate={{ y: ["-100vh", "30px", "0px", "100vh"] }}
      transition={{
        duration: 0.6,
        delay: card.delay,
        times: [0, 0.48, 0.7, 1],
        ease: [0.76, 0, 0.24, 1],
      }}
    />
  ));
}

function TransitionOverlay({ variant, onAboutDone }) {
  if (variant === "about")  return <AboutTransition onDone={onAboutDone} />;
  if (variant === "resume") return <ResumeTransition />;
  return <DefaultTransition />;
}

export default function PageTransition({ children, variant = "default" }) {
  const location = useLocation();
  const [showChildren, setShowChildren] = useState(variant !== "about");

  useEffect(() => {
    playSelectSound();
    if (variant !== "about") setShowChildren(true);
  }, [location.pathname]);

  const handleAboutDone = () => setShowChildren(true);

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div key={location.pathname} style={{ position: "relative", width: "100%", height: "100%" }}>
          <TransitionOverlay variant={variant} onAboutDone={handleAboutDone} />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: showChildren ? 1 : 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, delay: variant === "about" ? 0 : 0.18 }}
            style={{ width: "100%", height: "100%" }}
          >
            {children}
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </>
  );
}