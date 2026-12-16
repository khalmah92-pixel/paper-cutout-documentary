import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, rnd, step} from './theme';

const Bricks: React.FC<{x: number; y: number; w: number; h: number; seed?: number}> = ({x, y, w, h, seed = 1}) => {
  const rows = Math.ceil(h / 36);
  const lines: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    lines.push(<path key={'h' + r} d={`M${x},${y + r * 36} L${x + w},${y + r * 36}`} stroke={C.mortar} strokeWidth={3} opacity={0.55} />);
    const off = r % 2 ? 0 : 45;
    for (let c = off; c < w; c += 90) {
      lines.push(<path key={`v${r}-${c}`} d={`M${x + c},${y + r * 36} L${x + c},${y + r * 36 + 36}`} stroke={C.mortar} strokeWidth={3} opacity={0.45} />);
      if (rnd(seed + r * 31 + c) > 0.86) lines.push(<rect key={`b${r}-${c}`} x={x + c + 3} y={y + r * 36 + 3} width={84} height={30} fill={C.brickDark} opacity={0.5} />);
    }
  }
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={C.brick} />
      {lines}
    </g>
  );
};

const Win: React.FC<{x: number; y: number; lit?: boolean; w?: number; h?: number; f: number; seed?: number}> = ({x, y, lit, w = 110, h = 150, f, seed = 0}) => (
  <g filter="url(#soft)">
    <rect x={x - 10} y={y - 10} width={w + 20} height={h + 22} fill={C.creamDark} />
    <rect x={x} y={y} width={w} height={h} fill={lit ? C.amber : '#3A4466'} opacity={lit ? 0.9 + 0.1 * Math.sin(step(f, 3) / 4 + seed) : 1} />
    <path d={`M${x + w / 2},${y} L${x + w / 2},${y + h} M${x},${y + h / 2} L${x + w},${y + h / 2}`} stroke={C.creamDark} strokeWidth={7} />
  </g>
);

export const Lamp: React.FC<{x: number; y: number; f: number; h?: number}> = ({x, y, f, h = 520}) => (
  <g>
    <circle cx={x} cy={y - h + 40} r={110} fill={C.amber} opacity={0.25 + 0.04 * Math.sin(step(f, 2) / 3)} filter="url(#glow)" />
    <g filter="url(#rough)">
      <rect x={x - 9} y={y - h + 70} width={18} height={h - 70} fill={C.iron} />
      <rect x={x - 24} y={y - 30} width={48} height={30} fill={C.iron} />
      <path d={`M${x - 34},${y - h + 70} L${x + 34},${y - h + 70} L${x + 24},${y - h + 10} L${x - 24},${y - h + 10}Z`} fill={C.iron} />
      <rect x={x - 18} y={y - h + 18} width={36} height={46} fill={C.amber} />
      <path d={`M${x - 30},${y - h + 12} L${x},${y - h - 18} L${x + 30},${y - h + 12}Z`} fill={C.iron} />
    </g>
  </g>
);

export const Ivy: React.FC<{x: number; y: number; n?: number; seed?: number}> = ({x, y, n = 7, seed = 2}) => (
  <g filter="url(#soft)">
    {Array.from({length: n}).map((_, i) => (
      <ellipse key={i} cx={x + i * 26 + rnd(seed + i) * 14} cy={y + Math.sin(i * 1.3) * 20 + rnd(seed * 3 + i) * 24} rx={16} ry={11}
        transform={`rotate(${rnd(i + seed) * 80 - 40} ${x + i * 26} ${y})`} fill={i % 2 ? C.leaf : C.leafDark} />
    ))}
  </g>
);

export const Plant: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} filter="url(#rough)">
    <path d="M-60,-40 Q-80,-140 -20,-110 Q-10,-170 30,-110 Q80,-150 70,-40Z" fill={C.leaf} />
    <path d="M-30,-60 Q-20,-120 10,-70 Q40,-110 40,-50Z" fill={C.leafDark} />
    <path d="M-50,-50 L50,-50 L38,40 L-38,40Z" fill={C.rust} />
  </g>
);

