// Vertical 1080x1920 Short cut from the 3 AM long-form film. Data comes from ./words (built by build_shorts.py).
// Each 16:9 Flow still fills the frame height and pans sideways so the whole picture is seen.
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FontStyle, CAPTION_FONT, clamp01, lerp, ramp, eio, eout } from "./kit";
import { SLUG, KEY, TITLE, WORDS, CHUNKS, SCENES, CALLOUTS, SUB_START, VOICE_END, TOTAL } from "./words";

const W = 1080, H = 1920, YEL = "#FFD60A", INK = "#111118", ORANGE = "#FF8A2A";
const FONT = "InterLocal, Inter, sans-serif";
const XF = 10;
const IMG_W = Math.round(H * 16 / 9); // 3413

const Scene: React.FC<{ f: number; i: number }> = ({ f, i }) => {
  const [a, id] = SCENES[i];
  const b = i + 1 < SCENES.length ? SCENES[i + 1][0] : TOTAL;
  if (f < a - XF || f > b + XF) return null;
  const t = eio(clamp01((f - a) / Math.max(1, b + XF - a)));
  const span = IMG_W - W; // how far we can pan
  const dir = i % 2 === 0 ? 1 : -1;
  const x0 = -span * (dir > 0 ? 0.22 : 0.78), x1 = -span * (dir > 0 ? 0.78 : 0.22); // pan across the middle of the image
  const z = lerp(1.0, 1.06, t);
  return (
    <AbsoluteFill style={{ opacity: i === 0 ? 1 : ramp(f, a - XF, a) }}>
      <Img src={staticFile(`projects/${SLUG}/scenes/${id}.jpg`)}
        style={{ position: "absolute", height: H, width: IMG_W, left: 0, top: 0, transform: `translateX(${lerp(x0, x1, t)}px) scale(${z})`, transformOrigin: "50% 50%" }} />
    </AbsoluteFill>
  );
};

// frame 0..~35: one huge yellow keyword (the cover / Shorts-grid frame), then it shrinks away
const Cover: React.FC<{ f: number }> = ({ f }) => {
  const out = 1 - ramp(f, 26, 38);
  if (out <= 0) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", background: `rgba(0,0,0,${0.35 * out})`, opacity: out }}>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: KEY.length > 7 ? 190 : 260, color: YEL, WebkitTextStroke: `20px ${INK}`,
        paintOrder: "stroke fill", transform: `rotate(-4deg) scale(${lerp(1, 0.85, ramp(f, 22, 38))})`, textAlign: "center", lineHeight: 0.95 }}>{KEY}</div>
    </AbsoluteFill>
  );
};

const TitleChip: React.FC<{ f: number }> = ({ f }) => {
  const p = eout(ramp(f, 30, 44));
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 150, display: "flex", justifyContent: "center", opacity: p }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, background: "rgba(17,17,24,0.78)", borderRadius: 999, padding: "12px 30px 12px 16px",
        fontFamily: FONT, fontWeight: 800, fontSize: 40, color: "#fff" }}>
        <svg width="40" height="40" viewBox="-17 -17 34 34"><ellipse rx="16" ry="6" fill="none" stroke={YEL} strokeWidth="3" transform="rotate(-20)" /><circle r="9" fill={ORANGE} /></svg>
        {TITLE}
      </div>
    </div>
  );
};

