import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";
import { Sky, Shadow, PenText, Header, Cover, Battery, LBG0 as BG0, LINK as INK, LGRN as GRN, LRED as RED, LBLU as BLU, LYLW as YLW, LMUT as MUT } from "./listkit";

// cue frames (gen_words, TOTAL 1630)
const F = {
  title: 17, h1: 98, phone: 132, react: 197, ready: 271,
  h2: 336, multi: 372, switch: 411, busy: 545, leak: 585,
  h3: 637, yes: 673, fuel: 723, fatigue: 790, empty: 866,
  h4: 944, water: 980, dehydr: 1030,
  h5: 1156, scroll: 1193, light2: 1233, tired: 1308,
  fix: 1381, tomorrow: 1431, sub: 1493,
};
const HOST = { ...CAST[33], skin: "#f8dcc0" }; // Influencer, light skin
const hostTalk = (f: number) => talkFor(f, "host", SPK, ENV);
const Narr: React.FC<{ f: number; x?: number; y?: number; s?: number; wave?: 0 | 1; mood?: "happy" | "neutral" | "surprised" }> = ({ f, x = 300, y = 1510, s = 0.78, wave = 0, mood = "neutral" }) => (
  <g><Shadow x={x} y={y + 2} w={120 * s} /><g transform={`translate(${x} ${y + Math.sin(f * 0.08) * 5}) scale(${s})`}><Person d={HOST} f={f} seed={34} talk={hostTalk(f)} wave={wave} mood={mood} /></g></g>
);
const Phone: React.FC<{ x: number; y: number; s?: number; glow?: boolean; badges?: number; text?: string }> = ({ x, y, s = 1, glow, badges = 0, text }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-80} y={-150} width={160} height={300} rx={26} fill={INK} />
    <rect x={-66} y={-130} width={132} height={248} rx={12} fill={glow ? "#dfeaff" : "#eef1f6"} />
    {text && <text y={10} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={BLU}>{text}</text>}
    {[...Array(badges)].map((_, i) => <g key={i} transform={`translate(${50 - i * 6} ${-150 + i * 2})`}><circle r={22} fill={RED} /><text y={8} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill="#fff">{i + 1}</text></g>)}
  </g>
);

