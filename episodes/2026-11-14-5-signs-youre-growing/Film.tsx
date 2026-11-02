import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";
import { Sky, Shadow, PenText, Header, Cover, LBG0 as BG0, LINK as INK, LGRN as GRN, LRED as RED, LBLU as BLU, LYLW as YLW, LMUT as MUT } from "./listkit";

const F = {
  title: 17, evenif: 69, s1: 130, old: 164, tolerated: 220, outgrow: 272,
  s2: 320, uncomfortable: 356, comfort: 403,
  s3: 490, honest: 527, excuses: 579,
  s4: 667, circle: 703, levelup: 750, okay: 821,
  s5: 866, lookback: 903,
  quiet: 1004, progress: 1044, howfar: 1125, sub: 1201,
};
const HOST = { ...CAST[23], skin: "#f8dcc0" }; // Graduate, light skin
const hostTalk = (f: number) => talkFor(f, "host", SPK, ENV);
const Narr: React.FC<{ f: number; x?: number; y?: number; s?: number; wave?: 0 | 1; mood?: "happy" | "neutral" | "surprised" }> = ({ f, x = 300, y = 1510, s = 0.78, wave = 0, mood = "happy" }) => (
  <g><Shadow x={x} y={y + 2} w={120 * s} /><g transform={`translate(${x} ${y + Math.sin(f * 0.08) * 5}) scale(${s})`}><Person d={HOST} f={f} seed={24} talk={hostTalk(f)} wave={wave} mood={mood} /></g></g>
);
const Sprout: React.FC<{ x: number; y: number; grow: number }> = ({ x, y, grow }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-60 0 h120 l-14 70 h-92 Z" fill="#e7d49a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d={`M0 0 L0 ${-100 * clamp01(grow)}`} stroke={GRN} strokeWidth={14} strokeLinecap="round" />
    {grow > 0.4 && <><path d="M0 -70 Q -50 -90 -80 -50 Q -40 -40 0 -70" fill={GRN} transform={`scale(${clamp01((grow - 0.4) / 0.6)})`} /><path d="M0 -90 Q 50 -110 80 -70 Q 40 -60 0 -90" fill="#2aa85a" transform={`scale(${clamp01((grow - 0.4) / 0.6)})`} /></>}
  </g>
);

const S0_Intro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Narr f={f} x={540} y={1470} s={0.95} wave={f > F.title + 10 && f < F.s1 ? 1 : 0} />
    {f < F.s1 && <g transform="translate(540 820)" opacity={clamp01(pop(f, 50, 14))}><Sprout x={0} y={40} grow={clamp01((f - 50) / 70)} /></g>}
  </g>
);
const S1_Outgrow: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s1} kAt={F.old} n={1} text="YOU OUTGROW" />
    <Narr f={f} />
    {/* dropping an old box */}
    <g transform={`translate(720 ${820 + clamp01((f - F.old) / 40) * 160})`} opacity={clamp01(pop(f, F.old, 14)) * (1 - ramp(f, F.outgrow, F.outgrow + 30))}><rect x={-60} y={-60} width={120} height={120} rx={12} fill={MUT} stroke={INK} strokeWidth={6} /><text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill="#fff">OLD</text></g>
    {f >= F.tolerated && <Chip x={560} y={1210} w={540} label="YOU NOW OUTGROW IT" hue={GRN} p={pop(f, F.tolerated, 12)} fs={32} />}
  </g>
);
const S2_Uncomfortable: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s2} kAt={F.uncomfortable} n={2} text="UNCOMFORTABLE" />
    <Narr f={f} mood="neutral" />
    <g transform="translate(700 920)"><Sprout x={0} y={0} grow={eio(ramp(f, F.uncomfortable, F.comfort + 40))} /></g>
    {f >= F.comfort && <Chip x={560} y={1220} w={520} label="COMFORT ≠ GROWTH" hue={GRN} p={pop(f, F.comfort, 12)} fs={32} />}
  </g>
);
const S3_Honest: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s3} kAt={F.honest} n={3} text="MORE HONEST" />
    <Narr f={f} />
    {/* mirror */}
    <g transform="translate(700 900)" opacity={clamp01(pop(f, F.honest, 14))}><ellipse cx={0} cy={0} rx={90} ry={130} fill="#dfeaff" stroke={INK} strokeWidth={10} /><path d="M-50 -60 L50 60 M-50 -20 L30 60" stroke="#fff" strokeWidth={10} opacity={0.6} /></g>
    {f >= F.excuses && <Chip x={560} y={1220} w={520} label="NO MORE EXCUSES" hue={GRN} p={pop(f, F.excuses, 12)} fs={32} />}
  </g>
);
const S4_Circle: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s4} kAt={F.circle} n={4} text="CIRCLE SHIFTS" />
    <Narr f={f} />
    <g transform="translate(700 900)" opacity={clamp01(pop(f, F.circle, 14))}>
      {[...Array(6)].map((_, i) => { const a = (i / 6) * Math.PI * 2; const gone = i >= 4 && f >= F.levelup; return <circle key={i} cx={Math.cos(a) * 110} cy={Math.sin(a) * 110} r={26} fill={gone ? "none" : YLW} stroke={INK} strokeWidth={5} opacity={gone ? 0.3 : 1} />; })}
      <path d="M0 -40 L0 40 M-24 -16 L0 -44 L24 -16" stroke={GRN} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    {f >= F.okay && <Chip x={560} y={1230} w={500} label="AND THAT'S OKAY" hue={GRN} p={pop(f, F.okay, 12)} fs={32} />}
  </g>
);
const S5_NewYou: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s5} kAt={F.lookback} n={5} text="A NEW YOU" />
    <Narr f={f} mood="happy" />
    <g transform="translate(700 900)" opacity={clamp01(pop(f, F.lookback, 14))}>
      <circle cx={-110} cy={0} r={50} fill={MUT} opacity={0.5} /><text x={-110} y={90} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={MUT}>A YEAR AGO</text>
      <path d="M-40 0 L40 0 M10 -24 L54 0 L10 24" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={130} cy={0} r={56} fill={GRN} stroke={INK} strokeWidth={6} /><text x={130} y={100} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={GRN}>NOW</text>
    </g>
  </g>
);
const S6_Recap: React.FC<{ f: number }> = ({ f }) => {
  const items = ["YOU OUTGROW", "UNCOMFORTABLE", "MORE HONEST", "CIRCLE SHIFTS", "A NEW YOU"];
  return (
    <g><Sky />
      <Shadow x={880} y={1572} w={95} /><g transform={`translate(880 ${1570 + Math.sin(f * 0.08) * 5}) scale(0.7)`}><Person d={HOST} f={f} seed={24} talk={hostTalk(f)} wave={0} mood="happy" /></g>
      {items.map((it, i) => { const p = pop(f, F.quiet + i * 7, 10); return <g key={i} opacity={clamp01(p)} transform={`translate(210 ${540 + i * 112})`}><circle cx={0} cy={-12} r={28} fill={GRN} /><path d="M-13 -12 l10 12 l20 -26" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /><text x={56} y={2} fontFamily={FONT} fontWeight={800} fontSize={42} fill={INK}>{it}</text></g>; })}
      {f >= F.howfar && <Stamp f={f} at={F.howfar} x={440} y={1250} text="SEE HOW FAR YOU CAME" hue={YEL} fs={48} rot={-5} />}
    </g>
  );
};
const S7_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Outro f={f} at={F.sub} light /><Narr f={f} x={540} y={1510} s={0.82} wave={1} /></g>
);

