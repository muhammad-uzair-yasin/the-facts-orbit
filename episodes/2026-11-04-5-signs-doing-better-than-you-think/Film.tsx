import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";

// cue frames (gen_words, TOTAL 1552)
const F = {
  title: 17, brain: 94, bias: 168, onebad: 254, underrate: 340,
  s1: 416, care: 451, care2: 509,
  s2: 588, checks: 624, connect: 671,
  s3: 791, smile: 828, numb: 885,
  s4: 957, survived: 993, hundred: 1079,
  s5: 1159, trying: 1197, game: 1237,
  behind: 1313, progress: 1350, sub: 1414,
};
const BG0 = "#fff6e2", BG1 = "#ffe6b0", INK = "#23252e", GRN = "#2fae5f", RED = "#ef5a4f", BLU = "#3a7afe", PINK = "#ff5a7a", YLW = "#ffcf3a", MUT = "#8a8674";
const HOST = { ...CAST[22], skin: "#f8dcc0" }; // Student, light skin
const hostTalk = (f: number) => talkFor(f, "host", SPK, ENV);

// ---------- shared light-style helpers ----------
const Sky: React.FC = () => (
  <g>
    <defs><radialGradient id="sky" cx="50%" cy="32%" r="92%"><stop offset="0" stopColor={BG0} /><stop offset="1" stopColor={BG1} /></radialGradient></defs>
    <rect width={VW} height={VH} fill="url(#sky)" />
  </g>
);
const Shadow: React.FC<{ x: number; y: number; w: number; o?: number }> = ({ x, y, w, o = 0.14 }) => (
  <ellipse cx={x} cy={y} rx={w} ry={w * 0.22} fill="#000" opacity={o} />
);
/** handwriting reveal with a pen nib */
const PenText: React.FC<{ f: number; at: number; dur?: number; x: number; y: number; text: string; fs: number; fill?: string; stroke?: string; sw?: number; anchor?: "start" | "middle" | "end"; under?: string }> = ({ f, at, dur = 16, x, y, text, fs, fill = INK, stroke, sw = 0, anchor = "middle", under }) => {
  if (f < at) return null;
  const w = text.length * fs * 0.62;
  const left = anchor === "middle" ? x - w / 2 : anchor === "end" ? x - w : x;
  const p = eout(clamp01((f - at) / dur));
  const id = `pen_${Math.round(x)}_${Math.round(y)}_${at}`;
  const nibX = left + (w + 14) * p, writing = p < 1;
  return (
    <g>
      <defs><clipPath id={id}><rect x={left - 8} y={y - fs} width={Math.max(0.001, (w + 16) * p)} height={fs * 1.7} /></clipPath></defs>
      <text x={x} y={y} textAnchor={anchor} fontFamily={FONT} fontWeight={800} fontSize={fs} fill={fill} stroke={stroke} strokeWidth={sw} paintOrder="stroke" strokeLinejoin="round" clipPath={`url(#${id})`}>{text}</text>
      {under && <line x1={left} y1={y + fs * 0.26} x2={left + w * p} y2={y + fs * 0.26} stroke={under} strokeWidth={Math.max(3, fs * 0.07)} strokeLinecap="round" />}
      {writing && <g transform={`translate(${nibX} ${y - fs * 0.34}) rotate(32)`}>
        <rect x={-6} y={-78} width={18} height={70} rx={4} fill="#2b2b33" /><rect x={-6} y={-94} width={18} height={18} rx={2} fill="#f3c42e" />
        <path d="M-6 -8 L12 -8 L3 16 Z" fill="#2b2b33" /><circle cx={3} cy={11} r={3.2} fill="#111" />
      </g>}
    </g>
  );
};
/** number badge + pen keyword header, clear of title and captions */
const Header: React.FC<{ f: number; sAt: number; kAt: number; n: number; text: string }> = ({ f, sAt, kAt, n, text }) => {
  const pn = clamp01(pop(f, sAt, 12));
  return (
    <g>
      <g opacity={pn} transform={`translate(150 470) scale(${pn})`}>
        <circle r={70} fill={INK} /><circle r={70} fill="none" stroke={YEL} strokeWidth={8} />
        <text y={28} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={84} fill={YEL}>{n}</text>
      </g>
      <PenText f={f} at={kAt} dur={16} x={640} y={500} text={text} fs={text.length > 9 ? 66 : 82} fill={YEL} stroke={INKC} sw={9} under={YEL} />
    </g>
  );
};
const Cover: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {f < 96 && <g opacity={1 - ramp(f, 72, 92)}><PenText f={f} at={6} dur={30} x={VW / 2} y={VH * 0.42} text="5 SIGNS" fs={200} fill={YEL} stroke={INKC} sw={16} /></g>}
    <PenText f={f} at={92} dur={20} x={VW / 2} y={300} text="5 SIGNS" fs={66} fill={YEL} stroke={INKC} sw={9} />
  </g>
);
const Heart: React.FC<{ x: number; y: number; s: number; c?: string; o?: number }> = ({ x, y, s, c = PINK, o = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 14 C -18 -4 -34 -8 -34 -24 C -34 -36 -20 -40 -10 -32 C -4 -27 0 -20 0 -20 C 0 -20 4 -27 10 -32 C 20 -40 34 -36 34 -24 C 34 -8 18 -4 0 14 Z" fill={c} opacity={o} />
);
const ThoughtBubble: React.FC<{ x: number; y: number; w: number; text: string; p: number }> = ({ x, y, w, text, p }) => (
  <g opacity={clamp01(p)} transform={`translate(${x} ${y}) scale(${0.85 + 0.15 * clamp01(p)})`}>
    <rect x={-w / 2} y={-54} width={w} height={108} rx={54} fill="#fff" stroke={INK} strokeWidth={6} />
    <circle cx={-w / 2 + 30} cy={78} r={14} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={-w / 2 + 6} cy={104} r={8} fill="#fff" stroke={INK} strokeWidth={4} />
    <text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={INK}>{text}</text>
  </g>
);

// ---------- shots ----------
const S0_Intro: React.FC<{ f: number }> = ({ f }) => {
  const tip = Math.sin(ramp(f, F.bias, F.onebad) * Math.PI * 1.5) * 0 + lerp(0, 16, eio(ramp(f, F.bias, F.onebad))); // tips to BAD
  return (
    <g>
      <Sky />
      {/* balance scale: BAD outweighs GOOD */}
      <g transform={`translate(540 920)`} opacity={clamp01(pop(f, F.brain, 16))}>
        <line x1={0} y1={-120} x2={0} y2={120} stroke={INK} strokeWidth={12} strokeLinecap="round" />
        <g transform={`rotate(${tip})`}>
          <line x1={-260} y1={-120} x2={260} y2={-120} stroke={INK} strokeWidth={12} strokeLinecap="round" />
          {/* left pan BAD (heavy) */}
          <g transform="translate(-260 -120)"><line x1={0} y1={0} x2={-70} y2={120} stroke={INK} strokeWidth={6} /><line x1={0} y1={0} x2={70} y2={120} stroke={INK} strokeWidth={6} /><rect x={-95} y={118} width={190} height={74} rx={14} fill={RED} /><text y={166} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill="#fff">BAD</text></g>
          {/* right pan GOOD (light) */}
          <g transform="translate(260 -120)"><line x1={0} y1={0} x2={-70} y2={120} stroke={INK} strokeWidth={6} /><line x1={0} y1={0} x2={70} y2={120} stroke={INK} strokeWidth={6} /><rect x={-95} y={118} width={190} height={74} rx={14} fill={GRN} /><text y={166} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={38} fill="#fff">GOOD</text></g>
        </g>
      </g>
      <PenText f={f} at={F.bias} dur={20} x={540} y={640} text="NEGATIVITY BIAS" fs={58} fill={RED} stroke={INKC} sw={7} under={RED} />
      <Shadow x={540} y={1452} w={120} />
      <g transform={`translate(540 ${1450 + Math.sin(f * 0.08) * 5}) scale(0.9)`}><Person d={HOST} f={f} seed={23} talk={hostTalk(f)} wave={f > F.title + 10 && f < F.brain ? 1 : 0} mood="happy" /></g>
    </g>
  );
};
const SignFig: React.FC<{ f: number; mood?: "happy" | "neutral" | "surprised" }> = ({ f, mood = "happy" }) => (
  <g><Shadow x={340} y={1402} w={120} /><g transform={`translate(340 ${1400 + Math.sin(f * 0.08) * 5}) scale(0.88)`}><Person d={HOST} f={f} seed={23} talk={hostTalk(f)} wave={0} mood={mood} /></g></g>
);
const S1_Care: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky /><Header f={f} sAt={F.s1} kAt={F.care} n={1} text="YOU CARE" />
    <SignFig f={f} mood="neutral" />
    <ThoughtBubble x={660} y={820} w={420} text="am I a good person?" p={pop(f, F.care, 14)} />
    {f >= F.care + 20 && <Heart x={760} y={1020} s={2 + Math.sin(f * 0.1) * 0.2} o={clamp01(pop(f, F.care + 20, 12))} />}
    {f >= F.care2 && <Chip x={560} y={1200} w={560} label="WORRYING = A GOOD HEART" hue={GRN} p={pop(f, F.care2, 12)} fs={32} />}
  </g>
);
const S2_Connect: React.FC<{ f: number }> = ({ f }) => {
  const fly = clamp01((f - F.connect) / 40);
  return (
    <g>
      <Sky /><Header f={f} sAt={F.s2} kAt={F.checks} n={2} text="CONNECTION" />
      <SignFig f={f} />
      {/* a phone sending a heart to you */}
      <g transform="translate(740 980)" opacity={clamp01(pop(f, F.checks, 14))}>
        <rect x={-70} y={-120} width={140} height={240} rx={22} fill={INK} /><rect x={-58} y={-104} width={116} height={200} rx={10} fill="#eaf1ff" />
        <text y={10} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={BLU}>❤ u?</text>
      </g>
      {fly > 0 && <Heart x={lerp(740, 420, fly)} y={lerp(980, 900, fly)} s={1.4 + fly * 0.6} o={1 - ramp(f, F.connect + 40, F.connect + 60)} />}
      {f >= F.connect && <Chip x={560} y={1210} w={620} label="#1 PREDICTOR OF A HAPPY LIFE" hue={BLU} p={pop(f, F.connect, 12)} fs={30} />}
    </g>
  );
};
const S3_Joy: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky /><Header f={f} sAt={F.s3} kAt={F.smile} n={3} text="SMALL JOYS" />
    <SignFig f={f} mood="happy" />
    {/* a little flower the figure notices */}
    <g transform={`translate(760 ${1040 + Math.sin(f * 0.08) * 8})`} opacity={clamp01(pop(f, F.smile, 14))}>
      <line x1={0} y1={0} x2={0} y2={120} stroke={GRN} strokeWidth={12} strokeLinecap="round" />
      {[...Array(6)].map((_, i) => <ellipse key={i} cx={0} cy={-36} rx={20} ry={40} fill={PINK} transform={`rotate(${i * 60})`} />)}
      <circle r={22} fill={YLW} />
    </g>
    {[0, 1, 2].map((i) => <text key={i} x={560 + i * 44} y={720 - i * 20 + Math.sin(f * 0.12 + i) * 8} fontFamily={FONT} fontWeight={800} fontSize={46 - i * 8} fill={PINK} opacity={clamp01(pop(f, F.smile + 10 + i * 4, 10))}>♥</text>)}
    {f >= F.numb && <Chip x={560} y={1200} w={540} label="YOU HAVEN'T GONE NUMB" hue={GRN} p={pop(f, F.numb, 12)} fs={32} />}
  </g>
);
const S4_Hundred: React.FC<{ f: number }> = ({ f }) => {
  const n = Math.round(clamp01((f - F.hundred) / 50) * 100);
  const boxes = Math.min(10, Math.floor((f - F.survived) / 9));
  return (
    <g>
      <Sky /><Header f={f} sAt={F.s4} kAt={F.survived} n={4} text="100% RECORD" />
      <SignFig f={f} />
      {/* day boxes, all survived (checked) */}
      <g transform="translate(560 860)">
        {[...Array(10)].map((_, i) => {
          const col = i % 5, row = Math.floor(i / 5), on = i < boxes;
          return <g key={i} transform={`translate(${col * 100} ${row * 100})`}>
            <rect x={-40} y={-40} width={80} height={80} rx={14} fill={on ? GRN : "#fff"} stroke={INK} strokeWidth={5} />
            {on && <path d="M-20 0 l14 16 l26 -34" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
          </g>;
        })}
      </g>
      {f >= F.hundred && <text x={820} y={720} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={120} fill={GRN} stroke={INKC} strokeWidth={8} paintOrder="stroke" opacity={clamp01(pop(f, F.hundred, 12))}>{n}%</text>}
      {f >= F.hundred + 40 && <Chip x={560} y={1210} w={560} label="SURVIVED EVERY WORST DAY" hue={GRN} p={pop(f, F.hundred + 40, 12)} fs={30} />}
    </g>
  );
};
const S5_Trying: React.FC<{ f: number }> = ({ f }) => {
  const climb = eio(ramp(f, F.trying, F.game + 20));
  return (
    <g>
      <Sky /><Header f={f} sAt={F.s5} kAt={F.trying} n={5} text="STILL TRYING" />
      {/* stairs */}
      <g transform="translate(360 1320)">
        {[...Array(5)].map((_, i) => <rect key={i} x={i * 120} y={-i * 90} width={160} height={90 + i * 90} fill={mix("#f0dca8", "#e4cd8e", i / 5)} stroke={INK} strokeWidth={4} />)}
      </g>
      {/* figure climbing */}
      <g transform={`translate(${lerp(420, 760, climb)} ${lerp(1300, 940, climb) + Math.sin(f * 0.1) * 4}) scale(0.8)`}><Person d={HOST} f={f} seed={23} talk={hostTalk(f)} wave={0} mood="happy" /></g>
      {/* flag at top */}
      <g transform="translate(900 850)"><line x1={0} y1={0} x2={0} y2={-120} stroke={INK} strokeWidth={8} /><path d="M0 -120 L70 -104 L0 -88 Z" fill={YEL} stroke={INK} strokeWidth={3} /></g>
      {f >= F.game && <Chip x={560} y={1220} w={560} label="SHOWING UP IS THE GAME" hue={YLW} p={pop(f, F.game, 12)} fs={32} textColor={INK} />}
    </g>
  );
};
const S6_Recap: React.FC<{ f: number }> = ({ f }) => {
  const items = ["YOU CARE", "CONNECTION", "SMALL JOYS", "100% RECORD", "STILL TRYING"];
  return (
    <g>
      <Sky />
      <Shadow x={880} y={1572} w={95} />
      <g transform={`translate(880 ${1570 + Math.sin(f * 0.08) * 5}) scale(0.7)`}><Person d={HOST} f={f} seed={23} talk={hostTalk(f)} wave={0} mood="happy" /></g>
      {items.map((it, i) => {
        const p = pop(f, F.behind + i * 8, 10);
        return <g key={i} opacity={clamp01(p)} transform={`translate(230 ${540 + i * 115})`}>
          <circle cx={0} cy={-12} r={30} fill={GRN} /><path d="M-14 -12 l10 12 l20 -26" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x={60} y={2} fontFamily={FONT} fontWeight={800} fontSize={46} fill={INK}>{it}</text>
        </g>;
      })}
      {f >= F.progress && <Stamp f={f} at={F.progress} x={540} y={1210} text="YOU'RE NOT BEHIND" hue={YEL} fs={56} rot={-5} />}
    </g>
  );
};
const S7_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky />
    <Outro f={f} at={F.sub} light />
    <Shadow x={540} y={1512} w={100} />
    <g transform={`translate(540 ${1510 + Math.sin(f * 0.08) * 4}) scale(0.82)`}><Person d={HOST} f={f} seed={23} talk={hostTalk(f)} wave={1} mood="happy" /></g>
  </g>
);

