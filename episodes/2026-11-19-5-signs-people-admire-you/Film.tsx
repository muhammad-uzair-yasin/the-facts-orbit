import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";
import { Sky, Shadow, PenText, Header, Cover, Heart, LBG0 as BG0, LINK as INK, LGRN as GRN, LRED as RED, LBLU as BLU, LYLW as YLW, LMUT as MUT } from "./listkit";

const F = {
  title: 17, s1: 99, remember: 133, stick: 208,
  s2: 262, nervous: 299, intim: 354,
  s3: 466, copy: 503, dress: 538, imitation: 610,
  s4: 677, advice: 713, lookup: 796,
  s5: 884, celebrate: 922, rise: 991,
  realize: 1068, sub: 1160,
};
const HOST = { ...CAST[15], skin: "#f8dcc0" }; // King, light skin
const hostTalk = (f: number) => talkFor(f, "host", SPK, ENV);
const Narr: React.FC<{ f: number; x?: number; y?: number; s?: number; wave?: 0 | 1; mood?: "happy" | "neutral" | "surprised" }> = ({ f, x = 300, y = 1510, s = 0.78, wave = 0, mood = "happy" }) => (
  <g><Shadow x={x} y={y + 2} w={120 * s} /><g transform={`translate(${x} ${y + Math.sin(f * 0.08) * 5}) scale(${s})`}><Person d={HOST} f={f} seed={16} talk={hostTalk(f)} wave={wave} mood={mood} /></g></g>
);
const Star: React.FC<{ x: number; y: number; s: number; c?: string }> = ({ x, y, s, c = YLW }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -50 L15 -15 L52 -15 L22 8 L33 44 L0 22 L-33 44 L-22 8 L-52 -15 L-15 -15 Z" fill={c} stroke={INK} strokeWidth={4} />
);

const S0_Intro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Narr f={f} x={540} y={1470} s={0.95} wave={f > F.title + 10 && f < F.s1 ? 1 : 0} />
    {f < F.s1 && [0, 1, 2].map((i) => <Star key={i} x={380 + i * 180} y={780} s={1.2 + Math.sin(f * 0.1 + i) * 0.1} />)}
  </g>
);
const S1_Quote: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s1} kAt={F.remember} n={1} text="THEY QUOTE YOU" />
    <Narr f={f} />
    <g transform="translate(700 880)" opacity={clamp01(pop(f, F.remember, 14))}><rect x={-150} y={-90} width={300} height={180} rx={24} fill="#fff" stroke={INK} strokeWidth={6} /><text y={40} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={120} fill={YEL} stroke={INK} strokeWidth={3} paintOrder="stroke">&ldquo;&rdquo;</text><path d="M-60 90 l-20 46 l56 -36 z" fill="#fff" stroke={INK} strokeWidth={6} /></g>
    {f >= F.stick && <Chip x={560} y={1220} w={520} label="YOUR WORDS STICK" hue={GRN} p={pop(f, F.stick, 12)} fs={32} />}
  </g>
);
const S2_Nervous: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s2} kAt={F.nervous} n={2} text="A BIT NERVOUS" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.nervous, 14))}>
      <Star x={820} y={860} s={2.0} />
      <g transform="translate(560 940)"><circle cx={0} cy={-70} r={36} fill="#f8dcc0" stroke={INK} strokeWidth={6} /><circle cx={-12} cy={-74} r={5} fill={INK} /><circle cx={12} cy={-74} r={5} fill={INK} /><path d="M-14 -52 q14 8 28 0" stroke={INK} strokeWidth={5} fill="none" /><path d="M30 -96 q10 14 0 24 q-10 -6 0 -24" fill={BLU} /></g>
    </g>
    {f >= F.intim && <Chip x={560} y={1230} w={560} label="ADMIRE = INTIMIDATE" hue={BLU} p={pop(f, F.intim, 12)} fs={30} />}
  </g>
);
const S3_Copy: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s3} kAt={F.copy} n={3} text="THEY COPY YOU" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.copy, 14))} stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round">
      <g transform="translate(600 900)"><circle cx={0} cy={-70} r={30} fill={YEL} /><line x1={0} y1={-40} x2={0} y2={40} /><line x1={0} y1={-10} x2={40} y2={-40} /></g>
      <g transform="translate(820 900) scale(-1 1)"><circle cx={0} cy={-70} r={30} fill="#fff" /><line x1={0} y1={-40} x2={0} y2={40} /><line x1={0} y1={-10} x2={40} y2={-40} /></g>
      <path d="M680 -10 l60 0 M720 -24 l24 14 l-24 14" stroke={MUT} strokeWidth={6} />
    </g>
    {f >= F.imitation && <Chip x={560} y={1230} w={520} label="IMITATION = RESPECT" hue={GRN} p={pop(f, F.imitation, 12)} fs={30} />}
  </g>
);
const S4_Advice: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s4} kAt={F.advice} n={4} text="ASK + FOLLOW" />
    <Narr f={f} />
    <g transform="translate(700 890)" opacity={clamp01(pop(f, F.advice, 14))}>
      <text x={-90} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={120} fill={BLU} stroke={INK} strokeWidth={3} paintOrder="stroke">?</text>
      <path d="M-30 0 l40 0 M0 -18 l20 18 l-20 18" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(110 0)"><circle r={54} fill={GRN} /><path d="M-24 0 l16 18 l32 -40" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
    </g>
    {f >= F.lookup && <Chip x={560} y={1230} w={560} label="THEY LOOK UP TO YOU" hue={GRN} p={pop(f, F.lookup, 12)} fs={30} />}
  </g>
);
const S5_Cheer: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s5} kAt={F.celebrate} n={5} text="CHEER YOU ON" />
    <Narr f={f} />
    <g transform="translate(700 900)" opacity={clamp01(pop(f, F.celebrate, 14))}><path d="M-50 -40 h100 v30 a50 50 0 0 1 -100 0 Z M-50 -40 h100 M0 40 v30 M-34 86 h68" stroke={YLW} strokeWidth={10} fill="none" strokeLinecap="round" /></g>
    {[0, 1, 2, 3].map((i) => <Heart key={i} x={500 + i * 140} y={720 - Math.sin(f * 0.14 + i) * 20} s={1.2} c={RED} o={clamp01(pop(f, F.celebrate + 10 + i * 4, 10))} />)}
    {f >= F.rise && <Chip x={560} y={1240} w={540} label="THEY WANT YOU TO RISE" hue={GRN} p={pop(f, F.rise, 12)} fs={28} />}
  </g>
);
const S6_Recap: React.FC<{ f: number }> = ({ f }) => {
  const items = ["THEY QUOTE YOU", "A BIT NERVOUS", "THEY COPY YOU", "ASK + FOLLOW", "CHEER YOU ON"];
  return (
    <g><Sky />
      <Shadow x={880} y={1572} w={95} /><g transform={`translate(880 ${1570 + Math.sin(f * 0.08) * 5}) scale(0.7)`}><Person d={HOST} f={f} seed={16} talk={hostTalk(f)} wave={0} mood="happy" /></g>
      {items.map((it, i) => { const p = pop(f, F.realize + i * 7, 10); return <g key={i} opacity={clamp01(p)} transform={`translate(200 ${540 + i * 112})`}><circle cx={0} cy={-12} r={28} fill={GRN} /><path d="M-13 -12 l10 12 l20 -26" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /><text x={56} y={2} fontFamily={FONT} fontWeight={800} fontSize={40} fill={INK}>{it}</text></g>; })}
      {f >= F.realize + 50 && <Stamp f={f} at={F.realize + 50} x={450} y={1250} text="YOU'RE ADMIRED" hue={YEL} fs={54} rot={-5} />}
    </g>
  );
};
const S7_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Outro f={f} at={F.sub} light /><Narr f={f} x={540} y={1510} s={0.82} wave={1} /></g>
);