export const GrowingFilm: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.s1, render: () => <S0_Intro f={f} />, cam: [[0, { x: 540, y: 1000, z: 1.16 }], [F.s1, { x: 540, y: 1000, z: 1.08 }]] },
    { from: F.s1, to: F.s2, tr: "push", render: () => <S1_Outgrow f={f} />, cam: [[F.s1, { x: 540, y: 850, z: 1.1 }], [F.outgrow, { x: 560, y: 950, z: 1.08 }], [F.s2, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s2, to: F.s3, tr: "whip", render: () => <S2_Uncomfortable f={f} />, cam: [[F.s2, { x: 540, y: 850, z: 1.1 }], [F.comfort, { x: 560, y: 950, z: 1.1 }], [F.s3, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s3, to: F.s4, tr: "wipe", render: () => <S3_Honest f={f} />, cam: [[F.s3, { x: 540, y: 850, z: 1.1 }], [F.excuses, { x: 560, y: 950, z: 1.1 }], [F.s4, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s4, to: F.s5, tr: "zoom", render: () => <S4_Circle f={f} />, cam: [[F.s4, { x: 540, y: 850, z: 1.1 }], [F.okay, { x: 560, y: 950, z: 1.08 }], [F.s5, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s5, to: F.quiet, tr: "push", render: () => <S5_NewYou f={f} />, cam: [[F.s5, { x: 540, y: 880, z: 1.1 }], [F.quiet, { x: 540, y: 950, z: 1.05 }]] },
    { from: F.quiet, to: F.sub, tr: "flash", render: () => <S6_Recap f={f} />, cam: [[F.quiet, { x: 500, y: 900, z: 1.06 }], [F.sub, { x: 540, y: 980, z: 1.02 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S7_Outro f={f} />, cam: [[F.sub, { x: 540, y: 1000, z: 1.1 }], [TOTAL, { x: 540, y: 1000, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.old, 0.08], [F.uncomfortable, 0.08], [F.honest, 0.08], [F.circle, 0.08], [F.lookback, 0.08], [F.howfar, 0.12]];
  const SFX: Cue[] = [[F.sub + 34, "click", 0.3]];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  return (
    <AbsoluteFill style={{ background: BG0 }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={[]} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        <Cover f={f} word="GROWING" sub="5 SIGNS, EVEN IF IT'S QUIET" />
      </svg>
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={INK} theme="light" hide={f < 24} />
      <AbsoluteFill style={{ background: BG0, opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="growing" total={TOTAL} />
      <Sfx cues={SFX} />
    </AbsoluteFill>
  );
};