// Dusky town backdrop: sky, distant blue rooftops
export const Sky: React.FC<{dx?: number; night?: boolean}> = ({dx = 0, night}) => (
  <g>
    <defs>
      <linearGradient id={night ? 'skyN' : 'skyD'} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={night ? '#1F2445' : '#6F86AE'} />
        <stop offset="0.7" stopColor={night ? '#3B4A78' : '#B7B9C8'} />
        <stop offset="1" stopColor={night ? '#6A6F98' : C.dusk2} />
      </linearGradient>
    </defs>
    <rect x={-200} y={-200} width={2400} height={1500} fill={`url(#${night ? 'skyN' : 'skyD'})`} />
    <g transform={`translate(${dx},0)`} filter="url(#soft)">
      <path d="M-200,900 L-200,520 L40,520 L40,450 L180,450 L180,560 L420,560 L420,410 L520,380 L620,410 L620,600 L860,600 L860,470 L1060,470 L1060,540 L1300,540 L1300,420 L1460,420 L1460,500 L1700,500 L1700,380 L1860,380 L1860,520 L2200,520 L2200,900Z" fill={night ? '#2E3966' : '#5D739E'} />
      {[[90, 480], [520, 440], [940, 500], [1360, 460], [1760, 420], [1520, 540], [300, 600]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width={24} height={30} fill={C.amber} opacity={0.85} />
      ))}
    </g>
  </g>
);

// Brick courtyard at dusk — the episode's main world (matches the 06 storyboard sheet)
export const Courtyard: React.FC<{cam?: number; night?: boolean; gate?: boolean; door?: boolean; bag?: boolean}> = ({cam = 0, night, gate = true, door = true, bag}) => {
  const f = useCurrentFrame();
  return (
    <g>
      <Sky dx={-cam * 20} night={night} />
      <g transform={`translate(${-cam * 45},0)`}>
        {/* left brick building */}
        <g filter="url(#rough)"><Bricks x={-160} y={60} w={560} h={900} seed={3} /></g>
        <Win x={110} y={180} f={f} lit seed={1} />
        <Win x={110} y={470} f={f} seed={2} />
        <Ivy x={-40} y={120} n={9} />
        {/* right brick building with balcony and door */}
        <g filter="url(#rough)"><Bricks x={1420} y={40} w={700} h={920} seed={9} /></g>
        <Win x={1560} y={150} f={f} lit seed={3} />
        <Win x={1760} y={150} f={f} seed={4} lit={!night} />
        <g filter="url(#soft)">
          <rect x={1500} y={330} width={330} height={14} fill={C.iron} />
          {Array.from({length: 12}).map((_, i) => <rect key={i} x={1506 + i * 28} y={330} width={6} height={110} fill={C.iron} />)}
          <rect x={1500} y={436} width={330} height={12} fill={C.iron} />
        </g>
        <Ivy x={1430} y={300} n={8} seed={6} />
        {door ? (
          <g filter="url(#rough)">
            <rect x={1580} y={600} width={190} height={330} fill={C.creamDark} />
            <rect x={1596} y={616} width={158} height={318} fill="#4E5F7E" />
            <circle cx={1730} cy={780} r={8} fill={C.ochre} />
            <rect x={1560} y={930} width={230} height={26} fill={C.stone} />
          </g>
        ) : null}
        {/* iron gate */}
        {gate ? (
          <g filter="url(#soft)">
            {Array.from({length: 17}).map((_, i) => (
              <g key={i}>
                <rect x={720 + i * 32} y={560 + Math.abs(8 - i) * 6} width={8} height={420 - Math.abs(8 - i) * 6} fill={C.iron} />
                <path d={`M${716 + i * 32},${560 + Math.abs(8 - i) * 6} L${724 + i * 32},${540 + Math.abs(8 - i) * 6} L${732 + i * 32},${560 + Math.abs(8 - i) * 6}Z`} fill={C.iron} />
              </g>
            ))}
            <rect x={710} y={700} width={560} height={10} fill={C.iron} />
            <rect x={690} y={520} width={30} height={460} fill={C.brickDark} />
            <rect x={1262} y={520} width={30} height={460} fill={C.brickDark} />
          </g>
        ) : null}
      </g>
      {/* ground */}
      <rect x={-200} y={940} width={2400} height={300} fill={C.stone} filter="url(#soft)" />
      <path d="M-200,960 L2200,960" stroke="#7A7B90" strokeWidth={6} />
      <Lamp x={560 - cam * 60} y={960} f={f} h={600} />
      <Plant x={300 - cam * 70} y={940} s={1.1} />
      <Plant x={1400 - cam * 70} y={950} s={0.9} />
      {bag ? <GroceryBag x={1300 - cam * 70} y={950} s={0.8} /> : null}
    </g>
  );
};

export const GroceryBag: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} filter="url(#rough)">
    <rect x={-10} y={-260} width={36} height={170} rx={18} fill="#D9A35A" transform="rotate(14 8 -175)" />
    <path d="M-90,-190 Q-110,-280 -50,-250 Q-40,-310 0,-250 Q40,-290 30,-190Z" fill={C.leaf} />
    <circle cx={60} cy={-200} r={30} fill={C.ochre} />
    <circle cx={-40} cy={-200} r={26} fill={C.red} opacity={0.8} />
    <path d="M-120,-200 L120,-200 L105,0 L-105,0Z" fill={C.kraft} />
    <path d="M-120,-200 L120,-200 L114,-172 L-116,-172Z" fill="#B88E58" />
  </g>
);

