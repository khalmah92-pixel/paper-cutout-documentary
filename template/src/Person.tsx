import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT, step} from './theme';

export type Pose = 'stand' | 'think' | 'hold' | 'point' | 'wave' | 'cross' | 'open' | 'walk';
type ArmAngles = [number, number, number, number]; // a upper, a fore, b upper, b fore
const POSES: Record<Pose, ArmAngles> = {
  stand: [10, -4, -10, 4],
  think: [8, 0, 22, 162],
  hold: [0, -80, 0, 80],
  point: [10, -4, -95, -5],
  wave: [10, -4, -150, 20],
  cross: [-32, -100, 32, 100],
  open: [10, -4, -42, -38],
  walk: [10, 0, -10, 0],
};

const Arm: React.FC<{x: number; up: number; fore: number; coat: string; coatDark: string; skin: string}> = ({x, up, fore, coat, coatDark, skin}) => (
  <g transform={`translate(${x},-455) rotate(${up})`}>
    <rect x={-20} y={-6} width={40} height={136} rx={18} fill={coat} />
    <g transform={`translate(0,124) rotate(${fore})`}>
      <rect x={-18} y={-8} width={36} height={118} rx={16} fill={coatDark} />
      <rect x={-19} y={96} width={38} height={14} rx={6} fill={coat} />
      <circle cx={0} cy={126} r={20} fill={skin} />
    </g>
  </g>
);

