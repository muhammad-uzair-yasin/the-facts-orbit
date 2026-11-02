import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";
import { Sky, Shadow, PenText, Cover, LBG0 as BG0, LINK as INK, LGRN as GRN, LRED as RED, LBLU as BLU, LYLW as YLW, LMUT as MUT } from "./listkit";

const F = {
  why: 17, stealing: 72, builtcompare: 124, village: 180, internet: 310, tuesday: 393,
  bestmoments: 461, socialcomp: 537, anxiety: 616, trap: 736, highlights: 771,
  behindscenes: 847, highlightreel: 914, trythis: 985, yesterday: 1022, fair: 1098, sub: 1164,
};
const HOST = { ...CAST[42], skin: "#f8dcc0" }; // YouTuber, light skin
const hostTalk = (f: number) => talkFor(f, "host", SPK, ENV);
const Narr: React.FC<{ f: number; x?: number; y?: number; s?: number; wave?: 0 | 1; mood?: "happy" | "neutral" | "surprised" }> = ({ f, x = 300, y = 1510, s = 0.78, wave = 0, mood = "neutral" }) => (
  <g><Shadow x={x} y={y + 2} w={120 * s} /><g transform={`translate(${x} ${y + Math.sin(f * 0.08) * 5}) scale(${s})`}><Person d={HOST} f={f} seed={43} talk={hostTalk(f)} wave={wave} mood={mood} /></g></g>
);

