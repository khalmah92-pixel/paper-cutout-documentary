import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Friend, Person, Pose} from './Person';
import {Car, Courtyard, GroceryBag, Lamp, Studio} from './Sets';
import {Badge, C, Card, FONT, lerp, paperBg, pop, rnd, step} from './theme';

export type SceneProps = {dur: number; idx: number; [k: string]: any};

const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
);

const camProgress = (f: number, dur: number) => interpolate(f, [0, dur], [0, 1], {extrapolateRight: 'clamp'});

const Bg: React.FC<{bg?: string; cam: number}> = ({bg = 'studio', cam}) => {
  if (bg === 'court') return <Courtyard cam={cam} />;
  if (bg === 'courtbag') return <Courtyard cam={cam} bag />;
  if (bg === 'night') return <Courtyard cam={cam} night />;
  if (bg === 'brick') return <Courtyard cam={cam} gate={false} />;
  if (bg === 'plain') return <Studio cam={cam} table={false} />;
  if (bg === 'cream') return <Studio cam={cam} tint="#D9CDB3" />;
  return <Studio cam={cam} />;
};

// ---------------- Street / car (cold open motif) ----------------
export const Street: React.FC<SceneProps> = ({dur, mode = 'car', title, sub}) => {
  const f = useCurrentFrame();
  const cam = camProgress(f, dur);
  const wide = mode === 'wide';
  return (
    <AbsoluteFill>
      <Svg>
        <Courtyard cam={cam} night door />
        <Car x={wide ? 760 : 820 - cam * 40} y={950} s={wide ? 0.8 : 1} phone={mode === 'phone' || mode === 'off'} />
        {wide ? (
          <g filter="url(#rough)">
            {/* dog leash */}
            <path d="M1180,950 Q1230,880 1270,940 Q1300,990 1340,930" stroke={C.rust} strokeWidth={10} fill="none" />
            <circle cx={1180} cy={950} r={14} fill="none" stroke={C.rust} strokeWidth={8} />
          </g>
        ) : null}
      </Svg>
      {mode === 'phone' ? (
        <Card x={1040} y={560} appear={6} weight={600} size={46} rot={-2} tape>“Are you coming in?”</Card>
      ) : null}
      {wide ? (
        <>
          <Card x={360} y={300} appear={4} size={36} rot={-4} pin>Rent due</Card>
          <Card x={1240} y={300} appear={8} size={36} rot={3} pin>Call Sam?</Card>
          <Card x={1640} y={520} appear={12} size={36} rot={-2} pin>Map of options</Card>
          <Card x={300} y={600} appear={16} size={36} rot={2} pin>Dog’s leash</Card>
        </>
      ) : null}
      {title ? (
        <div style={{position: 'absolute', left: 960, top: 250, transform: `translate(-50%,-50%) translateY(${lerp(f, 3, 9, -300, 0)}px) rotate(-2deg)`,
          backgroundImage: paperBg, backgroundColor: C.cream, border: `6px solid ${C.ochre}`, outline: `2px dashed ${C.ochre}`, outlineOffset: -16,
          padding: '26px 60px', boxShadow: '8px 12px 0 rgba(10,10,30,0.35)', fontFamily: FONT, textAlign: 'center', color: C.navy}}>
          <div style={{fontWeight: 800, fontSize: 88, letterSpacing: 2, lineHeight: 1}}>{title}</div>
          {sub ? <div style={{fontWeight: 500, fontSize: 40, marginTop: 10}}>{sub}</div> : null}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------------- Inside the car (front view through the windshield) ----------------
export const CarIn: React.FC<SceneProps> = ({dur, prop = 'none', propText, msg, pose}) => {
  const f = useCurrentFrame();
  const cam = camProgress(f, dur);
  const p: Pose = pose ?? (prop === 'phone' ? 'stand' : prop === 'none' ? 'stand' : 'hold');
  return (
    <AbsoluteFill>
      <Svg>
        <g transform={`translate(960,540) scale(${1 + cam * 0.06}) translate(-960,-540)`}>
          <rect x={-100} y={-100} width={2200} height={1300} fill="#2A2C44" />
          {/* rear window: street lights */}
          <rect x={560} y={120} width={800} height={300} rx={40} fill="#3B4A78" />
          {[[650, 260], [820, 200], [1000, 280], [1180, 220], [1280, 300]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={34} fill={C.amber} opacity={0.35 + 0.1 * Math.sin(step(f, 2) / 3 + i)} filter="url(#glow)" />
          ))}
          {/* seat */}
          <rect x={720} y={300} width={480} height={800} rx={80} fill="#4A4A62" filter="url(#rough)" />
          <rect x={820} y={240} width={280} height={120} rx={40} fill="#4A4A62" filter="url(#rough)" />
          <Person x={960} y={1230} s={1.35} pose={p} prop={prop} propText={propText} mood="soft" look={prop === 'phone' ? 4 : 0} />
          {/* windshield frame + dashboard */}
          <path d="M-100,-100 L2020,-100 L2020,1180 L-100,1180Z M120,60 L1800,60 Q1840,60 1830,110 L1720,800 L200,800 L90,110 Q80,60 120,60Z" fill="#1E2034" fillRule="evenodd" filter="url(#rough)" />
          <rect x={-100} y={790} width={2200} height={400} fill="#33283A" filter="url(#rough)" />
          <ellipse cx={960} cy={860} rx={280} ry={70} fill="none" stroke={C.ink} strokeWidth={30} filter="url(#rough)" />
          <circle cx={1600} cy={880} r={20} fill="#9AA0B5" />
          <rect x={1594} y={842} width={12} height={40} fill={C.ochre} />
        </g>
      </Svg>
      {msg ? <Card x={1420} y={330} appear={5} weight={600} size={40} rot={2} tape>{msg}</Card> : null}
    </AbsoluteFill>
  );
};

// ---------------- Apartment door ----------------
export const Door: React.FC<SceneProps> = ({dur, bubbles = true}) => {
  const f = useCurrentFrame();
  const sf = step(f);
  const cam = camProgress(f, dur);
  const rattle = bubbles && sf > 18 ? Math.sin(sf * 1.7) * 0.6 : 0;
  return (
    <AbsoluteFill>
      <Svg>
        <g transform={`translate(960,560) scale(${1 + cam * 0.07}) translate(-960,-560)`}>
          <Courtyard cam={0} gate={false} door={false} />
          <rect x={700} y={200} width={520} height={760} fill={C.amber} opacity={0.4} filter="url(#glow)" />
          <rect x={700} y={180} width={520} height={790} fill={C.creamDark} filter="url(#rough)" />
          <g transform={`rotate(${rattle}, 740, 960)`} filter="url(#rough)">
            <rect x={734} y={212} width={452} height={758} fill={C.wood} />
            <rect x={790} y={270} width={340} height={270} fill={C.woodDark} opacity={0.5} />
            <rect x={790} y={590} width={340} height={320} fill={C.woodDark} opacity={0.5} />
            <circle cx={1140} cy={610} r={20} fill={C.ochre} />
            <rect x={910} y={230} width={100} height={46} fill={C.cream} />
            <text x={960} y={265} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={C.navy}>4B</text>
          </g>
          <rect x={734} y={964} width={452} height={10} fill={C.amber} />
          {bubbles
            ? [[480, 330, 6, 1], [1440, 300, 12, -1], [1500, 560, 18, -1]].map(([x, y, d, fl], i) => {
                const p = pop(sf, d, 4);
                return (
                  <g key={i} transform={`translate(${x + Math.sin(sf * 1.3 + i) * 4},${y}) scale(${p * fl * (1 - i * 0.12)},${p * (1 - i * 0.12)})`} filter="url(#rough)">
                    <path d="M-120,-60 Q-120,-100 -80,-100 L80,-100 Q120,-100 120,-60 L120,20 Q120,60 80,60 L-10,60 L-60,100 L-50,60 L-80,60 Q-120,60 -120,20Z" fill={C.cream} />
                    <path d="M-80,-50 L-50,-20 L-20,-55 L10,-20 L40,-55 L70,-20" stroke={C.rust} strokeWidth={10} fill="none" strokeLinejoin="round" />
                  </g>
                );
              })
            : null}
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

// ---------------- Chapter title card with the storyboard panel ----------------
export const Chapter: React.FC<SceneProps> = ({dur, n, title, panel}) => {
  const f = useCurrentFrame();
  const cam = camProgress(f, dur);
  const slide = lerp(f, 0, 6, 120, 0);
  return (
    <AbsoluteFill>
      <Svg><Studio cam={cam} table={false} tint="#86A0C2" /></Svg>
      <div style={{position: 'absolute', left: 1230, top: 540 + slide, transform: `translate(-50%,-50%) rotate(${2 - cam}deg) scale(${1 + cam * 0.04})`,
        background: C.cream, padding: 18, paddingBottom: 18, boxShadow: '10px 14px 0 rgba(10,10,30,0.3)', border: `3px solid ${C.creamDark}`}}>
        <Img src={staticFile(`panel${String(panel).padStart(2, '0')}.jpg`)} style={{width: 470, display: 'block'}} />
      </div>
      <div style={{position: 'absolute', left: 560, top: 540, transform: `translate(-50%,-50%) translateX(${lerp(f, 2, 8, -900, 0)}px) rotate(-1.5deg)`, width: 760}}>
        <div style={{display: 'inline-block', background: C.rust, color: C.cream, fontFamily: FONT, fontWeight: 800, fontSize: 40, letterSpacing: 4,
          padding: '10px 26px', outline: `2px dashed ${C.cream}`, outlineOffset: -8, boxShadow: '4px 6px 0 rgba(10,10,30,0.35)'}}>CHAPTER {n}</div>
        <div style={{marginTop: 26, backgroundImage: paperBg, backgroundColor: C.cream, border: `5px solid ${C.ochre}`, padding: '28px 38px',
          fontFamily: FONT, fontWeight: 800, fontSize: 70, lineHeight: 1.02, color: C.navy, textTransform: 'uppercase', boxShadow: '8px 12px 0 rgba(10,10,30,0.3)'}}>{title}</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------------- Character + labelled paper cards (workhorse scene) ----------------
const LAYOUTS: Record<string, (n: number, side: string) => [number, number, number][]> = {
  row: (n, side) => {
    const x0 = side === 'left' ? 760 : 200, span = 1080;
    return Array.from({length: n}, (_, i) => [x0 + (span / Math.max(1, n)) * (i + 0.5), 380 + (i % 2) * 70, (i % 2 ? 3 : -3)]);
  },
  grid: (n, side) => {
    const x0 = side === 'left' ? 820 : 260;
    const cols = n > 4 ? 3 : 2;
    return Array.from({length: n}, (_, i) => [x0 + (i % cols) * 360, 250 + Math.floor(i / cols) * 170, rnd(i + n) * 8 - 4]);
  },
  stack: (n, side) => {
    const x = side === 'left' ? 1300 : 620;
    return Array.from({length: n}, (_, i) => [x + (i % 2 ? 30 : -30), 230 + i * 125, i % 2 ? 2 : -2]);
  },
};

export const Cards: React.FC<SceneProps> = ({dur, bg = 'studio', pose = 'stand', side = 'left', cards = [], layout = 'row', mood = 'calm', prop, propText, tag, hi = -1, friend, look = 0}) => {
  const f = useCurrentFrame();
  const cam = camProgress(f, dur);
  const pos = (LAYOUTS[layout] ?? LAYOUTS.row)(cards.length, side);
  const px = side === 'left' ? 400 : 1520;
  const gap = Math.max(3, Math.min(8, Math.floor((dur * 0.55) / Math.max(1, cards.length))));
  return (
    <AbsoluteFill>
      <Svg>
        <Bg bg={bg} cam={cam} />
        {friend ? <Friend x={side === 'left' ? 160 : 1760} y={1010} s={1.0} pose="open" flip={side === 'left'} /> : null}
        <Person x={px} y={bg === 'studio' || bg === 'cream' ? 1090 : 1010} s={bg === 'studio' || bg === 'cream' ? 1.25 : 1.05} pose={pose} prop={prop} propText={propText} mood={mood} flip={side === 'right'} look={look} />
      </Svg>
      {cards.map((c: string, i: number) => (
        <Card key={i} x={pos[i][0]} y={pos[i][1]} rot={pos[i][2]} appear={3 + i * gap} size={c.length > 18 ? 34 : 44} pin={i % 2 === 0} tape={i % 2 === 1}
          border={i === hi ? C.rust : C.ochre} bg={i === hi ? C.yellow : undefined}>{c}</Card>
      ))}
      {tag ? <Badge text={tag} x={side === 'left' ? 1380 : 120} y={120} appear={2} size={34} /> : null}
    </AbsoluteFill>
  );
};

// ---------------- Known present vs uncertain future (split) ----------------
export const Split: React.FC<SceneProps> = ({dur, left = 'Known routine', right = 'Uncertain future', pose = 'think'}) => {
  const f = useCurrentFrame();
  const cam = camProgress(f, dur);
  const reveal = lerp(f, 2, 10, 0, 1);
  return (
    <AbsoluteFill>
      <Svg>
        <Courtyard cam={cam} gate={false} />
        {/* right side: pale sketched future */}
        <g opacity={reveal}>
          <path d="M1000,-20 L960,200 L1010,420 L950,640 L1000,860 L960,1100 L2000,1100 L2000,-20Z" fill="#C9CFDB" filter="url(#rough)" />
          <rect x={1250} y={330} width={340} height={300} fill="none" stroke={C.dustyDark} strokeWidth={5} strokeDasharray="16 12" />
          <path d="M1250,330 L1340,250 L1680,250 L1590,330 M1590,330 L1680,250 L1680,550 L1590,630" fill="none" stroke={C.dustyDark} strokeWidth={5} strokeDasharray="16 12" />
          <text x={1420} y={540} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={180} fill={C.dustyDark} opacity={0.8 + 0.2 * Math.sin(step(f, 2) / 2)}>?</text>
        </g>
        {/* left side: clear paper room */}
        <g filter="url(#rough)">
          <path d="M280,360 L560,280 L740,360 L740,640 L280,640Z" fill={C.cream} />
          <path d="M280,360 L560,280 L560,560 L280,640Z" fill={C.creamDark} />
          <rect x={330} y={420} width={90} height={110} fill={C.amber} />
          <rect x={600} y={460} width={90} height={180} fill={C.wood} />
        </g>
        <Person x={960} y={1030} s={1.05} pose={pose} mood="worried" />
      </Svg>
      <Card x={500} y={200} appear={3} size={42} pin>{left}</Card>
      <Card x={1420} y={180} appear={7} size={42} pin dim={false}>{right}</Card>
    </AbsoluteFill>
  );
};

// ---------------- Source / evidence card ----------------
export const Source: React.FC<SceneProps> = ({dur, authors, year, title, journal, lines = [], tag = 'Evidence'}) => {
  const f = useCurrentFrame();
  const cam = camProgress(f, dur);
  return (
    <AbsoluteFill>
      <Svg>
        <Studio cam={cam} />
        <Person x={1600} y={1090} s={1.15} pose="point" flip mood="calm" />
        <Lamp x={140} y={820} f={f} h={420} />
      </Svg>
      <div style={{position: 'absolute', left: 760, top: 470, width: 1040, transform: `translate(-50%,-50%) translateY(${lerp(f, 1, 6, 600, 0)}px) rotate(-1deg)`,
        backgroundImage: paperBg, backgroundColor: C.cream, border: `5px solid ${C.ochre}`, boxShadow: '10px 14px 0 rgba(10,10,30,0.3)', padding: '34px 46px', fontFamily: FONT, color: C.navy}}>
        <div style={{fontWeight: 800, fontSize: 32, letterSpacing: 3, color: C.rust}}>SOURCE · {year}</div>
        <div style={{fontWeight: 800, fontSize: 56, lineHeight: 1.05, marginTop: 8}}>{authors}</div>
        <div style={{fontWeight: 500, fontSize: 38, marginTop: 8, fontStyle: 'italic'}}>{title}</div>
        {journal ? <div style={{fontWeight: 500, fontSize: 30, marginTop: 6, opacity: 0.75}}>{journal}</div> : null}
        <div style={{height: 3, background: C.ochre, margin: '20px 0 14px', opacity: 0.6}} />
        {lines.map((l: string, i: number) => (
          <div key={i} style={{fontWeight: 600, fontSize: 38, marginTop: 8, opacity: lerp(f, 8 + i * 8, 11 + i * 8, 0, 1)}}>• {l}</div>
        ))}
      </div>
      <Badge text={tag} x={90} y={110} appear={2} size={32} />
    </AbsoluteFill>
  );
};

// ---------------- Big question card (optionally flips to a second question) ----------------
export const Question: React.FC<SceneProps> = ({dur, q, q2, bg = 'plain', pose = 'think'}) => {
  const f = useCurrentFrame();
  const cam = camProgress(f, dur);
  const flipAt = Math.floor(dur * 0.5);
  const flip = q2 ? lerp(f, flipAt, flipAt + 4, 0, 180) : 0;
  const showing = flip > 90 ? q2 : q;
  return (
    <AbsoluteFill>
      <Svg>
        <Bg bg={bg} cam={cam} />
        <Person x={1600} y={1060} s={1.0} pose={pose} flip mood="soft" />
      </Svg>
      <div style={{position: 'absolute', left: 800, top: 440, width: 1080, transform: `translate(-50%,-50%) translateY(${lerp(f, 0, 5, -500, 0)}px) rotate(-1.5deg) rotateY(${flip > 90 ? flip - 180 : flip}deg)`,
        backgroundImage: paperBg, backgroundColor: flip > 90 ? C.yellow : C.cream, border: `6px solid ${C.ochre}`, outline: `2px dashed ${C.ochre}`, outlineOffset: -16,
        padding: '50px 60px', boxShadow: '10px 14px 0 rgba(10,10,30,0.3)', fontFamily: FONT, fontWeight: 800, fontSize: 84, lineHeight: 1.04, color: C.navy, textAlign: 'center'}}>
        {showing}
      </div>
    </AbsoluteFill>
  );
};

// ---------------- Sunk cost paper tower ----------------
export const Tower: React.FC<SceneProps> = ({dur, label = 'Time, money, effort', sheet = 'From here forward'}) => {
  const f = useCurrentFrame();
  const sf = step(f);
  const cam = camProgress(f, dur);
  const n = Math.min(14, 2 + Math.floor(sf / 2));
  return (
    <AbsoluteFill>
      <Svg>
        <Courtyard cam={cam} gate />
        <rect x={-100} y={760} width={2200} height={60} fill={C.wood} filter="url(#rough)" />
        <rect x={-100} y={810} width={2200} height={300} fill={C.woodDark} filter="url(#rough)" />
        <g transform={`rotate(${Math.sin(sf / 3) * 1.4}, 640, 770)`}>
          {Array.from({length: n}).map((_, i) => (
            <rect key={i} x={480 + (rnd(i) - 0.5) * 30} y={740 - i * 38} width={320} height={36} fill={i % 2 ? C.cream : C.creamDark} filter="url(#soft)" transform={`rotate(${(rnd(i * 3) - 0.5) * 6} 640 ${758 - i * 38})`} />
          ))}
        </g>
        <path d="M400,770 L400,200" stroke={C.ink} strokeWidth={4} />
        {Array.from({length: 12}).map((_, i) => <path key={i} d={`M400,${760 - i * 48} L${i % 2 ? 420 : 430},${760 - i * 48}`} stroke={C.ink} strokeWidth={4} />)}
        <Person x={1350} y={1000} s={1.0} pose="think" flip mood="worried" />
      </Svg>
      <Card x={640} y={400} appear={6} size={42} rot={-8}>{label}</Card>
      {sheet ? <Card x={1060} y={860} appear={12} size={36} rot={12} weight={800}>{sheet}</Card> : null}
      <Badge text="Sunk cost" x={90} y={110} appear={2} size={34} />
    </AbsoluteFill>
  );
};

// ---------------- Balance scale ----------------
export const Scale: React.FC<SceneProps> = ({dur, left, right, tilt = 0, pose = 'think'}) => {
  const f = useCurrentFrame();
  const sf = step(f);
  const cam = camProgress(f, dur);
  const ang = lerp(sf, 4, 16, 0, tilt * 9) + Math.sin(sf / 4) * 1;
  const rad = (ang * Math.PI) / 180;
  const lx = 700 - 330 * Math.cos(rad), ly = 400 - 330 * Math.sin(rad);
  const rx = 700 + 330 * Math.cos(rad), ry = 400 + 330 * Math.sin(rad);
  return (
    <AbsoluteFill>
      <Svg>
        <Studio cam={cam} />
        <g filter="url(#rough)">
          <rect x={688} y={400} width={24} height={420} fill={C.woodDark} />
          <path d="M620,820 L780,820 L740,790 L660,790Z" fill={C.woodDark} />
          <g transform={`rotate(${ang},700,400)`}><rect x={370} y={392} width={660} height={16} rx={6} fill={C.wood} /></g>
          <circle cx={700} cy={400} r={18} fill={C.ochre} />
          {[[lx, ly], [rx, ry]].map(([x, y], i) => (
            <g key={i}>
              <path d={`M${x},${y} L${x - 110},${y + 170} M${x},${y} L${x + 110},${y + 170}`} stroke={C.ink} strokeWidth={4} />
              <path d={`M${x - 130},${y + 170} L${x + 130},${y + 170} Q${x + 110},${y + 220} ${x},${y + 222} Q${x - 110},${y + 220} ${x - 130},${y + 170}Z`} fill={C.ochre} />
            </g>
          ))}
        </g>
        <Person x={1560} y={1090} s={1.2} pose={pose} flip mood="calm" />
      </Svg>
      <Card x={lx} y={ly + 120} appear={3} size={38} rot={-3}>{left}</Card>
      <Card x={rx} y={ry + 120} appear={6} size={38} rot={3}>{right}</Card>
    </AbsoluteFill>
  );
};

// ---------------- Nonlinear path / process map ----------------
export const PathMap: React.FC<SceneProps> = ({dur, stops = []}) => {
  const f = useCurrentFrame();
  const cam = camProgress(f, dur);
  const pts = [[260, 760], [560, 420], [880, 700], [700, 860], [1160, 380], [1500, 640], [1700, 300]].slice(0, Math.max(2, stops.length));
  const d = pts.map((p, i) => (i === 0 ? `M${p[0]},${p[1]}` : `Q${(pts[i - 1][0] + p[0]) / 2 + 80},${(pts[i - 1][1] + p[1]) / 2 - 120} ${p[0]},${p[1]}`)).join(' ');
  const draw = lerp(f, 2, dur * 0.7, 3000, 0);
  return (
    <AbsoluteFill>
      <Svg>
        <rect x={-100} y={-100} width={2200} height={1300} fill={C.wood} />
        <rect x={120} y={110} width={1680} height={860} fill={C.cream} filter="url(#rough)" transform={`rotate(${-1 + cam} 960 540)`} />
        <path d="M680,110 L680,970 M1240,110 L1240,970" stroke={C.creamDark} strokeWidth={4} />
        <path d={d} stroke={C.rust} strokeWidth={9} strokeDasharray="22 14" fill="none" strokeDashoffset={draw} />
        {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={18} fill={C.navy} opacity={lerp(f, 3 + i * 4, 5 + i * 4, 0, 1)} />)}
      </Svg>
      {stops.map((s: string, i: number) => (
        <Card key={i} x={pts[i][0]} y={pts[i][1] - 70} appear={3 + i * 4} size={34} rot={(i % 2 ? 2 : -2)}>{s}</Card>
      ))}
    </AbsoluteFill>
  );
};

// ---------------- Paper room with labelled doors (episode motif) ----------------
export const Doors: React.FC<SceneProps> = ({dur, labels = [], open = -1}) => {
  const f = useCurrentFrame();
  const cam = camProgress(f, dur);
  const n = labels.length;
  return (
    <AbsoluteFill>
      <Svg>
        <g transform={`translate(960,540) scale(${1 + cam * 0.05}) translate(-960,-540)`}>
          <rect x={-100} y={-100} width={2200} height={1300} fill={C.wood} />
          <path d="M260,180 L1660,180 L1800,900 L120,900Z" fill={C.creamDark} filter="url(#rough)" />
          <path d="M260,180 L1660,180 L1660,700 L260,700Z" fill={C.cream} filter="url(#rough)" />
          {labels.map((_: string, i: number) => {
            const x = 300 + ((1320) / n) * (i + 0.5);
            const w = Math.min(200, 1200 / n - 40);
            const isOpen = i === open;
            const sw = isOpen ? lerp(f, 8, 14, 1, 0.35) : 1;
            return (
              <g key={i} filter="url(#rough)">
                <rect x={x - w / 2} y={360} width={w} height={340} fill={isOpen ? C.amber : '#3A3550'} />
                <rect x={x - w / 2} y={360} width={w * sw} height={340} fill={C.wood} />
                <circle cx={x - w / 2 + w * sw - 22} cy={540} r={9} fill={C.ochre} />
              </g>
            );
          })}
          <Person x={960} y={1040} s={0.75} pose="hold" prop="map" mood="calm" />
        </g>
      </Svg>
      {labels.map((l: string, i: number) => (
        <Card key={i} x={300 + (1320 / n) * (i + 0.5)} y={300} appear={3 + i * 3} size={n > 5 ? 26 : 32} rot={i % 2 ? 3 : -3}>{l}</Card>
      ))}
    </AbsoluteFill>
  );
};

// ---------------- Numbered step of the decision tool ----------------
export const Step: React.FC<SceneProps> = ({dur, n, text, sub = [], bg = 'studio'}) => {
  const f = useCurrentFrame();
  const cam = camProgress(f, dur);
  return (
    <AbsoluteFill>
      <Svg>
        <Bg bg={bg} cam={cam} />
        <Person x={1540} y={1090} s={1.2} pose="hold" prop="clipboard" flip mood="calm" />
      </Svg>
      <div style={{position: 'absolute', left: 120, top: 150, width: 1100, transform: `translateX(${lerp(f, 0, 5, -1300, 0)}px) rotate(-1deg)`}}>
        <div style={{display: 'inline-block', background: C.rust, color: C.cream, fontFamily: FONT, fontWeight: 800, fontSize: 44, letterSpacing: 4,
          padding: '10px 28px', outline: `2px dashed ${C.cream}`, outlineOffset: -8, boxShadow: '4px 6px 0 rgba(10,10,30,0.35)'}}>{n}</div>
        <div style={{marginTop: 22, backgroundImage: paperBg, backgroundColor: C.cream, border: `5px solid ${C.ochre}`, padding: '26px 36px', fontFamily: FONT,
          fontWeight: 800, fontSize: 64, lineHeight: 1.04, color: C.navy, boxShadow: '8px 12px 0 rgba(10,10,30,0.3)'}}>{text}</div>
      </div>
      {sub.map((s: string, i: number) => (
        <Card key={i} x={330 + (i % 3) * 380} y={620 + Math.floor(i / 3) * 130} appear={6 + i * 3} size={34} rot={(i % 2 ? 2 : -2)} pin>{s}</Card>
      ))}
    </AbsoluteFill>
  );
};

// ---------------- Friend conversation ----------------
export const Talk: React.FC<SceneProps> = ({dur, say, options = [], bg = 'court'}) => {
  const f = useCurrentFrame();
  const cam = camProgress(f, dur);
  return (
    <AbsoluteFill>
      <Svg>
        <Bg bg={bg} cam={cam} />
        <Person x={620} y={1010} s={1.05} pose="stand" mood="soft" look={-3} />
        <Friend x={1300} y={1010} s={1.05} pose="open" flip />
      </Svg>
      {say ? (
        <div style={{position: 'absolute', left: 1300, top: 240, width: 820, transform: `translate(-50%,-50%) scale(${pop(f, 3, 4)}) rotate(1deg)`,
          backgroundImage: paperBg, backgroundColor: C.cream, border: `4px solid ${C.sageDark}`, borderRadius: 30, padding: '24px 34px',
          fontFamily: FONT, fontWeight: 600, fontSize: 44, lineHeight: 1.1, color: C.navy, textAlign: 'center', boxShadow: '6px 9px 0 rgba(15,12,30,0.28)'}}>{say}</div>
      ) : null}
      {options.map((o: string, i: number) => (
        <Card key={i} x={1640} y={480 + i * 120} appear={8 + i * 4} size={34} rot={i % 2 ? 2 : -2} border={C.sageDark}>{o}</Card>
      ))}
    </AbsoluteFill>
  );
};

// ---------------- Calendar / indicators ----------------
export const Calendar: React.FC<SceneProps> = ({dur, items = []}) => {
  const f = useCurrentFrame();
  const cam = camProgress(f, dur);
  return (
    <AbsoluteFill>
      <Svg>
        <Studio cam={cam} />
        <g filter="url(#rough)" transform="translate(180,150)">
          <rect x={0} y={0} width={720} height={600} fill={C.cream} />
          <rect x={0} y={0} width={720} height={100} fill={C.rust} />
          {Array.from({length: 28}).map((_, i) => (
            <g key={i}>
              <rect x={20 + (i % 7) * 99} y={120 + Math.floor(i / 7) * 115} width={86} height={100} fill={C.creamDark} />
              {i < step(f, 2) / 1.5 && i % 3 === 0 ? <path d={`M${40 + (i % 7) * 99},${170 + Math.floor(i / 7) * 115} l20,20 l30,-40`} stroke={C.sageDark} strokeWidth={8} fill="none" /> : null}
            </g>
          ))}
        </g>
        <Person x={1600} y={1090} s={1.2} pose="think" flip mood="calm" />
      </Svg>
      {items.map((s: string, i: number) => (
        <Card key={i} x={1100} y={260 + i * 140} appear={4 + i * 5} size={34} rot={i % 2 ? 2 : -2} pin>{s}</Card>
      ))}
    </AbsoluteFill>
  );
};

// ---------------- Maze (learned helplessness research) ----------------
export const Maze: React.FC<SceneProps> = ({dur, sign = 'Exit'}) => {
  const f = useCurrentFrame();
  const cam = camProgress(f, dur);
  const walls = [
    'M300,200 L1100,200 L1100,900 L300,900 Z', 'M380,280 L1020,280 L1020,820', 'M300,380 L900,380', 'M480,480 L1020,480', 'M380,580 L860,580 L860,700',
    'M480,700 L760,700', 'M380,800 L940,800', 'M760,280 L760,380', 'M600,480 L600,580',
  ];
  return (
    <AbsoluteFill>
      <Svg>
        <Studio cam={cam} table={false} tint="#8DA3C1" />
        <g filter="url(#rough)">{walls.map((w, i) => <path key={i} d={w} stroke={C.cream} strokeWidth={26} fill="none" strokeLinecap="round" />)}</g>
        <circle cx={430 + Math.sin(step(f, 2) / 2) * 30} cy={340} r={20} fill={C.rust} />
        <Person x={1520} y={1060} s={1.05} pose="hold" prop="paper" propText="Theory revised" flip mood="calm" />
      </Svg>
      <Card x={1100} y={160} appear={3} size={34} rot={4} bg={C.yellow}>{sign}</Card>
    </AbsoluteFill>
  );
};

// ---------------- "From here forward" page ----------------
export const Page: React.FC<SceneProps> = ({dur, left = [], right = [], lt = 'Already spent', rt = 'From here forward'}) => {
  const f = useCurrentFrame();
  const cam = camProgress(f, dur);
  return (
    <AbsoluteFill>
      <Svg><rect x={-100} y={-100} width={2200} height={1300} fill={C.wood} /></Svg>
      <div style={{position: 'absolute', left: 960, top: 540, width: 1500, height: 860, transform: `translate(-50%,-50%) rotate(${-1 + cam}deg) scale(${1 + cam * 0.04})`,
        backgroundImage: paperBg, backgroundColor: C.cream, boxShadow: '12px 16px 0 rgba(10,10,30,0.3)', display: 'flex', fontFamily: FONT, color: C.navy}}>
        {[[lt, left, C.stone], [rt, right, C.sageDark]].map(([t, items, col]: any, k) => (
          <div key={k} style={{flex: 1, padding: '50px 60px', borderRight: k === 0 ? `4px dashed ${C.ochre}` : undefined}}>
            <div style={{fontWeight: 800, fontSize: 56, textTransform: 'uppercase', color: col}}>{t}</div>
            {items.map((s: string, i: number) => (
              <div key={i} style={{fontWeight: 600, fontSize: 46, marginTop: 26, opacity: lerp(f, 3 + (i + k * 4) * 3, 5 + (i + k * 4) * 3, 0, 1)}}>— {s}</div>
            ))}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------------- Suggestion box: workplace example ----------------
export const SuggestionBox: React.FC<SceneProps> = ({dur, blank = true}) => {
  const f = useCurrentFrame();
  const cam = camProgress(f, dur);
  const rise = lerp(f, 6, 14, 0, -120);
  return (
    <AbsoluteFill>
      <Svg>
        <Courtyard cam={cam} gate />
        <rect x={-100} y={760} width={1300} height={60} fill={C.wood} filter="url(#rough)" />
        <rect x={-100} y={810} width={1300} height={300} fill={C.woodDark} filter="url(#rough)" />
        <g filter="url(#rough)" transform={`translate(0,${rise * 0})`}>
          <rect x={420} y={540} width={360} height={230} fill={C.kraft} />
          <rect x={520} y={540} width={160} height={14} fill={C.woodDark} />
        </g>
        <g transform={`translate(0,${rise})`} filter="url(#rough)">
          <rect x={500} y={440} width={200} height={240} fill={C.cream} transform="rotate(-6 600 560)" />
        </g>
        <Person x={1300} y={1010} s={1.05} pose="cross" flip mood="worried" />
      </Svg>
      <Card x={600} y={720} appear={2} size={34} rot={-2}>Suggestions</Card>
      <Card x={600} y={330 + rise * 0.3} appear={8} size={28} rot={-6}>{blank ? 'Management response: —' : 'Reported again'}</Card>
    </AbsoluteFill>
  );
};

// ---------------- Linked cards on the tabletop (entanglement web) ----------------
export const Web: React.FC<SceneProps> = ({dur, cards = [], move = -1, supports = []}) => {
  const f = useCurrentFrame();
  const sf = step(f);
  const cam = camProgress(f, dur);
  const n = cards.length;
  const pts = cards.map((_: string, i: number) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    const shift = move >= 0 && sf > 14 ? Math.sin((sf - 14) / 3 + i) * (i === move ? 40 : 14) : 0;
    return [960 + Math.cos(a) * 520 + shift, 500 + Math.sin(a) * 280 + shift * 0.5];
  });
  return (
    <AbsoluteFill>
      <Svg>
        <rect x={-100} y={-100} width={2200} height={1300} fill={C.wood} />
        <path d="M-100,200 L2100,180 M-100,600 L2100,640 M-100,1000 L2100,980" stroke={C.woodDark} strokeWidth={4} opacity={0.5} />
        {pts.map((p: number[], i: number) => pts.slice(i + 1).map((q: number[], j: number) => (i + j) % 2 === 0 ? (
          <path key={`${i}-${j}`} d={`M${p[0]},${p[1]} L${q[0]},${q[1]}`} stroke={C.kraft} strokeWidth={5} opacity={lerp(f, 4 + n * 2, 8 + n * 2, 0, 0.9)} />
        ) : null))}
        <g transform={`translate(${cam * -10},0)`}><GroceryBag x={1720} y={1000} s={0.9} /></g>
      </Svg>
      {cards.map((c: string, i: number) => (
        <Card key={i} x={pts[i][0]} y={pts[i][1]} appear={2 + i * 2} size={40} rot={(i % 2 ? 4 : -4)} border={i === move ? C.rust : C.ochre}>{c}</Card>
      ))}
      {supports.map((s: string, i: number) => (
        <Card key={'s' + i} x={300 + i * 440} y={960} appear={Math.floor(dur * 0.45) + i * 4} size={32} rot={i % 2 ? 3 : -3} bg={C.mint} border={C.sageDark}>{s}</Card>
      ))}
    </AbsoluteFill>
  );
};

// ---------------- Closing map of next steps ----------------
export const OptionsMap: React.FC<SceneProps> = ({dur, options = [], pick = -1}) => {
  const f = useCurrentFrame();
  const cam = camProgress(f, dur);
  const n = options.length;
  return (
    <AbsoluteFill>
      <Svg>
        <rect x={-100} y={-100} width={2200} height={1300} fill={C.wood} />
        <rect x={160} y={110} width={1600} height={860} fill={C.cream} filter="url(#rough)" transform={`rotate(${-1 + cam * 1.5} 960 540)`} />
        {options.map((_: string, i: number) => {
          const ex = 420 + (1100 / Math.max(1, n - 1)) * i, ey = 300 + (i % 2) * 120;
          return <path key={i} d={`M960,840 Q${(960 + ex) / 2},${620} ${ex},${ey + 60}`} stroke={i === pick ? C.rust : C.dustyDark} strokeWidth={i === pick ? 10 : 6}
            strokeDasharray="20 14" fill="none" strokeDashoffset={lerp(f, 3 + i * 2, 10 + i * 2, 1200, 0)} />;
        })}
        <Person x={960} y={1010} s={0.55} pose="hold" prop="map" mood="calm" />
      </Svg>
      {options.map((o: string, i: number) => (
        <Card key={i} x={420 + (1100 / Math.max(1, n - 1)) * i} y={300 + (i % 2) * 120} appear={5 + i * 3} size={34} rot={i % 2 ? 2 : -2}
          bg={i === pick && f > dur * 0.5 ? C.mint : undefined} border={i === pick ? C.sageDark : C.ochre}>{o}</Card>
      ))}
    </AbsoluteFill>
  );
};

// ---------------- Barriers around the character (no chain imagery) ----------------
export const Landscape: React.FC<SceneProps> = ({dur, items = []}) => {
  const f = useCurrentFrame();
  const cam = camProgress(f, dur);
  const zoom = 1.25 - cam * 0.25; // widen the frame
  const n = items.length;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`}}>
        <Svg>
          <Courtyard cam={0} gate />
          <Person x={960} y={1010} s={0.95} pose="stand" mood="calm" />
        </Svg>
        {items.map((s: string, i: number) => {
          const a = (i / n) * Math.PI * 2 - Math.PI / 2;
          return <Card key={i} x={960 + Math.cos(a) * 640} y={470 + Math.sin(a) * 280} appear={3 + i * 3} size={36} rot={i % 2 ? 3 : -3} pin>{s}</Card>;
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------------- End screen ----------------
export const End: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const sub = f > dur * 0.35;
  const walk = f < dur * 0.55;
  const px = walk ? lerp(f, 0, dur * 0.55, 700, 1520) : 1520;
  const doorOpen = lerp(f, dur * 0.45, dur * 0.55, 1, 0.25);
  return (
    <AbsoluteFill>
      <Svg>
        <Courtyard cam={0} gate={false} door={false} night />
        <rect x={1420} y={540} width={260} height={420} fill={C.amber} filter="url(#rough)" />
        <rect x={1420} y={540} width={260 * doorOpen} height={420} fill={C.wood} filter="url(#rough)" />
        <circle cx={1550} cy={700} r={160} fill={C.amber} opacity={0.3 * (1 - doorOpen)} filter="url(#glow)" />
        <Person x={px} y={960} s={0.62} pose={walk ? 'walk' : 'wave'} prop="none" mood="soft" />
      </Svg>
      <div style={{position: 'absolute', left: 560, top: 300, transform: 'translate(-50%,-50%)', textAlign: 'center'}}>
        <div style={{display: 'inline-block', backgroundImage: paperBg, backgroundColor: C.cream, border: `4px dashed ${C.ochre}`, padding: '16px 34px', fontFamily: FONT,
          fontWeight: 800, fontSize: 52, letterSpacing: 2, color: C.navy, boxShadow: '6px 9px 0 rgba(15,12,30,0.28)'}}>DREAMING MYTHS STORIES</div>
        <div style={{marginTop: 34, display: 'flex', gap: 26, justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 40}}>
          <div style={{background: C.cream, color: C.navy, padding: '12px 30px', borderRadius: 14, boxShadow: '4px 6px 0 rgba(15,12,30,0.3)'}}>LIKE</div>
          <div style={{background: sub ? C.cream : C.rust, color: sub ? C.navy : C.cream, padding: '12px 30px', borderRadius: 14, boxShadow: '4px 6px 0 rgba(15,12,30,0.3)'}}>{sub ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}</div>
        </div>
      </div>
      <Card x={560} y={620} appear={Math.floor(dur * 0.5)} size={46} weight={600}>See you next time!</Card>
    </AbsoluteFill>
  );
};

export const SCENES: Record<string, React.FC<SceneProps>> = {
  street: Street, carIn: CarIn, door: Door, chapter: Chapter, cards: Cards, split: Split, source: Source, question: Question, tower: Tower,
  scale: Scale, path: PathMap, doors: Doors, step: Step, talk: Talk, calendar: Calendar, maze: Maze, page: Page, box: SuggestionBox,
  web: Web, map: OptionsMap, landscape: Landscape, end: End,
};