export const AdmireFilm: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.s1, render: () => <S0_Intro f={f} />, cam: [[0, { x: 540, y: 1000, z: 1.16 }], [F.s1, { x: 540, y: 1000, z: 1.08 }]] },
    { from: F.s1, to: F.s2, tr: "push", render: () => <S1_Quote f={f} />, cam: [[F.s1, { x: 540, y: 850, z: 1.1 }], [F.stick, { x: 560, y: 950, z: 1.08 }], [F.s2, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s2, to: F.s3, tr: "whip", render: () => <S2_Nervous f={f} />, cam: [[F.s2, { x: 540, y: 850, z: 1.1 }], [F.intim, { x: 560, y: 950, z: 1.08 }], [F.s3, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s3, to: F.s4, tr: "wipe", render: () => <S3_Copy f={f} />, cam: [[F.s3, { x: 540, y: 850, z: 1.1 }], [F.imitation, { x: 560, y: 950, z: 1.08 }], [F.s4, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s4, to: F.s5, tr: "zoom", render: () => <S4_Advice f={f} />, cam: [[F.s4, { x: 540, y: 850, z: 1.1 }], [F.lookup, { x: 560, y: 950, z: 1.08 }], [F.s5, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s5, to: F.realize, tr: "push", render: () => <S5_Cheer f={f} />, cam: [[F.s5, { x: 540, y: 850, z: 1.1 }], [F.rise, { x: 560, y: 950, z: 1.08 }], [F.realize, { x: 540, y: 950, z: 1.05 }]] },
    { from: F.realize, to: F.sub, tr: "flash", render: () => <S6_Recap f={f} />, cam: [[F.realize, { x: 500, y: 900, z: 1.06 }], [F.sub, { x: 540, y: 980, z: 1.02 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S7_Outro f={f} />, cam: [[F.sub, { x: 540, y: 1000, z: 1.1 }], [TOTAL, { x: 540, y: 1000, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.remember, 0.08], [F.nervous, 0.08], [F.copy, 0.08], [F.advice, 0.08], [F.celebrate, 0.08], [F.realize + 50, 0.12]];
  const SFX: Cue[] = [[F.sub + 34, "click", 0.3]];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  return (
    <AbsoluteFill style={{ background: BG0 }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={[]} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        <Cover f={f} word="5 SIGNS" sub="PEOPLE SECRETLY ADMIRE YOU" />
      </svg>
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={INK} theme="light" hide={f < 24} />
      <AbsoluteFill style={{ background: BG0, opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="admire" total={TOTAL} />
      <Sfx cues={SFX} />
    </AbsoluteFill>
  );
};
