import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";
import { Sky, Shadow, PenText, Cover, LBG0 as BG0, LINK as INK, LGRN as GRN, LRED as RED, LBLU as BLU, LYLW as YLW, LMUT as MUT } from "./listkit";

const F = {
  title: 17, auto: 91, fresh: 162, chase: 228, effect: 302, line: 433,
  tomorrow: 528, slate: 613, free: 663,
  nojan: 719, sand: 835, today: 891,
  pick: 938, page: 980, habit: 1012, promise: 1044,
  notmonday: 1109, use: 1197, sub: 1282,
};
const HOST = { ...CAST[31], skin: "#f8dcc0" };
const hostTalk = (f: number) => talkFor(f, "host", SPK, ENV);
const Narr: React.FC<{ f: number; x?: number; y?: number; s?: number; wave?: 0 | 1; mood?: "happy" | "neutral" | "surprised" }> = ({ f, x = 300, y = 1510, s = 0.78, wave = 0, mood = "happy" }) => (
  <g><Shadow x={x} y={y + 2} w={120 * s} /><g transform={`translate(${x} ${y + Math.sin(f * 0.08) * 5}) scale(${s})`}><Person d={HOST} f={f} seed={31} talk={hostTalk(f)} wave={wave} mood={mood} /></g></g>
);
const Calendar: React.FC<{ x: number; y: number; s?: number; circle?: number; month?: string }> = ({ x, y, s = 1, circle = 30, month = "NOV" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-140} y={-160} width={280} height={320} rx={18} fill="#fff" stroke={INK} strokeWidth={7} />
    <rect x={-140} y={-160} width={280} height={70} rx={18} fill={RED} /><rect x={-140} y={-120} width={280} height={30} fill={RED} />
    <text y={-112} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill="#fff">{month}</text>
    {[...Array(25)].map((_, i) => { const c = i % 5, r = Math.floor(i / 5); const d = i + 6; return <g key={i} transform={`translate(${-100 + c * 50} ${-50 + r * 44})`}>{d === circle && <circle r={24} fill="none" stroke={BLU} strokeWidth={6} />}<text y={8} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={d === circle ? BLU : MUT}>{d}</text></g>; })}
  </g>
);

