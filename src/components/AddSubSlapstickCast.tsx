import React from 'react';

export const INK = '#141B29';

export const LoopHair: React.FC<{ x?: number; y?: number; color?: string }> = ({
  x = 0,
  y = -13,
  color = INK,
}) => (
  <path
    d={`M ${x} ${y} C ${x - 2} ${y - 8}, ${x + 7} ${y - 8}, ${x + 4.5} ${y}`}
    fill="none"
    stroke={color}
    strokeWidth="2.2"
    strokeLinecap="round"
  />
);

export type StickPose =
  | 'sunglasses'
  | 'happy'
  | 'blush_happy'
  | 'headband'
  | 'hero'
  | 'panic'
  | 'crying'
  | 'strain'
  | 'punch'
  | 'angry'
  | 'sly'
  | 'sparkle'
  | 'angel'
  | 'dizzy';

export const Stickman: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  pose?: StickPose;
  armL?: [number, number];
  armR?: [number, number];
  legL?: [number, number];
  legR?: [number, number];
  sweat?: boolean;
  bump?: boolean;
  scarfColor?: string;
  shoeColor?: string;
  strokeColor?: string;
  bwMode?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  rotate = 0,
  pose = 'sunglasses',
  armL,
  armR,
  legL,
  legR,
  sweat = false,
  bump = false,
  scarfColor,
  shoeColor,
  strokeColor = INK,
  bwMode = false,
}) => {
  const headR = 13.5;
  const isHero = pose === 'hero';
  const hasHeadband = pose === 'headband' || isHero || pose === 'punch';

  const resolvedArmL: [number, number] = armL ?? [-14, 24];
  const resolvedArmR: [number, number] = armR ?? [14, 10];
  const resolvedLegL: [number, number] = legL ?? [-9, 50];
  const resolvedLegR: [number, number] = legR ?? [9, 50];
  const resolvedShoe =
    shoeColor ??
    (bwMode
      ? '#CBD5E1'
      : isHero
      ? '#FACC15'
      : scarfColor
      ? '#10B981'
      : '#7C3AED');

  const resolveArm = (pt: [number, number]): string => {
    const [ax, ay] = pt;
    if (ay < 8) {
      const midX = ax * 0.65 + (ax < 0 ? -8 : 8);
      const midY = (20 + ay) * 0.5 + 3;
      return `M 0 20 Q ${midX} ${midY} ${ax} ${ay}`;
    }
    return `M 0 20 L ${ax} ${ay}`;
  };

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      {/* Angel wings + halo */}
      {pose === 'angel' && (
        <g>
          <path
            d="M -4 20 Q -26 6 -23 24 Q -17 32 -4 26 Z"
            fill="#FFFFFF"
            stroke={strokeColor}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M 4 20 Q 26 6 23 24 Q 17 32 4 26 Z"
            fill="#FFFFFF"
            stroke={strokeColor}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <ellipse
            cx="0"
            cy="-22"
            rx="11"
            ry="3.5"
            fill="none"
            stroke={bwMode ? INK : '#F59E0B'}
            strokeWidth="2.6"
          />
        </g>
      )}

      {/* Body, arms, legs BEFORE head so raised arms never cross face */}
      <line x1="0" y1={headR} x2="0" y2="36" stroke={strokeColor} strokeWidth="3.2" strokeLinecap="round" />
      <path d={resolveArm(resolvedArmL)} fill="none" stroke={strokeColor} strokeWidth="2.8" strokeLinecap="round" />
      <path d={resolveArm(resolvedArmR)} fill="none" stroke={strokeColor} strokeWidth="2.8" strokeLinecap="round" />

      {/* Green/Custom scarf if buddy */}
      {scarfColor && (
        <g>
          <path
            d="M -7 15 Q 0 19 7 15 L 5 20 Q 0 22 -5 20 Z"
            fill={bwMode ? '#CBD5E1' : scarfColor}
            stroke={INK}
            strokeWidth="1.4"
          />
          <path
            d="M -3 19 L -10 27 L -4 28 L 0 20 Z"
            fill={bwMode ? '#CBD5E1' : scarfColor}
            stroke={INK}
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </g>
      )}

      <circle cx={resolvedArmL[0]} cy={resolvedArmL[1]} r="2.8" fill="#FFFFFF" stroke={strokeColor} strokeWidth="1.6" />
      {pose === 'punch' ? (
        <circle cx={resolvedArmR[0]} cy={resolvedArmR[1]} r="5.3" fill={bwMode ? '#E2E8F0' : '#EF4444'} stroke={INK} strokeWidth="1.8" />
      ) : (
        <circle cx={resolvedArmR[0]} cy={resolvedArmR[1]} r="2.8" fill="#FFFFFF" stroke={strokeColor} strokeWidth="1.6" />
      )}

      <line x1="0" y1="36" x2={resolvedLegL[0]} y2={resolvedLegL[1]} stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
      <line x1="0" y1="36" x2={resolvedLegR[0]} y2={resolvedLegR[1]} stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
      <ellipse cx={resolvedLegL[0] - 1} cy={resolvedLegL[1] + 2} rx="5.5" ry="2.8" fill={resolvedShoe} stroke={INK} strokeWidth="1.5" />
      <ellipse cx={resolvedLegR[0] + 1} cy={resolvedLegR[1] + 2} rx="5.5" ry="2.8" fill={resolvedShoe} stroke={INK} strokeWidth="1.5" />

      {/* Headband tails */}
      {hasHeadband && (
        <path
          d={`M ${-headR + 1} -6 L ${-headR - 8} -9 Q ${-headR - 11} -6 ${-headR - 9} -2`}
          fill="none"
          stroke={pose === 'punch' ? '#EF4444' : '#7C3AED'}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      )}

      {bump && (
        <path
          d="M -6 -13 Q -2 -23 3 -13"
          fill={bwMode ? '#E2E8F0' : '#FCA5A5'}
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      )}

      {/* Head circle */}
      <circle cx="0" cy="0" r={headR} fill="#FFFFFF" stroke={strokeColor} strokeWidth="2.8" />
      <LoopHair x={0} y={-headR} color={strokeColor} />

      {hasHeadband && (
        <path
          d={`M ${-headR + 0.5} -5.5 Q 0 -3.5 ${headR - 0.5} -5.5`}
          fill="none"
          stroke={pose === 'punch' ? '#EF4444' : '#7C3AED'}
          strokeWidth="3.6"
          strokeLinecap="round"
        />
      )}

      {sweat && (
        <path
          d="M 14 -10 Q 17 -6 15 -2 Q 12 -3 14 -10 Z"
          fill={bwMode ? '#E2E8F0' : '#38BDF8'}
          stroke={INK}
          strokeWidth="1.2"
        />
      )}

      {/* Expressions */}
      {(pose === 'sunglasses' || pose === 'sparkle') && (
        <g>
          {pose === 'sparkle' && (
            <path
              d="M -22 -14 L -20 -9 L -15 -7 L -20 -5 L -22 0 L -24 -5 L -29 -7 L -24 -9 Z"
              fill={bwMode ? '#FFFFFF' : '#FACC15'}
              stroke={bwMode ? INK : 'none'}
              strokeWidth="1"
            />
          )}
          <rect x="-10" y="-4" width="9" height="6" rx="1" fill={INK} />
          <rect x="1" y="-4" width="9" height="6" rx="1" fill={INK} />
          <line x1="-1" y1="-1" x2="1" y2="-1" stroke={INK} strokeWidth="2" />
          <path d="M -5 6 Q 0 10 6 5" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {(pose === 'happy' || pose === 'angel') && (
        <g>
          <path d="M -7 -3 Q -4.5 -6 -2 -3" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 2 -3 Q 4.5 -6 7 -3" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -5 3 Q 0 10 5 3 Z" fill={bwMode ? '#E2E8F0' : '#FCA5A5'} stroke={INK} strokeWidth="1.6" />
        </g>
      )}
      {pose === 'blush_happy' && (
        <g>
          <ellipse cx="-8.5" cy="2.5" rx="2.8" ry="1.8" fill={bwMode ? '#E2E8F0' : '#FDA4AF'} />
          <ellipse cx="8.5" cy="2.5" rx="2.8" ry="1.8" fill={bwMode ? '#E2E8F0' : '#FDA4AF'} />
          <polyline points="-8,-4 -3,-1 -8,2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="8,-4 3,-1 8,2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M -5 3.5 Q 0 10.5 5 3.5 Z" fill={bwMode ? '#E2E8F0' : '#FCA5A5'} stroke={INK} strokeWidth="1.6" />
        </g>
      )}
      {pose === 'sly' && (
        <g>
          <path d="M -8 -6 Q -4.5 -9 -1.5 -5.5" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 1.5 -5.5 Q 4.5 -9 8 -6" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <circle cx="-4.5" cy="-2" r="1.7" fill={INK} />
          <circle cx="4.5" cy="-2" r="1.7" fill={INK} />
          <path d="M -5 4.5 Q 0 9.5 6 3.5" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {pose === 'angry' && (
        <g>
          {/* Red anger vein mark */}
          <g stroke={bwMode ? INK : '#EF4444'} strokeWidth="1.8" fill="none" strokeLinecap="round">
            <path d="M -12 -14 Q -9 -11 -13 -8" />
            <path d="M -7 -16 Q -10 -12 -6 -9" />
          </g>
          <line x1="-8" y1="-5" x2="-2" y2="-2" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="8" y1="-5" x2="2" y2="-2" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="-4.8" cy="-0.5" r="1.7" fill={INK} />
          <circle cx="4.8" cy="-0.5" r="1.7" fill={INK} />
          <path d="M -5 7 Q 0 3.5 5 7" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {(pose === 'headband' || pose === 'hero' || pose === 'punch') && (
        <g>
          <line x1="-8" y1="-3" x2="-2" y2="-1" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="8" y1="-3" x2="2" y2="-1" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="-5" cy="1" r="1.6" fill={INK} />
          <circle cx="5" cy="1" r="1.6" fill={INK} />
          <path d="M -4 6 L 4 6" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {pose === 'panic' && (
        <g>
          <circle cx="-5" cy="-2" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <circle cx="5" cy="-2" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <circle cx="-5" cy="-2" r="1" fill={INK} />
          <circle cx="5" cy="-2" r="1" fill={INK} />
          <ellipse cx="0" cy="6" rx="3.5" ry="4" fill={bwMode ? '#E2E8F0' : '#FCA5A5'} stroke={INK} strokeWidth="1.6" />
        </g>
      )}
      {pose === 'crying' && (
        <g>
          <path d="M -7 -3 L -3.5 -0.5 L -7 2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 7 -3 L 3.5 -0.5 L 7 2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -7 2.5 L -11 12" stroke={bwMode ? '#64748B' : '#38BDF8'} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M 7 2.5 L 11 12" stroke={bwMode ? '#64748B' : '#38BDF8'} strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="-11.5" cy="15" r="1.5" fill={bwMode ? '#64748B' : '#38BDF8'} />
          <circle cx="11.5" cy="15" r="1.5" fill={bwMode ? '#64748B' : '#38BDF8'} />
          <ellipse cx="0" cy="7.5" rx="3" ry="2.2" fill={bwMode ? '#94A3B8' : '#EF4444'} />
        </g>
      )}
      {pose === 'strain' && (
        <g>
          <polyline points="-8,-4 -3,-1 -8,2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="8,-4 3,-1 8,2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M -4 6 Q 0 3 4 6" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        </g>
      )}
      {pose === 'dizzy' && (
        <g>
          <line x1="-7" y1="-4" x2="-3" y2="0" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
          <line x1="-3" y1="-4" x2="-7" y2="0" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
          <line x1="3" y1="-4" x2="7" y2="0" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
          <line x1="7" y1="-4" x2="3" y2="0" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
          <path d="M -4 6 Q -1.5 3.5 0 6 Q 1.5 8.5 4 6" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <ellipse cx="0" cy="-19" rx="13" ry="3.5" fill="none" stroke={bwMode ? INK : '#F59E0B'} strokeWidth="1.5" strokeDasharray="3 2" />
          <circle cx="-11" cy="-18" r="2" fill={bwMode ? '#FFFFFF' : '#FACC15'} stroke={INK} strokeWidth="1" />
          <circle cx="11" cy="-20" r="2" fill={bwMode ? '#FFFFFF' : '#FACC15'} stroke={INK} strokeWidth="1" />
        </g>
      )}
    </g>
  );
};

/* 3-2-4-03 스타일 감전 해골 J-man */
export const SkeletonJMan: React.FC<{
  x: number;
  y: number;
  scale?: number;
  bwMode?: boolean;
}> = ({ x, y, scale = 0.72, bwMode = false }) => {
  const skelStroke = bwMode ? INK : '#F8FAFC';
  const outline = INK;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Electric bolt */}
      <path
        d="M -22 -28 L -30 -16 L -20 -14 L -28 -2"
        fill="none"
        stroke={bwMode ? INK : '#FACC15'}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Shocked spiky hair */}
      <path d="M -10 -14 L -6 -22 L 0 -15 L 6 -22 L 10 -14" fill="none" stroke={outline} strokeWidth="2.4" strokeLinejoin="round" />
      {/* Spine + Ribs */}
      <line x1="0" y1="14" x2="0" y2="38" stroke={outline} strokeWidth="5.4" strokeLinecap="round" />
      <line x1="0" y1="14" x2="0" y2="38" stroke={skelStroke} strokeWidth="2.8" strokeLinecap="round" />
      {[21, 27, 33].map((ry, i) => (
        <g key={ry}>
          <line x1={-(8 - i)} y1={ry} x2={8 - i} y2={ry} stroke={outline} strokeWidth="4.2" strokeLinecap="round" />
          <line x1={-(8 - i)} y1={ry} x2={8 - i} y2={ry} stroke={skelStroke} strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
      {/* Arms + Legs */}
      <path d="M 0 19 L -18 11" stroke={outline} strokeWidth="4.4" strokeLinecap="round" />
      <path d="M 0 19 L -18 11" stroke={skelStroke} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 0 19 L 18 11" stroke={outline} strokeWidth="4.4" strokeLinecap="round" />
      <path d="M 0 19 L 18 11" stroke={skelStroke} strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="-19" cy="11" r="3.4" fill="#FFFFFF" stroke={outline} strokeWidth="1.6" />
      <circle cx="19" cy="11" r="3.4" fill="#FFFFFF" stroke={outline} strokeWidth="1.6" />
      <line x1="0" y1="38" x2="-10" y2="54" stroke={outline} strokeWidth="4.4" strokeLinecap="round" />
      <line x1="0" y1="38" x2="-10" y2="54" stroke={skelStroke} strokeWidth="2.2" strokeLinecap="round" />
      <line x1="0" y1="38" x2="10" y2="54" stroke={outline} strokeWidth="4.4" strokeLinecap="round" />
      <line x1="0" y1="38" x2="10" y2="54" stroke={skelStroke} strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="-12" cy="56" rx="6" ry="3.5" fill={bwMode ? '#CBD5E1' : '#7C3AED'} stroke={outline} strokeWidth="1.4" />
      <ellipse cx="12" cy="56" rx="6" ry="3.5" fill={bwMode ? '#CBD5E1' : '#7C3AED'} stroke={outline} strokeWidth="1.4" />
      {/* Skull Head */}
      <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={outline} strokeWidth="2.8" />
      <circle cx="-5" cy="-2" r="2.3" fill={outline} />
      <circle cx="5" cy="-2" r="2.3" fill={outline} />
      <path d="M -4 6 L 4 6" stroke={outline} strokeWidth="1.8" strokeLinecap="round" />
      <line x1="-2" y1="4.5" x2="-2" y2="7.5" stroke={outline} strokeWidth="1.3" />
      <line x1="2" y1="4.5" x2="2" y2="7.5" stroke={outline} strokeWidth="1.3" />
    </g>
  );
};

/* 3-2-4-14 스타일 좌절 Orz J-man */
export const OrzJMan: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  bwMode?: boolean;
}> = ({ x, y, scale = 0.95, flip = false, bwMode = false }) => {
  const sx = flip ? -scale : scale;
  return (
    <g transform={`translate(${x}, ${y}) scale(${sx}, ${scale})`}>
      {/* Gloom lines */}
      <line x1="4" y1="-24" x2="4" y2="-13" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="10" y1="-26" x2="10" y2="-14" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="16" y1="-23" x2="16" y2="-12" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
      {/* Kneeling legs */}
      <path d="M 8 8 L 4 17 L 13 17" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="15" cy="17" rx="3.8" ry="2.2" fill={bwMode ? '#CBD5E1' : '#7C3AED'} stroke={INK} strokeWidth="1.1" />
      <path d="M 11 7 L 7 16 L 17 16" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="19" cy="16" rx="4" ry="2.3" fill={bwMode ? '#CBD5E1' : '#7C3AED'} stroke={INK} strokeWidth="1.2" />
      {/* Slumped torso */}
      <path d="M 11 7 Q 1 -1 -10 4" fill="none" stroke={INK} strokeWidth="3.8" strokeLinecap="round" />
      {/* Arms on floor */}
      <path d="M -8 5 L -5 17" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="-5" cy="17.5" r="2.5" fill="#FFFFFF" stroke={INK} strokeWidth="1.3" />
      <path d="M -11 4 L -15 17" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="-15" cy="17.5" r="2.7" fill="#FFFFFF" stroke={INK} strokeWidth="1.3" />
      {/* Drooping crying head */}
      <g transform="translate(-20, 2)">
        <circle cx="0" cy="0" r="10.5" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
        <LoopHair x={0} y={-10.5} />
        <path d="M -5.5 -2.5 L -2.5 -0.5 L -5.5 1.5" fill="none" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
        <path d="M 5.5 -2.5 L 2.5 -0.5 L 5.5 1.5" fill="none" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
        <ellipse cx="-6" cy="4.5" rx="1.4" ry="2.2" fill={bwMode ? '#64748B' : '#38BDF8'} />
        <ellipse cx="0" cy="5.5" rx="2.6" ry="2" fill={bwMode ? '#94A3B8' : '#EF4444'} />
      </g>
    </g>
  );
};

/* 3-2-4-16 스타일 가랑이 찢김 J-man */
export const SplitsJMan: React.FC<{
  x: number;
  y: number;
  scale?: number;
  bwMode?: boolean;
}> = ({ x, y, scale = 0.9, bwMode = false }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <ellipse cx="-14" cy="-21" rx="1.8" ry="3" fill={bwMode ? '#E2E8F0' : '#38BDF8'} stroke={INK} strokeWidth="0.9" />
    <ellipse cx="14" cy="-21" rx="1.8" ry="3" fill={bwMode ? '#E2E8F0' : '#38BDF8'} stroke={INK} strokeWidth="0.9" />
    <line x1="0" y1="-6" x2="0" y2="10" stroke={INK} strokeWidth="3.2" />
    <line x1="0" y1="2" x2="-15" y2="-4" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
    <line x1="0" y1="2" x2="15" y2="-4" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
    <circle cx="-16" cy="-4.5" r="2.6" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
    <circle cx="16" cy="-4.5" r="2.6" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
    <line x1="0" y1="10" x2="-34" y2="22" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
    <line x1="0" y1="10" x2="34" y2="22" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
    <ellipse cx="-36" cy="23" rx="4.8" ry="2.7" fill={bwMode ? '#CBD5E1' : '#7C3AED'} stroke={INK} strokeWidth="1.3" />
    <ellipse cx="36" cy="23" rx="4.8" ry="2.7" fill={bwMode ? '#CBD5E1' : '#7C3AED'} stroke={INK} strokeWidth="1.3" />
    <circle cx="0" cy="-16" r="10.5" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
    <LoopHair x={0} y={-26.5} />
    <polyline points="-6,-19 -2,-17 -6,-15" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
    <polyline points="6,-19 2,-17 6,-15" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
    <path d="M -4 -11 Q 0 -13.5 4 -11" fill="none" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
  </g>
);

/* 졸라한글맨 스타일 주황 강아지 (낼름!) */
export const PuppyNelleum: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  bwMode?: boolean;
}> = ({ x, y, scale = 0.72, flip = false, bwMode = false }) => {
  const sx = flip ? -scale : scale;
  const fur = bwMode ? '#F1F5F9' : '#F59E0B';
  const ear = bwMode ? '#CBD5E1' : '#B45309';
  const belly = bwMode ? '#FFFFFF' : '#FEF3C7';
  const tongue = bwMode ? '#94A3B8' : '#EF4444';
  return (
    <g transform={`translate(${x}, ${y}) scale(${sx}, ${scale})`}>
      {/* Tail wagging */}
      <path d="M 24 4 Q 36 -4 34 -14" fill="none" stroke={fur} strokeWidth="5.5" strokeLinecap="round" />
      <path d="M 24 4 Q 36 -4 34 -14" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      {/* Back leg */}
      <path d="M 16 14 L 18 28 L 12 28" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="14" cy="29" rx="4.5" ry="2.5" fill={belly} stroke={INK} strokeWidth="1.5" />
      {/* Body */}
      <ellipse cx="8" cy="10" rx="18" ry="11" fill={fur} stroke={INK} strokeWidth="2" />
      <path d="M -4 8 Q -2 19 8 18 Q 2 10 -4 8 Z" fill={belly} stroke={INK} strokeWidth="1.2" />
      {/* Front leg */}
      <path d="M -4 16 L -4 28 L -10 28" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="-8" cy="29" rx="4.5" ry="2.5" fill={belly} stroke={INK} strokeWidth="1.5" />
      {/* Head */}
      <circle cx="-13" cy="-2" r="11.5" fill={fur} stroke={INK} strokeWidth="2" />
      {/* Snout */}
      <ellipse cx="-22" cy="1" rx="6.5" ry="4.5" fill={belly} stroke={INK} strokeWidth="1.7" />
      <circle cx="-26" cy="-1.5" r="2.2" fill={INK} />
      {/* Red Tongue (낼름!) */}
      <path d="M -25 2 Q -33 3 -31 8 Q -25 9 -21 4 Z" fill={tongue} stroke={INK} strokeWidth="1.3" />
      {/* Eye + Floppy ear */}
      <circle cx="-16" cy="-5" r="2.3" fill={INK} />
      <circle cx="-16.7" cy="-5.7" r="0.8" fill="#FFFFFF" />
      <ellipse cx="-7" cy="2" rx="4.5" ry="9" transform="rotate(-12 -7 2)" fill={ear} stroke={INK} strokeWidth="1.8" />
    </g>
  );
};

/* 졸라한글맨 스타일 인형 더미 (토끼·고양이·병아리) */
export const PlushiePile: React.FC<{
  x: number;
  y: number;
  bwMode?: boolean;
}> = ({ x, y, bwMode = false }) => (
  <g transform={`translate(${x}, ${y})`}>
    {/* Purple Cat */}
    <g transform="translate(-14, 16)">
      <polygon points="-7,-4 -6,-12 -1,-6" fill={bwMode ? '#E2E8F0' : '#C4B5FD'} stroke={INK} strokeWidth="1.4" />
      <polygon points="7,-4 6,-12 1,-6" fill={bwMode ? '#E2E8F0' : '#C4B5FD'} stroke={INK} strokeWidth="1.4" />
      <circle cx="0" cy="0" r="8" fill={bwMode ? '#E2E8F0' : '#C4B5FD'} stroke={INK} strokeWidth="1.6" />
      <circle cx="-2.5" cy="-1" r="1" fill={INK} />
      <circle cx="2.5" cy="-1" r="1" fill={INK} />
      <polygon points="0,1 -1.5,3 1.5,3" fill={bwMode ? INK : '#EC4899'} />
    </g>
    {/* Yellow Chick */}
    <g transform="translate(-2, 24)">
      <circle cx="0" cy="0" r="7.5" fill={bwMode ? '#F8FAFC' : '#FDE047'} stroke={INK} strokeWidth="1.6" />
      <circle cx="-2.5" cy="-1.5" r="1" fill={INK} />
      <circle cx="2.5" cy="-1.5" r="1" fill={INK} />
      <polygon points="-2,1 2,1 0,4" fill={bwMode ? '#94A3B8' : '#F97316'} stroke={INK} strokeWidth="1" />
    </g>
    {/* Pink Bunny */}
    <g transform="translate(0, 0)">
      <ellipse cx="-3" cy="-12" rx="2.5" ry="6.5" fill={bwMode ? '#F1F5F9' : '#F9A8D4'} stroke={INK} strokeWidth="1.4" />
      <ellipse cx="3" cy="-12" rx="2.5" ry="6.5" fill={bwMode ? '#F1F5F9' : '#F9A8D4'} stroke={INK} strokeWidth="1.4" />
      <circle cx="0" cy="-1" r="8" fill={bwMode ? '#F1F5F9' : '#F9A8D4'} stroke={INK} strokeWidth="1.6" />
      <circle cx="-2.5" cy="-2" r="1" fill={INK} />
      <circle cx="2.5" cy="-2" r="1" fill={INK} />
      <circle cx="0" cy="1.5" r="1.4" fill={bwMode ? INK : '#EC4899'} />
    </g>
  </g>
);

export const SpeechBubble: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  tailX?: number;
  tailY?: number;
  fill?: string;
  stroke?: string;
  children: React.ReactNode;
}> = ({ x, y, w, h, tailX, tailY, fill = '#FFFFFF', stroke = INK, children }) => {
  const hasTail = tailX !== undefined && tailY !== undefined;
  const side: 'left' | 'right' | 'top' | 'bottom' = !hasTail
    ? 'bottom'
    : tailX! < x
    ? 'left'
    : tailX! > x + w
    ? 'right'
    : tailY! < y
    ? 'top'
    : 'bottom';

  const midY = hasTail ? Math.max(y + 12, Math.min(y + h - 12, tailY!)) : y + h / 2;
  const midX = hasTail ? Math.max(x + 16, Math.min(x + w - 16, tailX!)) : x + w / 2;

  const tailPoints = !hasTail
    ? ''
    : side === 'left'
    ? `${x + 2},${midY - 5} ${tailX},${tailY} ${x + 2},${midY + 5}`
    : side === 'right'
    ? `${x + w - 2},${midY - 5} ${tailX},${tailY} ${x + w - 2},${midY + 5}`
    : side === 'top'
    ? `${midX - 6},${y + 2} ${tailX},${tailY} ${midX + 6},${y + 2}`
    : `${midX - 6},${y + h - 2} ${tailX},${tailY} ${midX + 6},${y + h - 2}`;

  return (
    <g>
      {hasTail && (
        <polygon
          points={tailPoints}
          fill={fill}
          stroke={stroke}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      <rect x={x} y={y} width={w} height={h} rx="7" fill={fill} stroke={stroke} strokeWidth="2.2" />
      {hasTail && side === 'left' && (
        <rect x={x - 1.5} y={midY - 4} width={4.5} height={8} fill={fill} />
      )}
      {hasTail && side === 'right' && (
        <rect x={x + w - 3} y={midY - 4} width={4.5} height={8} fill={fill} />
      )}
      {hasTail && side === 'top' && (
        <rect x={midX - 4.8} y={y - 1.5} width={9.6} height={4.5} fill={fill} />
      )}
      {hasTail && side === 'bottom' && (
        <rect x={midX - 4.8} y={y + h - 3} width={9.6} height={4.5} fill={fill} />
      )}
      {children}
    </g>
  );
};

export const PadlockBadge: React.FC<{ x: number; y: number; bwMode: boolean }> = ({ x, y, bwMode }) => (
  <g transform={`translate(${x}, ${y}) scale(0.58)`}>
    <path d="M -5 -4 L -5 -9 A 5 5 0 0 1 5 -9 L 5 -4" fill="none" stroke={bwMode ? INK : '#B45309'} strokeWidth="2.8" strokeLinecap="round" />
    <rect x="-8" y="-4" width="16" height="12" rx="3" fill={bwMode ? '#FFFFFF' : '#FACC15'} stroke={INK} strokeWidth="2" />
    <circle cx="0" cy="2" r="1.8" fill={INK} />
  </g>
);

export const SirenBadge: React.FC<{ x: number; y: number; bwMode: boolean; scale?: number }> = ({
  x,
  y,
  bwMode,
  scale = 0.85,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <line x1="-13" y1="-9" x2="-9" y2="-6" stroke={bwMode ? INK : '#EF4444'} strokeWidth="2" strokeLinecap="round" />
    <line x1="0" y1="-15" x2="0" y2="-10" stroke={bwMode ? INK : '#EF4444'} strokeWidth="2" strokeLinecap="round" />
    <line x1="13" y1="-9" x2="9" y2="-6" stroke={bwMode ? INK : '#EF4444'} strokeWidth="2" strokeLinecap="round" />
    <path d="M -7 2 L -6 -5 A 6 6 0 0 1 6 -5 L 7 2 Z" fill={bwMode ? '#FFFFFF' : '#EF4444'} stroke={INK} strokeWidth="1.8" />
    <rect x="-9" y="2" width="18" height="4.5" rx="1.5" fill={bwMode ? '#E2E8F0' : '#FACC15'} stroke={INK} strokeWidth="1.6" />
  </g>
);

export const ImpactStar: React.FC<{ x: number; y: number; bwMode: boolean; scale?: number }> = ({
  x,
  y,
  bwMode,
  scale = 0.85,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <polygon
      points="0,-10 3,-3 10,-4 4,2 7,9 0,5 -7,9 -4,2 -10,-4 -3,-3"
      fill={bwMode ? '#FFFFFF' : '#FACC15'}
      stroke={bwMode ? INK : '#DC2626'}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </g>
);
