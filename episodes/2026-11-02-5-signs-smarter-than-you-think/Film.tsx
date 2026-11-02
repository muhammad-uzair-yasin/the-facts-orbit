import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, Vignette, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Cover, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, transitionCues, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";

// ===== cue frames (from gen_words cue table, TOTAL 1973) =====
const F = {
  title: 17, five: 17,
  s1: 90, doubt: 124, aware: 377,
  s2: 462, curious: 498, work: 612,
  s3: 767, self: 804, focus: 925,
  s4: 1044, owl: 1080, reason: 1120,
  s5: 1332, funny: 1413, disguise: 1555,
  recap: 1624, sharper: 1751,
  sub: 1835,
};

// ===== palette (bright, positive/school) =====
const CREAM0 = "#fff6e2", CREAM1 = "#ffe9bd", INK = "#23252e", GRN = "#2fbf71", RED = "#ef5a4f", BLU = "#3a7afe", PURP = "#7a5cff", NIGHT = "#1c2550";
const HOST = CAST[35]; // Professor — narrator
const hostTalk = (f: number) => talkFor(f, "host", SPK, ENV);

// ===== reusable bits =====
const Bg: React.FC<{ f: number; tint?: string }> = ({ f, tint = "#ffd98a" }) => (
  <g>
    <defs>
      <radialGradient id="bgwarm" cx="50%" cy="34%" r="85%">
        <stop offset="0" stopColor={CREAM0} /><stop offset="1" stopColor={CREAM1} />
      </radialGradient>
    </defs>
    <rect width={VW} height={VH} fill="url(#bgwarm)" />
    <ellipse cx={230} cy={420} rx={380} ry={240} fill={tint} opacity={0.18} />
    <ellipse cx={880} cy={1500} rx={420} ry={260} fill={tint} opacity={0.14} />
    {[...Array(16)].map((_, i) => {
      const x = (rnd("p" + i) * VW + f * 0.1) % VW, y = rnd("py" + i) * VH;
      return <text key={i} x={x} y={y} fontFamily={FONT} fontWeight={800} fontSize={26} fill={INK} opacity={0.06}>{i % 2 ? "+" : "?"}</text>;
    })}
  </g>
);
/** per-sign header: number badge (top-left) + big yellow keyword, sits below the persistent title, clear of captions */
const Header: React.FC<{ f: number; sAt: number; kAt: number; n: number; text: string }> = ({ f, sAt, kAt, n, text }) => {
  const pn = clamp01(pop(f, sAt, 12)), pk = clamp01(pop(f, kAt, 12));
  return (
    <g>
      <g opacity={pn} transform={`translate(150 470) scale(${pn})`}>
        <circle r={72} fill={INK} /><circle r={72} fill="none" stroke={YEL} strokeWidth={8} />
        <text y={28} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={86} fill={YEL}>{n}</text>
      </g>
      <text x={650} y={500} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={96} fill={YEL} stroke={INKC} strokeWidth={11} paintOrder="stroke" opacity={pk}
        textLength={Math.min(760, text.length * 62)} lengthAdjust="spacingAndGlyphs" transform={`translate(0 ${(1 - pk) * 24})`}>{text}</text>
    </g>
  );
};
/** small hook bubble top-right (kindpiva cue) */
const Hook: React.FC<{ f: number; from: number; to: number; text: string }> = ({ f, from, to, text }) => {
  if (f < from || f > to) return null;
  const p = pop(f, from, 8) * eout(1 - ramp(f, to - 8, to));
  return (
    <g opacity={clamp01(p)}>
      <rect x={636} y={372} width={400} height={84} rx={22} fill="#fff" stroke={INK} strokeWidth={5} />
      <text x={836} y={428} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={38} fill={INK}>{text}</text>
    </g>
  );
};
const Mini: React.FC<{ x: number; y: number; s?: number; big?: boolean; happy?: boolean }> = ({ x, y, s = 1, big, happy }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round">
    <circle cx={0} cy={-60} r={40} fill="#fff" />
    <circle cx={-14} cy={-66} r={5} fill={INK} /><circle cx={14} cy={-66} r={5} fill={INK} />
    {happy ? <path d="M-16 -48 q16 18 32 0" /> : <path d="M-16 -52 q16 10 32 0" />}
    <line x1={0} y1={-20} x2={0} y2={70} /><line x1={0} y1={0} x2={-38} y2={34} /><line x1={0} y1={0} x2={38} y2={34} />
    <line x1={0} y1={70} x2={-30} y2={130} /><line x1={0} y1={70} x2={30} y2={130} />
  </g>
);

