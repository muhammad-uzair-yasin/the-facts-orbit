// Stone Age Brain #1 — Why You Wake Up at 3 AM. Long-form 1920x1080 film.
// Pictures: 81 Google Flow stills (scenes/<id>.jpg). All motion is added here: slow push-ins and pans,
// crossfades, section dips, kinetic callouts, word-by-word captions, title chip for the whole video.
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FontStyle, CAPTION_FONT, clamp01, lerp, ramp, eio, eout } from "./kit";
import { WORDS, CHUNKS, VOICE_END, TOTAL } from "./words";
import { SCENES, CALLOUTS } from "./scenes";

export const SLUG = "sleep3am";
const W = 1920, H = 1080;
const YEL = "#FFD60A", INK = "#111118", ORANGE = "#FF8A2A";
const FONT = "InterLocal, Inter, sans-serif";
const XF = 14; // crossfade frames between scenes

// deterministic per-scene camera move
const hash = (s: string) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0) / 4294967295; };
type Move = { z0: number; z1: number; x0: number; x1: number; y0: number; y1: number };
const moveFor = (id: string, i: number): Move => {
  const r = hash(id), r2 = hash(id + "y");
  const k = i % 5; // cycle so consecutive shots never repeat the same move
  const px = (r - 0.5) * 60, py = (r2 - 0.5) * 30;
  switch (k) {
    case 0: return { z0: 1.04, z1: 1.16, x0: 0, x1: px, y0: 0, y1: py };            // push in
    case 1: return { z0: 1.18, z1: 1.06, x0: px, x1: 0, y0: py, y1: 0 };            // pull out
    case 2: return { z0: 1.14, z1: 1.14, x0: -55, x1: 55, y0: py, y1: py };          // pan right
    case 3: return { z0: 1.10, z1: 1.20, x0: 40, x1: -20, y0: -15, y1: 15 };          // push + drift left
    default: return { z0: 1.14, z1: 1.14, x0: 55, x1: -55, y0: 0, y1: py };          // pan left
  }
};

const Scene: React.FC<{ f: number; i: number }> = ({ f, i }) => {
  const [a, id] = SCENES[i];
  const b = i + 1 < SCENES.length ? SCENES[i + 1][0] : TOTAL;
  if (f < a - XF || f > b + XF) return null;
  const m = moveFor(id, i);
  const t = eio(clamp01((f - a) / Math.max(1, b + XF - a)));
  const z = lerp(m.z0, m.z1, t), x = lerp(m.x0, m.x1, t), y = lerp(m.y0, m.y1, t);
  const fadeIn = i === 0 ? 1 : ramp(f, a - XF, a);
  return (
    <AbsoluteFill style={{ opacity: fadeIn }}>
      <Img src={staticFile(`projects/${SLUG}/scenes/${id}.jpg`)}
        style={{ width: W, height: H, objectFit: "cover", transform: `translate(${x}px, ${y}px) scale(${z})`, transformOrigin: "50% 50%" }} />
    </AbsoluteFill>
  );
};

// a short dip to dark at each new section (s01a, s02a, ...), so chapters read as chapters
const SectionDip: React.FC<{ f: number }> = ({ f }) => {
  let o = 0;
  for (const [a, id] of SCENES) if (id.endsWith("a") && id !== "s00a") o = Math.max(o, 0.55 * (1 - Math.abs(f - a) / 10));
  return o > 0 ? <AbsoluteFill style={{ background: "#000", opacity: o }} /> : null;
};

const Vignette: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.38) 100%)" }} />
);

// title chip, visible the whole video (top-left)
const TitleChip: React.FC<{ f: number }> = ({ f }) => {
  const p = eout(ramp(f, 20, 40));
  return (
    <div style={{ position: "absolute", left: 40, top: 34, opacity: p, transform: `translateY(${(1 - p) * -20}px)`,
      display: "flex", alignItems: "center", gap: 14, background: "rgba(17,17,24,0.72)", borderRadius: 999, padding: "10px 26px 10px 14px",
      fontFamily: FONT, fontWeight: 800, fontSize: 30, color: "#fff", letterSpacing: 0.5, boxShadow: "0 6px 20px rgba(0,0,0,0.35)" }}>
      <svg width="34" height="34" viewBox="-17 -17 34 34">
        <ellipse rx="16" ry="6" fill="none" stroke={YEL} strokeWidth="3" transform="rotate(-20)" />
        <circle r="9" fill={ORANGE} />
      </svg>
      WHY YOU WAKE UP AT <span style={{ color: YEL }}>3 AM</span>
    </div>
  );
};

