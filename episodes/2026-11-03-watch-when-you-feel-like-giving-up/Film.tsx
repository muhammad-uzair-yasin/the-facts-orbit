import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, Vignette, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Cover, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, transitionCues, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";

// cue frames (gen_words, TOTAL 1439)
const F = {
  hook: 17, sci: 98, closer: 182, harder: 237, card: 284, effect: 456, problem: 524,
  exhausted: 564, closest: 630, cant: 719, invisible: 771, seed: 847, breaks: 912,
  walk: 970, ask: 1022, hopeless: 1064, almost: 1123, rest: 1192, quit: 1235, sub: 1301,
};
const BG0 = "#fff6e2", BG1 = "#ffe6b0", WARM0 = "#ffd27a", WARM1 = "#ffb14d", GRN = "#2fae5f", RED = "#ef5a4f", CYAN = "#3aa0d8", DIRT = "#ecd7a0", DIRT2 = "#d9bf84", INK = "#23252e", MUT = "#8a8674";
const HERO = { ...CAST[43], skin: "#f8dcc0" }; // Marathoner, light skin
const heroTalk = (f: number) => talkFor(f, "host", SPK, ENV);

/** handwriting reveal: text wipes on left→right with a pen nib drawing it, optional underline */
const PenText: React.FC<{ f: number; at: number; dur?: number; x: number; y: number; text: string; fs: number; fill?: string; stroke?: string; sw?: number; anchor?: "start" | "middle" | "end"; under?: string; wob?: number }> = ({ f, at, dur = 16, x, y, text, fs, fill = INK, stroke, sw = 0, anchor = "middle", under, wob = 0 }) => {
  if (f < at) return null;
  const w = text.length * fs * 0.62;
  const left = anchor === "middle" ? x - w / 2 : anchor === "end" ? x - w : x;
  const p = eout(clamp01((f - at) / dur));
  const id = `pen_${Math.round(x)}_${Math.round(y)}_${at}`;
  const nibX = left + (w + 14) * p, writing = p < 1;
  const yy = y + Math.sin(f * 0.12) * wob;
  return (
    <g>
      <defs><clipPath id={id}><rect x={left - 8} y={yy - fs} width={Math.max(0.001, (w + 16) * p)} height={fs * 1.7} /></clipPath></defs>
      <text x={x} y={yy} textAnchor={anchor} fontFamily={FONT} fontWeight={800} fontSize={fs} fill={fill} stroke={stroke} strokeWidth={sw} paintOrder="stroke" strokeLinejoin="round" clipPath={`url(#${id})`}>{text}</text>
      {under && <line x1={left} y1={yy + fs * 0.26} x2={left + w * p} y2={yy + fs * 0.26} stroke={under} strokeWidth={Math.max(3, fs * 0.07)} strokeLinecap="round" />}
      {writing && (
        <g transform={`translate(${nibX} ${yy - fs * 0.34}) rotate(32)`}>
          <rect x={-6} y={-78} width={18} height={70} rx={4} fill="#2b2b33" />
          <rect x={-6} y={-94} width={18} height={18} rx={2} fill="#f3c42e" />
          <path d="M-6 -8 L12 -8 L3 16 Z" fill="#2b2b33" /><circle cx={3} cy={11} r={3.2} fill="#111" />
        </g>
      )}
    </g>
  );
};

