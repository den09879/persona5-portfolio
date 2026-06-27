// hooks/useBackgroundVideo.js
import { useContext, useEffect } from "react";
import { BackgroundVideoContext } from "../context/BackgroundVideoContext";

export function useBackgroundVideo(src) {
  const ctx = useContext(BackgroundVideoContext);
  console.log("[bg video] context:", ctx);
  console.log("[bg video] src:", src);

  useEffect(() => {
    ctx.setVideo(src);
  }, [src]);
}