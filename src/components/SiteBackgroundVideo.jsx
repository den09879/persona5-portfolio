// components/SiteBackgroundVideo.jsx
import { useContext } from "react";
import { BackgroundVideoContext } from "../context/BackgroundVideoContext";

export function SiteBackgroundVideo() {
  const { current, prev, fading } = useContext(BackgroundVideoContext);

  const videoStyle = (opacity, zIndex) => ({
    position: "fixed",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    zIndex,
    opacity,
    transition: "opacity 0.6s ease",
    pointerEvents: "none",
  });

  return (
    <>
      {/* Outgoing video sits beneath, fades out */}
      {prev && (
        <video
          key={prev}
          src={prev}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          style={videoStyle(fading ? 0 : 1, 0)}
        />
      )}

      {/* Incoming video fades in on top */}
      {current && (
        <video
          key={current}
          src={current}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          style={videoStyle(1, 1)}
        />
      )}
    </>
  );
}