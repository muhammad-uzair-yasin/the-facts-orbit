import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";
import { Sky, Shadow, PenText, Header, Cover, Heart, LBG0 as BG0, LINK as INK, LGRN as GRN, LRED as RED, LBLU as BLU, LYLW as YLW, LMUT as MUT } from "./listkit";

const F = {
  title: 17, s1: 99, sayno: 133, explain: 186, guilty: 238,
  s2: 291, crowd: 327, standalone: 373,
  s3: 452, respectintim: 489, neutral: 584,
  s4: 680, ownmistakes: 716, admit: 759,
  s5: 859, approval: 896, outweighs: 951,
  notloud: 1036, unshakable: 1117, sub: 1176,
};
const HOST = { ...CAST[3], skin: "#f8dcc0" }; // Detective, light skin
const hostTalk = (f: number) => talkFor(f, "host", SPK, ENV);
const Narr: React.FC<{ f: number; x?: number; y?: number; s?: number; wave?: 0 | 1; mood?: "happy" | "neutral" | "surprised" }> = ({ f, x = 300, y = 1510, s = 0.78, wave = 0, mood = "happy" }) => (
  <g><Shadow x={x} y={y + 2} w={120 * s} /><g transform={`translate(${x} ${y + Math.sin(f * 0.08) * 5}) scale(${s})`}><Person d={HOST} f={f} seed={4} talk={hostTalk(f)} wave={wave} mood={mood} /></g></g>
);

const S0_Intro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Narr f={f} x={540} y={1470} s={0.95} wave={f > F.title + 10 && f < F.s1 ? 1 : 0} /></g>
);
const S1_No: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s1} kAt={F.sayno} n={1} text="SAYS NO" />
    <Narr f={f} />
    <g transform={`translate(700 900) scale(${0.9 + Math.sin(f * 0.12) * 0.03})`} opacity={clamp01(pop(f, F.sayno, 14))}><rect x={-130} y={-80} width={260} height={160} rx={30} fill={RED} /><text y={24} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={90} fill="#fff">NO.</text></g>
    {f >= F.guilty && <Chip x={560} y={1230} w={440} label="NO GUILT" hue={GRN} p={pop(f, F.guilty, 12)} fs={32} />}
  </g>
);
const S2_Path: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s2} kAt={F.crowd} n={2} text="OWN PATH" />
    <Narr f={f} mood="neutral" />
    <g transform="translate(700 900)" opacity={clamp01(pop(f, F.crowd, 14))} fill="none" strokeLinecap="round" strokeLinejoin="round">
      {[-40, -10, 20].map((y, i) => <path key={i} d={`M120 ${y} L-80 ${y} M-50 ${y - 22} L-90 ${y} L-50 ${y + 22}`} stroke={MUT} strokeWidth={8} opacity={0.6} />)}
      <path d="M-40 60 L120 -120 M90 -120 L120 -120 L120 -90" stroke={GRN} strokeWidth={14} />
    </g>
    {f >= F.standalone && <Chip x={560} y={1230} w={540} label="WON'T FAKE AGREEMENT" hue={GRN} p={pop(f, F.standalone, 12)} fs={30} />}
  </g>
);
const S3_Neutral: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s3} kAt={F.respectintim} n={3} text="NEVER NEUTRAL" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.respectintim, 14))}>
      <Heart x={450} y={900} s={2.2} c={GRN} />
      <g transform="translate(700 900)"><circle r={70} fill="#fff" stroke={MUT} strokeWidth={6} /><line x1={-44} y1={-44} x2={44} y2={44} stroke={RED} strokeWidth={10} strokeLinecap="round" /><line x1={44} y1={-44} x2={-44} y2={44} stroke={RED} strokeWidth={10} strokeLinecap="round" /></g>
      <text x={950} y={930} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={120} fill={RED}>!</text>
    </g>
    {f >= F.neutral && <Chip x={560} y={1230} w={540} label="RESPECT OR INTIMIDATE" hue={BLU} p={pop(f, F.neutral, 12)} fs={30} />}
  </g>
);
const S4_Owns: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s4} kAt={F.ownmistakes} n={4} text="OWNS IT" />
    <Narr f={f} />
    <g transform="translate(700 900)" opacity={clamp01(pop(f, F.ownmistakes, 14))}>
      <circle r={90} fill={GRN} /><path d="M-40 0 l26 30 l54 -66" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text y={160} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={36} fill={INK}>"I WAS WRONG"</text>
    </g>
    {f >= F.admit && <Chip x={560} y={1260} w={560} label="STRENGTH, NOT WEAKNESS" hue={GRN} p={pop(f, F.admit, 12)} fs={28} />}
  </g>
);
const S5_Self: React.FC<{ f: number }> = ({ f }) => {
  const tip = lerp(0, -12, eio(ramp(f, F.approval, F.outweighs)));
  return (
    <g><Sky /><Header f={f} sAt={F.s5} kAt={F.approval} n={5} text="SELF-VALIDATED" />
      <Narr f={f} />
      <g transform="translate(700 860)" opacity={clamp01(pop(f, F.approval, 14))}>
        <line x1={0} y1={-110} x2={0} y2={110} stroke={INK} strokeWidth={10} strokeLinecap="round" />
        <g transform={`rotate(${tip})`}><line x1={-220} y1={-110} x2={220} y2={-110} stroke={INK} strokeWidth={10} strokeLinecap="round" />
          <g transform="translate(-220 -110)"><line x1={0} y1={0} x2={-60} y2={100} stroke={INK} strokeWidth={5} /><line x1={0} y1={0} x2={60} y2={100} stroke={INK} strokeWidth={5} /><rect x={-80} y={100} width={160} height={60} rx={12} fill={GRN} /><text y={142} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill="#fff">YOU</text></g>
          <g transform="translate(220 -110)"><line x1={0} y1={0} x2={-60} y2={100} stroke={INK} strokeWidth={5} /><line x1={0} y1={0} x2={60} y2={100} stroke={INK} strokeWidth={5} /><rect x={-80} y={100} width={160} height={60} rx={12} fill={MUT} /><text y={142} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill="#fff">CROWD</text></g>
        </g>
      </g>
      {f >= F.outweighs && <Chip x={560} y={1250} w={560} label="YOUR VIEW OUTWEIGHS" hue={GRN} p={pop(f, F.outweighs, 12)} fs={30} />}
    </g>
  );
};
const S6_Recap: React.FC<{ f: number }> = ({ f }) => {
  const items = ["SAYS NO", "OWN PATH", "NEVER NEUTRAL", "OWNS IT", "SELF-VALIDATED"];
  return (
    <g><Sky />
      <Shadow x={880} y={1572} w={95} /><g transform={`translate(880 ${1570 + Math.sin(f * 0.08) * 5}) scale(0.7)`}><Person d={HOST} f={f} seed={4} talk={hostTalk(f)} wave={0} mood="happy" /></g>
      {items.map((it, i) => { const p = pop(f, F.notloud + i * 7, 10); return <g key={i} opacity={clamp01(p)} transform={`translate(210 ${540 + i * 112})`}><circle cx={0} cy={-12} r={28} fill={GRN} /><path d="M-13 -12 l10 12 l20 -26" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /><text x={56} y={2} fontFamily={FONT} fontWeight={800} fontSize={42} fill={INK}>{it}</text></g>; })}
      {f >= F.unshakable && <Stamp f={f} at={F.unshakable} x={450} y={1250} text="UNSHAKABLE" hue={YEL} fs={58} rot={-5} />}
    </g>
  );
};
const S7_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Outro f={f} at={F.sub} light /><Narr f={f} x={540} y={1510} s={0.82} wave={1} /></g>
);

