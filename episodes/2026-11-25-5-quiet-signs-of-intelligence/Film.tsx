import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";
import { Sky, Shadow, PenText, Header, Cover, LBG0 as BG0, LINK as INK, LGRN as GRN, LRED as RED, LBLU as BLU, LYLW as YLW, LMUT as MUT } from "./listkit";

const F = {
  title: 17, s1: 98, selftalk: 132, research: 174,
  s2: 295, humor: 331, funny: 396,
  s3: 516, lose: 553, focus: 616,
  s4: 722, deep: 758, meaning: 861,
  s5: 941, idk: 978, edges: 1039,
  quiet: 1132, sub: 1257,
};
const HOST = { ...CAST[35], skin: "#f8dcc0" };
const hostTalk = (f: number) => talkFor(f, "host", SPK, ENV);
const Narr: React.FC<{ f: number; x?: number; y?: number; s?: number; wave?: 0 | 1; mood?: "happy" | "neutral" | "surprised" }> = ({ f, x = 300, y = 1510, s = 0.78, wave = 0, mood = "happy" }) => (
  <g><Shadow x={x} y={y + 2} w={120 * s} /><g transform={`translate(${x} ${y + Math.sin(f * 0.08) * 5}) scale(${s})`}><Person d={HOST} f={f} seed={35} talk={hostTalk(f)} wave={wave} mood={mood} /></g></g>
);
const Bubble: React.FC<{ x: number; y: number; w: number; h: number; text: string; fs: number; fill?: string }> = ({ x, y, w, h, text, fs, fill = "#fff" }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill={fill} stroke={INK} strokeWidth={6} />
    <path d={`M${-30} ${h / 2 - 4} l-18 44 l50 -34 z`} fill={fill} stroke={INK} strokeWidth={6} />
    <text y={fs * 0.34} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={fs} fill={INK}>{text}</text>
  </g>
);
const Brain: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60 8 a30 30 0 0 1 18 -46 a26 26 0 0 1 42 -5 a26 26 0 0 1 42 5 a30 30 0 0 1 18 46 a26 26 0 0 1 -18 42 a30 30 0 0 1 -42 8 a30 30 0 0 1 -42 -8 a26 26 0 0 1 -18 -42 z" fill={YLW} stroke={INK} strokeWidth={6} />
    <path d="M0 -50 q-14 24 0 46 q14 22 0 48" stroke={INK} strokeWidth={4} fill="none" opacity={0.6} />
  </g>
);

const S0_Intro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Narr f={f} x={540} y={1470} s={0.95} wave={f > F.title + 10 && f < F.s1 ? 1 : 0} />
    {f < F.s1 && <Brain x={540} y={770} s={1.9 + Math.sin(f * 0.1) * 0.08} />}
  </g>
);
const S1_SelfTalk: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s1} kAt={F.selftalk} n={1} text="TALK IT OUT" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.selftalk, 14))}><Bubble x={700} y={840} w={250} h={150} text={"hmm…"} fs={48} /><Brain x={700} y={1070} s={0.7} /></g>
    {f >= F.research && <Chip x={560} y={1240} w={540} label="SHARPENS FOCUS" hue={GRN} p={pop(f, F.research, 12)} fs={30} />}
  </g>
);
const S2_Humor: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s2} kAt={F.humor} n={2} text="QUICK HUMOR" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.humor, 14))} transform="translate(700 880)">
      <circle r={110} fill={YEL} stroke={INK} strokeWidth={7} />
      <circle cx={-38} cy={-24} r={9} fill={INK} /><circle cx={38} cy={-24} r={9} fill={INK} />
      <path d="M-56 24 q56 70 112 0 q-56 22 -112 0" fill={INK} />
      <text x={150} y={-50} fontFamily={FONT} fontWeight={900} fontSize={60} fill={RED} transform={`rotate(${Math.sin(f * 0.3) * 8})`}>HA!</text>
      <text x={120} y={70} fontFamily={FONT} fontWeight={900} fontSize={44} fill={BLU} transform={`rotate(${Math.cos(f * 0.3) * 8})`}>ha!</text>
    </g>
    {f >= F.funny && <Chip x={560} y={1250} w={540} label="SCORE HIGHER" hue={BLU} p={pop(f, F.funny, 12)} fs={30} />}
  </g>
);
const S3_Time: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s3} kAt={F.lose} n={3} text="TIME FLIES" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.lose, 14))}>
      <g transform="translate(700 880)"><circle r={96} fill="#fff" stroke={INK} strokeWidth={8} /><line x1={0} y1={0} x2={0} y2={-64} stroke={INK} strokeWidth={8} strokeLinecap="round" transform={`rotate(${f * 6})`} /><line x1={0} y1={0} x2={44} y2={0} stroke={RED} strokeWidth={7} strokeLinecap="round" transform={`rotate(${f * 2.4})`} /><circle r={8} fill={INK} /></g>
      {[0, 1, 2].map((i) => <path key={i} d={`M${560 - i * 26} ${820 + i * 20} q-30 -10 -54 10`} stroke={BLU} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />)}
    </g>
    {f >= F.focus && <Chip x={560} y={1250} w={520} label="DEEP FOCUS" hue={GRN} p={pop(f, F.focus, 12)} fs={30} />}
  </g>
);
const S4_Deep: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s4} kAt={F.deep} n={4} text="DEEP TALK" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.deep, 14))}>
      <g opacity={0.5}><Bubble x={470} y={760} w={180} h={90} text="small talk" fs={24} fill={MUT} /></g>
      <Bubble x={720} y={960} w={360} h={220} text="meaning" fs={48} fill={BLU} />
    </g>
    {f >= F.meaning && <Chip x={560} y={1260} w={580} label="MEANING OVER NOISE" hue={GRN} p={pop(f, F.meaning, 12)} fs={28} />}
  </g>
);
const S5_IDK: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s5} kAt={F.idk} n={5} text="I DON'T KNOW" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.idk, 14))}>
      <Bubble x={700} y={840} w={380} h={150} text={"“I don't know”"} fs={40} />
      <circle cx={700} cy={1080} r={74} fill="none" stroke={BLU} strokeWidth={8} strokeDasharray="10 14" />
      <text x={700} y={1096} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={BLU}>EDGES</text>
    </g>
    {f >= F.edges && <Chip x={560} y={1250} w={560} label="KNOW THE EDGES" hue={GRN} p={pop(f, F.edges, 12)} fs={30} />}
  </g>
);
const S6_Recap: React.FC<{ f: number }> = ({ f }) => {
  const items = ["TALK IT OUT", "QUICK HUMOR", "TIME FLIES", "DEEP TALK", "I DON'T KNOW"];
  return (
    <g><Sky />
      <Shadow x={880} y={1572} w={95} /><g transform={`translate(880 ${1570 + Math.sin(f * 0.08) * 5}) scale(0.7)`}><Person d={HOST} f={f} seed={35} talk={hostTalk(f)} wave={0} mood="happy" /></g>
      {items.map((it, i) => { const p = pop(f, F.quiet + i * 7, 10); return <g key={i} opacity={clamp01(p)} transform={`translate(200 ${540 + i * 112})`}><circle cx={0} cy={-12} r={28} fill={GRN} /><path d="M-13 -12 l10 12 l20 -26" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /><text x={56} y={2} fontFamily={FONT} fontWeight={800} fontSize={40} fill={INK}>{it}</text></g>; })}
      {f >= F.quiet + 50 && <Stamp f={f} at={F.quiet + 50} x={450} y={1250} text="QUIETLY SMART" hue={YEL} fs={52} rot={-5} />}
    </g>
  );
};
const S7_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Outro f={f} at={F.sub} light /><Narr f={f} x={540} y={1510} s={0.82} wave={1} /></g>
);

