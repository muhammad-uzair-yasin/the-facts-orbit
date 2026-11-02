import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";
import { Sky, Shadow, PenText, Header, Cover, LBG0 as BG0, LINK as INK, LGRN as GRN, LRED as RED, LBLU as BLU, LYLW as YLW, LMUT as MUT } from "./listkit";

const F = {
  title: 17, s1: 84, replay: 118, rewrite: 179, dayslater: 235,
  s2: 298, readinto: 334, text: 383, story: 447,
  s3: 515, decide: 551, heavy: 600,
  s4: 742, awake: 778, quiet: 824, loud: 875,
  s5: 930, askov: 967, whileov: 1030,
  stop: 1079, limit: 1118, feeds: 1218, starves: 1287, sub: 1336,
};
const HOST = { ...CAST[44], skin: "#f8dcc0" }; // Brainy Girl, light skin
const hostTalk = (f: number) => talkFor(f, "host", SPK, ENV);
const Narr: React.FC<{ f: number; x?: number; y?: number; s?: number; wave?: 0 | 1; mood?: "happy" | "neutral" | "surprised" }> = ({ f, x = 300, y = 1510, s = 0.78, wave = 0, mood = "neutral" }) => (
  <g><Shadow x={x} y={y + 2} w={120 * s} /><g transform={`translate(${x} ${y + Math.sin(f * 0.08) * 5}) scale(${s})`}><Person d={HOST} f={f} seed={45} talk={hostTalk(f)} wave={wave} mood={mood} /></g></g>
);
const Bubble: React.FC<{ x: number; y: number; w: number; text: string; p: number }> = ({ x, y, w, text, p }) => (
  <g opacity={clamp01(p)} transform={`translate(${x} ${y}) scale(${0.85 + 0.15 * clamp01(p)})`}>
    <rect x={-w / 2} y={-54} width={w} height={108} rx={54} fill="#fff" stroke={INK} strokeWidth={6} />
    <circle cx={-w / 2 + 30} cy={78} r={14} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={-w / 2 + 6} cy={104} r={8} fill="#fff" stroke={INK} strokeWidth={4} />
    <text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={INK}>{text}</text>
  </g>
);
const Scribble: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M-80 0 q 30 -50 60 0 t 60 0 q -20 40 -60 20 q -50 -10 -30 -50 q 20 -30 50 10" stroke={RED} strokeWidth={6} fill="none" strokeLinecap="round" />
);

const S0_Intro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Narr f={f} x={540} y={1470} s={0.95} mood="neutral" />
    {f < F.s1 && [0, 1, 2].map((i) => <text key={i} x={420 + i * 70} y={800 - i * 30} fontFamily={FONT} fontWeight={800} fontSize={60} fill={MUT} opacity={clamp01(pop(f, 40 + i * 6, 10))}>?</text>)}
  </g>
);
const S1_Replay: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s1} kAt={F.replay} n={1} text="REPLAYS" />
    <Narr f={f} />
    <g transform="translate(700 860)" opacity={clamp01(pop(f, F.replay, 14))}><path d="M70 0 A70 70 0 1 1 20 -66" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M20 -66 l-38 4 l16 34" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
    <Bubble x={690} y={1060} w={470} text={'"I should\'ve said..."'} p={pop(f, F.rewrite, 14)} />
    {f >= F.dayslater && <Chip x={560} y={1240} w={540} label="REWRITING THE PAST" hue={RED} p={pop(f, F.dayslater, 12)} fs={30} />}
  </g>
);
const S2_Reads: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s2} kAt={F.readinto} n={2} text="READS IN" />
    <Narr f={f} mood="surprised" />
    <g transform="translate(400 900)" opacity={clamp01(pop(f, F.text, 14))}><rect x={-70} y={-54} width={140} height={108} rx={18} fill="#fff" stroke={INK} strokeWidth={6} /><text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill={MUT}>"k"</text></g>
    <g transform="translate(560 900)" opacity={clamp01(pop(f, F.story, 12))}><path d="M0 0 l80 0 m-24 -18 l28 18 l-28 18" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
    {f >= F.story && <g transform="translate(800 880)" opacity={clamp01(pop(f, F.story, 12))}><rect x={-120} y={-80} width={240} height={160} rx={30} fill="#fff" stroke={INK} strokeWidth={6} /><Scribble x={0} y={0} s={0.9} /></g>}
    {f >= F.story && <Chip x={560} y={1220} w={560} label="BRAIN WRITES A STORY" hue={RED} p={pop(f, F.story + 10, 12)} fs={30} />}
  </g>
);
const S3_Decide: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s3} kAt={F.decide} n={3} text="CAN'T DECIDE" />
    <Narr f={f} />
    {/* branching outcomes */}
    <g transform="translate(700 880)" opacity={clamp01(pop(f, F.decide, 14))} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round">
      <circle cx={0} cy={0} r={26} fill={YEL} /><path d="M0 26 L-100 140 M0 26 L0 150 M0 26 L100 140" />
      {[-100, 0, 100].map((x, i) => <g key={i}><path d={`M${x} 150 L${x - 50} 230 M${x} 150 L${x + 50} 230`} /></g>)}
    </g>
    {f >= F.heavy && <Chip x={560} y={1240} w={600} label="EVERY OUTCOME AT ONCE" hue={RED} p={pop(f, F.heavy, 12)} fs={28} />}
  </g>
);
const S4_Awake: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s4} kAt={F.awake} n={4} text="MIND GOES LOUD" />
    <Narr f={f} mood="surprised" />
    <g transform="translate(700 920)" opacity={clamp01(pop(f, F.awake, 14))}>
      <rect x={-180} y={-120} width={360} height={240} rx={24} fill="#1c2550" />
      <circle cx={120} cy={-70} r={30} fill="#f2ecd8" /><circle cx={132} cy={-78} r={24} fill="#1c2550" />
      {f >= F.loud && [...Array(3)].map((_, i) => <text key={i} x={-60 + i * 50} y={10 + Math.sin(f * 0.3 + i) * 10} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={60} fill={RED}>!</text>)}
    </g>
    {f >= F.loud && <Chip x={560} y={1240} w={520} label="QUIET = LOUD MIND" hue={BLU} p={pop(f, F.loud, 12)} fs={32} />}
  </g>
);
const S5_Meta: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s5} kAt={F.askov} n={5} text="META-WORRY" />
    <Narr f={f} />
    <Bubble x={690} y={900} w={560} text={'"am I overthinking?"'} p={pop(f, F.askov, 14)} />
    {f >= F.whileov && <Chip x={560} y={1220} w={560} label="...WHILE OVERTHINKING IT" hue={RED} p={pop(f, F.whileov, 12)} fs={28} />}
  </g>
);
const S6_Fix: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    {/* timer + forward action arrow */}
    <g transform="translate(400 900)" opacity={clamp01(pop(f, F.limit, 14))}><circle r={80} fill="#fff" stroke={INK} strokeWidth={9} /><line x1={0} y1={0} x2={0} y2={-56} stroke={RED} strokeWidth={9} strokeLinecap="round" /><rect x={-16} y={-96} width={32} height={16} rx={6} fill={INK} /></g>
    {f >= F.feeds && <g transform="translate(720 900)" opacity={clamp01(pop(f, F.feeds, 12))}><path d="M-80 0 L80 0 M30 -40 L90 0 L30 40" stroke={GRN} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" /><text y={90} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={GRN}>ACT</text></g>}
    <PenText f={f} at={F.stop} dur={18} x={540} y={520} text="ACTION STARVES IT" fs={56} fill={GRN} stroke={INKC} sw={6} under={GRN} />
    {f >= F.starves && <Stamp f={f} at={F.starves} x={540} y={1180} text="TAKE ONE STEP" hue={YEL} fs={56} rot={-5} />}
    <Narr f={f} x={300} y={1510} s={0.74} mood="happy" />
  </g>
);
const S7_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Outro f={f} at={F.sub} light /><Narr f={f} x={540} y={1510} s={0.82} wave={1} mood="happy" /></g>
);