// word-by-word captions: spoken word in a yellow pill, said words solid, upcoming words faded
const Captions: React.FC<{ f: number }> = ({ f }) => {
  const k = CHUNKS.findIndex(([a, b], j) => {
    const start = WORDS[a][0] - 2;
    const nextStart = CHUNKS[j + 1] ? WORDS[CHUNKS[j + 1][0]][0] - 2 : Infinity;
    const end = Math.min(nextStart, WORDS[b][1] + 24);
    return f >= start && f < end;
  });
  if (k < 0) return null;
  const [a, b] = CHUNKS[k];
  return (
    <div style={{ position: "absolute", left: 160, right: 160, bottom: 70, textAlign: "center", fontFamily: CAPTION_FONT, fontWeight: 800, fontSize: 58, lineHeight: 1.25 }}>
      {WORDS.slice(a, b + 1).map(([w0, w1, t], i) => {
        const active = f >= w0 && f <= w1 + 2;
        const said = f > w1 + 2;
        const s = active ? 1 + 0.07 * Math.sin(clamp01((f - w0) / 5) * Math.PI) : 1;
        return (
          <span key={i} style={{
            display: "inline-block", margin: "0 8px", transform: `scale(${s})`, borderRadius: 12,
            padding: active ? "2px 14px" : "2px 0", background: active ? YEL : "transparent",
            color: active ? INK : said ? "#fff" : "rgba(255,255,255,0.55)",
            textShadow: active ? "none" : "0 3px 0 rgba(0,0,0,0.75), 0 0 16px rgba(0,0,0,0.7)",
            boxShadow: active ? "0 6px 18px rgba(0,0,0,0.35)" : "none",
          }}>{t}</span>
        );
      })}
    </div>
  );
};
const CaptionShade: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 26%)" }} />
);

// kinetic callouts
const Callout: React.FC<{ f: number; at: number; kind: string; text: string; sub: string }> = ({ f, at, kind, text, sub }) => {
  const dur = kind === "big" ? 120 : 150;
  if (f < at - 2 || f > at + dur + 12) return null;
  const pin = eout(ramp(f, at - 2, at + 10));
  const out = 1 - ramp(f, at + dur, at + dur + 12);
  if (kind === "big") {
    const s = lerp(1.6, 1, pin) * (1 + 0.012 * Math.sin((f - at) * 0.25));
    return (
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: pin * out }}>
        <div style={{ transform: `scale(${s}) rotate(-2deg)`, textAlign: "center", fontFamily: FONT, fontWeight: 800 }}>
          <div style={{ fontSize: text.length > 12 ? 120 : 190, color: YEL, WebkitTextStroke: `14px ${INK}`, paintOrder: "stroke fill",
            letterSpacing: 2, textShadow: "0 12px 30px rgba(0,0,0,0.55)" }}>{text}</div>
          {sub && <div style={{ marginTop: 6, fontSize: 52, color: "#fff", WebkitTextStroke: `8px ${INK}`, paintOrder: "stroke fill",
            opacity: ramp(f, at + 10, at + 22) }}>{sub}</div>}
        </div>
      </AbsoluteFill>
    );
  }
  return (
    <div style={{ position: "absolute", left: 40, top: 112, opacity: out, transform: `translateX(${(1 - pin) * -60}px)`,
      background: YEL, color: INK, fontFamily: FONT, fontWeight: 800, fontSize: 36, borderRadius: 12, padding: "10px 22px",
      boxShadow: "0 8px 22px rgba(0,0,0,0.4)" }}>{text}</div>
  );
};

// ending: after the last word, fade to dark with the channel name + subscribe line
const End: React.FC<{ f: number }> = ({ f }) => {
  const p = ramp(f, VOICE_END + 10, VOICE_END + 50);
  if (p <= 0) return null;
  return (
    <AbsoluteFill style={{ background: `rgba(5,7,16,${0.75 * p})`, alignItems: "center", justifyContent: "center", opacity: p }}>
      <div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, transform: `scale(${lerp(0.92, 1, eout(p))})` }}>
        <div style={{ fontSize: 96, color: "#fff", letterSpacing: 3 }}>THE FACTS <span style={{ color: YEL }}>ORBIT</span></div>
        <div style={{ marginTop: 18, fontSize: 40, color: "rgba(255,255,255,0.85)" }}>A new fact every single day</div>
      </div>
    </AbsoluteFill>
  );
};

export const SleepFilm: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#05070f" }}>
      <FontStyle />
      <Sequence from={15} durationInFrames={TOTAL - 15}>
        <Audio src={staticFile(`projects/${SLUG}/narration.wav`)} />
      </Sequence>
      {SCENES.map((_, i) => <Scene key={i} f={f} i={i} />)}
      <SectionDip f={f} />
      <Vignette />
      <CaptionShade />
      {CALLOUTS.map(([at, kind, text, sub], i) => <Callout key={i} f={f} at={at} kind={kind} text={text} sub={sub} />)}
      <TitleChip f={f} />
      <Captions f={f} />
      <End f={f} />
    </AbsoluteFill>
  );
};