// Dusty-blue paper studio wall with frames + wooden table (reference sheet style)
export const Studio: React.FC<{cam?: number; table?: boolean; tint?: string}> = ({cam = 0, table = true, tint}) => (
  <g>
    <rect x={-200} y={-200} width={2400} height={1500} fill={tint ?? C.dusty} />
    <g transform={`translate(${-cam * 25},0)`}>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect key={i} x={i * 280 - 100} y={-50} width={250} height={1200} fill={i % 2 ? '#9AB2CF' : tint ?? C.dusty} opacity={0.6} filter="url(#soft)" />
      ))}
      <g filter="url(#rough)">
        <rect x={140} y={140} width={150} height={190} fill={C.woodDark} />
        <rect x={156} y={156} width={118} height={158} fill={C.creamDark} />
        <path d="M170,290 L210,220 L240,260 L260,240 L262,300 L170,300Z" fill={C.dustyDark} />
        <rect x={1650} y={170} width={180} height={140} fill={C.woodDark} />
        <rect x={1664} y={184} width={152} height={112} fill={C.creamDark} />
        <circle cx={1740} cy={240} r={30} fill={C.ochre} opacity={0.7} />
      </g>
    </g>
    {table ? (
      <g filter="url(#rough)">
        <rect x={-100} y={800} width={2200} height={60} fill={C.wood} />
        <rect x={-100} y={850} width={2200} height={300} fill={C.woodDark} />
        <path d="M-100,820 L2100,820" stroke="#B57A4C" strokeWidth={4} opacity={0.6} />
      </g>
    ) : (
      <rect x={-200} y={950} width={2400} height={200} fill="#6A7FA3" filter="url(#soft)" />
    )}
  </g>
);

// Simple night street with the parked car (cold open motif)
export const Car: React.FC<{x: number; y: number; s?: number; phone?: boolean; driver?: boolean}> = ({x, y, s = 1, phone, driver = true}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {phone ? <circle cx={-60} cy={-200} r={90} fill={C.amber} opacity={0.35 + 0.1 * Math.sin(step(f, 2))} filter="url(#glow)" /> : null}
      <g filter="url(#rough)">
        <path d="M-370,0 L-370,-80 Q-360,-120 -300,-125 L-210,-130 L-130,-210 Q-110,-230 -70,-230 L110,-230 Q150,-228 170,-200 L240,-125 L310,-115 Q355,-105 355,-60 L355,0Z" fill={C.rust} />
        <path d="M-110,-200 L-80,-214 L10,-214 L10,-130 L-180,-130Z" fill={C.navy2} />
        <path d="M30,-214 L110,-214 Q140,-212 155,-190 L210,-130 L30,-130Z" fill={C.navy2} />
        {driver ? (
          <g>
            <ellipse cx={-45} cy={-170} rx={26} ry={30} fill={C.skin} />
            <path d="M-72,-176 Q-72,-208 -42,-208 Q-16,-206 -18,-184 Q-32,-192 -44,-188 Q-50,-160 -62,-148 Q-74,-154 -72,-176Z" fill={C.hair} />
            <path d="M-80,-130 Q-70,-148 -45,-148 Q-18,-148 -10,-130Z" fill={C.coat} />
          </g>
        ) : null}
        {phone ? <rect x={-20} y={-160} width={18} height={28} rx={3} fill={C.amber} /> : null}
        <rect x={62} y={-170} width={46} height={40} fill={C.kraft} />
        <circle cx={96} cy={-176} r={10} fill={C.leaf} />
        <path d="M18,-125 L18,-10" stroke={C.rustDark} strokeWidth={4} />
        <rect x={40} y={-100} width={34} height={8} rx={4} fill={C.rustDark} />
        <rect x={330} y={-90} width={22} height={18} rx={4} fill={C.creamDark} />
        <rect x={-368} y={-88} width={14} height={20} fill="#7A2A18" />
        <rect x={-380} y={-20} width={745} height={22} rx={8} fill="#3A3F5C" />
        <circle cx={-230} cy={5} r={52} fill={C.ink} />
        <circle cx={-230} cy={5} r={22} fill="#9AA0B5" />
        <circle cx={220} cy={5} r={52} fill={C.ink} />
        <circle cx={220} cy={5} r={22} fill="#9AA0B5" />
      </g>
    </g>
  );
};
