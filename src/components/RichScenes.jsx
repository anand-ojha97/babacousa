import React, { useEffect, useRef, useState } from "react";
import scenes from "../data/richScenes.json";
import { richSceneImages } from "../data/richImages.js";
import { headingText, richSceneCss } from "../styles.js";

const slots = ["topLeft", "topCenter", "topRight", "bottomLeft", "bottomCenter", "bottomRight"];

export default function RichScenes({ autoPlay = true } = {}) {
  const section = useRef(null);
  const touch = useRef(null);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [visible, setVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const playing = autoPlay && inView && visible && !reducedMotion;

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => setReducedMotion(motion.matches);
    const onVisibility = () => setVisible(!document.hidden);
    onMotion();
    onVisibility();
    motion.addEventListener("change", onMotion);
    document.addEventListener("visibilitychange", onVisibility);

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.intersectionRatio >= 0.2),
      { threshold: 0.2 },
    );
    observer.observe(section.current);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", onMotion);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    // A swipe or dot selection gives the new scene a full four seconds.
    const timer = window.setTimeout(
      () => setSceneIndex((index) => (index + 1) % scenes.length),
      4000,
    );
    return () => window.clearTimeout(timer);
  }, [sceneIndex, playing]);

  function select(index) {
    setSceneIndex((index + scenes.length) % scenes.length);
  }

  function handleKey(event) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    select(sceneIndex + (event.key === "ArrowRight" ? 1 : -1));
  }

  function handleSwipe(event) {
    if (!touch.current) return;
    const last = event.changedTouches[0];
    const dx = last.clientX - touch.current.clientX;
    const dy = last.clientY - touch.current.clientY;
    touch.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      select(sceneIndex + (dx < 0 ? 1 : -1));
    }
  }

  return (
    <section
      id="about"
      ref={section}
      className="babco-rich"
      aria-roledescription="carousel"
      aria-label="South Indian food"
      onKeyDown={handleKey}
      onTouchStart={(event) => { touch.current = event.touches[0]; }}
      onTouchEnd={handleSwipe}
      onTouchCancel={() => { touch.current = null; }}
    >
      <style>{richSceneCss}</style>
      <div className="br-stage" aria-live={playing ? "off" : "polite"}>
        {scenes.map(({ title }, index) => (
          <div
            key={title}
            data-rich-scene=""
            data-active={sceneIndex === index}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${scenes.length}`}
            aria-hidden={sceneIndex !== index}
          >
            {richSceneImages[title].map((photo, i) => (
              <div className="br-photo" key={photo.src} style={{ gridArea: slots[i] }}>
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  style={{ objectPosition: photo.objectPosition }}
                  loading={index === sceneIndex ? "eager" : "lazy"}
                  decoding="async"
                  draggable={false}
                />
              </div>
            ))}
            <h2 className={`${headingText} br-title`}>{title}</h2>
          </div>
        ))}
      </div>
      <div className="br-controls" role="group" aria-label="Scene controls">
        {scenes.map(({ title }, index) => (
          <button
            type="button"
            key={title}
            aria-label={`Show ${title} scene`}
            aria-pressed={index === sceneIndex}
            onClick={() => select(index)}
          >
            <span />
          </button>
        ))}
      </div>
    </section>
  );
}
