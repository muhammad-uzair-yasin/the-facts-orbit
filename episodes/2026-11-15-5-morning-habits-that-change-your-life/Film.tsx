import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";
import { Sky, Shadow, PenText, Header, Cover, LBG0 as BG0, LINK as INK, LGRN as GRN, LRED as RED, LBLU as BLU, LYLW as YLW, LMUT as MUT } from "./listkit";

const F = {
  title: 17, s1: 110, sunlight: 144, bodyclock: 193, sleepy: 257,
  s2: 334, phone: 371, agenda: 446, elseagenda: 503,
  s3: 554, water: 591, dehydrated: 643, caffeine: 697,
  s4: 781, move: 817, mood: 852,
  s5: 972, mainthing: 1009, win: 1061, noise: 1142,
  noperfect: 1200, oneortwo: 1256, daily: 1311, sub: 1349,
};
const HOST = { ...CAST[41], skin: "#f8dcc0" }; // Baker, light skin
const hostTalk = (f: number) => talkFor(f, "host", SPK, ENV);
const Narr: React.FC<{ f: number; x?: number; y?: number; s?: number; wave?: 0 | 1; mood?: "happy" | "neutral" | "surprised" }> = ({ f, x = 300, y = 1510, s = 0.78, wave = 0, mood = "happy" }) => (
  <g><Shadow x={x} y={y + 2} w={120 * s} /><g transform={`translate(${x} ${y + Math.sin(f * 0.08) * 5}) scale(${s})`}><Person d={HOST} f={f} seed={42} talk={hostTalk(f)} wave={wave} mood={mood} /></g></g>
);
const Sun: React.FC<{ f: number; x: number; y: number; s: number }> = ({ f, x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><g transform={`rotate(${f * 0.4})`}>{[...Array(12)].map((_, i) => <rect key={i} x={-6} y={-120} width={12} height={44} rx={6} fill={YLW} opacity={0.85} transform={`rotate(${i * 30})`} />)}</g><circle r={64} fill={YLW} stroke={INK} strokeWidth={6} /></g>
);

const S0_Intro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Narr f={f} x={540} y={1470} s={0.95} wave={f > F.title + 10 && f < F.s1 ? 1 : 0} />
    {f < F.s1 && <Sun f={f} x={540} y={780} s={1.1} />}
  </g>
);
const S1_Sun: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s1} kAt={F.sunlight} n={1} text="SUNLIGHT" />
    <Narr f={f} />
    <g transform="translate(700 880)" opacity={clamp01(pop(f, F.sunlight, 14))}><Sun f={f} x={0} y={0} s={1.0} />
      <g transform="translate(0 150)"><ellipse rx={56} ry={32} fill="#fff" stroke={INK} strokeWidth={6} /><circle r={14} fill={INK} /></g>
    </g>
    {f >= F.bodyclock && <Chip x={560} y={1220} w={540} label="SETS YOUR BODY CLOCK" hue={YLW} p={pop(f, F.bodyclock, 12)} fs={30} textColor={INK} />}
  </g>
);
const S2_Phone: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s2} kAt={F.phone} n={2} text="NO PHONE" />
    <Narr f={f} mood="neutral" />
    <g transform="translate(700 900)" opacity={clamp01(pop(f, F.phone, 14))}>
      <rect x={-70} y={-120} width={140} height={240} rx={22} fill={INK} /><rect x={-56} y={-104} width={112} height={208} rx={10} fill="#eef1f6" />
      <circle cx={0} cy={0} r={120} fill="none" stroke={RED} strokeWidth={14} /><line x1={-85} y1={-85} x2={85} y2={85} stroke={RED} strokeWidth={14} strokeLinecap="round" />
      <text y={190} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={INK}>FIRST 30 MIN</text>
    </g>
    {f >= F.agenda && <Chip x={560} y={1260} w={560} label="START ON YOUR AGENDA" hue={GRN} p={pop(f, F.agenda, 12)} fs={30} />}
  </g>
);
const S3_Water: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s3} kAt={F.water} n={3} text="WATER FIRST" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.water, 14))}>
      <g transform="translate(500 920)"><path d="M-50 -90 L50 -90 L40 110 L-40 110 Z" fill="none" stroke={INK} strokeWidth={7} strokeLinejoin="round" /><path d="M-44 -40 L44 -40 L36 108 L-36 108 Z" fill={BLU} opacity={0.5} /></g>
      <g transform="translate(640 920)"><path d="M-40 0 L40 0 M30 -22 L50 0 L30 22" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
      <g transform="translate(800 920)"><path d="M-50 -40 h100 v70 a50 50 0 0 1 -100 0 Z" fill="#c98a52" stroke={INK} strokeWidth={6} /><path d="M50 -30 q40 0 40 30 t-40 30" fill="none" stroke={INK} strokeWidth={6} /></g>
    </g>
    {f >= F.caffeine && <Chip x={560} y={1220} w={520} label="BEATS CAFFEINE" hue={BLU} p={pop(f, F.caffeine, 12)} fs={32} />}
  </g>
);
const S4_Move: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s4} kAt={F.move} n={4} text="MOVE 5 MIN" />
    <Narr f={f} />
    <g transform="translate(700 900)" opacity={clamp01(pop(f, F.move, 14))} stroke={INK} strokeWidth={14} strokeLinecap="round" fill="none">
      <circle cx={10} cy={-90} r={30} fill={INK} /><path d="M10 -60 L0 0 L-40 40 M0 0 L44 30 M0 -30 L-44 -10 M0 -30 L50 -40" />
      {[...Array(3)].map((_, i) => <line key={i} x1={-90 - i * 30} y1={-20 + i * 20} x2={-50 - i * 30} y2={-20 + i * 20} stroke={GRN} strokeWidth={8} />)}
    </g>
    {f >= F.mood && <Chip x={560} y={1220} w={540} label="LIFTS YOUR MOOD FOR HOURS" hue={GRN} p={pop(f, F.mood, 12)} fs={28} />}
  </g>
);
const S5_One: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s5} kAt={F.mainthing} n={5} text="ONE THING" />
    <Narr f={f} />
    <g transform="translate(700 880)" opacity={clamp01(pop(f, F.mainthing, 14))}>
      <rect x={-160} y={-120} width={320} height={260} rx={16} fill="#fff" stroke={INK} strokeWidth={6} />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(-120 ${-60 + i * 80})`}><rect x={-20} y={-20} width={40} height={40} rx={8} fill={i === 1 ? GRN : "none"} stroke={INK} strokeWidth={4} />{i === 1 && <path d="M-10 0 l8 10 l16 -20" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />}<rect x={30} y={-10} width={200} height={20} rx={8} fill={i === 1 ? YEL : "#e4ddc8"} /></g>)}
    </g>
    {f >= F.win && <Chip x={560} y={1240} w={520} label="MAKE TODAY A WIN" hue={YLW} p={pop(f, F.win, 12)} fs={32} textColor={INK} />}
  </g>
);
const S6_Recap: React.FC<{ f: number }> = ({ f }) => {
  const items = ["SUNLIGHT", "NO PHONE", "WATER FIRST", "MOVE 5 MIN", "ONE THING"];
  return (
    <g><Sky />
      <Shadow x={880} y={1572} w={95} /><g transform={`translate(880 ${1570 + Math.sin(f * 0.08) * 5}) scale(0.7)`}><Person d={HOST} f={f} seed={42} talk={hostTalk(f)} wave={0} mood="happy" /></g>
      {items.map((it, i) => { const p = pop(f, F.noperfect + i * 7, 10); return <g key={i} opacity={clamp01(p)} transform={`translate(220 ${540 + i * 112})`}><circle cx={0} cy={-12} r={28} fill={GRN} /><path d="M-13 -12 l10 12 l20 -26" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /><text x={56} y={2} fontFamily={FONT} fontWeight={800} fontSize={44} fill={INK}>{it}</text></g>; })}
      {f >= F.oneortwo && <Stamp f={f} at={F.oneortwo} x={440} y={1250} text="JUST DO ONE OR TWO" hue={YEL} fs={50} rot={-5} />}
    </g>
  );
};
const S7_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Outro f={f} at={F.sub} light /><Narr f={f} x={540} y={1510} s={0.82} wave={1} /></g>
);

export const MorningFilm: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.s1, render: () => <S0_Intro f={f} />, cam: [[0, { x: 540, y: 1000, z: 1.16 }], [F.s1, { x: 540, y: 1000, z: 1.08 }]] },
    { from: F.s1, to: F.s2, tr: "push", render: () => <S1_Sun f={f} />, cam: [[F.s1, { x: 540, y: 850, z: 1.1 }], [F.bodyclock, { x: 560, y: 950, z: 1.1 }], [F.s2, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s2, to: F.s3, tr: "whip", render: () => <S2_Phone f={f} />, cam: [[F.s2, { x: 540, y: 850, z: 1.1 }], [F.agenda, { x: 560, y: 950, z: 1.08 }], [F.s3, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s3, to: F.s4, tr: "wipe", render: () => <S3_Water f={f} />, cam: [[F.s3, { x: 540, y: 850, z: 1.1 }], [F.caffeine, { x: 560, y: 950, z: 1.1 }], [F.s4, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s4, to: F.s5, tr: "zoom", render: () => <S4_Move f={f} />, cam: [[F.s4, { x: 540, y: 850, z: 1.1 }], [F.mood, { x: 560, y: 950, z: 1.08 }], [F.s5, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s5, to: F.noperfect, tr: "push", render: () => <S5_One f={f} />, cam: [[F.s5, { x: 540, y: 850, z: 1.1 }], [F.win, { x: 560, y: 950, z: 1.08 }], [F.noperfect, { x: 540, y: 950, z: 1.05 }]] },
    { from: F.noperfect, to: F.sub, tr: "flash", render: () => <S6_Recap f={f} />, cam: [[F.noperfect, { x: 500, y: 900, z: 1.06 }], [F.sub, { x: 540, y: 980, z: 1.02 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S7_Outro f={f} />, cam: [[F.sub, { x: 540, y: 1000, z: 1.1 }], [TOTAL, { x: 540, y: 1000, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.sunlight, 0.08], [F.phone, 0.08], [F.water, 0.08], [F.move, 0.08], [F.mainthing, 0.08], [F.oneortwo, 0.12]];
  const SFX: Cue[] = [[F.sub + 34, "click", 0.3]];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  return (
    <AbsoluteFill style={{ background: BG0 }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={[]} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        <Cover f={f} word="5 MORNING" sub="HABITS THAT CHANGE YOUR LIFE" />
      </svg>
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={INK} theme="light" hide={f < 24} />
      <AbsoluteFill style={{ background: BG0, opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="morning" total={TOTAL} />
      <Sfx cues={SFX} />
    </AbsoluteFill>
  );
};