const S0_Intro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Narr f={f} x={540} y={1470} s={0.95} mood="neutral" />
    {f < F.builtcompare && [0, 1].map((i) => <text key={i} x={440 + i * 220} y={780} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={90} fill={MUT} opacity={clamp01(pop(f, 40 + i * 8, 10))}>{i ? "👤" : "😟"}</text>)}
  </g>
);
const S1_Village: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    {/* a small village of houses */}
    <g opacity={clamp01(pop(f, F.village, 14))}>
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${440 + i * 140} 960)`}><rect x={-50} y={-30} width={100} height={90} fill="#fff" stroke={INK} strokeWidth={6} /><path d="M-62 -30 L0 -90 L62 -30 Z" fill={YLW} stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g>)}
    </g>
    <PenText f={f} at={F.builtcompare} dur={18} x={540} y={540} text="BUILT TO COMPARE" fs={58} fill={INK} under={YEL} />
    {f >= F.village && <Chip x={560} y={1200} w={500} label="IT KEPT US SAFE" hue={GRN} p={pop(f, F.village, 12)} fs={32} />}
    <Narr f={f} />
  </g>
);
const S2_Internet: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    {/* grid of glowing thumbnails */}
    <g opacity={clamp01(pop(f, F.internet, 14))}>
      {[...Array(9)].map((_, i) => { const c = i % 3, r = Math.floor(i / 3); return <rect key={i} x={560 + c * 120} y={760 + r * 120} width={100} height={100} rx={14} fill="#dfeaff" stroke={INK} strokeWidth={5} />; })}
    </g>
    <text x={400} y={940} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={70} opacity={clamp01(pop(f, F.internet, 12))}>👤</text>
    <PenText f={f} at={F.internet} dur={18} x={540} y={540} text="NOW: MILLIONS" fs={60} fill={RED} stroke={INKC} sw={6} under={RED} />
    {f >= F.bestmoments && <Chip x={560} y={1240} w={620} label="YOUR TUESDAY vs THEIR BEST" hue={RED} p={pop(f, F.bestmoments, 12)} fs={28} />}
    <Narr f={f} mood="surprised" />
  </g>
);
const S3_SocialComp: React.FC<{ f: number }> = ({ f }) => {
  const drop = eio(ramp(f, F.socialcomp, F.anxiety + 40));
  return (
    <g><Sky />
      {/* self-worth meter dropping */}
      <g transform="translate(700 920)" opacity={clamp01(pop(f, F.socialcomp, 14))}>
        <rect x={-40} y={-200} width={80} height={320} rx={16} fill="#efe3c0" stroke={INK} strokeWidth={5} />
        <rect x={-40} y={lerp(-180, 100, drop)} width={80} height={120 - lerp(-180, 100, drop) + 0} rx={16} fill={lerp(0, 1, drop) > 0.6 ? RED : GRN} />
        <text x={0} y={170} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={INK}>SELF-WORTH</text>
        <path d="M120 -120 L120 60 M100 30 L120 70 L140 30" stroke={RED} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={clamp01(drop)} />
      </g>
      <PenText f={f} at={F.socialcomp} dur={18} x={540} y={520} text="SOCIAL COMPARISON" fs={50} fill={RED} stroke={INKC} sw={6} under={RED} />
      {f >= F.anxiety && <Chip x={560} y={1230} w={600} label="MORE ANXIETY, LESS WORTH" hue={RED} p={pop(f, F.anxiety, 12)} fs={28} />}
      <Narr f={f} />
    </g>
  );
};
const S4_Reel: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    {/* highlight film strip vs messy real life */}
    <g transform="translate(540 860)" opacity={clamp01(pop(f, F.highlights, 14))}>
      <rect x={-200} y={-70} width={400} height={140} rx={10} fill={INK} />
      {[...Array(5)].map((_, i) => <rect key={i} x={-180 + i * 78} y={-50} width={60} height={100} fill={YLW} />)}
      <text x={0} y={120} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={INK}>HIGHLIGHTS</text>
    </g>
    <PenText f={f} at={F.highlightreel} dur={18} x={540} y={520} text="HIGHLIGHT REEL" fs={56} fill={INK} under={YEL} />
    {f >= F.behindscenes && <Chip x={560} y={1220} w={600} label="THEY HIDE THE STRUGGLE" hue={RED} p={pop(f, F.behindscenes, 12)} fs={28} />}
    <Narr f={f} mood="neutral" />
  </g>
);
const S5_Fix: React.FC<{ f: number }> = ({ f }) => {
  const race = eio(ramp(f, F.yesterday, F.fair));
  return (
    <g><Sky />
      <line x1={180} y1={1020} x2={940} y2={1020} stroke={INK} strokeWidth={8} strokeLinecap="round" />
      {/* past you (faded) and current you */}
      <g transform={`translate(${lerp(300, 430, race)} 1010)`} opacity={0.4}><circle r={40} fill={MUT} /></g>
      <g transform={`translate(${lerp(360, 760, race)} 1010)`}><circle r={44} fill={GRN} stroke={INK} strokeWidth={6} /></g>
      <text x={430} y={1120} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={MUT}>PAST YOU</text>
      <text x={760} y={1120} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={GRN}>YOU NOW</text>
      <PenText f={f} at={F.trythis} dur={18} x={540} y={540} text="ONLY vs YESTERDAY" fs={54} fill={GRN} stroke={INKC} sw={6} under={GRN} />
      {f >= F.fair && <Stamp f={f} at={F.fair} x={540} y={1240} text="THE ONLY FAIR RACE" hue={YEL} fs={50} rot={-5} />}
      <Narr f={f} x={300} y={1510} s={0.72} mood="happy" />
    </g>
  );
};
const S6_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Outro f={f} at={F.sub} light /><Narr f={f} x={540} y={1510} s={0.82} wave={1} mood="happy" /></g>
);

export const CompareFilm: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.builtcompare, render: () => <S0_Intro f={f} />, cam: [[0, { x: 540, y: 1000, z: 1.16 }], [F.builtcompare, { x: 540, y: 1000, z: 1.08 }]] },
    { from: F.builtcompare, to: F.internet, tr: "push", render: () => <S1_Village f={f} />, cam: [[F.builtcompare, { x: 540, y: 850, z: 1.1 }], [F.village, { x: 560, y: 950, z: 1.1 }], [F.internet, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.internet, to: F.socialcomp, tr: "whip", render: () => <S2_Internet f={f} />, cam: [[F.internet, { x: 540, y: 850, z: 1.1 }], [F.bestmoments, { x: 560, y: 950, z: 1.08 }], [F.socialcomp, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.socialcomp, to: F.trap, tr: "wipe", render: () => <S3_SocialComp f={f} />, cam: [[F.socialcomp, { x: 540, y: 850, z: 1.1 }], [F.anxiety, { x: 560, y: 950, z: 1.08 }], [F.trap, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.trap, to: F.trythis, tr: "zoom", render: () => <S4_Reel f={f} />, cam: [[F.trap, { x: 540, y: 850, z: 1.1 }], [F.behindscenes, { x: 560, y: 950, z: 1.08 }], [F.trythis, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.trythis, to: F.sub, tr: "flash", render: () => <S5_Fix f={f} />, cam: [[F.trythis, { x: 540, y: 900, z: 1.08 }], [F.sub, { x: 540, y: 950, z: 1.04 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S6_Outro f={f} />, cam: [[F.sub, { x: 540, y: 1000, z: 1.1 }], [TOTAL, { x: 540, y: 1000, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.builtcompare, 0.08], [F.internet, 0.1], [F.socialcomp, 0.08], [F.highlightreel, 0.08], [F.fair, 0.12]];
  const SFX: Cue[] = [[F.sub + 34, "click", 0.3]];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  return (
    <AbsoluteFill style={{ background: BG0 }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={[]} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        <Cover f={f} word="COMPARISON" sub="IS STEALING YOUR JOY" />
      </svg>
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={INK} theme="light" hide={f < 24} />
      <AbsoluteFill style={{ background: BG0, opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="compare" total={TOTAL} />
      <Sfx cues={SFX} />
    </AbsoluteFill>
  );
};
