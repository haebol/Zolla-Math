import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface Clock1ComicSceneProps {
  sceneType: EpisodeSceneType;
  inkMode?: PrintInkMode;
}

const INK = '#141B29';

const LoopHair: React.FC<{ x?: number; y?: number; color?: string }> = ({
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

type StickPose =
  | 'sunglasses'
  | 'happy'
  | 'headband'
  | 'hero'
  | 'panic'
  | 'crying'
  | 'strain'
  | 'punch';

const Stickman: React.FC<{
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
  strokeColor?: string;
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
  strokeColor = INK,
}) => {
  const headR = 13.5;
  const isHero = pose === 'hero';
  const hasHeadband = pose === 'headband' || isHero || pose === 'punch';

  const resolvedArmL: [number, number] = armL ?? [-14, 24];
  const resolvedArmR: [number, number] = armR ?? [14, 10];
  const resolvedLegL: [number, number] = legL ?? [-9, 50];
  const resolvedLegR: [number, number] = legR ?? [9, 50];
  const shoeColor = isHero ? '#FACC15' : '#7C3AED';

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      {isHero && (
        <polygon
          points="-2,16 -22,34 -13,44 -1,31"
          fill="#EF4444"
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}

      {hasHeadband && (
        <path
          d={`M ${-headR + 1} -6 L ${-headR - 8} -9 Q ${-headR - 11} -6 ${-headR - 9} -2`}
          fill="none"
          stroke="#EF4444"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      )}

      <circle
        cx="0"
        cy="0"
        r={headR}
        fill="#FFFFFF"
        stroke={strokeColor}
        strokeWidth="2.8"
      />
      <LoopHair x={0} y={-headR} color={strokeColor} />

      {hasHeadband && (
        <path
          d={`M ${-headR + 0.5} -5.5 Q 0 -3.5 ${headR - 0.5} -5.5`}
          fill="none"
          stroke="#EF4444"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
      )}

      {sweat && (
        <path
          d="M 14 -10 Q 17 -6 15 -2 Q 12 -3 14 -10 Z"
          fill="#38BDF8"
          stroke={INK}
          strokeWidth="1.2"
        />
      )}

      {pose === 'sunglasses' && (
        <g>
          <rect x="-10" y="-4" width="9" height="6" rx="1" fill={INK} />
          <rect x="1" y="-4" width="9" height="6" rx="1" fill={INK} />
          <line x1="-1" y1="-1" x2="1" y2="-1" stroke={INK} strokeWidth="2" />
          <path d="M -5 6 Q 0 10 6 5" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {pose === 'happy' && (
        <g>
          <path d="M -7 -3 Q -4.5 -6 -2 -3" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 2 -3 Q 4.5 -6 7 -3" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -5 3 Q 0 10 5 3 Z" fill="#FCA5A5" stroke={INK} strokeWidth="1.6" />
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
          <ellipse cx="0" cy="6" rx="3.5" ry="4" fill="#FCA5A5" stroke={INK} strokeWidth="1.6" />
        </g>
      )}
      {pose === 'crying' && (
        <g>
          <path d="M -7 -2 L -3 0 L -7 2" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 7 -2 L 3 0 L 7 2" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M -5 3 L -6 11" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 5 3 L 6 11" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M -4 7 Q 0 4 4 7" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
      {pose === 'strain' && (
        <g>
          <path d="M -8 -3 L -3 -1 L -8 1" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 8 -3 L 3 -1 L 8 1" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -5 6 L -2 5 L 1 7 L 4 5 L 6 6" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}

      <line x1="0" y1={headR} x2="0" y2="36" stroke={strokeColor} strokeWidth="3.2" strokeLinecap="round" />
      <line x1="0" y1="20" x2={resolvedArmL[0]} y2={resolvedArmL[1]} stroke={strokeColor} strokeWidth="2.8" strokeLinecap="round" />
      <line x1="0" y1="20" x2={resolvedArmR[0]} y2={resolvedArmR[1]} stroke={strokeColor} strokeWidth="2.8" strokeLinecap="round" />
      <circle cx={resolvedArmL[0]} cy={resolvedArmL[1]} r="2.8" fill="#FFFFFF" stroke={strokeColor} strokeWidth="1.6" />
      <circle cx={resolvedArmR[0]} cy={resolvedArmR[1]} r="2.8" fill="#FFFFFF" stroke={strokeColor} strokeWidth="1.6" />
      <line x1="0" y1="36" x2={resolvedLegL[0]} y2={resolvedLegL[1]} stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
      <line x1="0" y1="36" x2={resolvedLegR[0]} y2={resolvedLegR[1]} stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
      <ellipse cx={resolvedLegL[0] - 1} cy={resolvedLegL[1] + 2} rx="5.5" ry="2.8" fill={shoeColor} stroke={INK} strokeWidth="1.5" />
      <ellipse cx={resolvedLegR[0] + 1} cy={resolvedLegR[1] + 2} rx="5.5" ry="2.8" fill={shoeColor} stroke={INK} strokeWidth="1.5" />
    </g>
  );
};

const SpeechBubble: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  tailX?: number;
  tailY?: number;
  fill?: string;
  stroke?: string;
  children: React.ReactNode;
}> = ({ x, y, w, h, tailX, tailY, fill = '#FFFFFF', stroke = INK, children }) => (
  <g>
    {tailX !== undefined && tailY !== undefined && (
      <polygon
        points={`${x + w * 0.35},${y + h - 2} ${tailX},${tailY} ${x + w * 0.55},${y + h - 2}`}
        fill={fill}
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    )}
    <rect x={x} y={y} width={w} height={h} rx="7" fill={fill} stroke={stroke} strokeWidth="2.2" />
    {tailX !== undefined && tailY !== undefined && (
      <rect x={x + w * 0.32} y={y + h - 5} width={w * 0.28} height={6} fill={fill} />
    )}
    {children}
  </g>
);

const AnalogClock: React.FC<{
  cx: number;
  cy: number;
  r: number;
  hour: number;
  minute: number;
  hideMinute?: boolean;
  highlightNums?: number[];
  highlightHalf?: boolean;
}> = ({
  cx,
  cy,
  r,
  hour,
  minute,
  hideMinute = false,
  highlightNums = [],
  highlightHalf = false,
}) => {
  const hourDeg = (hour % 12) * 30 + minute * 0.5;
  const minDeg = minute * 6;
  const hourRad = ((hourDeg - 90) * Math.PI) / 180;
  const minRad = ((minDeg - 90) * Math.PI) / 180;
  const hourLen = r * 0.5;
  const minLen = r * 0.74;

  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
      {highlightHalf && (
        <path
          d={`M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} Z`}
          fill="#FEF08A"
          opacity="0.7"
        />
      )}
      {[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((num) => {
        const deg = num * 30;
        const rad = ((deg - 90) * Math.PI) / 180;
        const tx = cx + r * 0.77 * Math.cos(rad);
        const ty = cy + r * 0.77 * Math.sin(rad);
        const isHi = highlightNums.includes(num);
        return (
          <text
            key={num}
            x={tx}
            y={ty + (r < 34 ? 2.5 : 3)}
            textAnchor="middle"
            fontSize={r < 34 ? '7.5' : isHi ? '10.5' : '8.5'}
            fontWeight="900"
            fill={isHi ? '#DC2626' : INK}
          >
            {num}
          </text>
        );
      })}
      {/* Minute hand (long blue) */}
      {!hideMinute && (
        <line
          x1={cx}
          y1={cy}
          x2={cx + minLen * Math.cos(minRad)}
          y2={cy + minLen * Math.sin(minRad)}
          stroke="#2563EB"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      )}
      {/* Hour hand (short red) */}
      <line
        x1={cx}
        y1={cy}
        x2={cx + hourLen * Math.cos(hourRad)}
        y2={cy + hourLen * Math.sin(hourRad)}
        stroke="#DC2626"
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      <circle cx={cx} cy={cy} r="2.8" fill={INK} />
    </g>
  );
};

export const Clock1ComicScene: React.FC<Clock1ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00. 1-2 시계 보기와 규칙 찾기 도감 설명서 */
    case 'clock1_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "바늘·몇시읽기 (5장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "그리기·30분점프 (4장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "시침·30분원리 (2장)"
        },
        {
          color: "#EA580C",
          tag: "함정·도전",
          rank: "★★★ SR",
          desc: "12시30분·추리 (4장)"
        },
        {
          color: "#0F172A",
          tag: "보스·칭찬",
          rank: "★★★★ SSR",
          desc: "최종보스·완주보상 (2장)"
        }
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={lightMode ? '#FFFFFF' : '#F8FAFC'} />

          {/* Header with Exact Bible Mini Mascot Jollaman */}
          <g transform="translate(28, 28) scale(0.7)">
            <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
            <path d="M 0 -14 C -2 -23, 8 -23, 5 -14" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
            <rect x="-10" y="-4" width="9" height="5" rx="1.2" fill={INK} />
            <rect x="1" y="-4" width="9" height="5" rx="1.2" fill={INK} />
            <path d="M -4 6 Q 0 9 4 6" fill="none" stroke={INK} strokeWidth="2" />
            <line x1="0" y1="14" x2="0" y2="36" stroke={INK} strokeWidth="4.2" strokeLinecap="round" />
            <path d="M 0 20 L 16 10" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <path d="M 0 20 L -14 26" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <line x1="0" y1="36" x2="-7" y2="52" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="0" y1="36" x2="7" y2="52" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            <ellipse cx="-9" cy="54" rx="5" ry="2.8" fill="#7C3AED" stroke={INK} strokeWidth="1.2" />
            <ellipse cx="9" cy="54" rx="5" ry="2.8" fill="#7C3AED" stroke={INK} strokeWidth="1.2" />
          </g>

          <text x="136" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            J-man 포카 도감!
          </text>
          <text x="136" y="40" textAnchor="middle" className="font-game" fontSize="9.8" fill="#EA580C">
            오늘도 숫자한테 당하는 J-man 모으기!
          </text>

          {/* 1. Order bar */}
          <rect x="12" y="54" width="220" height="30" rx="2" fill={guideShadow} />
          <rect x="10" y="52" width="220" height="30" rx="2" fill={lightMode ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2.2" />
          <text x="120" y="71" textAnchor="middle" className="font-game" fontSize="9.6" fill={INK}>
            순서: 짧은·긴바늘 → 몇시30분 → 완주
          </text>

          {/* 2. Role & Rarity Table */}
          <rect x="12" y="94" width="220" height="128" rx="2" fill={guideShadow} />
          <rect x="10" y="92" width="220" height="128" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="20" y="109" className="font-game" fontSize="10.5" fill={INK}>
            역할 &amp; 희귀도 피라미드 (표지 1 + 17장)
          </text>
          {legend.map((row, idx) => {
            const ry = 127 + idx * 20;
            return (
              <g key={row.tag}>
                <rect x="16" y={ry - 7.5} width="9" height="9" rx="1" fill={row.color} stroke={INK} strokeWidth="1.3" />
                <text x="29" y={ry} className="font-game" fontSize="8.8" fill={row.color}>
                  {row.tag}
                </text>
                <text x="76" y={ry} className="font-mono-num font-bold" fontSize="7.4" fill={INK}>
                  {row.rank}
                </text>
                <text x="129" y={ry} className="font-body font-bold" fontSize="8.2" fill="#475569">
                  {row.desc}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    case 'clock1_prereq_1to12':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#EFF6FF')} />
          <rect x="14" y="10" width="212" height="28" rx="6" fill="#DBEAFE" stroke={INK} strokeWidth="2" />
          <text x="120" y="29" textAnchor="middle" fontSize="12" fontWeight="900" fill="#1E40AF">
            시계 판 기준 4대장: 12 · 3 · 6 · 9!
          </text>

          <g transform="translate(0, 6)">
            <AnalogClock cx={120} cy={98} r={52} hour={12} minute={0} hideMinute highlightNums={[12, 3, 6, 9]} />
            <line x1="120" y1="54" x2="120" y2="142" stroke="#93C5FD" strokeWidth="1.5" strokeDasharray="3 3" />
            <line x1="76" y1="98" x2="164" y2="98" stroke="#93C5FD" strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx={120} cy={98} r="4" fill={INK} />
            <path d="M 156 54 A 46 46 0 0 1 174 84" fill="none" stroke="#2563EB" strokeWidth="2.4" />
            <polygon points="171,82 178,88 178,80" fill="#2563EB" />
          </g>

          <Stickman x={54} y={196} scale={0.76} pose="happy" armR={[18, -4]} />
          <SpeechBubble x={92} y={174} w={134} h={42} tailX={74} tailY={190}>
            <text x="159" y="192" textAnchor="middle" fontSize="10" fontWeight="900" fill={INK}>
              위 12 · 아래 6 · 오 3 · 왼 9!
            </text>
            <text x="159" y="207" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#2563EB">
              시계 방향으로 1→12 빙글!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 02. [선수학습] 둥근 시계 반 바퀴의 비밀! */
    case 'clock1_prereq_half':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#EFF6FF')} />
          <rect x="14" y="10" width="212" height="28" rx="6" fill="#DBEAFE" stroke={INK} strokeWidth="2" />
          <text x="120" y="29" textAnchor="middle" fontSize="12" fontWeight="900" fill="#1E40AF">
            12에서 6까지는 딱 반 바퀴(30분)!
          </text>

          <AnalogClock cx={74} cy={100} r={44} hour={12} minute={30} highlightHalf highlightNums={[12, 6]} />

          <g transform="translate(132, 56)">
            <rect x="0" y="0" width="94" height="90" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
            <text x="47" y="24" textAnchor="middle" fontSize="11" fontWeight="900" fill="#B45309">피자 딱 반쪽!</text>
            <text x="47" y="48" textAnchor="middle" fontSize="14" fontWeight="900" fill="#2563EB">12 → 6</text>
            <text x="47" y="68" textAnchor="middle" fontSize="12" fontWeight="900" fill="#DC2626">= 30분 (반)</text>
            <text x="47" y="83" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#64748B">한 바퀴=60분!</text>
          </g>

          <Stickman x={54} y={196} scale={0.76} pose="sunglasses" armR={[18, -4]} />
          <SpeechBubble x={92} y={174} w={134} h={42} tailX={74} tailY={190}>
            <text x="159" y="192" textAnchor="middle" fontSize="10" fontWeight="900" fill={INK}>
              반 바퀴만 돌았으니까
            </text>
            <text x="159" y="207" textAnchor="middle" fontSize="10" fontWeight="900" fill="#2563EB">
              ‘30분’을 ‘반’이라고도 불러!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 03. 짧은 바늘(시) vs 긴 바늘(분) 딱 구별! */
    case 'clock1_hands_role':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#FEFCE8')} />
          <rect x="14" y="10" width="212" height="28" rx="6" fill="#FEF08A" stroke={INK} strokeWidth="2" />
          <text x="120" y="29" textAnchor="middle" fontSize="12" fontWeight="900" fill="#92400E">
            짧은 바늘 = 시!  ·  긴 바늘 = 분!
          </text>

          <g transform="translate(18, 48)">
            <rect x="0" y="0" width="96" height="108" rx="8" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.2" />
            <text x="48" y="22" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#DC2626">짧은 바늘</text>
            <line x1="48" y1="68" x2="48" y2="42" stroke="#DC2626" strokeWidth="6" strokeLinecap="round" />
            <polygon points="41,44 55,44 48,32" fill="#DC2626" />
            <text x="48" y="88" textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>몇 시!</text>
            <text x="48" y="102" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#64748B">짧고 통통해!</text>
          </g>

          <g transform="translate(126, 48)">
            <rect x="0" y="0" width="96" height="108" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.2" />
            <text x="48" y="22" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#2563EB">긴 바늘</text>
            <line x1="48" y1="72" x2="48" y2="32" stroke="#2563EB" strokeWidth="3.5" strokeLinecap="round" />
            <polygon points="43,34 53,34 48,25" fill="#2563EB" />
            <text x="48" y="88" textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>몇 분!</text>
            <text x="48" y="102" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#64748B">길고 뾰족해!</text>
          </g>

          <Stickman x={54} y={196} scale={0.76} pose="hero" armR={[18, -4]} />
          <SpeechBubble x={92} y={174} w={134} h={42} tailX={74} tailY={190}>
            <text x="159" y="192" textAnchor="middle" fontSize="10" fontWeight="900" fill={INK}>
              두 바늘 키부터 비교해!
            </text>
            <text x="159" y="207" textAnchor="middle" fontSize="10" fontWeight="900" fill="#B45309">
              짧은 게 시, 긴 게 분!!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 04. 몇 시(정각) 읽기 */
    case 'clock1_oclock_read':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#EFF6FF')} />
          <rect x="14" y="10" width="212" height="28" rx="6" fill="#DBEAFE" stroke={INK} strokeWidth="2" />
          <text x="120" y="29" textAnchor="middle" fontSize="12" fontWeight="900" fill="#1E40AF">
            긴 바늘이 12를 가리키면 딱 정각!
          </text>

          <AnalogClock cx={74} cy={100} r={44} hour={4} minute={0} highlightNums={[12, 4]} />

          <g transform="translate(132, 56)">
            <rect x="0" y="0" width="94" height="90" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
            <text x="47" y="22" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#2563EB">긴 바늘 → 12</text>
            <text x="47" y="40" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#DC2626">짧은 바늘 → 4</text>
            <line x1="12" y1="48" x2="82" y2="48" stroke="#CBD5E1" strokeWidth="1.5" />
            <text x="47" y="74" textAnchor="middle" fontSize="20" fontWeight="900" fill="#15803D">4시!</text>
          </g>

          <Stickman x={54} y={196} scale={0.76} pose="happy" armR={[18, -4]} />
          <SpeechBubble x={92} y={174} w={134} h={42} tailX={74} tailY={190}>
            <text x="159" y="192" textAnchor="middle" fontSize="10" fontWeight="900" fill={INK}>
              긴 바늘이 12에 똑바로 서면
            </text>
            <text x="159" y="207" textAnchor="middle" fontSize="10" fontWeight="900" fill="#2563EB">
              짧은 바늘 숫자(4) → 4시!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 05. 12시(겹침) vs 6시(일직선) 깜짝 함정! */
    case 'clock1_oclock_special_trap':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#FEF2F2')} />
          <rect x="14" y="10" width="212" height="28" rx="6" fill="#FEE2E2" stroke={INK} strokeWidth="2" />
          <text x="120" y="29" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#B91C1C">
            바늘이 1개 같거나 일직선일 때 조심!!
          </text>

          <g transform="translate(14, 46)">
            <rect x="0" y="0" width="100" height="112" rx="8" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
            <AnalogClock cx={50} cy={46} r={34} hour={12} minute={0} highlightNums={[12]} />
            <text x="50" y="94" textAnchor="middle" fontSize="12" fontWeight="900" fill="#DC2626">12시 (겹침!)</text>
            <text x="50" y="107" textAnchor="middle" fontSize="8" fontWeight="800" fill="#475569">두 바늘이 모두 12에!</text>
          </g>

          <g transform="translate(126, 46)">
            <rect x="0" y="0" width="100" height="112" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.2" />
            <AnalogClock cx={50} cy={46} r={34} hour={6} minute={0} highlightNums={[12, 6]} />
            <text x="50" y="94" textAnchor="middle" fontSize="12" fontWeight="900" fill="#2563EB">6시 (일직선!)</text>
            <text x="50" y="107" textAnchor="middle" fontSize="8" fontWeight="800" fill="#475569">긴 12(위) · 짧은 6(아래)</text>
          </g>

          <Stickman x={50} y={196} scale={0.76} pose="panic" armR={[18, -6]} sweat />
          <SpeechBubble x={86} y={172} w={140} h={46} tailX={68} tailY={188}>
            <text x="156" y="191" textAnchor="middle" fontSize="9.5" fontWeight="900" fill={INK}>
              12에 둘 다 모이면 12시!
            </text>
            <text x="156" y="207" textAnchor="middle" fontSize="10" fontWeight="900" fill="#2563EB">
              위아래 쭉 일직선이면 6시!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 06. 몇 시 30분 읽기 */
    case 'clock1_half_read':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#FEFCE8')} />
          <rect x="14" y="10" width="212" height="28" rx="6" fill="#FEF08A" stroke={INK} strokeWidth="2" />
          <text x="120" y="29" textAnchor="middle" fontSize="12" fontWeight="900" fill="#92400E">
            긴 바늘이 6에 내려오면 ‘~시 30분’!
          </text>

          <AnalogClock cx={74} cy={100} r={44} hour={2} minute={30} highlightNums={[2, 6]} />

          <g transform="translate(132, 56)">
            <rect x="0" y="0" width="94" height="90" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
            <text x="47" y="22" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#2563EB">긴 바늘 → 6(30분)</text>
            <text x="47" y="40" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#DC2626">짧은 바늘 → 2·3 사이</text>
            <line x1="12" y1="48" x2="82" y2="48" stroke="#CBD5E1" strokeWidth="1.5" />
            <text x="47" y="74" textAnchor="middle" fontSize="16" fontWeight="900" fill="#B45309">2시 30분!</text>
          </g>

          <Stickman x={54} y={196} scale={0.76} pose="sunglasses" armR={[18, -4]} />
          <SpeechBubble x={92} y={174} w={134} h={42} tailX={74} tailY={190}>
            <text x="159" y="192" textAnchor="middle" fontSize="10" fontWeight="900" fill={INK}>
              긴 바늘이 아래 6이면
            </text>
            <text x="159" y="207" textAnchor="middle" fontSize="10" fontWeight="900" fill="#B45309">
              무조건 30분(반)이야!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 07. 30분일 때 짧은 바늘의 진짜 위치! */
    case 'clock1_half_hourhand_pos':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#ECFDF5')} />
          <rect x="14" y="10" width="212" height="28" rx="6" fill="#D1FAE5" stroke={INK} strokeWidth="2" />
          <text x="120" y="29" textAnchor="middle" fontSize="12" fontWeight="900" fill="#065F46">
            30분일 땐 짧은 바늘도 딱 반 걸어가!
          </text>

          <AnalogClock cx={74} cy={100} r={44} hour={2} minute={30} highlightNums={[2, 3]} />

          <g transform="translate(132, 54)">
            <rect x="0" y="0" width="94" height="94" rx="8" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
            <text x="47" y="22" textAnchor="middle" fontSize="10" fontWeight="900" fill="#065F46">시침 확대경!</text>
            <text x="26" y="54" textAnchor="middle" fontSize="16" fontWeight="900" fill="#2563EB">2</text>
            <circle cx="47" cy="49" r="6" fill="#EF4444" />
            <text x="68" y="54" textAnchor="middle" fontSize="16" fontWeight="900" fill="#94A3B8">3</text>
            <text x="47" y="76" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#059669">2와 3의 딱 중간!</text>
          </g>

          <Stickman x={54} y={196} scale={0.76} pose="happy" armR={[18, -4]} />
          <SpeechBubble x={92} y={174} w={134} h={42} tailX={74} tailY={190}>
            <text x="159" y="192" textAnchor="middle" fontSize="10" fontWeight="900" fill={INK}>
              분침이 반 바퀴 도는 동안
            </text>
            <text x="159" y="207" textAnchor="middle" fontSize="10" fontWeight="900" fill="#059669">
              시침도 다음 숫자 반 칸 이동!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 08. 함정! 2와 3 사이면 3시 30분? 땡!! */
    case 'clock1_half_hourhand_trap':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#FEF2F2')} />
          <rect x="14" y="10" width="212" height="28" rx="6" fill="#FEE2E2" stroke={INK} strokeWidth="2" />
          <text x="120" y="29" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#B91C1C">
            2와 3 사이면 3시 30분?! 큰일 날 소리!!
          </text>

          <AnalogClock cx={66} cy={100} r={42} hour={2} minute={30} highlightNums={[2, 3]} />

          <g transform="translate(120, 48)">
            <rect x="0" y="0" width="106" height="48" rx="7" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2" />
            <text x="53" y="20" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#DC2626">뒤 숫자 읽으면 땡!</text>
            <text x="53" y="39" textAnchor="middle" fontSize="14" fontWeight="900" fill="#94A3B8">3시 30분 ✕</text>
            <line x1="16" y1="34" x2="90" y2="34" stroke="#EF4444" strokeWidth="2.2" />

            <rect x="0" y="56" width="106" height="52" rx="7" fill="#ECFDF5" stroke="#16A34A" strokeWidth="2.4" />
            <text x="53" y="75" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#15803D">지나온 앞 숫자 읽기!</text>
            <text x="53" y="97" textAnchor="middle" fontSize="16" fontWeight="900" fill="#15803D">2시 30분 ◎</text>
          </g>

          <Stickman x={50} y={196} scale={0.76} pose="panic" armR={[18, -6]} sweat />
          <SpeechBubble x={86} y={172} w={140} h={46} tailX={68} tailY={188}>
            <text x="156" y="191" textAnchor="middle" fontSize="9.5" fontWeight="900" fill={INK}>
              아직 3시에 도착 안 했어!
            </text>
            <text x="156" y="207" textAnchor="middle" fontSize="10" fontWeight="900" fill="#DC2626">
              무조건 지나온 앞 숫자(2)!!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 09. 12시 30분 왕함정! */
    case 'clock1_12_30_trap':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#FEF2F2')} />
          <rect x="14" y="10" width="212" height="28" rx="6" fill="#FEE2E2" stroke={INK} strokeWidth="2" />
          <text x="120" y="29" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#B91C1C">
            12와 1 사이일 땐 1시 30분? 절대 아님!!
          </text>

          <AnalogClock cx={66} cy={100} r={42} hour={12} minute={30} highlightNums={[12, 1]} />

          <g transform="translate(120, 48)">
            <rect x="0" y="0" width="106" height="106" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
            <text x="53" y="20" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#DC2626">방향: 12 → 1 순서!</text>
            <text x="53" y="44" textAnchor="middle" fontSize="13" fontWeight="900" fill="#94A3B8">1시 30분 ✕</text>
            <line x1="18" y1="39" x2="88" y2="39" stroke="#EF4444" strokeWidth="2.2" />
            <text x="53" y="72" textAnchor="middle" fontSize="16" fontWeight="900" fill="#15803D">12시 30분 ✓</text>
            <text x="53" y="93" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#475569">12에서 출발했으니까!</text>
          </g>

          <Stickman x={50} y={196} scale={0.76} pose="headband" armR={[18, -4]} />
          <SpeechBubble x={86} y={172} w={140} h={46} tailX={68} tailY={188}>
            <text x="156" y="191" textAnchor="middle" fontSize="9.5" fontWeight="900" fill={INK}>
              숫자가 작다고 1 읽으면 땡!
            </text>
            <text x="156" y="207" textAnchor="middle" fontSize="10" fontWeight="900" fill="#DC2626">
              시계 도는 방향 지나온 12시!!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 10. 시계 바늘 직접 그리기 비법! */
    case 'clock1_draw_hands':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#ECFDF5')} />
          <rect x="14" y="10" width="212" height="28" rx="6" fill="#D1FAE5" stroke={INK} strokeWidth="2" />
          <text x="120" y="29" textAnchor="middle" fontSize="12" fontWeight="900" fill="#065F46">
            바늘 그리기! 7시 vs 7시 30분 차이!
          </text>

          <g transform="translate(14, 46)">
            <rect x="0" y="0" width="100" height="112" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
            <AnalogClock cx={50} cy={46} r={34} hour={7} minute={0} highlightNums={[12, 7]} />
            <text x="50" y="94" textAnchor="middle" fontSize="12" fontWeight="900" fill="#2563EB">7시</text>
            <text x="50" y="107" textAnchor="middle" fontSize="8" fontWeight="800" fill="#475569">짧은 바늘 7에 딱!</text>
          </g>

          <g transform="translate(126, 46)">
            <rect x="0" y="0" width="100" height="112" rx="8" fill="#FFFFFF" stroke="#059669" strokeWidth="2.4" />
            <AnalogClock cx={50} cy={46} r={34} hour={7} minute={30} highlightNums={[6, 7, 8]} />
            <text x="50" y="94" textAnchor="middle" fontSize="12" fontWeight="900" fill="#059669">7시 30분</text>
            <text x="50" y="107" textAnchor="middle" fontSize="8" fontWeight="900" fill="#DC2626">짧은 바늘 7·8 사이!</text>
          </g>

          <Stickman x={54} y={196} scale={0.76} pose="sunglasses" armR={[18, -4]} />
          <SpeechBubble x={92} y={174} w={134} h={42} tailX={74} tailY={190}>
            <text x="159" y="192" textAnchor="middle" fontSize="9.5" fontWeight="900" fill={INK}>
              30분 그릴 땐 짧은 바늘을
            </text>
            <text x="159" y="207" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#059669">
              꼭 7과 8 중간에 그려야 해!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 11. 숫자 시계(전자시계) ↔ 바늘 시계 짝꿍 */
    case 'clock1_digital_clock':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#EFF6FF')} />
          <rect x="14" y="10" width="212" height="28" rx="6" fill="#DBEAFE" stroke={INK} strokeWidth="2" />
          <text x="120" y="29" textAnchor="middle" fontSize="12" fontWeight="900" fill="#1E40AF">
            전자시계는 (:) 앞이 시, 뒤가 분!
          </text>

          <g transform="translate(16, 46)">
            <rect x="0" y="0" width="100" height="110" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <rect x="12" y="10" width="76" height="28" rx="5" fill="#0F172A" />
            <text x="50" y="30" textAnchor="middle" fontSize="16" fontWeight="900" fill="#4ADE80">5 : 00</text>
            <AnalogClock cx={50} cy={74} r={28} hour={5} minute={0} highlightNums={[12, 5]} />
          </g>

          <g transform="translate(124, 46)">
            <rect x="0" y="0" width="100" height="110" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <rect x="12" y="10" width="76" height="28" rx="5" fill="#0F172A" />
            <text x="50" y="30" textAnchor="middle" fontSize="16" fontWeight="900" fill="#FACC15">5 : 30</text>
            <AnalogClock cx={50} cy={74} r={28} hour={5} minute={30} highlightNums={[5, 6]} />
          </g>

          <Stickman x={54} y={196} scale={0.76} pose="happy" armR={[18, -4]} />
          <SpeechBubble x={92} y={174} w={134} h={42} tailX={74} tailY={190}>
            <text x="159" y="192" textAnchor="middle" fontSize="10" fontWeight="900" fill={INK}>
              5:00 = 5시 (긴 바늘 12)
            </text>
            <text x="159" y="207" textAnchor="middle" fontSize="10" fontWeight="900" fill="#2563EB">
              5:30 = 5시 30분 (긴 바늘 6)
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 12. 30분씩 · 1시간씩 점프 놀이! */
    case 'clock1_half_hour_jump':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#ECFDF5')} />
          <rect x="14" y="10" width="212" height="28" rx="6" fill="#D1FAE5" stroke={INK} strokeWidth="2" />
          <text x="120" y="29" textAnchor="middle" fontSize="12" fontWeight="900" fill="#065F46">
            30분이 2번 모이면 1시간 점프!
          </text>

          <g transform="translate(12, 48)">
            <rect x="0" y="0" width="66" height="104" rx="7" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <AnalogClock cx={33} cy={38} r={25} hour={3} minute={0} />
            <text x="33" y="84" textAnchor="middle" fontSize="12" fontWeight="900" fill="#2563EB">3시</text>

            <text x="72" y="54" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#DC2626">+30분</text>

            <rect x="76" y="0" width="66" height="104" rx="7" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <AnalogClock cx={109} cy={38} r={25} hour={3} minute={30} />
            <text x="109" y="84" textAnchor="middle" fontSize="11" fontWeight="900" fill="#B45309">3시 30분</text>

            <text x="148" y="54" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#DC2626">+30분</text>

            <rect x="152" y="0" width="64" height="104" rx="7" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" />
            <AnalogClock cx={184} cy={38} r={25} hour={4} minute={0} />
            <text x="184" y="84" textAnchor="middle" fontSize="12" fontWeight="900" fill="#059669">4시!</text>
          </g>

          <Stickman x={54} y={196} scale={0.76} pose="sunglasses" armR={[18, -4]} />
          <SpeechBubble x={92} y={174} w={134} h={42} tailX={74} tailY={190}>
            <text x="159" y="192" textAnchor="middle" fontSize="10" fontWeight="900" fill={INK}>
              3시 → 3시 30분 → 4시!
            </text>
            <text x="159" y="207" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#059669">
              반 바퀴 + 반 바퀴 = 1시간!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 13. 12시에서 1시간 뒤는 몇 시? */
    case 'clock1_12_to_1_jump':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#ECFDF5')} />
          <rect x="14" y="10" width="212" height="28" rx="6" fill="#D1FAE5" stroke={INK} strokeWidth="2" />
          <text x="120" y="29" textAnchor="middle" fontSize="12" fontWeight="900" fill="#065F46">
            시계는 12가 끝! 다음은 다시 1시!
          </text>

          <g transform="translate(18, 52)">
            <rect x="0" y="0" width="204" height="102" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
            <text x="102" y="34" textAnchor="middle" fontSize="17" fontWeight="900" fill={INK}>
              11시  →  <tspan fill="#DC2626">12시</tspan>  →  <tspan fill="#059669">1시!</tspan>
            </text>
            <text x="102" y="56" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#475569">
              (13시라고 쓰면 땡! 바늘 시계는 1~12만!)
            </text>
            <rect x="20" y="68" width="164" height="24" rx="5" fill="#ECFDF5" stroke="#059669" strokeWidth="1.6" />
            <text x="102" y="84" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#065F46">
              12시 30분 + 30분 = 1시!
            </text>
          </g>

          <Stickman x={54} y={196} scale={0.76} pose="happy" armR={[18, -4]} />
          <SpeechBubble x={92} y={174} w={134} h={42} tailX={74} tailY={190}>
            <text x="159" y="192" textAnchor="middle" fontSize="10" fontWeight="900" fill={INK}>
              12시에서 1시간 전은 11시,
            </text>
            <text x="159" y="207" textAnchor="middle" fontSize="10" fontWeight="900" fill="#059669">
              1시간 후는 다시 1시야!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 14. 하루 일과표와 시계 보기 */
    case 'clock1_daily_routine':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#EFF6FF')} />
          <rect x="14" y="10" width="212" height="28" rx="6" fill="#DBEAFE" stroke={INK} strokeWidth="2" />
          <text x="120" y="29" textAnchor="middle" fontSize="12" fontWeight="900" fill="#1E40AF">
            아침 8시 vs 밤 8시! 바늘 모양은 똑같아!
          </text>

          <g transform="translate(14, 46)">
            <rect x="0" y="0" width="100" height="112" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="2" />
            <circle cx="22" cy="20" r="8" fill="#FACC15" stroke="#D97706" strokeWidth="1.5" />
            <text x="64" y="24" textAnchor="middle" fontSize="10" fontWeight="900" fill="#B45309">아침 8시</text>
            <AnalogClock cx={50} cy={62} r={28} hour={8} minute={0} />
            <text x="50" y="103" textAnchor="middle" fontSize="9.5" fontWeight="900" fill={INK}>학교 가는 시간!</text>
          </g>

          <g transform="translate(126, 46)">
            <rect x="0" y="0" width="100" height="112" rx="8" fill="#1E293B" stroke={INK} strokeWidth="2" />
            <circle cx="22" cy="20" r="7" fill="#FDE047" />
            <text x="64" y="24" textAnchor="middle" fontSize="10" fontWeight="900" fill="#FDE047">밤 8시</text>
            <AnalogClock cx={50} cy={62} r={28} hour={8} minute={0} />
            <text x="50" y="103" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#FFFFFF">잘 준비하는 시간!</text>
          </g>

          <Stickman x={54} y={196} scale={0.76} pose="sunglasses" armR={[18, -4]} />
          <SpeechBubble x={92} y={174} w={134} h={42} tailX={74} tailY={190}>
            <text x="159" y="192" textAnchor="middle" fontSize="10" fontWeight="900" fill={INK}>
              시계는 하루에 두 번씩 도니까
            </text>
            <text x="159" y="207" textAnchor="middle" fontSize="10" fontWeight="900" fill="#2563EB">
              해·달 상황도 함께 봐!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 15. 긴 바늘이 사라졌다?! 시침 추리 퀴즈! */
    case 'clock1_missing_hand_quiz':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#F5F3FF')} />
          <rect x="14" y="10" width="212" height="28" rx="6" fill="#EDE9FE" stroke={INK} strokeWidth="2" />
          <text x="120" y="29" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#5B21B6">
            긴 바늘이 부러져도 몇 시 몇 분인지 안다!
          </text>

          <g transform="translate(14, 46)">
            <rect x="0" y="0" width="100" height="112" rx="8" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.2" />
            <AnalogClock cx={50} cy={46} r={34} hour={4} minute={30} hideMinute highlightNums={[4, 5]} />
            <text x="50" y="93" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#5B21B6">4와 5 한가운데!</text>
            <text x="50" y="107" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#15803D">→ 4시 30분!</text>
          </g>

          <g transform="translate(126, 46)">
            <rect x="0" y="0" width="100" height="112" rx="8" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.2" />
            <AnalogClock cx={50} cy={46} r={34} hour={9} minute={0} hideMinute highlightNums={[9]} />
            <text x="50" y="93" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#5B21B6">숫자 9에 딱!</text>
            <text x="50" y="107" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#2563EB">→ 딱 9시!</text>
          </g>

          <Stickman x={50} y={198} scale={0.74} pose="headband" armR={[18, -4]} />
          <SpeechBubble x={86} y={174} w={140} h={44} tailX={68} tailY={190}>
            <text x="156" y="193" textAnchor="middle" fontSize="9.5" fontWeight="900" fill={INK}>
              숫자에 딱 붙으면 정각!
            </text>
            <text x="156" y="208" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#7C3AED">
              두 숫자 딱 사이면 ~시 30분!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 16. 최종 보스! 1-2 시계 보기와 규칙 찾기 3관문 */
    case 'clock1_boss': {
      const lightMode = inkMode !== 'full';
      const bwMode = inkMode === 'bw_worksheet';
      const bossStroke = lightMode ? INK : '#FFFFFF';
      const bossTextColor = bwMode ? INK : lightMode ? '#B45309' : '#FDE047';
      const bossShadow = lightMode ? '#CBD5E1' : '#FACC15';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={lightMode ? '#FFFFFF' : '#0F172A'} />
          <polygon points="0,0 50,0 120,120 0,90" fill={lightMode ? '#F8FAFC' : '#1E293B'} opacity="0.65" />
          <polygon points="240,0 190,0 120,120 240,90" fill={lightMode ? '#F8FAFC' : '#1E293B'} opacity="0.65" />
          <path d="M 16 18 L 26 30 L 18 32 L 28 45" fill="none" stroke={bwMode ? INK : lightMode ? '#D97706' : '#FACC15'} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 224 18 L 214 30 L 222 32 L 212 45" fill="none" stroke={bwMode ? INK : lightMode ? '#D97706' : '#FACC15'} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="11.8" fill={bwMode ? INK : lightMode ? '#B45309' : '#FACC15'}>
            최종 보스! 시계 보기와 규칙 찾기 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              긴12 짧은8
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              몇 시?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              10·11사이
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              긴6 몇시?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              4시30분의
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              30분 뒤?
            </text>
          </g>

          {/* Exact Bible Hero Jollaman with yellow face outline & red headband */}
          <g transform="translate(36, 134) scale(0.76)">
            <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={lightMode ? INK : '#FACC15'} strokeWidth="3" />
            <path d="M 0 -14 C -2 -23, 8 -23, 5 -14" fill="none" stroke={lightMode ? INK : '#FACC15'} strokeWidth="2.4" strokeLinecap="round" />
            <rect x="-13" y="-7" width="26" height="4" rx="1" fill="#EF4444" />
            <path d="M -13 -5 L -22 -9 M -13 -3 L -21 -2" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="-4" cy="0" r="1.8" fill={INK} />
            <circle cx="4" cy="0" r="1.8" fill={INK} />
            <path d="M -4 6 Q 0 9 4 6" fill="none" stroke={INK} strokeWidth="1.8" />
            <line x1="0" y1="14" x2="0" y2="38" stroke={bossStroke} strokeWidth="4.4" strokeLinecap="round" />
            <path d="M 0 21 L 24 16" stroke={bossStroke} strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 0 21 L -14 29" stroke={bossStroke} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="0" y1="38" x2="-9" y2="55" stroke={bossStroke} strokeWidth="3.4" strokeLinecap="round" />
            <line x1="0" y1="38" x2="9" y2="55" stroke={bossStroke} strokeWidth="3.4" strokeLinecap="round" />
            <ellipse cx="-11" cy="57" rx="5.5" ry="3.2" fill="#7C3AED" stroke={lightMode ? INK : '#FFFFFF'} strokeWidth="1.2" />
            <ellipse cx="11" cy="57" rx="5.5" ry="3.2" fill="#7C3AED" stroke={lightMode ? INK : '#FFFFFF'} strokeWidth="1.2" />
          </g>

          <text x="144" y="120" textAnchor="middle" className="font-game" fontSize="11.2" fill={bossTextColor}>
            “짧은 바늘 사이·긴 바늘 6!”
          </text>

          {/* Crisp white podium for blank boxes */}
          <rect x="64" y="132" width="164" height="60" rx="2" fill={bossShadow} />
          <rect x="61" y="129" width="164" height="60" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <g transform="translate(91, 159)">
            <rect x="-18" y="-14" width="36" height="28" rx="2" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">
              ?
            </text>
          </g>
          <g transform="translate(143, 159)">
            <rect x="-18" y="-14" width="36" height="28" rx="2" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">
              ?
            </text>
          </g>
          <g transform="translate(195, 159)">
            <rect x="-18" y="-14" width="36" height="28" rx="2" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">
              ?
            </text>
          </g>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="12" fill={bossTextColor}>
            빈칸 3개 정답을 머릿속으로 외쳐 보자!
          </text>
        </svg>
      );
    }

    case 'clock1_praise':
    default: {
      const lightMode = inkMode !== 'full';
      const bwMode = inkMode === 'bw_worksheet';
      const goldAccent = bwMode ? INK : lightMode ? '#B45309' : '#FACC15';
      const goldText = bwMode ? INK : lightMode ? '#B45309' : '#FDE047';
      const rayFill = lightMode ? '#F8FAFC' : '#332C14';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={lightMode ? '#FFFFFF' : '#0F172A'} />

          <g opacity={lightMode ? '0.6' : '0.45'}>
            <polygon points="120,96 0,0 38,0" fill={rayFill} />
            <polygon points="120,96 76,0 112,0" fill={rayFill} />
            <polygon points="120,96 142,0 176,0" fill={rayFill} />
            <polygon points="120,96 208,0 240,0 240,34" fill={rayFill} />
            <polygon points="120,96 240,70 240,115" fill={rayFill} />
            <polygon points="120,96 0,68 0,112" fill={rayFill} />
          </g>

          <path d="M 8 20 L 8 8 L 20 8" fill="none" stroke={goldAccent} strokeWidth="2.4" />
          <path d="M 220 8 L 232 8 L 232 20" fill="none" stroke={goldAccent} strokeWidth="2.4" />
          <path d="M 8 210 L 8 222 L 20 222" fill="none" stroke={goldAccent} strokeWidth="2.4" />
          <path d="M 220 222 L 232 222 L 232 210" fill="none" stroke={goldAccent} strokeWidth="2.4" />

          <polygon
            points="103,28 106,14 114,22 120,12 126,22 134,14 137,28"
            fill={goldAccent}
            stroke={lightMode ? INK : '#FACC15'}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <text x="120" y="46" textAnchor="middle" className="font-game" fontSize="14.5" fill={goldText}>
            1학년 2학기 5단원 완주!!
          </text>

          {/* Exact Bible Champion Sunglasses Jollaman with gold halo & red hero cape */}
          <g transform="translate(64, 90)">
            <path d="M -16 24 Q 0 14 16 24 L 22 36 L -22 36 Z" fill="#EF4444" stroke={INK} strokeWidth="1.8" />
            <circle cx="0" cy="0" r="17" fill="#FFFFFF" stroke={goldAccent} strokeWidth="3.2" />
            <path d="M 0 -17 C -2 -26, 8 -26, 5 -17" fill="none" stroke={goldAccent} strokeWidth="2.4" strokeLinecap="round" />
            <rect x="-11" y="-5" width="9.5" height="5.5" rx="1.5" fill={INK} />
            <rect x="1.5" y="-5" width="9.5" height="5.5" rx="1.5" fill={INK} />
            <line x1="-1.5" y1="-2.2" x2="1.5" y2="-2.2" stroke={INK} strokeWidth="1.6" />
            <path d="M -5 6 Q 0 11 5 6" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M 14 21 L 26 8" stroke={goldAccent} strokeWidth="3.4" strokeLinecap="round" />
            <circle cx="27" cy="7" r="3.6" fill="#FFFFFF" stroke={goldAccent} strokeWidth="1.8" />
          </g>

          {/* Exact Bible Golden SSR Champion Trophy */}
          <g transform="translate(174, 88)">
            <path d="M -18 -14 C -30 -14, -30 4, -15 4" fill="none" stroke={goldAccent} strokeWidth="3" strokeLinecap="round" />
            <path d="M 18 -14 C 30 -14, 30 4, 15 4" fill="none" stroke={goldAccent} strokeWidth="3" strokeLinecap="round" />
            <path
              d="M -20 -18 L 20 -18 L 15 8 C 12 16, -12 16, -15 8 Z"
              fill={lightMode ? '#FEF08A' : '#FACC15'}
              stroke={INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <text x="0" y="-2" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
              SSR!
            </text>
            <rect x="-4" y="13" width="8" height="10" fill={goldAccent} stroke={INK} strokeWidth="1.6" />
            <rect x="-14" y="23" width="28" height="8" rx="1.5" fill={goldAccent} stroke={INK} strokeWidth="1.8" />
          </g>

          {/* Center-lower Master Certificate Box */}
          <rect x="23" y="121" width="198" height="68" rx="4" fill={lightMode ? '#CBD5E1' : '#000000'} />
          <rect x="20" y="118" width="198" height="68" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="119" y="138" textAnchor="middle" className="font-game" fontSize="10.8" fill="#1D4ED8">
            멋진 도전자, 시계 보기와 규칙 찾기 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="9.6" fill="#334155">
            1-2 시계 보기와 규칙 찾기 개념 포카 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 시계 마스터 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