export const IntelligenceFilm: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.s1, render: () => <S0_Intro f={f} />, cam: [[0, { x: 540, y: 1000, z: 1.16 }], [F.s1, { x: 540, y: 1000, z: 1.08 }]] },
    { from: F.s1, to: F.s2, tr: "push", render: () => <S1_SelfTalk f={f} />, cam: [[F.s1, { x: 540, y: 850, z: 1.1 }], [F.research, { x: 560, y: 950, z: 1.08 }], [F.s2, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s2, to: F.s3, tr: "whip", render: () => <S2_Humor f={f} />, cam: [[F.s2, { x: 540, y: 850, z: 1.1 }], [F.funny, { x: 560, y: 950, z: 1.08 }], [F.s3, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s3, to: F.s4, tr: "wipe", render: () => <S3_Time f={f} />, cam: [[F.s3, { x: 540, y: 850, z: 1.1 }], [F.focus, { x: 560, y: 950, z: 1.08 }], [F.s4, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s4, to: F.s5, tr: "zoom", render: () => <S4_Deep f={f} />, cam: [[F.s4, { x: 540, y: 850, z: 1.1 }], [F.meaning, { x: 560, y: 950, z: 1.08 }], [F.s5, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s5, to: F.quiet, tr: "push", render: () => <S5_IDK f={f} />, cam: [[F.s5, { x: 540, y: 850, z: 1.1 }], [F.edges, { x: 560, y: 950, z: 1.08 }], [F.quiet, { x: 540, y: 950, z: 1.05 }]] },
    { from: F.quiet, to: F.sub, tr: "flash", render: () => <S6_Recap f={f} />, cam: [[F.quiet, { x: 500, y: 900, z: 1.06 }], [F.sub, { x: 540, y: 980, z: 1.02 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S7_Outro f={f} />, cam: [[F.sub, { x: 540, y: 1000, z: 1.1 }], [TOTAL, { x: 540, y: 1000, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.selftalk, 0.08], [F.humor, 0.08], [F.lose, 0.08], [F.deep, 0.08], [F.idk, 0.08], [F.quiet + 50, 0.12]];
  const SFX: Cue[] = [[F.sub + 34, "click", 0.3]];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  return (
    <AbsoluteFill style={{ background: BG0 }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={[]} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        <Cover f={f} word="5 SIGNS" sub="OF INTELLIGENCE" />
      </svg>
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={INK} theme="light" hide={f < 24} />
      <AbsoluteFill style={{ background: BG0, opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="intelligence" total={TOTAL} />
      <Sfx cues={SFX} />
    </AbsoluteFill>
  );
};