// ---------- set-pieces (clean light background, no particle effects) ----------
/** plain warm light background — no stars/particles */
const Sky: React.FC<{ f?: number }> = () => (
  <g>
    <defs>
      <radialGradient id="sky" cx="50%" cy="32%" r="92%">
        <stop offset="0" stopColor={BG0} /><stop offset="1" stopColor={BG1} />
      </radialGradient>
    </defs>
    <rect width={VW} height={VH} fill="url(#sky)" />
  </g>
);
/** soft grounding shadow */
const Shadow: React.FC<{ x: number; y: number; w: number; o?: number }> = ({ x, y, w, o = 0.14 }) => (
  <ellipse cx={x} cy={y} rx={w} ry={w * 0.22} fill="#000" opacity={o} />
);
/** clean thin stick-figure runner, light/high-contrast, simple scissor gait (run = speed) */
const Runner: React.FC<{ f: number; x: number; y: number; s: number; run?: number; color?: string }> = ({ f, x, y, s, run = 1, color = INK }) => {
  const DEG = Math.PI / 180;
  const ph = f * 0.5 * Math.max(0.4, run);
  const sw = Math.sin(ph);
  const bob = Math.abs(sw) * 12 * Math.min(1, run);
  // 2-segment leg: thigh swings, knee bends more when it swings forward (knee-up)
  const leg = (dir: number) => {
    const thigh = 34 * sw * dir;
    const bend = 18 + Math.max(0, sw * dir) * 46;
    const kx = Math.sin(thigh * DEG) * 70, ky = Math.cos(thigh * DEG) * 70;
    const fa = thigh - bend;
    return `M0 0 L${kx} ${ky} L${kx + Math.sin(fa * DEG) * 72} ${ky + Math.cos(fa * DEG) * 72}`;
  };
  const arm = (dir: number) => {
    const up = -36 * sw * dir;            // shoulder swing
    const ex = Math.sin(up * DEG) * 50, ey = Math.cos(up * DEG) * 50;
    const fa = up + 75;                   // bent elbow
    return `M0 0 L${ex} ${ey} L${ex + Math.sin(fa * DEG) * 44} ${ey - Math.cos(fa * DEG) * 20}`;
  };
  return (
    <g transform={`translate(${x} ${y - bob}) scale(${s})`}>
      <g transform="rotate(-14)" stroke={color} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <g transform="translate(0 6)"><path d={leg(-1)} opacity={0.7} /><path d={leg(1)} /></g>
        <line x1={0} y1={-132} x2={0} y2={8} />
        <g transform="translate(0 -120)"><path d={arm(-1)} opacity={0.7} /><path d={arm(1)} /></g>
      </g>
      <circle cx={22} cy={-158} r={30} fill={color} />
    </g>
  );
};
/** exhausted figure bent over, hands on knees, panting */
const Slumped: React.FC<{ f: number; x: number; y: number; s: number; color?: string }> = ({ f, x, y, s, color = INK }) => {
  const pant = Math.sin(f * 0.16) * 4;      // heaving breaths
  const sh = { x: -108, y: -148 + pant };    // shoulder, bent forward over knees
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g stroke={color} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M0 0 L-34 90 L-40 176" />
        <path d="M0 0 L40 92 L46 176" />
        <path d={`M0 0 Q ${-66} ${-118 + pant} ${sh.x} ${sh.y}`} />
        <path d={`M${sh.x} ${sh.y} L${-30} ${86}`} />
        <path d={`M${sh.x} ${sh.y} L${44} ${90}`} />
      </g>
      <circle cx={sh.x - 4} cy={sh.y + 36} r={28} fill={color} />
      <path d={`M${sh.x - 40} ${sh.y + 18 + (f * 2.2 % 44)} q -6 8 0 13 q 6 -5 0 -13`} fill="#7fd4ff" opacity={0.85} />
    </g>
  );
};
/** simple flat ground band (no scrolling dashes / particles) */
const Track: React.FC<{ f?: number; y: number; speed?: number; warm?: number }> = ({ y }) => (
  <g>
    <rect x={0} y={y} width={VW} height={VH - y} fill="#f2dda0" />
    <rect x={0} y={y} width={VW} height={8} fill="#e4cd8e" />
  </g>
);
/** background effects removed per direction — keep as no-ops so call sites compile */
const Speed: React.FC<{ f?: number; n?: number; o?: number }> = () => null;
/** coffee loyalty punch card — stamps appear faster near the end (goal-gradient) */
const PunchCard: React.FC<{ f: number; at: number }> = ({ f, at }) => {
  const stampAt = [0, 26, 50, 72, 92, 108, 122, 133, 141, 146]; // accelerating gaps
  const wob = Math.sin(f * 0.04) * 2;
  return (
    <g transform={`translate(${VW / 2} 820) rotate(${wob})`}>
      <rect x={-360} y={-150} width={720} height={300} rx={28} fill="#fff8e8" stroke={INK} strokeWidth={7} />
      <text x={0} y={-90} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={INK}>FREE COFFEE CARD</text>
      {stampAt.map((t, i) => {
        const col = i % 5, row = Math.floor(i / 5);
        const cx = -280 + col * 140, cy = -10 + row * 90;
        const p = pop(f, at + t, 9);
        const done = f >= at + t;
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r={42} fill="none" stroke={INK} strokeWidth={4} opacity={0.35} />
            {done && <g transform={`translate(${cx} ${cy}) scale(${clamp01(p)}) rotate(${-12 + (i % 3) * 8})`}>
              <circle r={40} fill={i === 9 ? GRN : "#6b4a2e"} />
              <text y={12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={i === 9 ? 30 : 34} fill="#fff">{i === 9 ? "FREE" : "☕"}</text>
            </g>}
          </g>
        );
      })}
    </g>
  );
};
/** drifting fog band */
const Fog: React.FC<{ f?: number; y?: number; o?: number }> = () => null;
/** growing seed → sprout → plant; grow in [0..1] */
const Plant: React.FC<{ f: number; x: number; y: number; grow: number }> = ({ f, x, y, grow }) => {
  const stem = clamp01(grow) * 420;
  const sway = Math.sin(f * 0.06) * 6;
  const leaf = clamp01((grow - 0.4) / 0.6);
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* roots (grow downward, underground) */}
      <g stroke="#caa06a" strokeWidth={5} fill="none" opacity={0.9}>
        <path d={`M0 0 q ${-20 * clamp01(grow)} ${60 * clamp01(grow)} ${-50 * clamp01(grow)} ${120 * clamp01(grow)}`} />
        <path d={`M0 0 q ${20 * clamp01(grow)} ${50 * clamp01(grow)} ${55 * clamp01(grow)} ${110 * clamp01(grow)}`} />
        <path d={`M0 0 L0 ${90 * clamp01(grow)}`} />
      </g>
      {/* stem up */}
      <g transform={`rotate(${sway})`}>
        <path d={`M0 0 Q ${sway} ${-stem * 0.5} 0 ${-stem}`} stroke={GRN} strokeWidth={16} fill="none" strokeLinecap="round" />
        {leaf > 0 && <>
          <g transform={`translate(0 ${-stem * 0.6}) scale(${leaf})`}><path d="M0 0 Q -70 -30 -110 20 Q -60 30 0 0" fill={GRN} /></g>
          <g transform={`translate(0 ${-stem * 0.85}) scale(${leaf})`}><path d="M0 0 Q 70 -30 110 20 Q 60 30 0 0" fill="#2aa85a" /></g>
          <circle cx={0} cy={-stem} r={18 * leaf} fill="#7be39a" />
        </>}
      </g>
    </g>
  );
};
/** rain cloud with falling drops */
const RainCloud: React.FC<{ f: number; x: number; y: number; rain: number }> = ({ f, x, y, rain }) => (
  <g transform={`translate(${x} ${y})`}>
    <g fill="#8893ad">
      <circle cx={-80} cy={0} r={70} /><circle cx={0} cy={-26} r={90} /><circle cx={90} cy={0} r={72} /><rect x={-150} y={-10} width={300} height={70} rx={34} />
    </g>
    {rain > 0 && [...Array(16)].map((_, i) => {
      const rx = -140 + (i * 18) % 300;
      const ry = 60 + ((f * 14 + i * 40) % 260) * rain;
      return <line key={i} x1={rx} y1={ry} x2={rx - 6} y2={ry + 26} stroke={CYAN} strokeWidth={4} opacity={0.7 * rain} strokeLinecap="round" />;
    })}
  </g>
);
/** rising sun with rotating rays */
const Sun: React.FC<{ f: number; x: number; y: number; s: number }> = ({ f, x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`rotate(${f * 0.4})`}>
      {[...Array(12)].map((_, i) => <rect key={i} x={-7} y={-230} width={14} height={80} rx={7} fill={WARM0} opacity={0.8} transform={`rotate(${i * 30})`} />)}
    </g>
    <circle r={120} fill={WARM0} /><circle r={120} fill="none" stroke="#fff3cf" strokeWidth={6} />
  </g>
);