const Captions: React.FC<{ f: number }> = ({ f }) => {
  const k = CHUNKS.findIndex(([a, b], j) => {
    const start = WORDS[a][0] - 2;
    const next = CHUNKS[j + 1] ? WORDS[CHUNKS[j + 1][0]][0] - 2 : Infinity;
    return f >= start && f < Math.min(next, WORDS[b][1] + 20);
  });
  if (k < 0) return null;
  const [a, b] = CHUNKS[k];
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 1300, textAlign: "center", fontFamily: CAPTION_FONT, fontWeight: 800, fontSize: 78, lineHeight: 1.25 }}>
      {WORDS.slice(a, b + 1).map(([w0, w1, t], i) => {
        const active = f >= w0 && f <= w1 + 2, said = f > w1 + 2;
        const s = active ? 1 + 0.08 * Math.sin(clamp01((f - w0) / 5) * Math.PI) : 1;
        return <span key={i} style={{ display: "inline-block", margin: "0 10px", transform: `scale(${s})`, borderRadius: 14,
          padding: active ? "2px 16px" : "2px 0", background: active ? YEL : "transparent", color: active ? INK : said ? "#fff" : "rgba(255,255,255,0.55)",
          textShadow: active ? "none" : "0 4px 0 rgba(0,0,0,0.8), 0 0 18px rgba(0,0,0,0.8)", boxShadow: active ? "0 6px 18px rgba(0,0,0,0.35)" : "none" }}>{t}</span>;
      })}
    </div>
  );
};

const Callout: React.FC<{ f: number; at: number; kind: string; text: string; sub: string }> = ({ f, at, kind, text, sub }) => {
  const dur = kind === "big" ? 110 : 130;
  if (f < at - 2 || f > at + dur + 12) return null;
  const pin = eout(ramp(f, at - 2, at + 10)), out = 1 - ramp(f, at + dur, at + dur + 12);
  if (kind === "big") return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 620, textAlign: "center", opacity: pin * out, fontFamily: FONT, fontWeight: 800,
      transform: `scale(${lerp(1.5, 1, pin)}) rotate(-3deg)` }}>
      <div style={{ fontSize: text.length > 12 ? 104 : 170, color: YEL, WebkitTextStroke: `14px ${INK}`, paintOrder: "stroke fill", lineHeight: 1 }}>{text}</div>
      {sub && <div style={{ marginTop: 10, fontSize: 56, color: "#fff", WebkitTextStroke: `8px ${INK}`, paintOrder: "stroke fill" }}>{sub}</div>}
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 260, display: "flex", justifyContent: "center", opacity: out }}>
      <div style={{ transform: `translateY(${(1 - pin) * -40}px)`, background: YEL, color: INK, fontFamily: FONT, fontWeight: 800, fontSize: 42,
        borderRadius: 14, padding: "12px 26px", maxWidth: 900, textAlign: "center" }}>{text}</div>
    </div>
  );
};

// during the subscribe line: point to the full video
const EndCard: React.FC<{ f: number }> = ({ f }) => {
  const p = eout(ramp(f, SUB_START - 6, SUB_START + 8));
  if (p <= 0) return null;
  return (
    <AbsoluteFill style={{ background: `rgba(5,7,16,${0.55 * p})`, alignItems: "center", justifyContent: "center" }}>
      <div style={{ opacity: p, transform: `scale(${lerp(0.9, 1, p)})`, textAlign: "center", fontFamily: FONT, fontWeight: 800 }}>
        <div style={{ fontSize: 60, color: "#fff" }}>FULL STORY</div>
        <div style={{ marginTop: 14, fontSize: 84, color: YEL, WebkitTextStroke: `10px ${INK}`, paintOrder: "stroke fill", lineHeight: 1.05 }}>WHY YOU WAKE UP<br />AT 3 AM ▶</div>
        <div style={{ marginTop: 22, fontSize: 44, color: "rgba(255,255,255,0.9)" }}>tap the video link below</div>
      </div>
    </AbsoluteFill>
  );
};

export const ShortFilm: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#05070f" }}>
      <FontStyle />
      <Sequence from={15} durationInFrames={TOTAL - 15}><Audio src={staticFile(`projects/${SLUG}/narration.wav`)} /></Sequence>
      {SCENES.map((_, i) => <Scene key={i} f={f} i={i} />)}
      <AbsoluteFill style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 18%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)" }} />
      {CALLOUTS.map(([at, k, t, s], i) => <Callout key={i} f={f} at={at} kind={k} text={t} sub={s} />)}
      <TitleChip f={f} />
      <Captions f={f} />
      <EndCard f={f} />
      <Cover f={f} />
    </AbsoluteFill>
  );
};
