import React from "react";
import { ramp, eout, clamp01, pop, lerp, mix, VW, VH } from "./kit";
import { FONT, YEL, INKC } from "./factkit";

// shared light-style palette for slot-2 (psychology) episodes
export const LBG0 = "#fff6e2", LBG1 = "#ffe6b0", LINK = "#23252e", LGRN = "#2fae5f", LRED = "#ef5a4f", LBLU = "#3a7afe", LPINK = "#ff5a7a", LYLW = "#ffcf3a", LMUT = "#8a8674";

export const Sky: React.FC = () => (
  <g>
    <defs><radialGradient id="lsky" cx="50%" cy="32%" r="92%"><stop offset="0" stopColor={LBG0} /><stop offset="1" stopColor={LBG1} /></radialGradient></defs>
    <rect width={VW} height={VH} fill="url(#lsky)" />
  </g>
);
export const Shadow: React.FC<{ x: number; y: number; w: number; o?: number }> = ({ x, y, w, o = 0.14 }) => (
  <ellipse cx={x} cy={y} rx={w} ry={w * 0.22} fill="#000" opacity={o} />
);
/** handwriting reveal with a moving pen nib, optional underline */
export const PenText: React.FC<{ f: number; at: number; dur?: number; x: number; y: number; text: string; fs: number; fill?: string; stroke?: string; sw?: number; anchor?: "start" | "middle" | "end"; under?: string }> = ({ f, at, dur = 16, x, y, text, fs, fill = LINK, stroke, sw = 0, anchor = "middle", under }) => {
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
/** number badge (top-left) + pen keyword; keyword auto-shrinks for long words */
export const Header: React.FC<{ f: number; sAt: number; kAt: number; n: number; text: string; hue?: string }> = ({ f, sAt, kAt, n, text, hue = YEL }) => {
  const pn = clamp01(pop(f, sAt, 12));
  return (
    <g>
      <g opacity={pn} transform={`translate(150 470) scale(${pn})`}>
        <circle r={70} fill={LINK} /><circle r={70} fill="none" stroke={YEL} strokeWidth={8} />
        <text y={28} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={84} fill={YEL}>{n}</text>
      </g>
      <PenText f={f} at={kAt} dur={16} x={640} y={500} text={text} fs={text.length > 9 ? 64 : 80} fill={hue} stroke={INKC} sw={9} under={hue} />
    </g>
  );
};
/** big cover keyword writes on, then shrinks to a persistent top title */
export const Cover: React.FC<{ f: number; word: string; sub?: string }> = ({ f, word, sub }) => (
  <g>
    {f < 100 && <g opacity={1 - ramp(f, 76, 96)}>
      <PenText f={f} at={6} dur={30} x={VW / 2} y={VH * 0.41} text={word} fs={word.length > 7 ? 150 : 196} fill={YEL} stroke={INKC} sw={15} />
      {sub && <PenText f={f} at={32} dur={24} x={VW / 2} y={VH * 0.41 + 110} text={sub} fs={46} fill={LINK} />}
    </g>}
    <PenText f={f} at={96} dur={20} x={VW / 2} y={300} text={word} fs={64} fill={YEL} stroke={INKC} sw={9} />
  </g>
);
export const Heart: React.FC<{ x: number; y: number; s: number; c?: string; o?: number }> = ({ x, y, s, c = LPINK, o = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 14 C -18 -4 -34 -8 -34 -24 C -34 -36 -20 -40 -10 -32 C -4 -27 0 -20 0 -20 C 0 -20 4 -27 10 -32 C 20 -40 34 -36 34 -24 C 34 -8 18 -4 0 14 Z" fill={c} opacity={o} />
);
/** vertical battery that drains with `level` in [0..1] */
export const Battery: React.FC<{ x: number; y: number; s?: number; level: number }> = ({ x, y, s = 1, level }) => {
  const col = level > 0.5 ? LGRN : level > 0.22 ? LYLW : LRED;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-20} y={-140} width={40} height={16} rx={6} fill={LINK} />
      <rect x={-70} y={-120} width={140} height={300} rx={22} fill="#fff" stroke={LINK} strokeWidth={9} />
      <rect x={-56} y={166 - 272 * clamp01(level)} width={112} height={272 * clamp01(level)} rx={12} fill={col} />
    </g>
  );
};
