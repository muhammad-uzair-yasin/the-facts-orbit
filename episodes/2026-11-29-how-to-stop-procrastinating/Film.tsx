import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";
import { Sky, Shadow, PenText, Cover, LBG0 as BG0, LINK as INK, LGRN as GRN, LRED as RED, LBLU as BLU, LYLW as YLW, LMUT as MUT } from "./listkit";

const F = {
  title: 17, why: 95, nowreward: 146, stranger: 272, trick: 343,
  t1: 447, shrink: 481, startonly: 613,
  t2: 682, ifthen: 715, plan: 876,
  t3: 946, move: 980, count: 1023, go: 1086, window: 1114,
  motivation: 1211, easy: 1308, sub: 1415,
};
const HOST = { ...CAST[6], skin: "#f8dcc0" };
const hostTalk = (f: number) => talkFor(f, "host", SPK, ENV);
const Narr: React.FC<{ f: number; x?: number; y?: number; s?: number; wave?: 0 | 1; mood?: "happy" | "neutral" | "surprised" }> = ({ f, x = 300, y = 1510, s = 0.78, wave = 0, mood = "happy" }) => (
  <g><Shadow x={x} y={y + 2} w={120 * s} /><g transform={`translate(${x} ${y + Math.sin(f * 0.08) * 5}) scale(${s})`}><Person d={HOST} f={f} seed={6} talk={hostTalk(f)} wave={wave} mood={mood} /></g></g>
);

const S0_Intro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Narr f={f} x={540} y={1470} s={0.95} wave={f > F.title + 10 && f < F.why ? 1 : 0} /></g>
);
const S1_Why: React.FC<{ f: number }> = ({ f }) => {
  const tilt = lerp(0, -14, clamp01((f - F.nowreward) / 80));
  return (
    <g><Sky />
      <g transform="translate(540 980)" opacity={clamp01(pop(f, F.nowreward, 14))}>
        <rect x={-14} y={-20} width={28} height={200} fill={INK} /><path d="M-60 180 L60 180 L0 120 Z" fill={INK} />
        <g transform={`rotate(${tilt})`}><line x1={-260} y1={-20} x2={260} y2={-20} stroke={INK} strokeWidth={12} strokeLinecap="round" />
          <g transform="translate(-260 -20)"><line x1={0} y1={0} x2={0} y2={60} stroke={INK} strokeWidth={5} /><circle cx={0} cy={110} r={70} fill={RED} stroke={INK} strokeWidth={6} /><text y={120} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#fff">NOW</text></g>
          <g transform="translate(260 -20)"><line x1={0} y1={0} x2={0} y2={30} stroke={INK} strokeWidth={5} /><circle cx={0} cy={55} r={34} fill={BLU} stroke={INK} strokeWidth={6} /><text y={64} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={20} fill="#fff">LATER</text></g>
        </g>
      </g>
      <PenText f={f} at={F.nowreward} dur={18} x={540} y={470} text="NOW BEATS LATER" fs={50} fill={RED} stroke={INKC} sw={6} under={RED} />
      {f >= F.stranger && f < F.trick && <Chip x={560} y={1320} w={620} label="FUTURE YOU = A STRANGER" hue={BLU} p={pop(f, F.stranger, 12)} fs={26} />}
      {f >= F.trick && <Chip x={560} y={1320} w={560} label="SO TRICK YOUR BRAIN" hue={GRN} p={pop(f, F.trick, 12)} fs={28} />}
      <Narr f={f} x={300} y={1560} s={0.64} mood="neutral" />
    </g>
  );
};
const S2_Trick1: React.FC<{ f: number }> = ({ f }) => {
  const sh = eio(ramp(f, F.shrink, F.shrink + 70));
  return (
    <g><Sky />
      <g transform="translate(540 900)"><g transform={`scale(${lerp(1.5, 0.7, sh)})`}><rect x={-140} y={-90} width={280} height={180} rx={18} fill={mix(RED, GRN, sh)} stroke={INK} strokeWidth={7} /><text y={12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={lerp(42, 40, sh)} fill="#fff">{sh > 0.5 ? "OPEN IT" : "REPORT"}</text></g></g>
      <PenText f={f} at={F.t1} dur={18} x={540} y={470} text="TRICK 1: SHRINK IT" fs={46} fill={INK} under={YEL} />
      {f >= F.startonly && <Chip x={560} y={1240} w={620} label="STARTING IS THE HARD PART" hue={GRN} p={pop(f, F.startonly, 12)} fs={26} />}
      <Narr f={f} x={300} y={1560} s={0.64} />
    </g>
  );
};
const S3_Trick2: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    <g transform="translate(540 880)" opacity={clamp01(pop(f, F.ifthen, 14))}>
      <rect x={-230} y={-120} width={460} height={240} rx={20} fill="#fff" stroke={INK} strokeWidth={7} />
      <g transform="translate(-150 -40)"><circle r={40} fill="#fff" stroke={INK} strokeWidth={6} /><line x1={0} y1={0} x2={0} y2={-26} stroke={INK} strokeWidth={5} strokeLinecap="round" /><line x1={0} y1={0} x2={18} y2={0} stroke={INK} strokeWidth={5} strokeLinecap="round" /></g>
      <text x={30} y={-28} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={INK}>AT 7:00</text>
      <g transform="translate(-150 60)"><path d="M0 -34 q34 0 34 30 q0 30 -34 50 q-34 -20 -34 -50 q0 -30 34 -30 z" fill={RED} stroke={INK} strokeWidth={6} /><circle cy={-2} r={11} fill="#fff" /></g>
      <text x={40} y={70} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={INK}>AT DESK</text>
    </g>
    <PenText f={f} at={F.t2} dur={18} x={540} y={470} text="TRICK 2: IF-THEN" fs={48} fill={BLU} stroke={INKC} sw={6} under={BLU} />
    {f >= F.plan && <Chip x={560} y={1240} w={600} label="BEATS RAW WILLPOWER" hue={GRN} p={pop(f, F.plan, 12)} fs={28} />}
    <Narr f={f} x={300} y={1560} s={0.64} />
  </g>
);
const S4_Trick3: React.FC<{ f: number }> = ({ f }) => {
  const n = Math.max(1, Math.min(5, 5 - Math.floor((f - F.count) / 12)));
  return (
    <g><Sky />
      {f < F.go ? (
        <g transform="translate(540 900)" opacity={clamp01(pop(f, F.move, 14))}><circle r={110} fill={YLW} stroke={INK} strokeWidth={8} /><text y={44} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={140} fill={INK}>{n}</text></g>
      ) : (
        <g transform={`translate(${lerp(420, 720, clamp01((f - F.go) / 60))} 900)`} opacity={clamp01(pop(f, F.go, 10))}><circle r={70} fill={GRN} stroke={INK} strokeWidth={8} /><text y={16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={48} fill="#fff">GO</text><path d="M80 0 l60 0 M120 -20 l30 20 l-30 20" stroke={GRN} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
      )}
      <PenText f={f} at={F.t3} dur={18} x={540} y={470} text="TRICK 3: 5-4-3-2-1" fs={46} fill={INK} under={YEL} />
      {f >= F.window && <Chip x={560} y={1240} w={580} label="BEAT THE EXCUSE" hue={GRN} p={pop(f, F.window, 12)} fs={28} />}
      <Narr f={f} x={300} y={1560} s={0.64} />
    </g>
  );
};
const S5_Close: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    <g transform="translate(180 900)" opacity={clamp01(pop(f, F.motivation, 14))}>
      <g transform="translate(40 0)"><rect x={-40} y={-50} width={120} height={100} rx={14} fill={BLU} stroke={INK} strokeWidth={6} /><text x={20} y={10} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill="#fff">ACTION</text></g>
      <path d="M180 0 l180 0 M330 -22 l34 22 l-34 22" stroke={GRN} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(540 0)"><rect x={-70} y={-50} width={200} height={100} rx={14} fill={GRN} stroke={INK} strokeWidth={6} /><text x={30} y={10} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill="#fff">MOTIVATION</text></g>
    </g>
    <PenText f={f} at={F.motivation} dur={18} x={540} y={520} text="ACTION COMES FIRST" fs={48} fill={INK} under={YEL} />
    {f >= F.easy && <Stamp f={f} at={F.easy} x={540} y={1180} text="START STUPIDLY EASY" hue={YEL} fs={42} rot={-5} />}
    <Narr f={f} x={300} y={1540} s={0.7} wave={f > F.easy ? 1 : 0} />
  </g>
);
const S6_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Outro f={f} at={F.sub} light /><Narr f={f} x={540} y={1510} s={0.82} wave={1} /></g>
);

