import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";
import { Sky, Shadow, PenText, Header, Cover, Heart, LBG0 as BG0, LINK as INK, LGRN as GRN, LRED as RED, LBLU as BLU, LYLW as YLW, LMUT as MUT } from "./listkit";

const F = {
  title: 17, s1: 98, remember: 133, detail: 188, bringup: 253, listening: 302,
  s2: 352, attention: 388, phonedown: 443, undivided: 489,
  s3: 605, ask: 642, value: 687,
  s4: 791, time: 827, showup: 873, cancel: 927,
  s5: 995, defend: 1033, leave: 1096,
  notice: 1188, belongs: 1234, sub: 1293,
};
const HOST = { ...CAST[31], skin: "#f8dcc0" }; // Librarian, light skin
const hostTalk = (f: number) => talkFor(f, "host", SPK, ENV);
const Narr: React.FC<{ f: number; x?: number; y?: number; s?: number; wave?: 0 | 1; mood?: "happy" | "neutral" | "surprised" }> = ({ f, x = 300, y = 1510, s = 0.78, wave = 0, mood = "happy" }) => (
  <g><Shadow x={x} y={y + 2} w={120 * s} /><g transform={`translate(${x} ${y + Math.sin(f * 0.08) * 5}) scale(${s})`}><Person d={HOST} f={f} seed={32} talk={hostTalk(f)} wave={wave} mood={mood} /></g></g>
);
const Bubble: React.FC<{ x: number; y: number; w: number; text: string; p: number; thought?: boolean }> = ({ x, y, w, text, p, thought }) => (
  <g opacity={clamp01(p)} transform={`translate(${x} ${y}) scale(${0.85 + 0.15 * clamp01(p)})`}>
    <rect x={-w / 2} y={-54} width={w} height={108} rx={thought ? 54 : 24} fill="#fff" stroke={INK} strokeWidth={6} />
    {thought ? <><circle cx={-w / 2 + 30} cy={78} r={14} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={-w / 2 + 6} cy={104} r={8} fill="#fff" stroke={INK} strokeWidth={4} /></> : <path d={`M${-40} 50 l-20 46 l56 -36 z`} fill="#fff" stroke={INK} strokeWidth={6} />}
    <text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={38} fill={INK}>{text}</text>
  </g>
);

const S0_Intro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Narr f={f} x={540} y={1470} s={0.95} wave={f > F.title + 10 && f < F.s1 ? 1 : 0} />
    {f < F.s1 && [0, 1, 2].map((i) => <Heart key={i} x={380 + i * 180} y={780} s={1.4 + Math.sin(f * 0.1 + i) * 0.2} c={YLW} o={clamp01(pop(f, 40 + i * 6, 10))} />)}
  </g>
);
const S1_Remember: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s1} kAt={F.remember} n={1} text="REMEMBERS" />
    <Narr f={f} mood="happy" />
    <Bubble x={690} y={840} w={430} text={'"your dog\'s name!"'} p={pop(f, F.remember, 14)} thought />
    {f >= F.listening && <Chip x={560} y={1200} w={500} label="THEY REALLY LISTEN" hue={GRN} p={pop(f, F.listening, 12)} fs={32} />}
  </g>
);
const S2_Attention: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s2} kAt={F.attention} n={2} text="FULL ATTENTION" />
    <Narr f={f} />
    {/* phone face-down + two attentive eyes */}
    <g transform="translate(700 900)" opacity={clamp01(pop(f, F.attention, 14))}>
      <g transform="rotate(14)"><rect x={-90} y={-54} width={180} height={108} rx={20} fill={INK} /><text x={0} y={10} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={MUT}>face down</text></g>
      <g transform="translate(0 180)"><ellipse cx={-50} cy={0} rx={38} ry={26} fill="#fff" stroke={INK} strokeWidth={6} /><circle cx={-50} cy={0} r={12} fill={INK} /><ellipse cx={50} cy={0} rx={38} ry={26} fill="#fff" stroke={INK} strokeWidth={6} /><circle cx={50} cy={0} r={12} fill={INK} /></g>
    </g>
    {f >= F.undivided && <Chip x={560} y={1220} w={520} label="PHONE DOWN, EYES UP" hue={BLU} p={pop(f, F.undivided, 12)} fs={32} />}
  </g>
);
const S3_Asks: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s3} kAt={F.ask} n={3} text="ASKS YOU" />
    <Narr f={f} />
    <Bubble x={690} y={880} w={480} text={'"what do YOU think?"'} p={pop(f, F.ask, 14)} />
    {f >= F.value && <Chip x={560} y={1210} w={520} label="THEY VALUE YOUR VIEW" hue={GRN} p={pop(f, F.value, 12)} fs={30} />}
  </g>
);
const S4_Time: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s4} kAt={F.time} n={4} text="YOUR TIME" />
    <Narr f={f} />
    {/* on-time clock with a check */}
    <g transform="translate(700 920)" opacity={clamp01(pop(f, F.time, 14))}>
      <circle r={110} fill="#fff" stroke={INK} strokeWidth={9} /><line x1={0} y1={0} x2={0} y2={-70} stroke={INK} strokeWidth={9} strokeLinecap="round" /><line x1={0} y1={0} x2={50} y2={20} stroke={INK} strokeWidth={9} strokeLinecap="round" /><circle r={9} fill={INK} />
      <g transform="translate(90 90)"><circle r={42} fill={GRN} /><path d="M-20 0 l14 16 l26 -34" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
    </g>
    {f >= F.cancel && <Chip x={560} y={1220} w={540} label="THEY SHOW UP ON TIME" hue={BLU} p={pop(f, F.cancel, 12)} fs={30} />}
  </g>
);
const S5_Defend: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s5} kAt={F.defend} n={5} text="DEFENDS YOU" />
    <Narr f={f} mood="happy" />
    {/* shield */}
    <g transform="translate(700 920) scale(1.1)" opacity={clamp01(pop(f, F.defend, 14))}>
      <path d="M0 -110 L80 -70 L80 20 Q80 90 0 120 Q-80 90 -80 20 L-80 -70 Z" fill={YLW} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <path d="M-34 0 l22 26 l44 -56" stroke={INK} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    {f >= F.leave && <Chip x={560} y={1230} w={560} label="EVEN WHEN YOU'RE GONE" hue={GRN} p={pop(f, F.leave, 12)} fs={30} />}
  </g>
);
const S6_Recap: React.FC<{ f: number }> = ({ f }) => {
  const items = ["REMEMBERS", "FULL ATTENTION", "ASKS YOU", "YOUR TIME", "DEFENDS YOU"];
  return (
    <g><Sky />
      <Shadow x={880} y={1572} w={95} /><g transform={`translate(880 ${1570 + Math.sin(f * 0.08) * 5}) scale(0.7)`}><Person d={HOST} f={f} seed={32} talk={hostTalk(f)} wave={0} mood="happy" /></g>
      {items.map((it, i) => { const p = pop(f, F.notice + i * 7, 10); return <g key={i} opacity={clamp01(p)} transform={`translate(210 ${560 + i * 112})`}><circle cx={0} cy={-12} r={28} fill={GRN} /><path d="M-13 -12 l10 12 l20 -26" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /><text x={56} y={2} fontFamily={FONT} fontWeight={800} fontSize={44} fill={INK}>{it}</text></g>; })}
      {f >= F.belongs && <Stamp f={f} at={F.belongs} x={440} y={1250} text="THAT'S RESPECT" hue={YEL} fs={58} rot={-5} />}
    </g>
  );
};
const S7_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Outro f={f} at={F.sub} light /><Narr f={f} x={540} y={1510} s={0.82} wave={1} /></g>
);

