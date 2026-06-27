// context/BackgroundVideoContext.jsx
import { createContext, useState, useRef, useEffect } from "react";

export const BackgroundVideoContext = createContext({
  current: null,
  prev: null,
  fading: false,
  setVideo: () => {},
});

export function BackgroundVideoProvider({ children }) {
  const [current, setCurrent] = useState(null);
  const [prev, setPrev]       = useState(null);
  const [fading, setFading]   = useState(false);
  const fadeTimer = useRef(null);

  const setVideo = (src) => {
    if (src === current) return;
    setPrev(current);
    setCurrent(src);
    setFading(true);

    clearTimeout(fadeTimer.current);
    // After crossfade duration, drop the old video from DOM
    fadeTimer.current = setTimeout(() => {
      setPrev(null);
      setFading(false);
    }, 600); // match CSS transition duration
  };

  useEffect(() => () => clearTimeout(fadeTimer.current), []);

  return (
    <BackgroundVideoContext.Provider value={{ current, prev, fading, setVideo }}>
      {children}
    </BackgroundVideoContext.Provider>
  );
}