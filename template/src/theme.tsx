import React from 'react';
import '@fontsource/barlow-semi-condensed/500.css';
import '@fontsource/barlow-semi-condensed/600.css';
import '@fontsource/barlow-semi-condensed/800.css';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';

export const FPS = 12;

// Palette from the design brief + the 06 storyboard sheet
export const C = {
  cream: '#F4EBD6',
  creamDark: '#E4D6B8',
  navy: '#202039',
  navy2: '#2B3358',
  ink: '#1B1B2A',
  dusty: '#8FA9C8',
  dustyDark: '#6E8AB0',
  dusk1: '#7E93B8',
  dusk2: '#E8C39C',
  rust: '#B5552F',
  rustDark: '#8E3F22',
  coat: '#B85E36',
  coatDark: '#94452A',
  ochre: '#C98F3A',
  amber: '#F6C56B',
  sage: '#7FA88F',
  sageDark: '#5F8A72',
  mint: '#D6F0D8',
  yellow: '#FFD93D',
  skin: '#E2B596',
  skin2: '#9C6B4E',
  hair: '#2E2420',
  brick: '#A9583B',
  brickDark: '#8A4430',
  mortar: '#C98A6E',
  stone: '#8E8FA3',
  wood: '#A0683F',
  woodDark: '#7A4A2B',
  kraft: '#C8A06A',
  leaf: '#5E8E55',
  leafDark: '#476F42',
  iron: '#2B2F48',
  jeans: '#2F3C5C',
  red: '#E51F2A',
};

export const FONT = "'Barlow Semi Condensed', sans-serif";

export const step = (f: number, n = 1) => Math.floor(f / n) * n;
export const ease = Easing.bezier(0.33, 0, 0.2, 1);
export const lerp = (f: number, a: number, b: number, from: number, to: number) =>
  interpolate(f, [a, b], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
export const pop = (f: number, start: number, len = 4) =>
  interpolate(f, [start, start + len], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.6)),
  });
// deterministic pseudo random
export const rnd = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

export const Defs: React.FC = () => (
  <svg width={0} height={0} style={{position: 'absolute'}}>
    <defs>
      <filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={1} seed={3} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale={4} xChannelSelector="R" yChannelSelector="G" result="d" />
        <feDropShadow in="d" dx={5} dy={7} stdDeviation={5} floodColor="#0b0b1a" floodOpacity={0.32} />
      </filter>
      <filter id="soft" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves={1} seed={7} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale={3} xChannelSelector="R" yChannelSelector="G" result="d" />
        <feDropShadow in="d" dx={2} dy={3} stdDeviation={2.5} floodColor="#0b0b1a" floodOpacity={0.28} />
      </filter>
      <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation={22} />
      </filter>
    </defs>
  </svg>
);

export const Grain: React.FC = () => {
  const f = useCurrentFrame();
  // boil the paper grain every other frame like stop-motion
  const o = (step(f, 2) / 2) % 3;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <Img src={staticFile('grain.png')} style={{position: 'absolute', width: '100%', height: '100%', transform: `translate(${o * 3}px,${o * 2}px) scale(1.01)`}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 58%, rgba(20,14,30,0.38) 100%)'}} />
    </AbsoluteFill>
  );
};

// Cream paper card used for labels, captions, evidence
export const paperBg = `url(${staticFile('paper.png')})`;

export const Card: React.FC<{
  x: number; y: number; w?: number; rot?: number; size?: number; children: React.ReactNode;
  appear?: number; border?: string; bg?: string; color?: string; weight?: number; tape?: boolean; pin?: boolean; dim?: boolean; style?: React.CSSProperties;
}> = ({x, y, w, rot = 0, size = 44, children, appear = 0, border = C.ochre, bg, color = C.navy, weight = 800, tape, pin, dim, style}) => {
  const f = useCurrentFrame();
  const p = pop(f, appear, 4);
  const wob = Math.sin(step(f, 3) / 3 + x) * 0.6;
  return (
    <div
      style={{
        position: 'absolute', left: x, top: y, width: w,
        transform: `translate(-50%,-50%) translateY(${(1 - p) * -40}px) rotate(${rot + wob}deg) scale(${0.6 + 0.4 * p})`,
        opacity: p * (dim ? 0.45 : 1),
        backgroundImage: bg ? undefined : paperBg, backgroundColor: bg ?? C.cream,
        border: `4px solid ${border}`, padding: '14px 26px', boxShadow: '6px 9px 0 rgba(15,12,30,0.28)',
        fontFamily: FONT, fontWeight: weight, fontSize: size, color, textAlign: 'center', lineHeight: 1.08,
        letterSpacing: weight >= 800 ? 1.2 : 0.3, textTransform: weight >= 800 ? 'uppercase' : 'none',
        ...style,
      }}
    >
      {tape ? <div style={{position: 'absolute', top: -16, left: '50%', width: 90, height: 26, marginLeft: -45, background: 'rgba(240,225,180,0.8)', transform: 'rotate(-4deg)'}} /> : null}
      {pin ? <div style={{position: 'absolute', top: -10, left: '50%', width: 20, height: 20, marginLeft: -10, borderRadius: 10, background: C.rust, boxShadow: '2px 3px 0 rgba(0,0,0,0.3)'}} /> : null}
      {children}
    </div>
  );
};

export const Caption: React.FC<{text: string; dur: number}> = ({text, dur}) => {
  const f = useCurrentFrame();
  const start = 4;
  const end = Math.max(start + 14, dur - 3);
  const y = lerp(f, start, start + 4, 50, 0);
  const op = Math.min(lerp(f, start, start + 3, 0, 1), lerp(f, end - 3, end, 1, 0));
  return (
    <div style={{position: 'absolute', left: '50%', bottom: 92, transform: `translate(-50%, ${y}px) rotate(-0.8deg)`, opacity: op,
      backgroundImage: paperBg, backgroundColor: C.cream, border: `4px solid ${C.ochre}`, padding: '12px 38px', fontFamily: FONT,
      fontWeight: 600, fontSize: 54, color: C.navy, boxShadow: '6px 8px 0 rgba(10,10,30,0.3)', whiteSpace: 'nowrap'}}>
      {text}
    </div>
  );
};

export const Badge: React.FC<{text: string; x?: number; y?: number; appear?: number; size?: number}> = ({text, x = 70, y = 52, appear = 0, size = 28}) => {
  const f = useCurrentFrame();
  const dx = lerp(f, appear, appear + 5, -600, 0);
  return (
    <div style={{position: 'absolute', top: y, left: x, transform: `translateX(${dx}px) rotate(-1.5deg)`, background: C.rust, color: C.cream,
      fontFamily: FONT, fontWeight: 800, fontSize: size, letterSpacing: 3, padding: '10px 24px', outline: `2px dashed ${C.cream}`, outlineOffset: -8,
      boxShadow: '4px 6px 0 rgba(10,10,30,0.35)', textTransform: 'uppercase', whiteSpace: 'nowrap'}}>
      {text}
    </div>
  );
};
