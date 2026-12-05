import React from 'react';

export type HeroJManVariant =
  | 'super_stand'
  | 'super_fly'
  | 'spider_hang'
  | 'spider_web'
  | 'karate_kick'
  | 'iron_fly'
  | 'strange_shield'
  | 'strange_dual';

interface HeroJManProps {
  variant: HeroJManVariant;
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  bwMode?: boolean;
}

const INK = '#141B29';

const LoopHair: React.FC<{ x?: number; y?: number; color?: string }> = ({
  x = 0,
  y = -13.5,
  color = INK,
}) => (
  <path
    d={`M ${x} ${y} C ${x - 2} ${y - 7.5}, ${x + 6.5} ${y - 7.5}, ${x + 4} ${y}`}
    fill="none"
    stroke={color}
    strokeWidth="2.2"
    strokeLinecap="round"
  />
);

const MagicCircle: React.FC<{
  cx: number;
  cy: number;
  r: number;
  bwMode?: boolean;
}> = ({ cx, cy, r, bwMode = false }) => {
  const outer = bwMode ? INK : '#EA580C';
  const inner = bwMode ? '#64748B' : '#FACC15';
  const sq = r * 0.68;
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle cx="0" cy="0" r={r} fill="none" stroke={outer} strokeWidth="2.1" />
      <circle cx="0" cy="0" r={r * 0.72} fill="none" stroke={inner} strokeWidth="1.4" strokeDasharray="2.5 2" />
      <rect
        x={-sq}
        y={-sq}
        width={sq * 2}
        height={sq * 2}
        fill="none"
        stroke={outer}
        strokeWidth="1.4"
        transform="rotate(45)"
      />
      <circle cx="0" cy="0" r={r * 0.24} fill={inner} stroke={outer} strokeWidth="1" />
    </g>
  );
};

const WebLine: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  bwMode?: boolean;
}> = ({ x1, y1, x2, y2, bwMode = false }) => (
  <g>
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={bwMode ? INK : '#334155'}
      strokeWidth="3.4"
      strokeLinecap="round"
    />
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke="#FFFFFF"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </g>
);

