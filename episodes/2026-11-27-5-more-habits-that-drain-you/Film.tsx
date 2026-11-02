import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";
import { Sky, Shadow, PenText, Header, Cover, LBG0 as BG0, LINK as INK, LGRN as GRN, LRED as RED, LBLU as BLU, LYLW as YLW, LMUT as MUT } from "./listkit";

const F = {
  p2: 17, title: 51, s1: 138, notif: 172, cost: 231,
  s2: 358, compare: 394, reel: 459,
  s3: 589, clutter: 626, messy: 666,
  s4: 779, yes: 815, resent: 865,
  s5: 981, replay: 1019, arg: 1091,
  close: 1206, sub: 1366,
};
const HOST = { ...CAST[40], skin: "#f8dcc0" };
const hostTalk = (f: number) => talkFor(f, "host", SPK, ENV);
const Narr: React.FC<{ f: number; x?: number; y?: number; s?: number; wave?: 0 | 1; mood?: "happy" | "neutral" | "surprised" }> = ({ f, x = 300, y = 1510, s = 0.78, wave = 0, mood = "happy" }) => (
  <g><Shadow x={x} y={y + 2} w={120 * s} /><g transform={`translate(${x} ${y + Math.sin(f * 0.08) * 5}) scale(${s})`}><Person d={HOST} f={f} seed={40} talk={hostTalk(f)} wave={wave} mood={mood} /></g></g>
);
const Phone: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-56} y={-100} width={112} height={200} rx={20} fill="#fff" stroke={INK} strokeWidth={7} />
    <rect x={-42} y={-74} width={84} height={132} rx={6} fill={YLW} opacity={0.4} />
    <circle cy={78} r={8} fill={INK} />
  </g>
);
const Lone: React.FC<{ x: number; y: number; s?: number; sad?: boolean }> = ({ x, y, s = 1, sad }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round">
    <circle cx={0} cy={-80} r={30} fill={YEL} />{sad && <path d="M-14 -70 q14 -10 28 0" stroke={INK} strokeWidth={5} fill="none" />}
    <line x1={0} y1={-50} x2={0} y2={34} /><line x1={0} y1={-24} x2={-30} y2={4} /><line x1={0} y1={-24} x2={30} y2={4} /><line x1={0} y1={34} x2={-26} y2={92} /><line x1={0} y1={34} x2={26} y2={92} />
  </g>
);

