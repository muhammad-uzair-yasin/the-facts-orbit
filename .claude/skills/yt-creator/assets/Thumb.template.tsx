// YouTube thumbnail 1280x720: Flow art + big outlined text on the dark left side.
import React from "react";
import { AbsoluteFill, Img, staticFile, Composition, registerRoot } from "remotion";
import { FontStyle } from "./kit";
const YEL = "#FFD60A", INK = "#111118", RED = "#FF3B30";
type P = { art: string; line1: string; line2: string; c2: string; size1: number; top?: number; size2?: number };
const Thumb: React.FC<P> = ({ art, line1, line2, c2, size1, top, size2 }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    <FontStyle />
    <Img src={staticFile(`projects/thumb/${art}`)} style={{ width: 1280, height: 720, objectFit: "cover" }} />
    <AbsoluteFill style={{ background: "linear-gradient(to right, rgba(0,0,10,0.75) 0%, rgba(0,0,10,0.35) 38%, rgba(0,0,0,0) 55%)" }} />
    <div style={{ position: "absolute", left: 48, top: 0, bottom: 0, width: 720, display: "flex", flexDirection: "column", justifyContent: top === undefined ? "center" : "flex-start", paddingTop: top ?? 0,
      fontFamily: "InterLocal, Inter, sans-serif", fontWeight: 800, lineHeight: 0.95, transform: "rotate(-3deg)" }}>
      <div style={{ fontSize: size1, color: YEL, WebkitTextStroke: `16px ${INK}`, paintOrder: "stroke fill", letterSpacing: -2, whiteSpace: "nowrap",
        textShadow: "0 10px 26px rgba(0,0,0,0.7)" }}>{line1}</div>
      <div style={{ marginTop: 14, fontSize: size2 ?? 70, whiteSpace: "nowrap", color: c2, WebkitTextStroke: `10px ${INK}`, paintOrder: "stroke fill",
        textShadow: "0 6px 18px rgba(0,0,0,0.7)" }}>{line2}</div>
    </div>
  </AbsoluteFill>
);
const V: Record<string, P> = {
  T1: { art: "t1_art.jpg", line1: "3 AM?", line2: "CAVEMAN BRAIN?", c2: "#fff", size1: 170, top: 60 },
  T2: { art: "t2_art.jpg", line1: "3 AM?", line2: "YOUR BRAIN'S GUARD", c2: "#fff", size1: 200 },
  T3: { art: "t3_art.jpg", line1: "WHY", line2: "3 AM?", c2: YEL, size1: 150, top: 50, size2: 150 },
};
const Root: React.FC = () => <>{Object.entries(V).map(([id, p]) =>
  <Composition key={id} id={id} component={Thumb as any} defaultProps={p} durationInFrames={1} fps={30} width={1280} height={720} />)}</>;
registerRoot(Root);