export const StrongPersonFilm: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.s1, render: () => <S0_Intro f={f} />, cam: [[0, { x: 540, y: 1000, z: 1.16 }], [F.s1, { x: 540, y: 1000, z: 1.08 }]] },
    { from: F.s1, to: F.s2, tr: "push", render: () => <S1_No f={f} />, cam: [[F.s1, { x: 540, y: 850, z: 1.1 }], [F.guilty, { x: 560, y: 950, z: 1.08 }], [F.s2, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s2, to: F.s3, tr: "whip", render: () => <S2_Path f={f} />, cam: [[F.s2, { x: 540, y: 850, z: 1.1 }], [F.standalone, { x: 560, y: 950, z: 1.08 }], [F.s3, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s3, to: F.s4, tr: "wipe", render: () => <S3_Neutral f={f} />, cam: [[F.s3, { x: 540, y: 850, z: 1.1 }], [F.neutral, { x: 560, y: 950, z: 1.08 }], [F.s4, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s4, to: F.s5, tr: "zoom", render: () => <S4_Owns f={f} />, cam: [[F.s4, { x: 540, y: 850, z: 1.1 }], [F.admit, { x: 560, y: 950, z: 1.08 }], [F.s5, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s5, to: F.notloud, tr: "push", render: () => <S5_Self f={f} />, cam: [[F.s5, { x: 540, y: 850, z: 1.1 }], [F.outweighs, { x: 560, y: 950, z: 1.08 }], [F.notloud, { x: 540, y: 950, z: 1.05 }]] },
    { from: F.notloud, to: F.sub, tr: "flash", render: () => <S6_Recap f={f} />, cam: [[F.notloud, { x: 500, y: 900, z: 1.06 }], [F.sub, { x: 540, y: 980, z: 1.02 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S7_Outro f={f} />, cam: [[F.sub, { x: 540, y: 1000, z: 1.1 }], [TOTAL, { x: 540, y: 1000, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.sayno, 0.1], [F.crowd, 0.08], [F.respectintim, 0.08], [F.ownmistakes, 0.08], [F.approval, 0.08], [F.unshakable, 0.12]];
  const SFX: Cue[] = [[F.sub + 34, "click", 0.3]];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  return (
    <AbsoluteFill style={{ background: BG0 }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={[]} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        <Cover f={f} word="STRONG" sub="5 SIGNS OF A STRONG PERSONALITY" />
      </svg>
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={INK} theme="light" hide={f < 24} />
      <AbsoluteFill style={{ background: BG0, opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="strongperson" total={TOTAL} />
      <Sfx cues={SFX} />
    </AbsoluteFill>
  );
};