const S0_Intro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Narr f={f} x={540} y={1470} s={0.95} wave={f > F.title + 10 && f < F.s1 ? 1 : 0} />
    {f < F.s1 && f > F.p2 + 6 && <g transform="translate(540 760)" opacity={clamp01(pop(f, F.p2 + 6, 12))}><rect x={-110} y={-44} width={220} height={88} rx={16} fill={INK} /><text y={16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={54} fill="#fff">PART 2</text></g>}
  </g>
);
const S1_Notif: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s1} kAt={F.notif} n={1} text="NOTIFICATIONS" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.notif, 14))}>
      <g transform={`translate(700 900) rotate(${Math.sin(f * 0.5) * 4})`}><Phone x={0} y={0} s={1.0} /></g>
      {[[640, 760], [780, 790], [660, 1010]].map(([bx, by], k) => <g key={k} transform={`translate(${bx} ${by})`} opacity={clamp01(pop(f, F.notif + 10 + k * 8, 10))}><circle r={30} fill={RED} stroke={INK} strokeWidth={5} /><text y={10} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#fff">{k + 3}</text></g>)}
    </g>
    {f >= F.cost && <Chip x={560} y={1250} w={580} label="23 MIN TO REFOCUS" hue={RED} p={pop(f, F.cost, 12)} fs={28} />}
  </g>
);
const S2_Compare: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s2} kAt={F.compare} n={2} text="COMPARING" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.compare, 14))}>
      <g transform="translate(720 800)"><Phone x={0} y={0} s={1.0} /><path d="M0 -40 l10 20 l22 2 l-16 16 l4 22 l-20 -10 l-20 10 l4 -22 l-16 -16 l22 -2 z" fill={YLW} stroke={INK} strokeWidth={4} /><text y={54} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={GRN}>perfect</text></g>
      <Lone x={560} y={1080} s={0.8} sad />
    </g>
    {f >= F.reel && <Chip x={560} y={1250} w={560} label="JUST A HIGHLIGHT REEL" hue={BLU} p={pop(f, F.reel, 12)} fs={26} />}
  </g>
);
const S3_Clutter: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s3} kAt={F.clutter} n={3} text="CLUTTER" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.clutter, 14))}>
      {[[600, 840, -12, RED], [800, 880, 10, BLU], [660, 1000, 16, YLW], [820, 1030, -8, GRN], [540, 950, 6, MUT]].map(([bx, by, rot, c], k) => <g key={k} transform={`translate(${bx} ${by}) rotate(${rot})`} opacity={clamp01(pop(f, F.clutter + k * 7, 10))}><rect x={-46} y={-40} width={92} height={80} rx={8} fill={c as string} stroke={INK} strokeWidth={5} /></g>)}
    </g>
    {f >= F.messy && <Chip x={560} y={1250} w={560} label="STEALS YOUR ATTENTION" hue={RED} p={pop(f, F.messy, 12)} fs={26} />}
  </g>
);
const S4_Yes: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s4} kAt={F.yes} n={4} text="ALWAYS YES" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.yes, 14))}>
      <Lone x={700} y={1080} s={0.9} />
      {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(700 ${900 - i * 54})`} opacity={clamp01(pop(f, F.yes + 8 + i * 8, 10))}><rect x={-70} y={-24} width={140} height={48} rx={8} fill={i % 2 ? YLW : GRN} stroke={INK} strokeWidth={5} /><text y={10} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={INK}>YES</text></g>)}
    </g>
    {f >= F.resent && <Chip x={560} y={1250} w={560} label="QUIET RESENTMENT" hue={RED} p={pop(f, F.resent, 12)} fs={28} />}
  </g>
);
const S5_Replay: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s5} kAt={F.replay} n={5} text="REPLAYING" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.replay, 14))}>
      <Lone x={700} y={1020} s={0.9} />
      <g transform="translate(700 870)"><circle r={90} fill="none" stroke={BLU} strokeWidth={8} strokeDasharray="18 16" transform={`rotate(${f * 2})`} /><path d="M80 -30 l18 14 l-24 10 z" fill={BLU} transform={`rotate(${f * 2})`} /></g>
      <text x={700} y={880} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={54} fill={MUT}>&hellip;</text>
    </g>
    {f >= F.arg && <Chip x={560} y={1240} w={580} label="ENERGY ON OLD FIGHTS" hue={RED} p={pop(f, F.arg, 12)} fs={26} />}
  </g>
);
const S6_Recap: React.FC<{ f: number }> = ({ f }) => {
  const items = ["NOTIFICATIONS", "COMPARING", "CLUTTER", "ALWAYS YES", "REPLAYING"];
  return (
    <g><Sky />
      <Shadow x={880} y={1572} w={95} /><g transform={`translate(880 ${1570 + Math.sin(f * 0.08) * 5}) scale(0.7)`}><Person d={HOST} f={f} seed={40} talk={hostTalk(f)} wave={0} mood="happy" /></g>
      {items.map((it, i) => { const p = pop(f, F.close + i * 7, 10); return <g key={i} opacity={clamp01(p)} transform={`translate(170 ${540 + i * 112})`}><circle cx={0} cy={-12} r={28} fill={RED} /><path d="M-13 -25 l26 26 M13 -25 l-26 26" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" /><text x={56} y={2} fontFamily={FONT} fontWeight={800} fontSize={40} fill={INK}>{it}</text></g>; })}
      {f >= F.close + 50 && <Stamp f={f} at={F.close + 50} x={440} y={1250} text="GUARD YOUR ENERGY" hue={YEL} fs={44} rot={-5} />}
    </g>
  );
};
const S7_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Outro f={f} at={F.sub} light /><Narr f={f} x={540} y={1510} s={0.82} wave={1} /></g>
);

export const EnergyFilm: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.s1, render: () => <S0_Intro f={f} />, cam: [[0, { x: 540, y: 1000, z: 1.16 }], [F.s1, { x: 540, y: 1000, z: 1.08 }]] },
    { from: F.s1, to: F.s2, tr: "push", render: () => <S1_Notif f={f} />, cam: [[F.s1, { x: 540, y: 850, z: 1.1 }], [F.cost, { x: 560, y: 950, z: 1.08 }], [F.s2, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s2, to: F.s3, tr: "whip", render: () => <S2_Compare f={f} />, cam: [[F.s2, { x: 540, y: 850, z: 1.1 }], [F.reel, { x: 560, y: 950, z: 1.08 }], [F.s3, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s3, to: F.s4, tr: "wipe", render: () => <S3_Clutter f={f} />, cam: [[F.s3, { x: 540, y: 850, z: 1.1 }], [F.messy, { x: 560, y: 950, z: 1.08 }], [F.s4, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s4, to: F.s5, tr: "zoom", render: () => <S4_Yes f={f} />, cam: [[F.s4, { x: 540, y: 850, z: 1.1 }], [F.resent, { x: 560, y: 950, z: 1.08 }], [F.s5, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s5, to: F.close, tr: "push", render: () => <S5_Replay f={f} />, cam: [[F.s5, { x: 540, y: 850, z: 1.1 }], [F.arg, { x: 560, y: 950, z: 1.08 }], [F.close, { x: 540, y: 950, z: 1.05 }]] },
    { from: F.close, to: F.sub, tr: "flash", render: () => <S6_Recap f={f} />, cam: [[F.close, { x: 500, y: 900, z: 1.06 }], [F.sub, { x: 540, y: 980, z: 1.02 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S7_Outro f={f} />, cam: [[F.sub, { x: 540, y: 1000, z: 1.1 }], [TOTAL, { x: 540, y: 1000, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.notif, 0.08], [F.compare, 0.08], [F.clutter, 0.08], [F.yes, 0.08], [F.replay, 0.08], [F.close + 50, 0.12]];
  const SFX: Cue[] = [[F.sub + 34, "click", 0.3]];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  return (
    <AbsoluteFill style={{ background: BG0 }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={[]} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        <Cover f={f} word="5 MORE" sub="HABITS DRAINING YOU" />
      </svg>
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={INK} theme="light" hide={f < 24} />
      <AbsoluteFill style={{ background: BG0, opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="energy2" total={TOTAL} />
      <Sfx cues={SFX} />
    </AbsoluteFill>
  );
};