export const DoingBetterFilm: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.s1, render: () => <S0_Intro f={f} />, cam: [[0, { x: 540, y: 1000, z: 1.2 }], [F.bias, { x: 540, y: 900, z: 1.12 }], [F.onebad, { x: 540, y: 940, z: 1.16 }], [F.s1, { x: 540, y: 1000, z: 1.08 }]] },
    { from: F.s1, to: F.s2, tr: "push", render: () => <S1_Care f={f} />, cam: [[F.s1, { x: 540, y: 820, z: 1.1 }], [F.care, { x: 560, y: 860, z: 1.15 }], [F.s2, { x: 540, y: 900, z: 1.06 }]] },
    { from: F.s2, to: F.s3, tr: "whip", render: () => <S2_Connect f={f} />, cam: [[F.s2, { x: 540, y: 820, z: 1.1 }], [F.connect, { x: 560, y: 900, z: 1.14 }], [F.s3, { x: 540, y: 900, z: 1.06 }]] },
    { from: F.s3, to: F.s4, tr: "wipe", render: () => <S3_Joy f={f} />, cam: [[F.s3, { x: 540, y: 860, z: 1.1 }], [F.numb, { x: 560, y: 900, z: 1.12 }], [F.s4, { x: 540, y: 900, z: 1.06 }]] },
    { from: F.s4, to: F.s5, tr: "zoom", render: () => <S4_Hundred f={f} />, cam: [[F.s4, { x: 540, y: 820, z: 1.08 }], [F.hundred, { x: 560, y: 840, z: 1.12 }], [F.s5, { x: 540, y: 900, z: 1.05 }]] },
    { from: F.s5, to: F.behind, tr: "push", render: () => <S5_Trying f={f} />, cam: [[F.s5, { x: 540, y: 1000, z: 1.08 }], [F.game, { x: 560, y: 950, z: 1.12 }], [F.behind, { x: 540, y: 1000, z: 1.05 }]] },
    { from: F.behind, to: F.sub, tr: "flash", render: () => <S6_Recap f={f} />, cam: [[F.behind, { x: 500, y: 850, z: 1.06 }], [F.sub, { x: 540, y: 950, z: 1.02 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S7_Outro f={f} />, cam: [[F.sub, { x: 540, y: 1000, z: 1.1 }], [TOTAL, { x: 540, y: 1000, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.bias, 0.08], [F.care, 0.08], [F.connect, 0.08], [F.smile, 0.08], [F.hundred, 0.1], [F.trying, 0.08], [F.progress, 0.12]];
  const SFX: Cue[] = [[F.sub + 34, "click", 0.3]];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  return (
    <AbsoluteFill style={{ background: BG0 }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={[]} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        <Cover f={f} />
      </svg>
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={INK} theme="light" hide={f < 24} />
      <AbsoluteFill style={{ background: BG0, opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="doingbetter" total={TOTAL} />
      <Sfx cues={SFX} />
    </AbsoluteFill>
  );
};