// ===== shots =====
const S0_Intro: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Bg f={f} />
    <g transform="translate(540 1250) scale(1.05)"><Person d={HOST} f={f} seed={36} talk={hostTalk(f)} wave={f > F.five + 10 && f < F.s1 ? 1 : 0} mood="happy" /></g>
  </g>
);
const S1_Doubt: React.FC<{ f: number }> = ({ f }) => {
  const a = pop(f, F.doubt, 12);
  return (
    <g>
      <Bg f={f} tint="#9fd8ff" />
      <Header f={f} sAt={F.s1} kAt={F.doubt} n={1} text="DOUBT" />
      {/* Dunning-Kruger: loud low-skill vs quiet high-skill */}
      <g opacity={clamp01(a)}>
        <g transform="translate(330 820)"><Mini x={0} y={0} s={1.1} big={false} /></g>
        <g transform="translate(180 640)"><rect x={0} y={0} width={300} height={70} rx={16} fill="#fff" stroke={INK} strokeWidth={5} /><text x={150} y={50} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={RED}>"I'M SURE!"</text></g>
        <g transform="translate(760 820)"><Mini x={0} y={0} s={1.1} big={true} /></g>
        <g transform="translate(610 640)"><rect x={0} y={0} width={300} height={70} rx={16} fill="#fff" stroke={INK} strokeWidth={5} /><text x={150} y={50} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={GRN}>"...maybe?"</text></g>
        <text x={330} y={1010} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={INK}>LOW SKILL</text>
        <text x={760} y={1010} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={INK}>HIGH SKILL</text>
      </g>
      {f >= F.aware && <Chip x={540} y={1180} w={520} label="DOUBT = AWARENESS" hue={GRN} p={pop(f, F.aware, 10)} fs={34} />}
    </g>
  );
};
const S2_Curious: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Bg f={f} tint="#ffc48a" />
    <Header f={f} sAt={F.s2} kAt={F.curious} n={2} text="CURIOUS" />
    <g transform="translate(540 760)" opacity={clamp01(pop(f, F.curious, 12))}>
      {/* head with gears + question marks */}
      <circle r={150} fill="#fff" stroke={INK} strokeWidth={9} />
      <circle cx={-40} cy={-10} r={34} fill="none" stroke={PURP} strokeWidth={10} />
      <circle cx={40} cy={30} r={28} fill="none" stroke={BLU} strokeWidth={10} />
      {[0, 1, 2, 3, 4].map((i) => <text key={i} x={Math.cos(i * 1.3 + f * 0.04) * 230} y={Math.sin(i * 1.3 + f * 0.04) * 140 - 10} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={60} fill={YEL} stroke={INKC} strokeWidth={6} paintOrder="stroke">?</text>)}
    </g>
    {f >= F.work && <Chip x={540} y={1180} w={560} label="CURIOSITY ≈ HARD WORK" hue={PURP} p={pop(f, F.work, 10)} fs={32} />}
  </g>
);
const S3_Self: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Bg f={f} tint="#a8e6c0" />
    <Header f={f} sAt={F.s3} kAt={F.self} n={3} text="SELF-TALK" />
    <g transform="translate(430 980)"><Person d={CAST[22]} f={f} seed={23} talk={hostTalk(f)} wave={0} mood="neutral" /></g>
    <g opacity={clamp01(pop(f, F.self, 12))} transform="translate(560 610)">
      <rect x={0} y={0} width={420} height={120} rx={28} fill="#fff" stroke={INK} strokeWidth={6} />
      <path d="M60 120 l-30 60 l70 -48 z" fill="#fff" stroke={INK} strokeWidth={6} />
      <text x={210} y={76} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={38} fill={INK}>"where is it?"</text>
    </g>
    {f >= F.focus && <Chip x={540} y={1240} w={520} label="SHARPENS FOCUS ✓" hue={GRN} p={pop(f, F.focus, 10)} fs={34} />}
  </g>
);
const S4_Owl: React.FC<{ f: number }> = ({ f }) => {
  const bar = eio(ramp(f, F.reason, F.reason + 60));
  return (
    <g>
      {/* darker night panel inside the bright film */}
      <rect width={VW} height={VH} fill={NIGHT} />
      {[...Array(60)].map((_, i) => <circle key={i} cx={rnd("st" + i) * VW} cy={rnd("sy" + i) * VH * 0.7} r={1 + rnd("sr" + i) * 2} fill="#fff" opacity={0.5 + 0.5 * Math.abs(Math.sin(f * 0.05 + i))} />)}
      <circle cx={840} cy={360} r={110} fill="#f2ecd8" /><circle cx={880} cy={336} r={96} fill={NIGHT} />
      <Header f={f} sAt={F.s4} kAt={F.owl} n={4} text="NIGHT OWL" />
      {/* clock at 1:00 */}
      <g transform="translate(300 760)">
        <circle r={110} fill="#0d1230" stroke={YEL} strokeWidth={8} />
        <line x1={0} y1={0} x2={0} y2={-70} stroke={YEL} strokeWidth={8} strokeLinecap="round" />
        <line x1={0} y1={0} x2={44} y2={-26} stroke={YEL} strokeWidth={8} strokeLinecap="round" />
        <circle r={9} fill={YEL} /><text y={170} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill="#fff">1:00 AM</text>
      </g>
      {/* reasoning bar rising */}
      <g transform="translate(700 980)">
        <rect x={0} y={-320} width={120} height={320} rx={14} fill="#1a2140" stroke="#5a6a90" strokeWidth={4} />
        <rect x={0} y={lerp(0, -300, bar)} width={120} height={300 * bar} rx={14} fill={GRN} />
        <text x={60} y={60} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill="#fff">REASONING</text>
      </g>
    </g>
  );
};
const S5_Funny: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Bg f={f} tint="#ffd98a" />
    <Header f={f} sAt={F.s5} kAt={F.funny} n={5} text="FUNNY" />
    <g transform="translate(380 980)"><Person d={CAST[25]} f={f} seed={26} talk={hostTalk(f)} wave={0} mood="happy" /></g>
    {/* laughing minis */}
    <g transform="translate(760 900)"><Mini x={0} y={0} s={1} happy /></g>
    {[0, 1, 2].map((i) => <text key={i} x={720 + i * 70} y={700 - i * 24 + Math.sin(f * 0.2 + i) * 10} fontFamily={FONT} fontWeight={800} fontSize={52 - i * 8} fill={RED} stroke={INKC} strokeWidth={4} paintOrder="stroke" opacity={clamp01(pop(f, F.funny + i * 4, 10))}>HA</text>)}
    {f >= F.disguise && <Chip x={540} y={1200} w={600} label="WIT = BRAINPOWER" hue={PURP} p={pop(f, F.disguise, 10)} fs={34} />}
  </g>
);
const S6_Recap: React.FC<{ f: number }> = ({ f }) => {
  const items = ["DOUBT", "CURIOUS", "SELF-TALK", "NIGHT OWL", "FUNNY"];
  return (
    <g>
      <Bg f={f} tint="#a8e6c0" />
      <g transform="translate(840 1520) scale(0.72)"><Person d={HOST} f={f} seed={36} talk={hostTalk(f)} wave={0} mood="happy" /></g>
      {items.map((it, i) => {
        const p = pop(f, F.recap + i * 8, 10);
        return (
          <g key={i} opacity={clamp01(p)} transform={`translate(260 ${520 + i * 110})`}>
            <circle cx={0} cy={-12} r={30} fill={GRN} /><path d="M-14 -12 l10 12 l20 -26" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <text x={60} y={0} fontFamily={FONT} fontWeight={800} fontSize={48} fill={INK}>{it}</text>
          </g>
        );
      })}
      {f >= F.sharper && <Stamp f={f} at={F.sharper} x={540} y={1080} text="SHARPER THAN YOU THINK" hue={YEL} fs={54} rot={-6} />}
    </g>
  );
};
const S7_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Bg f={f} tint="#ffc48a" />
    <Outro f={f} at={F.sub} light />
    <g transform="translate(870 1610) scale(0.58)"><Person d={HOST} f={f} seed={36} talk={hostTalk(f)} wave={1} mood="happy" /></g>
  </g>
);