// ---------- shots ----------
const S0_Intro: React.FC<{ f: number }> = ({ f }) => {
  const lift = eio(ramp(f, F.sci, F.sci + 50)); // head lifts / hope
  return (
    <g>
      <Sky f={f} />
      <Track f={f} y={1500} speed={0} />
      {/* lone hero standing upright, gentle idle bob */}
      <g transform={`translate(540 ${1500 + Math.sin(f * 0.08) * 5})`}>
        <Person d={HERO} f={f} seed={43} talk={heroTalk(f)} wave={0} mood={lift > 0.5 ? "happy" : "neutral"} />
      </g>
    </g>
  );
};
const S1_Run: React.FC<{ f: number }> = ({ f }) => {
  const push = eio(ramp(f, F.closer, F.harder + 30));
  return (
    <g>
      <Sky f={f} />
      <Speed f={f} o={0.4 + push * 0.6} />
      <Track f={f} y={1260} speed={10 + push * 26} />
      <Shadow x={lerp(420, 620, push)} y={1300} w={82} />
      <Runner f={f} x={lerp(420, 620, push)} y={1230} s={1.15} run={0.7 + push * 1.3} />
      {/* distant finish flag approaching */}
      <g transform={`translate(${lerp(1300, 920, push)} 1160) scale(${0.6 + push * 0.3})`}>
        <line x1={0} y1={0} x2={0} y2={-180} stroke="#fff" strokeWidth={8} />
        <path d="M0 -180 L90 -160 L0 -140 Z" fill={RED} />
      </g>
      {/* speed meter rising */}
      <g transform="translate(910 980)" opacity={clamp01(pop(f, F.closer, 14))}>
        <rect x={-28} y={-200} width={56} height={200} rx={14} fill="#efe3c0" stroke={INK} strokeWidth={4} />
        <rect x={-28} y={lerp(0, -194, push)} width={56} height={194 * push} rx={14} fill={YEL} />
        <text x={0} y={46} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={INK}>EFFORT</text>
      </g>
      <PenText f={f} at={F.harder} dur={16} x={540} y={780} text="CLOSER = HARDER" fs={52} fill={YEL} stroke={INKC} sw={7} under={YEL} anchor="middle" />
    </g>
  );
};
const S2_Card: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky f={f} />
    <PunchCard f={f} at={F.card + 20} />
    {/* steaming coffee cup */}
    <g transform="translate(250 1180)">
      <path d="M-50 0 h100 v70 a50 50 0 0 1 -100 0 Z" fill="#fff" stroke={INK} strokeWidth={6} />
      <path d="M50 10 q40 0 40 30 t-40 30" fill="none" stroke={INK} strokeWidth={6} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${-20 + i * 20} -10 q 10 -20 0 -40`} stroke="#cfd8ea" strokeWidth={5} fill="none" opacity={0.6 + 0.4 * Math.sin(f * 0.1 + i)} transform={`translate(0 ${-(f * 0.6 + i * 14) % 30})`} />)}
    </g>
    <PenText f={f} at={F.effect} dur={22} x={540} y={1200} text="GOAL-GRADIENT EFFECT" fs={52} fill={GRN} stroke={INKC} sw={7} under={GRN} />
  </g>
);
const S3_Finish: React.FC<{ f: number }> = ({ f }) => {
  const reveal = eio(ramp(f, F.closest, F.cant)); // camera pulls back, fog thins
  return (
    <g>
      <Sky f={f} />
      <Track f={f} y={1300} speed={0} />
      {/* finish banner just ahead, waving */}
      <g transform="translate(540 980)" opacity={0.5 + reveal * 0.5}>
        <line x1={-260} y1={0} x2={-260} y2={360} stroke="#888" strokeWidth={12} />
        <line x1={260} y1={0} x2={260} y2={360} stroke="#888" strokeWidth={12} />
        <path d={`M-270 0 Q0 ${30 + Math.sin(f * 0.1) * 20} 270 0 L270 90 Q0 ${120 + Math.sin(f * 0.1) * 20} -270 90 Z`} fill={RED} />
        <text x={0} y={64} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={48} fill="#fff">FINISH</text>
      </g>
      {/* collapsed runner, breathing */}
      <Shadow x={540} y={1440} w={120} />
      <Slumped f={f} x={540} y={1250} s={1.05} />
      <Fog f={f} y={1040} o={1 - reveal * 0.8} />
      <PenText f={f} at={F.cant + 6} dur={18} x={560} y={640} text="FINISH IS RIGHT THERE" fs={50} fill={GRN} stroke={INKC} sw={7} under={GRN} />
    </g>
  );
};
const S4_Seed: React.FC<{ f: number }> = ({ f }) => {
  const grow = eio(ramp(f, F.seed, F.walk - 10));
  const burst = f >= F.breaks;
  return (
    <g>
      <Sky f={f} />
      {/* soil cross-section */}
      <rect x={0} y={1020} width={VW} height={VH - 1020} fill={DIRT} />
      <rect x={0} y={1020} width={VW} height={26} fill={DIRT2} />
      <Plant f={f} x={540} y={1046} grow={grow} />
      {burst && [...Array(10)].map((_, i) => {
        const a = (i / 10) * Math.PI * 2, d = Math.min(80, (f - F.breaks) * 3);
        return <circle key={i} cx={540 + Math.cos(a) * d} cy={1046 + Math.sin(a) * d * 0.5} r={6} fill={DIRT2} opacity={1 - ramp(f, F.breaks, F.breaks + 40)} />;
      })}
      {f < F.breaks && <g opacity={1 - ramp(f, F.breaks - 10, F.breaks)}><PenText f={f} at={F.invisible} dur={22} x={540} y={760} text="GROWTH IS INVISIBLE FIRST" fs={44} fill={INK} /></g>}
      {burst && <PenText f={f} at={F.breaks + 2} dur={18} x={540} y={700} text="THEN IT BREAKS THROUGH" fs={48} fill={GRN} stroke={INKC} sw={7} under={GRN} />}
    </g>
  );
};
const S5_Fork: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky f={f} />
    <Track f={f} y={1360} speed={0} />
    {/* hero looking up at two signs */}
    <g transform={`translate(380 ${1360 + Math.sin(f * 0.08) * 4}) scale(0.95)`}><Person d={HERO} f={f} seed={43} talk={heroTalk(f)} wave={0} mood="neutral" /></g>
    {/* signpost */}
    <g transform="translate(720 980)">
      <line x1={0} y1={-40} x2={0} y2={380} stroke="#6b4a2e" strokeWidth={16} />
      <g transform={`translate(0 ${-20}) rotate(${Math.sin(f * 0.05) * 2})`} opacity={clamp01(pop(f, F.hopeless, 12))}>
        <rect x={-40} y={-60} width={330} height={84} rx={10} fill={RED} /><PenText f={f} at={F.hopeless} dur={14} x={125} y={-6} text="HOPELESS?" fs={38} fill="#fff" />
      </g>
      <g transform={`translate(0 ${120}) rotate(${Math.sin(f * 0.05 + 1) * 2})`} opacity={clamp01(pop(f, F.almost, 12))}>
        <rect x={-300} y={-60} width={360} height={84} rx={10} fill={GRN} /><PenText f={f} at={F.almost} dur={14} x={-120} y={-6} text="ALMOST THERE?" fs={36} fill="#fff" />
      </g>
    </g>
  </g>
);
const S6_Dawn: React.FC<{ f: number }> = ({ f }) => {
  const clear = eio(ramp(f, F.rest, F.quit + 30)); // storm leaves, sun rises
  return (
    <g>
      <Sky f={f} />
      <Track f={f} y={1440} speed={0} />
      <Sun f={f} x={540} y={lerp(1500, 720, clear)} s={lerp(0.4, 1.0, clear)} />
      <g transform={`translate(${lerp(540, 1500, clear)} ${lerp(520, 360, clear)})`} opacity={1 - clear}>
        <RainCloud f={f} x={0} y={0} rain={1 - clear} />
      </g>
      {/* hero standing, hopeful */}
      <g transform={`translate(540 ${1440 + Math.sin(f * 0.08) * 4}) scale(0.95)`}><Person d={HERO} f={f} seed={43} talk={heroTalk(f)} wave={clear > 0.6 ? 1 : 0} mood="happy" /></g>
      <PenText f={f} at={F.quit + 2} dur={24} x={540} y={980} text="DON'T QUIT ON A BAD DAY" fs={54} fill={INK} under={WARM1} />
    </g>
  );
};
const S7_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky f={f} />
    <Track f={f} y={1440} speed={14} />
    <Sun f={f} x={860} y={420} s={0.7} />
    <Outro f={f} at={F.sub} light />
    <g transform={`translate(300 1440) scale(0.9)`}><Person d={HERO} f={f} seed={43} talk={heroTalk(f)} wave={1} mood="happy" /></g>
  </g>
);

export const GiveUpFilm: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.closer, render: () => <S0_Intro f={f} />, cam: [[0, { x: 540, y: 1150, z: 1.34 }], [F.hook + 50, { x: 540, y: 1180, z: 1.22 }], [F.sci, { x: 560, y: 1120, z: 1.12 }], [F.closer, { x: 540, y: 1080, z: 1.2 }]] },
    { from: F.closer, to: F.card, tr: "whip", render: () => <S1_Run f={f} />, cam: [[F.closer, { x: 520, y: 1120, z: 1.1 }], [F.harder, { x: 560, y: 1050, z: 1.15 }], [F.card, { x: 560, y: 1000, z: 1.08 }]] },
    { from: F.card, to: F.problem, tr: "zoom", render: () => <S2_Card f={f} />, cam: [[F.card, { x: 540, y: 820, z: 1.3 }], [F.effect, { x: 540, y: 880, z: 1.14 }], [F.problem, { x: 540, y: 900, z: 1.2 }]] },
    { from: F.problem, to: F.invisible, tr: "iris", render: () => <S3_Finish f={f} />, cam: [[F.problem, { x: 540, y: 1230, z: 1.34 }], [F.closest, { x: 540, y: 1120, z: 1.18 }], [F.cant, { x: 540, y: 980, z: 1.0 }], [F.invisible, { x: 540, y: 1000, z: 1.08 }]] },
    { from: F.invisible, to: F.walk, tr: "wipe", render: () => <S4_Seed f={f} />, cam: [[F.invisible, { x: 540, y: 1040, z: 1.3 }], [F.seed, { x: 540, y: 1020, z: 1.22 }], [F.breaks, { x: 540, y: 860, z: 1.14 }], [F.walk, { x: 540, y: 760, z: 1.18 }]] },
    { from: F.walk, to: F.rest, tr: "push", render: () => <S5_Fork f={f} />, cam: [[F.walk, { x: 540, y: 1050, z: 1.14 }], [F.hopeless, { x: 700, y: 980, z: 1.2 }], [F.almost, { x: 700, y: 1080, z: 1.22 }], [F.rest, { x: 560, y: 1050, z: 1.12 }]] },
    { from: F.rest, to: F.sub, tr: "flash", render: () => <S6_Dawn f={f} />, cam: [[F.rest, { x: 540, y: 980, z: 1.2 }], [F.quit, { x: 540, y: 920, z: 1.12 }], [F.sub, { x: 540, y: 1000, z: 1.06 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S7_Outro f={f} />, cam: [[F.sub, { x: 500, y: 1000, z: 1.14 }], [TOTAL, { x: 560, y: 980, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.harder, 0.1], [F.effect, 0.12], [F.closest, 0.08], [F.breaks, 0.14], [F.almost, 0.08], [F.quit, 0.12]];
  const SHAKE: [number, number][] = [[F.breaks, 12], [F.quit, 8]];
  const SFX: Cue[] = [
    [F.sub + 34, "click", 0.3], // minimal: only a soft subscribe click (no background SFX)
  ];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  const warm = f >= F.rest;
  return (
    <AbsoluteFill style={{ background: BG0 }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={SHAKE} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        {/* cover keyword writes on, then hands off to the persistent title */}
        {f < 96 && (
          <g opacity={1 - ramp(f, 72, 92)}>
            
            <PenText f={f} at={6} dur={30} x={VW / 2} y={VH * 0.42} text="DON'T QUIT" fs={176} fill={YEL} stroke={INKC} sw={14} />
          </g>
        )}
        <PenText f={f} at={92} dur={22} x={VW / 2} y={300} text="DON'T QUIT" fs={66} fill={YEL} stroke={INKC} sw={9} />
      </svg>
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={INK} theme="light" hide={f < 24} />
      <AbsoluteFill style={{ background: BG0, opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="giveup" total={TOTAL} />
      <Sfx cues={SFX} />
    </AbsoluteFill>
  );
};
