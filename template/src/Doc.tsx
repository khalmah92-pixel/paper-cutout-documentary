import React from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {CHAPTERS, END, PLAN} from './plan';
import {SCENES} from './Scenes';
import {Badge, C, Caption, Defs, FPS, Grain} from './theme';

export const TOTAL = Math.round(END * FPS);
const T = 4; // transition frames

const Slide: React.FC<{children: React.ReactNode; dir: number; on: boolean}> = ({children, dir, on}) => {
  const f = useCurrentFrame();
  if (!on) return <AbsoluteFill>{children}</AbsoluteFill>;
  const p = interpolate(f, [0, T], [1, 0], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const tr = dir === 0 ? `translateX(${p * 100}%)` : dir === 1 ? `translateX(${-p * 100}%)` : `translateY(${p * 100}%)`;
  return <AbsoluteFill style={{transform: `${tr} rotate(${p * 2}deg)`, boxShadow: '-20px 0 40px rgba(0,0,0,0.45)', overflow: 'hidden'}}>{children}</AbsoluteFill>;
};

const ChapterTag: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  let cur = '';
  let since = 0;
  for (const [s, name] of CHAPTERS) if (t >= s) { cur = name; since = s; }
  // hide during chapter cards (first 6s of a chapter) and before chapter 1
  if (!cur || t - since < 6) return null;
  return <Badge text={cur} x={50} y={26} size={22} appear={Math.round(since * FPS + 6 * FPS)} />;
};

const Progress: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 8, width: `${(f / TOTAL) * 100}%`, background: C.ochre}} />;
};

export const Doc: React.FC = () => {
  const starts = PLAN.map((b) => Math.round(b[0] * FPS));
  return (
    <AbsoluteFill style={{background: C.navy}}>
      <Defs />
      <Audio src={staticFile('vo.mp3')} />
      {PLAN.map(([, type, props, cap], i) => {
        const from = starts[i];
        const to = i + 1 < PLAN.length ? starts[i + 1] : TOTAL;
        const dur = to - from;
        const S = SCENES[type];
        if (!S) throw new Error('Unknown scene type ' + type);
        return (
          <Sequence key={i} from={from} durationInFrames={dur + (i + 1 < PLAN.length ? T : 0)} name={`${i} ${type}`}>
            <Slide dir={i % 3} on={i > 0}>
              <S dur={dur} idx={i} {...props} />
              {cap ? <Caption text={cap} dur={dur} /> : null}
            </Slide>
          </Sequence>
        );
      })}
      <Grain />
      <ChapterTag />
      <Progress />
    </AbsoluteFill>
  );
};