const S0_Intro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Narr f={f} x={540} y={1470} s={0.95} wave={f > F.title + 10 && f < F.auto ? 1 : 0} />
    {f < F.auto && <Calendar x={540} y={820} s={1.0} circle={30} month="NOV" />}
  </g>
);
const S1_Fresh: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    <Calendar x={430} y={900} s={0.9} circle={30} month="NOV" />
    <g transform="translate(760 900)" opacity={clamp01(pop(f, F.chase, 14))}><path d="M0 60 l0 -120 M-34 -26 l34 -34 l34 34" stroke={GRN} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle cx={0} cy={-90} r={16} fill={GRN} /></g>
    <PenText f={f} at={F.fresh} dur={18} x={540} y={430} text="FRESH START" fs={58} fill={GRN} stroke={INKC} sw={6} under={GRN} />
    {f >= F.effect && <Chip x={560} y={1260} w={580} label="FRESH-START EFFECT" hue={BLU} p={pop(f, F.effect, 12)} fs={28} />}
    <Narr f={f} x={300} y={1560} s={0.64} />
  </g>
);
const S2_Slate: React.FC<{ f: number }> = ({ f }) => {
  const flip = clamp01((f - F.tomorrow) / 60);
  return (
    <g><Sky />
      <g opacity={1 - flip}><Calendar x={540} y={880} s={1.0} circle={30} month="NOV" /></g>
      <g opacity={flip}><Calendar x={540} y={880} s={1.0} circle={1} month="DEC" /></g>
      <PenText f={f} at={F.slate} dur={18} x={540} y={440} text="A CLEAN SLATE" fs={54} fill={INK} under={YEL} />
      {f >= F.free && <Chip x={560} y={1280} w={560} label="A FREE RESET" hue={GRN} p={pop(f, F.free, 12)} fs={30} />}
      <Narr f={f} x={300} y={1560} s={0.64} />
    </g>
  );
};
const S3_NoWait: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    <g opacity={clamp01(pop(f, F.nojan, 14))}>
      {[["JAN 1", -200, F.nojan], ["PERFECT", 160, F.nojan + 40]].map(([t, ox, at], k) => <g key={k} transform={`translate(${540 + (ox as number)} 820)`}><rect x={-100} y={-44} width={200} height={88} rx={14} fill="#fff" stroke={INK} strokeWidth={6} /><text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={MUT}>{t}</text><line x1={-110} y1={-40} x2={110} y2={40} stroke={RED} strokeWidth={10} strokeLinecap="round" opacity={clamp01(pop(f, (at as number) + 20, 12))} /></g>)}
      <g transform="translate(540 1040)"><line x1={-260} y1={0} x2={260} y2={0} stroke={YLW} strokeWidth={14} strokeLinecap="round" /><text y={-30} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill={INK}>A LINE IN THE SAND</text></g>
    </g>
    <PenText f={f} at={F.nojan} dur={18} x={540} y={450} text="NO NEED TO WAIT" fs={50} fill={INK} under={YEL} />
    {f >= F.today && <Chip x={560} y={1240} w={560} label="TODAY IS THE LINE" hue={GRN} p={pop(f, F.today, 12)} fs={30} />}
    <Narr f={f} x={300} y={1560} s={0.64} />
  </g>
);
const S4_Pick: React.FC<{ f: number }> = ({ f }) => {
  const items: [string, number, string][] = [["1 PAGE", F.page, BLU], ["1 HABIT", F.habit, GRN], ["1 PROMISE", F.promise, RED]];
  return (
    <g><Sky />
      <PenText f={f} at={F.pick} dur={18} x={540} y={470} text="PICK ONE THING" fs={54} fill={GRN} stroke={INKC} sw={6} under={GRN} />
      {items.map(([t, at, c], i) => <g key={i} opacity={clamp01(pop(f, at, 12))} transform={`translate(540 ${720 + i * 150})`}><rect x={-300} y={-56} width={600} height={112} rx={20} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={-230} cy={0} r={30} fill={c} /><text x={-230} y={10} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#fff">{i + 1}</text><text x={-170} y={14} fontFamily={FONT} fontWeight={800} fontSize={44} fill={INK}>{t}</text></g>)}
      <Narr f={f} x={880} y={1560} s={0.64} />
    </g>
  );
};
const S5_Use: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    <g opacity={clamp01(pop(f, F.notmonday, 14))}>
      {[["MONDAY", -180], ["NEXT MONTH", 180]].map(([t, ox], k) => <g key={k} transform={`translate(${540 + (ox as number)} 800)`}><rect x={-110} y={-40} width={220} height={80} rx={14} fill="#fff" stroke={INK} strokeWidth={6} /><text y={12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={MUT}>{t}</text><line x1={-118} y1={-36} x2={118} y2={36} stroke={RED} strokeWidth={9} strokeLinecap="round" opacity={clamp01(pop(f, F.notmonday + 10 + k * 10, 12))} /></g>)}
    </g>
    <PenText f={f} at={F.use} dur={18} x={540} y={500} text="USE IT NOW" fs={60} fill={INK} under={YEL} />
    {f >= F.use && <g opacity={clamp01(pop(f, F.use + 6, 12))} transform="translate(540 1020)"><circle r={80} fill={GRN} stroke={INK} strokeWidth={8} /><text y={18} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={48} fill="#fff">NOW</text></g>}
    <Narr f={f} x={300} y={1560} s={0.66} wave={f > F.use ? 1 : 0} />
  </g>
);
const S6_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Outro f={f} at={F.sub} light /><Narr f={f} x={540} y={1510} s={0.82} wave={1} /></g>
);

export const FreshStartFilm: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.auto, render: () => <S0_Intro f={f} />, cam: [[0, { x: 540, y: 1000, z: 1.16 }], [F.auto, { x: 540, y: 1000, z: 1.08 }]] },
    { from: F.auto, to: F.line, tr: "push", render: () => <S1_Fresh f={f} />, cam: [[F.auto, { x: 540, y: 880, z: 1.08 }], [F.chase, { x: 560, y: 950, z: 1.05 }], [F.line, { x: 540, y: 950, z: 1.04 }]] },
    { from: F.line, to: F.nojan, tr: "whip", render: () => <S2_Slate f={f} />, cam: [[F.line, { x: 540, y: 880, z: 1.08 }], [F.free, { x: 560, y: 950, z: 1.05 }], [F.nojan, { x: 540, y: 950, z: 1.04 }]] },
    { from: F.nojan, to: F.pick, tr: "wipe", render: () => <S3_NoWait f={f} />, cam: [[F.nojan, { x: 540, y: 850, z: 1.08 }], [F.today, { x: 560, y: 950, z: 1.05 }], [F.pick, { x: 540, y: 950, z: 1.04 }]] },
    { from: F.pick, to: F.notmonday, tr: "zoom", render: () => <S4_Pick f={f} />, cam: [[F.pick, { x: 540, y: 900, z: 1.06 }], [F.promise, { x: 540, y: 980, z: 1.03 }], [F.notmonday, { x: 540, y: 980, z: 1.02 }]] },
    { from: F.notmonday, to: F.sub, tr: "flash", render: () => <S5_Use f={f} />, cam: [[F.notmonday, { x: 540, y: 880, z: 1.06 }], [F.sub, { x: 540, y: 980, z: 1.03 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S6_Outro f={f} />, cam: [[F.sub, { x: 540, y: 1000, z: 1.1 }], [TOTAL, { x: 540, y: 1000, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.fresh, 0.08], [F.tomorrow, 0.08], [F.nojan, 0.08], [F.pick, 0.08], [F.notmonday, 0.08], [F.use, 0.12]];
  const SFX: Cue[] = [[F.sub + 34, "click", 0.3]];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  return (
    <AbsoluteFill style={{ background: BG0 }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={[]} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        <Cover f={f} word="LAST DAY" sub="OF THE MONTH" />
      </svg>
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={INK} theme="light" hide={f < 24} />
      <AbsoluteFill style={{ background: BG0, opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="freshstart" total={TOTAL} />
      <Sfx cues={SFX} />
    </AbsoluteFill>
  );
};