export const SmarterFilm: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.s1, render: () => <S0_Intro f={f} />, cam: [[0, { x: 540, y: 1050, z: 1.2 }], [F.s1, { x: 540, y: 1000, z: 1.08 }]] },
    { from: F.s1, to: F.s2, tr: "push", render: () => <S1_Doubt f={f} />, cam: [[F.s1, { x: 540, y: 760, z: 1.1 }], [F.doubt, { x: 540, y: 820, z: 1.14 }], [F.s2, { x: 540, y: 900, z: 1.06 }]] },
    { from: F.s2, to: F.s3, tr: "whip", render: () => <S2_Curious f={f} />, cam: [[F.s2, { x: 540, y: 760, z: 1.1 }], [F.s3, { x: 540, y: 820, z: 1.05 }]] },
    { from: F.s3, to: F.s4, tr: "wipe", render: () => <S3_Self f={f} />, cam: [[F.s3, { x: 540, y: 820, z: 1.08 }], [F.s4, { x: 540, y: 860, z: 1.04 }]] },
    { from: F.s4, to: F.s5, tr: "iris", render: () => <S4_Owl f={f} />, cam: [[F.s4, { x: 500, y: 780, z: 1.1 }], [F.reason, { x: 600, y: 820, z: 1.08 }], [F.s5, { x: 540, y: 820, z: 1.04 }]] },
    { from: F.s5, to: F.recap, tr: "zoom", render: () => <S5_Funny f={f} />, cam: [[F.s5, { x: 520, y: 820, z: 1.1 }], [F.recap, { x: 540, y: 900, z: 1.04 }]] },
    { from: F.recap, to: F.sub, tr: "flash", render: () => <S6_Recap f={f} />, cam: [[F.recap, { x: 540, y: 820, z: 1.06 }], [F.sub, { x: 540, y: 900, z: 1.02 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S7_Outro f={f} />, cam: [[F.sub, { x: 540, y: 900, z: 1.1 }], [TOTAL, { x: 540, y: 900, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.doubt, 0.08], [F.curious, 0.08], [F.self, 0.08], [F.owl, 0.08], [F.funny, 0.1], [F.sharper, 0.12]];
  const SHAKE: [number, number][] = [[F.sharper, 10]];
  const SFX: Cue[] = [
    [F.doubt, "pop", 0.3], [F.aware, "pop", 0.3], [F.curious, "pop", 0.3], [F.work, "pop", 0.3],
    [F.self, "pop", 0.3], [F.focus, "pop", 0.3], [F.owl, "pop", 0.3], [F.funny, "pop", 0.35],
    [F.sharper, "boom", 0.4], [F.sub + 34, "click", 0.6],
  ];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  const night = f >= F.s4 && f < F.s5;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={SHAKE} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        <Cover f={f} word="5 SIGNS" sub="YOU'RE SMARTER THAN YOU THINK" until={TOTAL} />
      </svg>
      <Vignette />
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={night ? YEL : INK} theme={night ? "dark" : "light"} hide={f < 24} />
      <AbsoluteFill style={{ background: "#000", opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="smarter" total={TOTAL} />
      <Sfx cues={[...SFX, ...transitionCues(SHOTS)]} />
    </AbsoluteFill>
  );
};
