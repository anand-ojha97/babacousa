// Shared Tailwind classes. All strings are complete so Tailwind can find them.
export const headingText =
  "font-heading font-black uppercase leading-[0.8] max-[1001px]:leading-[1.2] tracking-normal [font-kerning:normal] [font-synthesis:none]";

export const iconButton =
  "flex size-9 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-red-50";

export const carouselArrow =
  "absolute top-[35%] z-20 flex size-[clamp(30px,2.4cqw,46px)] items-center justify-center rounded-full bg-[#e8e8e8] text-[#777] transition-[background,transform] duration-200 hover:scale-110 hover:bg-babco-orange hover:text-white disabled:cursor-default max-[640px]:top-[40%] max-[640px]:size-8 [&>svg]:size-[65%]";

// Scoped to RichScenes so the rest of the site's shared styles stay unchanged.
export const richSceneCss = `
.babco-rich {
  position: relative;
  container: babco-rich / inline-size;
  isolation: isolate;
  background: linear-gradient(90deg, #ff7474, #e92d2e 50%, #a6010b);
  color: #fff;
}
.babco-rich .br-stage {
  position: relative;
  aspect-ratio: 1201 / 548;
  touch-action: pan-y pinch-zoom;
}
/* The middle photos share the top and bottom edges of the outer pairs.
   The five tracks add up to the 522.6px inner height of the reference. */
.babco-rich [data-rich-scene] {
  position: absolute;
  inset: 4.63% 2.14% 0 1.94%;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  column-gap: 2.257%;
  grid-template-rows: 193.4fr 54.2fr 27.4fr 54.2fr 193.4fr;
  grid-template-areas:
    "topLeft    topCenter    topRight"
    "topLeft    heading      topRight"
    ".          heading      ."
    "bottomLeft heading      bottomRight"
    "bottomLeft bottomCenter bottomRight";
  pointer-events: none;
  opacity: 0;
  transition: opacity 0s 500ms;
}
.babco-rich [data-active="true"] {
  opacity: 1;
  pointer-events: auto;
  z-index: 1;
  transition: opacity 500ms ease;
}
.babco-rich .br-photo {
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  border-radius: .76cqw;
  background: #fff;
}
.babco-rich .br-photo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .55s ease;
}
.babco-rich .br-title {
  grid-area: heading;
  place-self: center;
  margin: 0;
  font-family: var(--font-heading, "MulaR", "Arial Black", Arial, sans-serif);
  font-weight: 900;
  font-size: 5cqw;
  line-height: 1;
  color: inherit;
  letter-spacing: 0;
  white-space: nowrap;
  text-align: center;
  transform: translate(.1cqw, -.26cqw);
  opacity: 0;
  transition: opacity .15s;
}
.babco-rich [data-active="true"] .br-title {
  opacity: 1;
  transition-delay: .15s;
}
/* Keep pagination in its own row below all six photos. */
.babco-rich .br-controls {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: clamp(44px, 4cqw, 64px);
}
.babco-rich .br-controls button {
  display: grid;
  place-items: center;
  border: none;
  padding: 0;
  width: clamp(28px, 3cqw, 44px);
  height: clamp(28px, 3cqw, 44px);
  border-radius: 50%;
  color: inherit;
  background: transparent;
  cursor: pointer;
}
.babco-rich .br-controls button:focus-visible { outline: 2px solid currentColor; }
.babco-rich .br-controls span {
  height: 7px;
  width: 7px;
  border-radius: 8px;
  background: currentColor;
  opacity: .6;
  transition: opacity .2s, width .2s;
}
.babco-rich .br-controls [aria-pressed="true"] span { width: 20px; opacity: 1; }
.babco-rich .br-controls button:hover span,
.babco-rich .br-controls button:focus-visible span { opacity: 1; }
@media (hover: hover) and (pointer: fine) {
  .babco-rich .br-photo:hover img { transform: scale(1.035); }
}
/* On phones the two centre pictures span both columns. */
@container babco-rich (max-width: 640px) {
  .babco-rich .br-stage { aspect-ratio: 390 / 758.3; }
  .babco-rich [data-rich-scene] {
    inset: 3cqw 3cqw 0;
    gap: 2.5cqw;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: 124fr 188fr 84fr 188fr 124fr;
    grid-template-areas:
      "topLeft      topRight"
      "topCenter    topCenter"
      "heading      heading"
      "bottomCenter bottomCenter"
      "bottomLeft   bottomRight";
  }
  .babco-rich .br-photo { border-radius: 1.9cqw; }
  .babco-rich .br-title { font-size: 13.8cqw; transform: none; }
  .babco-rich .br-controls button { width: clamp(36px, 10cqw, 44px); height: 44px; }
}
@media (prefers-reduced-motion: reduce) {
  .babco-rich *, .babco-rich [data-active] .br-title, .babco-rich .br-photo img {
    transition: none !important;
  }
  .babco-rich .br-photo:hover img { transform: none; }
}
`;
