import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";
import { Sky, Shadow, PenText, Header, Cover, LBG0 as BG0, LINK as INK, LGRN as GRN, LRED as RED, LBLU as BLU, LYLW as YLW, LMUT as MUT } from "./listkit";

const F = {
  title: 17, part2: 88, s1: 127, selftalk: 161, sharpens: 203,
  s2: 310, bored: 347, craves: 392, asking: 457,
  s3: 534, changemind: 571, insecure: 639,
  s4: 722, messy: 758, creativity: 839,
  s5: 935, notsmart: 972, moreknow: 1037, dont: 1075,
  doubt: 1139, marks: 1197, sub: 1262,
};
const HOST = { ...CAST[35], skin: "#f8dcc0" }; // Professor, light skin
const hostTalk = (f: number) => talkFor(f, "host", SPK, ENV);
const Narr: React.FC<{ f: number; x?: number; y?: number; s?: number; wave?: 0 | 1; mood?: "happy" | "neutral" | "surprised" }> = ({ f, x = 300, y = 1510, s = 0.78, wave = 0, mood = "happy" }) => (
  <g><Shadow x={x} y={y + 2} w={120 * s} /><g transform={`translate(${x} ${y + Math.sin(f * 0.08) * 5}) scale(${s})`}><Person d={HOST} f={f} seed={36} talk={hostTalk(f)} wave={wave} mood={mood} /></g></g>
);
const Bulb: React.FC<{ x: number; y: number; s: number; on: boolean }> = ({ x, y, s, on }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={44} fill={on ? YLW : "#fff"} stroke={INK} strokeWidth={6} /><rect x={-18} y={38} width={36} height={24} rx={6} fill={INK} />{on && [...Array(6)].map((_, i) => <line key={i} x1={0} y1={-60} x2={0} y2={-80} stroke={YLW} strokeWidth={6} strokeLinecap="round" transform={`rotate(${i * 60})`} />)}</g>
);

const S0_Intro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Narr f={f} x={540} y={1470} s={0.95} wave={f > F.title + 10 && f < F.s1 ? 1 : 0} />
    {f >= F.part2 && f < F.s1 && <g transform="translate(540 760) rotate(-6)" opacity={clamp01(pop(f, F.part2, 12))}><rect x={-150} y={-54} width={300} height={108} rx={16} fill={INK} /><text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={54} fill={YEL}>PART 2</text></g>}
  </g>
);
const S1_SelfTalk: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s1} kAt={F.selftalk} n={1} text="SELF-TALK" />
    <Narr f={f} />
    <g transform="translate(680 820)" opacity={clamp01(pop(f, F.selftalk, 14))}><rect x={-150} y={-54} width={300} height={108} rx={54} fill="#fff" stroke={INK} strokeWidth={6} /><text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={INK}>"hmm..."</text><path d="M-80 54 l-18 46 l52 -34 z" fill="#fff" stroke={INK} strokeWidth={6} /></g>
    {f >= F.sharpens && <Chip x={560} y={1200} w={520} label="SHARPENS FOCUS" hue={GRN} p={pop(f, F.sharpens, 12)} fs={32} />}
  </g>
);
const S2_Bored: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s2} kAt={F.bored} n={2} text="BORED EASILY" />
    <Narr f={f} mood="neutral" />
    <g transform="translate(700 880)" opacity={clamp01(pop(f, F.bored, 14))}><circle r={110} fill="#fff" stroke={INK} strokeWidth={8} /><circle cx={-40} cy={-20} r={30} fill="none" stroke={BLU} strokeWidth={8} /><circle cx={44} cy={10} r={24} fill="none" stroke={BLU} strokeWidth={8} /><text x={0} y={170} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={INK}>"MORE?"</text></g>
    {f >= F.craves && <Chip x={560} y={1240} w={540} label="BRAIN CRAVES INPUT" hue={BLU} p={pop(f, F.craves, 12)} fs={30} />}
  </g>
);
const S3_Change: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s3} kAt={F.changemind} n={3} text="CHANGES MIND" />
    <Narr f={f} />
    <g transform="translate(700 890)" opacity={clamp01(pop(f, F.changemind, 14))} stroke={INK} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M-100 40 Q -100 -60 0 -60 Q 100 -60 100 40" /><path d="M100 40 l-24 -30 M100 40 l24 -30" />
      <text x={0} y={120} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={GRN} stroke="none">NEW FACTS → NEW VIEW</text>
    </g>
    {f >= F.insecure && <Chip x={560} y={1250} w={560} label="ONLY INSECURE CLING" hue={GRN} p={pop(f, F.insecure, 12)} fs={30} />}
  </g>
);
const S4_Messy: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s4} kAt={F.messy} n={4} text="MESSY = SMART" />
    <Narr f={f} />
    <g transform="translate(700 900)" opacity={clamp01(pop(f, F.messy, 14))}>
      {[...Array(5)].map((_, i) => <rect key={i} x={-140 + i * 20 + (i % 2) * 10} y={-30 + i * 14} width={130} height={90} rx={8} fill="#fff" stroke={INK} strokeWidth={5} transform={`rotate(${(i - 2) * 8} ${-70 + i * 30} ${i * 14})`} />)}
      <Bulb x={100} y={-80} s={1.0} on={f >= F.creativity} />
    </g>
    {f >= F.creativity && <Chip x={560} y={1240} w={540} label="DISORDER = CREATIVITY" hue={GRN} p={pop(f, F.creativity, 12)} fs={28} />}
  </g>
);
const S5_Humility: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s5} kAt={F.notsmart} n={5} text="HUMILITY" />
    <Narr f={f} />
    <g transform="translate(700 890)" opacity={clamp01(pop(f, F.notsmart, 14))}>
      <circle r={lerp(40, 120, eio(ramp(f, F.moreknow, F.doubt)))} fill="none" stroke={INK} strokeWidth={6} strokeDasharray="14 12" />
      <text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={MUT}>"I don't know"</text>
    </g>
    {f >= F.dont && <Chip x={560} y={1240} w={560} label="KNOWS THE EDGES" hue={BLU} p={pop(f, F.dont, 12)} fs={30} />}
  </g>
);
const S6_Recap: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    <Shadow x={880} y={1572} w={95} /><g transform={`translate(880 ${1570 + Math.sin(f * 0.08) * 5}) scale(0.7)`}><Person d={HOST} f={f} seed={36} talk={hostTalk(f)} wave={0} mood="happy" /></g>
    {["DOUBT", "CURIOSITY", "HUMOR"].map((it, i) => { const p = pop(f, F.doubt + i * 10, 10); return <g key={i} opacity={clamp01(p)} transform={`translate(230 ${640 + i * 150})`}><circle cx={0} cy={-14} r={34} fill={GRN} /><path d="M-16 -14 l12 14 l24 -30" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /><text x={66} y={2} fontFamily={FONT} fontWeight={800} fontSize={56} fill={INK}>{it}</text></g>; })}
    {f >= F.marks && <Stamp f={f} at={F.marks} x={450} y={1260} text="MARKS OF INTELLIGENCE" hue={YEL} fs={46} rot={-5} />}
  </g>
);
const S7_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Outro f={f} at={F.sub} light /><Narr f={f} x={540} y={1510} s={0.82} wave={1} /></g>
);