export const HeroJMan: React.FC<HeroJManProps> = ({
  variant,
  x,
  y,
  scale = 1,
  flip = false,
  bwMode = false,
}) => {
  const red = bwMode ? '#E2E8F0' : '#EF4444';
  const darkRed = bwMode ? '#CBD5E1' : '#DC2626';
  const blue = bwMode ? '#94A3B8' : '#1D4ED8';
  const gold = bwMode ? '#F1F5F9' : '#FACC15';
  const cyan = bwMode ? '#CBD5E1' : '#38BDF8';
  const orange = bwMode ? '#475569' : '#EA580C';

  const sx = flip ? -scale : scale;
  const transform = `translate(${x}, ${y}) scale(${sx}, ${scale})`;

  switch (variant) {
    /* 1. 슈퍼 J-man 허리손 당당 포즈 (Screenshot_192223) */
    case 'super_stand':
      return (
        <g transform={transform}>
          {/* Red Cape behind */}
          <polygon
            points="-3,15 24,35 9,42 -3,31"
            fill={red}
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Subtle yellow power lines */}
          <line x1="-26" y1="-10" x2="-19" y2="-5" stroke={gold} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="26" y1="-10" x2="19" y2="-5" stroke={gold} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="-26" y1="8" x2="-19" y2="9" stroke={gold} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="26" y1="8" x2="19" y2="9" stroke={gold} strokeWidth="2.2" strokeLinecap="round" />

          {/* Legs & Red Boots */}
          <line x1="-5" y1="35" x2="-9" y2="50" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <line x1="5" y1="35" x2="9" y2="50" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <rect x="-15" y="45" width="11" height="8" rx="3" fill={darkRed} stroke={INK} strokeWidth="1.6" />
          <rect x="4" y="45" width="11" height="8" rx="3" fill={darkRed} stroke={INK} strokeWidth="1.6" />

          {/* Blue Suit Torso + Yellow Belt + J Diamond */}
          <rect x="-6.5" y="14" width="13" height="22" rx="6" fill={blue} stroke={INK} strokeWidth="2.2" />
          <rect x="-6.5" y="29" width="13" height="3.8" rx="1" fill={gold} stroke={INK} strokeWidth="1.3" />
          <polygon points="0,16 6.5,22 0,28 -6.5,22" fill={gold} stroke={INK} strokeWidth="1.4" />
          <text x="0" y="24.5" textAnchor="middle" className="font-game" fontSize="6.5" fill={INK}>
            J
          </text>

          {/* Arms on hips */}
          <path d="M -5 18 L -16 24 L -7 30" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 5 18 L 16 24 L 7 30" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="-7" cy="30" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
          <circle cx="7" cy="30" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />

          {/* Head */}
          <circle cx="0" cy="0" r="13.5" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
          <LoopHair x={0} y={-13.5} />
          <circle cx="-4.5" cy="-2" r="1.8" fill={INK} />
          <circle cx="4.5" cy="-2" r="1.8" fill={INK} />
          <path d="M -5 4.5 Q 0 9 5 4.5" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    /* 2. 슈퍼 J-man 가로 비행 (Screenshot_192407) */
    case 'super_fly':
      return (
        <g transform={transform}>
          {/* Speed lines trailing right */}
          <line x1="16" y1="6" x2="34" y2="6" stroke={bwMode ? '#94A3B8' : '#E2E8F0'} strokeWidth="2.6" strokeLinecap="round" />
          <line x1="20" y1="15" x2="36" y2="15" stroke={bwMode ? '#94A3B8' : '#CBD5E1'} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="14" y1="24" x2="32" y2="24" stroke={bwMode ? '#94A3B8' : '#E2E8F0'} strokeWidth="2.2" strokeLinecap="round" />

          {/* Billowing Red Cape above back */}
          <path
            d="M -2 12 L 24 1 L 20 18 L 2 18 Z"
            fill={red}
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Horizontal Blue Body + Legs + Red Boots */}
          <line x1="14" y1="17" x2="28" y2="14" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <line x1="14" y1="21" x2="28" y2="23" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="29" cy="14" rx="5.5" ry="3.2" fill={darkRed} stroke={INK} strokeWidth="1.5" />
          <ellipse cx="29" cy="23" rx="5.5" ry="3.2" fill={darkRed} stroke={INK} strokeWidth="1.5" />

          <rect x="-5" y="13" width="21" height="11" rx="5.5" fill={blue} stroke={INK} strokeWidth="2.2" />
          <rect x="8" y="13" width="3.5" height="11" fill={gold} stroke={INK} strokeWidth="1.2" />
          <polygon points="2,14.5 6.5,18.5 2,22.5 -2.5,18.5" fill={gold} stroke={INK} strokeWidth="1.3" />

          {/* Forward & trailing arms */}
          <line x1="-4" y1="16" x2="-24" y2="14" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="-25" cy="14" r="3" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          <line x1="2" y1="22" x2="14" y2="27" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="15" cy="27" r="2.6" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />

          {/* Head */}
          <circle cx="-11" cy="13" r="12.5" fill="#FFFFFF" stroke={INK} strokeWidth="2.7" />
          <LoopHair x={-11} y={0.5} />
          <line x1="-18" y1="9" x2="-12" y2="11" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
          <line x1="-4" y1="9" x2="-10" y2="11" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="-15" cy="12.5" r="1.7" fill={INK} />
          <circle cx="-7" cy="12.5" r="1.7" fill={INK} />
          <path d="M -16 18 Q -11 21 -6 17" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        </g>
      );

    /* 3. 스파이더 J-man 거미줄 매달리기 (Screenshot_192350) */
    case 'spider_hang':
      return (
        <g transform={transform}>
          {/* Diagonal Web anchored up-right */}
          <WebLine x1={11} y1={-2} x2={26} y2={-32} bwMode={bwMode} />
          <circle cx="26" cy="-32" r="3.2" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />

          {/* Crouch Spider Legs */}
          <path d="M -3 33 L -15 39 L -11 50" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 3 33 L 15 39 L 11 50" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="-11" cy="51" rx="5.5" ry="2.8" fill={darkRed} stroke={INK} strokeWidth="1.5" />
          <ellipse cx="11" cy="51" rx="5.5" ry="2.8" fill={darkRed} stroke={INK} strokeWidth="1.5" />

          {/* Red Spider Suit Torso */}
          <rect x="-5.5" y="14" width="11" height="21" rx="5.5" fill={red} stroke={INK} strokeWidth="2.2" />
          <circle cx="0" cy="23" r="2.2" fill={INK} />

          {/* Arms (Right holding web, Left pointing) */}
          <path d="M 4 17 Q 16 14 14 2" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="14" cy="2" r="2.8" fill={darkRed} stroke={INK} strokeWidth="1.5" />
          <line x1="-4" y1="20" x2="-19" y2="22" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="-20" cy="22" r="2.8" fill={darkRed} stroke={INK} strokeWidth="1.5" />

          {/* Red Spider Mask Head */}
          <circle cx="0" cy="0" r="13.5" fill={red} stroke={INK} strokeWidth="2.8" />
          <polygon points="-9,-4 -2,-1 -5,4" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          <polygon points="9,-4 2,-1 5,4" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        </g>
      );

    /* 4. 스파이더 J-man 거미줄 4방향 발사 (Screenshot_192234) */
    case 'spider_web':
      return (
        <g transform={transform}>
          {/* Four shooting webs */}
          <WebLine x1={-16} y1={14} x2={-31} y2={-4} bwMode={bwMode} />
          <WebLine x1={-16} y1={18} x2={-32} y2={23} bwMode={bwMode} />
          <WebLine x1={16} y1={14} x2={31} y2={-4} bwMode={bwMode} />
          <WebLine x1={16} y1={18} x2={32} y2={23} bwMode={bwMode} />

          {/* Wide crouch legs */}
          <path d="M -3 33 L -15 39 L -10 50" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 3 33 L 15 39 L 10 50" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="-10" cy="51" rx="5.5" ry="2.8" fill={darkRed} stroke={INK} strokeWidth="1.5" />
          <ellipse cx="10" cy="51" rx="5.5" ry="2.8" fill={darkRed} stroke={INK} strokeWidth="1.5" />

          {/* Red Spider Suit Torso */}
          <rect x="-5.5" y="14" width="11" height="21" rx="5.5" fill={red} stroke={INK} strokeWidth="2.2" />
          <circle cx="0" cy="23" r="2.2" fill={INK} />

          {/* Outstretched shooting arms */}
          <line x1="-5" y1="19" x2="-16" y2="16" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="-17" cy="16" r="3" fill={darkRed} stroke={INK} strokeWidth="1.5" />
          <line x1="5" y1="19" x2="16" y2="16" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="17" cy="16" r="3" fill={darkRed} stroke={INK} strokeWidth="1.5" />

          {/* Red Spider Mask Head */}
          <circle cx="0" cy="0" r="13.5" fill={red} stroke={INK} strokeWidth="2.8" />
          <polygon points="-9,-4 -2,-1 -5,4" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          <polygon points="9,-4 2,-1 5,4" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        </g>
      );

    /* 5. 태권도/가라데 발차기 J-man (Screenshot_192208) */
    case 'karate_kick':
      return (
        <g transform={transform}>
          {/* High Side-Kick Leg (to the right by default, flip=true kicks left) */}
          <path d="M 2 30 L 28 16" stroke={INK} strokeWidth="5.2" strokeLinecap="round" />
          <path d="M 2 30 L 28 16" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          <ellipse cx="30" cy="15" rx="6" ry="3.2" transform="rotate(-25 30 15)" fill={darkRed} stroke={INK} strokeWidth="1.6" />

          {/* Support Bent Leg */}
          <path d="M -3 33 L -12 40 L -8 50" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="-8" cy="51" rx="5.5" ry="2.8" fill={darkRed} stroke={INK} strokeWidth="1.5" />

          {/* White Dobok Jacket + Black Belt */}
          <polygon
            points="-8,14 8,14 10,34 -10,34"
            fill="#FFFFFF"
            stroke={INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <line x1="-5" y1="14" x2="2" y2="27" stroke={INK} strokeWidth="1.6" />
          <line x1="5" y1="14" x2="-1" y2="24" stroke={INK} strokeWidth="1.6" />
          <rect x="-10" y="27" width="20" height="4" rx="1" fill={INK} />

          {/* Guard Fists (curved clear of head) */}
          <path d="M 7 18 Q 16 17 15 11" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="15" cy="11" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          <path d="M -7 19 L -18 24" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="-18" cy="24" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />

          {/* Flying Headband Tails */}
          <path d="M -13 -5 L -24 -8 M -13 -3 L -22 -1" stroke={red} strokeWidth="2.8" strokeLinecap="round" />

          {/* Head with Red Headband + Fierce Grin */}
          <circle cx="0" cy="0" r="13.5" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
          <path d="M -13 -5.5 Q 0 -3.5 13 -5.5" fill="none" stroke={red} strokeWidth="3.8" strokeLinecap="round" />
          <line x1="-8" y1="-2" x2="-2" y2="0" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <line x1="8" y1="-2" x2="2" y2="0" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <circle cx="-4.5" cy="1.5" r="1.6" fill={INK} />
          <circle cx="4.5" cy="1.5" r="1.6" fill={INK} />
          <path d="M -5 6 Q 0 10 5 6 Z" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
        </g>
      );

    /* 6. 아이언 J-man 제트 분사 (Screenshot_192323) */
    case 'iron_fly':
      return (
        <g transform={transform}>
          {/* Blue Jet Thrusters below Yellow Boots */}
          <polygon points="-9,48 -13,62 -4,48" fill={cyan} />
          <polygon points="7,48 3,62 12,48" fill={cyan} />

          {/* Legs & Yellow Boots */}
          <line x1="-5" y1="34" x2="-7" y2="45" stroke={darkRed} strokeWidth="3.8" strokeLinecap="round" />
          <line x1="5" y1="34" x2="7" y2="45" stroke={darkRed} strokeWidth="3.8" strokeLinecap="round" />
          <rect x="-11" y="42" width="8" height="7" rx="2.5" fill={gold} stroke={INK} strokeWidth="1.6" />
          <rect x="3" y="42" width="8" height="7" rx="2.5" fill={gold} stroke={INK} strokeWidth="1.6" />

          {/* Red Armor Torso + Glowing Arc Reactor */}
          <rect x="-7" y="14" width="14" height="21" rx="6" fill={darkRed} stroke={INK} strokeWidth="2.2" />
          <circle cx="0" cy="21" r="4.5" fill={gold} stroke={INK} strokeWidth="1.5" />
          <circle cx="0" cy="21" r="2.4" fill={cyan} />

          {/* Outstretched Arms with Yellow Repulsors */}
          <line x1="-6" y1="18" x2="-20" y2="18" stroke={darkRed} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="-21" cy="18" r="3.6" fill={gold} stroke={INK} strokeWidth="1.6" />
          <line x1="6" y1="18" x2="18" y2="25" stroke={darkRed} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="19" cy="26" r="3.4" fill={gold} stroke={INK} strokeWidth="1.6" />

          {/* Iron Helmet + Gold Faceplate */}
          <circle cx="0" cy="0" r="13.5" fill={darkRed} stroke={INK} strokeWidth="2.8" />
          <path
            d="M -8 -6 L -3 -6 L -2 -4 L 2 -4 L 3 -6 L 8 -6 L 8 6 Q 0 11 -8 6 Z"
            fill={gold}
            stroke={INK}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <rect x="-6.5" y="-2" width="4.5" height="2.2" rx="1" fill={INK} />
          <rect x="2" y="-2" width="4.5" height="2.2" rx="1" fill={INK} />
        </g>
      );

    /* 7. 닥터스트레인지 J-man 한 손 마법진 (Screenshot_192254) */
    case 'strange_shield':
      return (
        <g transform={transform}>
          {/* Red Cloak behind */}
          <polygon
            points="-8,14 8,14 16,42 -16,42"
            fill={darkRed}
            stroke={INK}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />

          {/* Legs & Blue Shoes */}
          <line x1="-5" y1="35" x2="-6" y2="49" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <line x1="5" y1="35" x2="6" y2="49" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="-8" cy="50" rx="5.5" ry="2.8" fill={blue} stroke={INK} strokeWidth="1.5" />
          <ellipse cx="8" cy="50" rx="5.5" ry="2.8" fill={blue} stroke={INK} strokeWidth="1.5" />

          {/* Blue Tunic + Gold Eye Medallion */}
          <rect x="-5.5" y="14" width="11" height="23" rx="5.5" fill={blue} stroke={INK} strokeWidth="2" />
          <circle cx="0" cy="21" r="3.6" fill={gold} stroke={orange} strokeWidth="1.5" />

          {/* Outstretched Magic Arm + Magic Circle */}
          <line x1="5" y1="19" x2="21" y2="19" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <MagicCircle cx={23} cy={19} r={11.5} bwMode={bwMode} />
          <line x1="-5" y1="19" x2="-11" y2="27" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />

          {/* Hair Hood + White Face */}
          <circle cx="0" cy="-1" r="14.5" fill={INK} />
          <circle cx="0" cy="0.5" r="11.5" fill="#FFFFFF" />
          <path d="M -5 -4 Q 0 -7 5 -4" fill="none" stroke={INK} strokeWidth="2.2" />
          <circle cx="-4" cy="-1.5" r="1.7" fill={INK} />
          <circle cx="4" cy="-1.5" r="1.7" fill={INK} />
          <path d="M -4.5 4.5 Q 0 8 4.5 4.5" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      );

    /* 8. 닥터스트레인지 J-man 공중부양 쌍마법진 + 헤일로 (Screenshot_192308) */
    case 'strange_dual':
    default:
      return (
        <g transform={transform}>
          {/* Floating Orange Halo Ring above head */}
          <ellipse cx="0" cy="-21" rx="18" ry="4.5" fill="none" stroke={orange} strokeWidth="3.2" />
          <ellipse cx="0" cy="-21" rx="18" ry="4.5" fill="none" stroke={gold} strokeWidth="1.5" strokeDasharray="3 3" />

          {/* Red Cloak behind */}
          <polygon
            points="-8,14 8,14 17,40 -17,40"
            fill={darkRed}
            stroke={INK}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />

          {/* Hovering Legs */}
          <path d="M -5 35 L -11 45 L -7 50" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="5" y1="35" x2="7" y2="49" stroke={INK} strokeWidth="3" strokeLinecap="round" />

          {/* Blue Tunic + Gold Eye Medallion */}
          <rect x="-5.5" y="14" width="11" height="22" rx="5.5" fill={blue} stroke={INK} strokeWidth="2" />
          <circle cx="0" cy="21" r="3.5" fill={gold} stroke={orange} strokeWidth="1.5" />

          {/* Dual Arms + Dual Magic Shields */}
          <line x1="-5" y1="19" x2="-19" y2="18" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          <line x1="5" y1="19" x2="18" y2="15" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          <MagicCircle cx={-21} cy={18} r={10.5} bwMode={bwMode} />
          <MagicCircle cx={20} cy={14} r={9.5} bwMode={bwMode} />

          {/* Hair Hood + White Face */}
          <circle cx="0" cy="-1" r="14.5" fill={INK} />
          <circle cx="0" cy="0.5" r="11.5" fill="#FFFFFF" />
          <circle cx="-4" cy="-1.5" r="1.7" fill={INK} />
          <circle cx="4" cy="-1.5" r="1.7" fill={INK} />
          <path d="M -4.5 4.5 Q 0 8 4.5 4.5" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      );
  }
};