export const ProcrastinationFilm: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.why, render: () => <S0_Intro f={f} />, cam: [[0, { x: 540, y: 1000, z: 1.16 }], [F.why, { x: 540, y: 1000, z: 1.08 }]] },
    { from: F.why, to: F.t1, tr: "push", render: () => <S1_Why f={f} />, cam: [[F.why, { x: 540, y: 880, z: 1.08 }], [F.stranger, { x: 560, y: 950, z: 1.05 }], [F.t1, { x: 540, y: 950, z: 1.04 }]] },
    { from: F.t1, to: F.t2, tr: "whip", render: () => <S2_Trick1 f={f} />, cam: [[F.t1, { x: 540, y: 850, z: 1.08 }], [F.startonly, { x: 560, y: 950, z: 1.05 }], [F.t2, { x: 540, y: 950, z: 1.04 }]] },
    { from: F.t2, to: F.t3, tr: "wipe", render: () => <S3_Trick2 f={f} />, cam: [[F.t2, { x: 540, y: 850, z: 1.08 }], [F.plan, { x: 560, y: 950, z: 1.05 }], [F.t3, { x: 540, y: 950, z: 1.04 }]] },
    { from: F.t3, to: F.motivation, tr: "zoom", render: () => <S4_Trick3 f={f} />, cam: [[F.t3, { x: 540, y: 850, z: 1.08 }], [F.go, { x: 560, y: 920, z: 1.05 }], [F.motivation, { x: 540, y: 950, z: 1.04 }]] },
    { from: F.motivation, to: F.sub, tr: "flash", render: () => <S5_Close f={f} />, cam: [[F.motivation, { x: 540, y: 900, z: 1.06 }], [F.sub, { x: 540, y: 980, z: 1.03 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S6_Outro f={f} />, cam: [[F.sub, { x: 540, y: 1000, z: 1.1 }], [TOTAL, { x: 540, y: 1000, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.nowreward, 0.08], [F.t1, 0.08], [F.t2, 0.08], [F.t3, 0.08], [F.go, 0.1], [F.easy, 0.12]];
  const SFX: Cue[] = [[F.sub + 34, "click", 0.3]];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  return (
    <AbsoluteFill style={{ background: BG0 }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={[]} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        <Cover f={f} word="STOP" sub="PROCRASTINATING" />
      </svg>
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={INK} theme="light" hide={f < 24} />
      <AbsoluteFill style={{ background: BG0, opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="procrastination" total={TOTAL} />
      <Sfx cues={SFX} />
    </AbsoluteFill>
  );
};