export const RespectFilm: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.s1, render: () => <S0_Intro f={f} />, cam: [[0, { x: 540, y: 1000, z: 1.16 }], [F.s1, { x: 540, y: 1000, z: 1.08 }]] },
    { from: F.s1, to: F.s2, tr: "push", render: () => <S1_Remember f={f} />, cam: [[F.s1, { x: 540, y: 840, z: 1.1 }], [F.remember, { x: 560, y: 880, z: 1.14 }], [F.s2, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s2, to: F.s3, tr: "whip", render: () => <S2_Attention f={f} />, cam: [[F.s2, { x: 540, y: 840, z: 1.1 }], [F.undivided, { x: 560, y: 950, z: 1.1 }], [F.s3, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s3, to: F.s4, tr: "wipe", render: () => <S3_Asks f={f} />, cam: [[F.s3, { x: 540, y: 860, z: 1.1 }], [F.value, { x: 560, y: 950, z: 1.1 }], [F.s4, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s4, to: F.s5, tr: "zoom", render: () => <S4_Time f={f} />, cam: [[F.s4, { x: 540, y: 860, z: 1.1 }], [F.cancel, { x: 560, y: 950, z: 1.1 }], [F.s5, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s5, to: F.notice, tr: "push", render: () => <S5_Defend f={f} />, cam: [[F.s5, { x: 540, y: 860, z: 1.1 }], [F.leave, { x: 560, y: 950, z: 1.1 }], [F.notice, { x: 540, y: 950, z: 1.05 }]] },
    { from: F.notice, to: F.sub, tr: "flash", render: () => <S6_Recap f={f} />, cam: [[F.notice, { x: 500, y: 900, z: 1.06 }], [F.sub, { x: 540, y: 980, z: 1.02 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S7_Outro f={f} />, cam: [[F.sub, { x: 540, y: 1000, z: 1.1 }], [TOTAL, { x: 540, y: 1000, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.remember, 0.08], [F.attention, 0.08], [F.ask, 0.08], [F.time, 0.08], [F.defend, 0.08], [F.belongs, 0.12]];
  const SFX: Cue[] = [[F.sub + 34, "click", 0.3]];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  return (
    <AbsoluteFill style={{ background: BG0 }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={[]} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        <Cover f={f} word="5 SIGNS" sub="SOMEONE RESPECTS YOU" />
      </svg>
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={INK} theme="light" hide={f < 24} />
      <AbsoluteFill style={{ background: BG0, opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="respect" total={TOTAL} />
      <Sfx cues={SFX} />
    </AbsoluteFill>
  );
};