const S0_Intro: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky />
    <g opacity={clamp01(pop(f, 40, 20))}><Battery x={540} y={820} s={0.95} level={lerp(0.95, 0.5, eio(ramp(f, 40, F.h1)))} /></g>
    <Narr f={f} x={540} y={1470} s={0.9} wave={f > F.title + 10 && f < 70 ? 1 : 0} />
  </g>
);
const S1_Phone: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky /><Header f={f} sAt={F.h1} kAt={F.phone} n={1} text="PHONE FIRST" />
    <Narr f={f} mood="surprised" />
    <g transform={`translate(720 920) rotate(${Math.sin(f * 0.2) * 4})`} opacity={clamp01(pop(f, F.phone, 14))}><Phone x={0} y={0} s={1} glow badges={3} /></g>
    {f >= F.react && <Chip x={560} y={1200} w={560} label="YOU START REACTING" hue={RED} p={pop(f, F.react, 12)} fs={32} />}
  </g>
);
const S2_Multi: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky /><Header f={f} sAt={F.h2} kAt={F.multi} n={2} text="MULTITASKING" />
    <Narr f={f} />
    {/* overlapping app windows */}
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${640 + i * 44} ${820 + i * 40})`} opacity={clamp01(pop(f, F.multi + i * 6, 12))}><rect x={-120} y={-90} width={240} height={180} rx={16} fill="#fff" stroke={INK} strokeWidth={6} /><rect x={-120} y={-90} width={240} height={40} rx={16} fill={[BLU, GRN, RED][i]} /></g>)}
    {f >= F.switch && <g transform="translate(300 860)"><circle r={70} fill="#fff" stroke={INK} strokeWidth={7} /><line x1={0} y1={0} x2={0} y2={-44} stroke={INK} strokeWidth={8} strokeLinecap="round" /><line x1={0} y1={0} x2={30} y2={14} stroke={INK} strokeWidth={8} strokeLinecap="round" /><text y={120} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={INK}>~20 MIN</text></g>}
    {f >= F.leak && <Chip x={560} y={1220} w={560} label="20 MIN TO REFOCUS" hue={BLU} p={pop(f, F.leak, 12)} fs={32} />}
  </g>
);
const S3_Fatigue: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky /><Header f={f} sAt={F.h3} kAt={F.fatigue} n={3} text="DECISION FATIGUE" />
    <Narr f={f} mood="neutral" />
    <g opacity={clamp01(pop(f, F.yes, 14))}><Battery x={760} y={940} s={0.9} level={lerp(0.7, 0.12, eio(ramp(f, F.yes, F.empty)))} /></g>
    {[0, 1, 2].map((i) => <text key={i} x={430 + i * 16} y={760 - i * 36} fontFamily={FONT} fontWeight={800} fontSize={44 - i * 6} fill={MUT} opacity={clamp01(pop(f, F.yes + i * 6, 10)) * (1 - ramp(f, F.fatigue, F.fatigue + 20))}>YES!</text>)}
    {f >= F.empty && <Chip x={560} y={1240} w={560} label="WILLPOWER RUNS OUT" hue={RED} p={pop(f, F.empty, 12)} fs={32} />}
  </g>
);
const S4_Water: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky /><Header f={f} sAt={F.h4} kAt={F.water} n={4} text="DRINK WATER" />
    <Narr f={f} mood="neutral" />
    {/* empty glass with a low water line */}
    <g transform="translate(730 980)" opacity={clamp01(pop(f, F.water, 14))}>
      <path d="M-70 -120 L70 -120 L54 150 L-54 150 Z" fill="none" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-58 90 L58 90 L50 148 L-50 148 Z" fill={BLU} opacity={0.5} />
    </g>
    {f >= F.dehydr && <Chip x={560} y={1220} w={600} label="DEHYDRATION HURTS FOCUS" hue={BLU} p={pop(f, F.dehydr, 12)} fs={30} />}
  </g>
);
const S5_Scroll: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky /><Header f={f} sAt={F.h5} kAt={F.scroll} n={5} text="NIGHT SCROLL" />
    <Narr f={f} mood="surprised" />
    {/* dark bed panel with a glowing phone + late clock */}
    <g transform="translate(720 980)" opacity={clamp01(pop(f, F.scroll, 14))}>
      <rect x={-200} y={-140} width={400} height={300} rx={24} fill="#1c2550" />
      <g transform="translate(0 20)"><Phone x={0} y={0} s={0.7} glow text="" /></g>
      <circle cx={130} cy={-90} r={30} fill="#f2ecd8" /><circle cx={142} cy={-98} r={24} fill="#1c2550" />
    </g>
    {f >= F.light2 && <Chip x={560} y={1230} w={540} label="WRECKS YOUR SLEEP" hue={BLU} p={pop(f, F.light2, 12)} fs={32} />}
  </g>
);
const S6_Recap: React.FC<{ f: number }> = ({ f }) => {
  const items = ["PHONE FIRST", "MULTITASKING", "DECISION FATIGUE", "NO WATER", "NIGHT SCROLL"];
  return (
    <g>
      <Sky />
      <g opacity={clamp01(pop(f, F.fix, 16))}><Battery x={900} y={1060} s={0.78} level={eio(ramp(f, F.tomorrow, F.sub))} /></g>
      {items.map((it, i) => {
        const p = pop(f, F.fix + i * 7, 10);
        return <g key={i} opacity={clamp01(p)} transform={`translate(200 ${560 + i * 112})`}>
          <circle cx={0} cy={-12} r={28} fill={RED} /><path d="M-13 -25 l26 26 M13 -25 l-26 26" stroke="#fff" strokeWidth={7} strokeLinecap="round" />
          <text x={56} y={2} fontFamily={FONT} fontWeight={800} fontSize={42} fill={INK}>{it}</text>
        </g>;
      })}
      {f >= F.tomorrow && <Stamp f={f} at={F.tomorrow} x={430} y={1260} text="FIX JUST ONE" hue={YEL} fs={56} rot={-5} />}
    </g>
  );
};
const S7_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Outro f={f} at={F.sub} light /><Narr f={f} x={540} y={1510} s={0.82} wave={1} mood="happy" /></g>
);

export const DrainFilm: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.h1, render: () => <S0_Intro f={f} />, cam: [[0, { x: 540, y: 950, z: 1.18 }], [F.h1, { x: 540, y: 1000, z: 1.08 }]] },
    { from: F.h1, to: F.h2, tr: "push", render: () => <S1_Phone f={f} />, cam: [[F.h1, { x: 540, y: 830, z: 1.1 }], [F.phone, { x: 560, y: 900, z: 1.14 }], [F.h2, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.h2, to: F.h3, tr: "whip", render: () => <S2_Multi f={f} />, cam: [[F.h2, { x: 540, y: 830, z: 1.1 }], [F.switch, { x: 540, y: 900, z: 1.12 }], [F.h3, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.h3, to: F.h4, tr: "wipe", render: () => <S3_Fatigue f={f} />, cam: [[F.h3, { x: 540, y: 840, z: 1.1 }], [F.empty, { x: 560, y: 940, z: 1.12 }], [F.h4, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.h4, to: F.h5, tr: "zoom", render: () => <S4_Water f={f} />, cam: [[F.h4, { x: 540, y: 850, z: 1.1 }], [F.dehydr, { x: 560, y: 940, z: 1.12 }], [F.h5, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.h5, to: F.fix, tr: "push", render: () => <S5_Scroll f={f} />, cam: [[F.h5, { x: 540, y: 850, z: 1.1 }], [F.light2, { x: 560, y: 950, z: 1.12 }], [F.fix, { x: 540, y: 950, z: 1.05 }]] },
    { from: F.fix, to: F.sub, tr: "flash", render: () => <S6_Recap f={f} />, cam: [[F.fix, { x: 500, y: 900, z: 1.06 }], [F.sub, { x: 540, y: 980, z: 1.02 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S7_Outro f={f} />, cam: [[F.sub, { x: 540, y: 1000, z: 1.1 }], [TOTAL, { x: 540, y: 1000, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.phone, 0.08], [F.multi, 0.08], [F.fatigue, 0.08], [F.water, 0.08], [F.scroll, 0.08], [F.tomorrow, 0.12]];
  const SFX: Cue[] = [[F.sub + 34, "click", 0.3]];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  return (
    <AbsoluteFill style={{ background: BG0 }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={[]} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        <Cover f={f} word="5 HABITS" sub="QUIETLY DRAINING YOU" />
      </svg>
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={INK} theme="light" hide={f < 24} />
      <AbsoluteFill style={{ background: BG0, opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="drain" total={TOTAL} />
      <Sfx cues={SFX} />
    </AbsoluteFill>
  );
};