export const OverthinkFilm: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.s1, render: () => <S0_Intro f={f} />, cam: [[0, { x: 540, y: 1050, z: 1.16 }], [F.s1, { x: 540, y: 1000, z: 1.08 }]] },
    { from: F.s1, to: F.s2, tr: "push", render: () => <S1_Replay f={f} />, cam: [[F.s1, { x: 540, y: 880, z: 1.1 }], [F.rewrite, { x: 560, y: 980, z: 1.1 }], [F.s2, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s2, to: F.s3, tr: "whip", render: () => <S2_Reads f={f} />, cam: [[F.s2, { x: 540, y: 850, z: 1.1 }], [F.story, { x: 560, y: 950, z: 1.08 }], [F.s3, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s3, to: F.s4, tr: "wipe", render: () => <S3_Decide f={f} />, cam: [[F.s3, { x: 540, y: 880, z: 1.1 }], [F.heavy, { x: 560, y: 980, z: 1.08 }], [F.s4, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s4, to: F.s5, tr: "zoom", render: () => <S4_Awake f={f} />, cam: [[F.s4, { x: 540, y: 880, z: 1.1 }], [F.loud, { x: 560, y: 950, z: 1.1 }], [F.s5, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s5, to: F.stop, tr: "push", render: () => <S5_Meta f={f} />, cam: [[F.s5, { x: 540, y: 880, z: 1.1 }], [F.whileov, { x: 560, y: 980, z: 1.08 }], [F.stop, { x: 540, y: 950, z: 1.05 }]] },
    { from: F.stop, to: F.sub, tr: "flash", render: () => <S6_Fix f={f} />, cam: [[F.stop, { x: 540, y: 880, z: 1.08 }], [F.sub, { x: 540, y: 950, z: 1.04 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S7_Outro f={f} />, cam: [[F.sub, { x: 540, y: 1000, z: 1.1 }], [TOTAL, { x: 540, y: 1000, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.replay, 0.08], [F.readinto, 0.08], [F.decide, 0.08], [F.awake, 0.08], [F.askov, 0.08], [F.starves, 0.12]];
  const SFX: Cue[] = [[F.sub + 34, "click", 0.3]];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  return (
    <AbsoluteFill style={{ background: BG0 }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={[]} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        <Cover f={f} word="5 SIGNS" sub="YOU'RE AN OVERTHINKER" />
      </svg>
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={INK} theme="light" hide={f < 24} />
      <AbsoluteFill style={{ background: BG0, opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="overthink" total={TOTAL} />
      <Sfx cues={SFX} />
    </AbsoluteFill>
  );
};