export const Smarter2Film: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.s1, render: () => <S0_Intro f={f} />, cam: [[0, { x: 540, y: 1000, z: 1.16 }], [F.s1, { x: 540, y: 1000, z: 1.08 }]] },
    { from: F.s1, to: F.s2, tr: "push", render: () => <S1_SelfTalk f={f} />, cam: [[F.s1, { x: 540, y: 850, z: 1.1 }], [F.sharpens, { x: 560, y: 950, z: 1.08 }], [F.s2, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s2, to: F.s3, tr: "whip", render: () => <S2_Bored f={f} />, cam: [[F.s2, { x: 540, y: 850, z: 1.1 }], [F.craves, { x: 560, y: 950, z: 1.08 }], [F.s3, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s3, to: F.s4, tr: "wipe", render: () => <S3_Change f={f} />, cam: [[F.s3, { x: 540, y: 850, z: 1.1 }], [F.insecure, { x: 560, y: 950, z: 1.08 }], [F.s4, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s4, to: F.s5, tr: "zoom", render: () => <S4_Messy f={f} />, cam: [[F.s4, { x: 540, y: 850, z: 1.1 }], [F.creativity, { x: 560, y: 950, z: 1.08 }], [F.s5, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s5, to: F.doubt, tr: "push", render: () => <S5_Humility f={f} />, cam: [[F.s5, { x: 540, y: 850, z: 1.1 }], [F.dont, { x: 560, y: 950, z: 1.08 }], [F.doubt, { x: 540, y: 950, z: 1.05 }]] },
    { from: F.doubt, to: F.sub, tr: "flash", render: () => <S6_Recap f={f} />, cam: [[F.doubt, { x: 500, y: 950, z: 1.06 }], [F.sub, { x: 540, y: 980, z: 1.02 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S7_Outro f={f} />, cam: [[F.sub, { x: 540, y: 1000, z: 1.1 }], [TOTAL, { x: 540, y: 1000, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.selftalk, 0.08], [F.bored, 0.08], [F.changemind, 0.08], [F.messy, 0.08], [F.notsmart, 0.08], [F.marks, 0.12]];
  const SFX: Cue[] = [[F.sub + 34, "click", 0.3]];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  return (
    <AbsoluteFill style={{ background: BG0 }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={[]} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        <Cover f={f} word="5 MORE" sub="SIGNS YOU'RE SMARTER" />
      </svg>
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={INK} theme="light" hide={f < 24} />
      <AbsoluteFill style={{ background: BG0, opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="smarter2" total={TOTAL} />
      <Sfx cues={SFX} />
    </AbsoluteFill>
  );
};