export const Person: React.FC<{
  x: number; y: number; s?: number; pose?: Pose; flip?: boolean; prop?: 'paper' | 'phone' | 'clipboard' | 'map' | 'none'; propText?: string;
  coat?: string; coatDark?: string; skin?: string; hair?: 'bob' | 'short'; mood?: 'calm' | 'worried' | 'soft'; look?: number; seed?: number; walkX?: number;
}> = ({x, y, s = 1, pose = 'stand', flip, prop = 'none', propText, coat = C.coat, coatDark = C.coatDark, skin = C.skin, hair = 'bob', mood = 'calm', look = 0, seed = 0}) => {
  const f = useCurrentFrame();
  const sf = step(f, 1) + seed * 7;
  const [au, af, bu, bf] = POSES[pose];
  const sway = Math.sin(sf / 9) * 1.6;
  const breathe = Math.sin(sf / 7) * 2.2;
  const blink = sf % 41 === 0 || sf % 41 === 1;
  const tilt = look + Math.sin(sf / 13) * 1.8;
  const walking = pose === 'walk';
  const leg = walking ? Math.sin(sf * 0.9) * 18 : 0;
  const bob = walking ? Math.abs(Math.sin(sf * 0.9)) * -8 : 0;
  const armSwing = walking ? Math.sin(sf * 0.9) * 16 : 0;
  const browY = mood === 'worried' ? 4 : 0;
  return (
    <g transform={`translate(${x},${y + bob}) scale(${flip ? -s : s},${s})`} filter="url(#rough)">
      {/* legs */}
      <g transform={`rotate(${leg},-22,-235)`}>
        <rect x={-46} y={-240} width={40} height={232} rx={8} fill={C.jeans} />
        <ellipse cx={-30} cy={-6} rx={30} ry={13} fill={C.ink} />
      </g>
      <g transform={`rotate(${-leg},22,-235)`}>
        <rect x={6} y={-240} width={40} height={232} rx={8} fill={C.jeans} />
        <ellipse cx={30} cy={-6} rx={30} ry={13} fill={C.ink} />
      </g>
      <g transform={`translate(0,${breathe * 0.4}) rotate(${sway},0,-240)`}>
        {/* back arm when crossing goes behind */}
        {/* sweater + coat */}
        <path d="M-40,-472 L40,-472 L44,-250 L-44,-250Z" fill={C.cream} />
        <path d="M-24,-472 Q0,-440 24,-472" stroke={C.creamDark} strokeWidth={6} fill="none" />
        <path d="M-86,-468 Q-60,-482 -28,-478 L-14,-380 L-30,-200 L-112,-205 Q-108,-330 -86,-468Z" fill={coat} />
        <path d="M86,-468 Q60,-482 28,-478 L14,-380 L30,-200 L112,-205 Q108,-330 86,-468Z" fill={coat} />
        <path d="M-28,-478 L-14,-380 L-46,-420Z" fill={coatDark} />
        <path d="M28,-478 L14,-380 L46,-420Z" fill={coatDark} />
        <circle cx={-22} cy={-330} r={5} fill={coatDark} />
        <circle cx={-24} cy={-280} r={5} fill={coatDark} />
        {/* arms */}
        <Arm x={-82} up={au - armSwing} fore={af} coat={coat} coatDark={coatDark} skin={skin} />
        <Arm x={82} up={bu + armSwing} fore={bf} coat={coat} coatDark={coatDark} skin={skin} />
        {/* held prop */}
        {prop === 'paper' || prop === 'map' ? (
          <g transform="translate(0,-330) rotate(-4)">
            <rect x={-95} y={-72} width={190} height={130} fill={C.cream} />
            <path d="M-32,-72 L-32,58 M32,-72 L32,58" stroke={C.creamDark} strokeWidth={3} />
            {prop === 'map' ? (
              <path d="M-80,30 Q-40,-50 0,0 T80,-40" stroke={C.rust} strokeWidth={5} strokeDasharray="10 8" fill="none" />
            ) : (
              <text x={0} y={-8} transform={flip ? 'scale(-1,1)' : undefined} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={propText && propText.length > 10 ? 20 : 26} fill={C.navy}>{propText ?? ''}</text>
            )}
            <circle cx={-96} cy={2} r={20} fill={skin} />
            <circle cx={96} cy={2} r={20} fill={skin} />
          </g>
        ) : null}
        {prop === 'clipboard' ? (
          <g transform="translate(0,-330) rotate(-3)">
            <rect x={-80} y={-100} width={160} height={200} rx={8} fill={C.woodDark} />
            <rect x={-68} y={-86} width={136} height={176} fill={C.cream} />
            {[0, 1, 2, 3].map((i) => <rect key={i} x={-52} y={-60 + i * 34} width={104 - (i % 2) * 30} height={8} fill={C.dustyDark} />)}
            <circle cx={-80} cy={20} r={20} fill={skin} />
            <circle cx={80} cy={20} r={20} fill={skin} />
          </g>
        ) : null}
        {prop === 'phone' ? (
          <g transform="translate(40,-345) rotate(-8)">
            <rect x={-26} y={-44} width={52} height={88} rx={8} fill={C.ink} />
            <rect x={-21} y={-36} width={42} height={70} rx={4} fill={C.amber} />
          </g>
        ) : null}
        {/* head */}
        <g transform={`rotate(${tilt},0,-490)`}>
          <rect x={-15} y={-506} width={30} height={40} fill={skin} />
          {hair === 'bob' ? <path d="M-70,-560 A70,80 0 0 1 70,-560 L74,-496 Q40,-486 30,-500 L-30,-500 Q-40,-486 -74,-496Z" fill={C.hair} /> : null}
          <ellipse cx={0} cy={-560} rx={56} ry={64} fill={skin} />
          {hair === 'bob' ? (
            <>
              <path d="M-62,-572 Q-52,-642 8,-634 Q62,-628 64,-566 Q34,-600 -6,-598 Q-38,-594 -62,-572Z" fill={C.hair} />
              <path d="M-64,-578 L-60,-500 L-44,-504 L-48,-584Z" fill={C.hair} />
              <path d="M64,-578 L60,-500 L44,-504 L48,-584Z" fill={C.hair} />
            </>
          ) : (
            <path d="M-58,-566 Q-60,-636 0,-632 Q60,-636 58,-566 Q48,-596 20,-604 Q-10,-596 -30,-604 Q-50,-598 -58,-566Z" fill={C.hair} />
          )}
          {blink ? (
            <>
              <path d="M-27,-560 L-13,-560 M13,-560 L27,-560" stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
            </>
          ) : (
            <>
              <ellipse cx={-20} cy={-560} rx={5.5} ry={7.5} fill={C.ink} />
              <ellipse cx={20} cy={-560} rx={5.5} ry={7.5} fill={C.ink} />
            </>
          )}
          <path d={`M-32,${-580 - browY} L-10,${-582 + browY}`} stroke={C.hair} strokeWidth={5} strokeLinecap="round" />
          <path d={`M10,${-582 + browY} L32,${-580 - browY}`} stroke={C.hair} strokeWidth={5} strokeLinecap="round" />
          <path d="M-3,-548 Q0,-536 5,-540" stroke="#B07C62" strokeWidth={3} fill="none" strokeLinecap="round" />
          {mood === 'worried' ? (
            <path d="M-12,-520 Q0,-524 12,-520" stroke="#8A4E3C" strokeWidth={4} fill="none" strokeLinecap="round" />
          ) : (
            <path d="M-14,-523 Q0,-514 14,-523" stroke="#8A4E3C" strokeWidth={4} fill="none" strokeLinecap="round" />
          )}
          <ellipse cx={-32} cy={-537} rx={10} ry={6} fill="#E08C7A" opacity={0.4} />
          <ellipse cx={32} cy={-537} rx={10} ry={6} fill="#E08C7A" opacity={0.4} />
        </g>
      </g>
    </g>
  );
};

export const Friend: React.FC<{x: number; y: number; s?: number; pose?: Pose; flip?: boolean; prop?: 'paper' | 'phone' | 'clipboard' | 'map' | 'none'}> = (p) => (
  <Person {...p} coat={C.sage} coatDark={C.sageDark} skin={C.skin2} hair="short" seed={5} />
);
