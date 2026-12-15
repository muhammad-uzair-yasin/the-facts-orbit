// YouTube channel banner, 2560x1440. Text stays inside the 1546x423 safe area (visible on every device).
import React from "react";
import { AbsoluteFill, Img, staticFile, Composition, registerRoot } from "remotion";
import { FontStyle } from "./kit";
const YEL = "#FFD60A", INK = "#111118";
const Banner: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b0a24" }}>
    <FontStyle />
    <Img src={staticFile("projects/brand/banner_bg.jpg")} style={{ width: 2560, height: 1440, objectFit: "cover" }} />
    {/* soft dark pool behind the text so it reads on any crop */}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 900px 330px at 50% 50%, rgba(8,8,30,0.82) 0%, rgba(8,8,30,0) 100%)" }} />
    <div style={{ position: "absolute", left: 507, top: 508, width: 1546, height: 423, display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", fontFamily: "InterLocal, Inter, sans-serif", fontWeight: 800, textAlign: "center" }}>
      <div style={{ fontSize: 150, color: "#fff", letterSpacing: 4, lineHeight: 1, textShadow: "0 10px 30px rgba(0,0,0,0.6)" }}>
        THE FACTS <span style={{ color: YEL }}>ORBIT</span>
      </div>
      <div style={{ marginTop: 26, fontSize: 46, color: "#fff", opacity: 0.95, textShadow: "0 4px 14px rgba(0,0,0,0.7)" }}>
        Strange true facts about space, nature, history &amp; your mind
      </div>
      <div style={{ marginTop: 26, fontSize: 40, color: INK, background: YEL, borderRadius: 999, padding: "10px 34px" }}>
        NEW VIDEO EVERY DAY
      </div>
    </div>
  </AbsoluteFill>
);
const Root: React.FC = () => <Composition id="Banner" component={Banner} durationInFrames={1} fps={30} width={2560} height={1440} />;
registerRoot(Root);
