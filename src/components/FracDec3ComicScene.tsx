import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface FracDec3ComicSceneProps {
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

const SvgFrac: React.FC<{
  x: number;
  y: number;
  num: string | number;
  den: string | number;
  scale?: number;
  numColor?: string;
  denColor?: string;
}> = ({ x, y, num, den, scale = 1, numColor = '#EA580C', denColor = '#1D4ED8' }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <text x="0" y="-4" textAnchor="middle" className="font-game" fontSize="14" fill={numColor}>
      {num}
    </text>
    <line x1="-10" y1="0" x2="10" y2="0" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />
    <text x="0" y="14" textAnchor="middle" className="font-game" fontSize="14" fill={denColor}>
      {den}
    </text>
  </g>
);

export const FracDec3ComicScene: React.FC<FracDec3ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const softBg = (color: string) => (isInkSaving ? '#FFFFFF' : color);

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'fracdec3_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "분수·소수기초 (4장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "짝꿍·단위·합체 (4장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "분모=분자·0.1 (2장)"
        },
        {
          color: "#EA580C",
          tag: "함정",
          rank: "★★★ SR",
          desc: "남은칸·단위·비교 (3장)"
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
            순서: 똑같이분수 → 단위분수 → 소수
          </text>

          {/* 2. Role & Rarity Table */}
          <rect x="12" y="94" width="220" height="128" rx="2" fill={guideShadow} />
          <rect x="10" y="92" width="220" height="128" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="20" y="109" className="font-game" fontSize="10.5" fill={INK}>
            역할 &amp; 희귀도 피라미드 (표지 1 + 15장)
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

    /* 03: 분수의 뜻 3/4 (웜 옐로우 + 3-2-4 레전드 엄마·아기 어부바!) */
    case 'fracdec3_meaning':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#FEF9C3')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.6" />

          <text x="120" y="25" textAnchor="middle" className="font-game" fontSize="14.5" fill="#92400E">
            분(分) = 나눌 분! 4조각 중 3!
          </text>

          {/* Left: Mom (분모) piggybacking smiling Baby (분자) — exact 3-2-4 vibe */}
          <g transform="translate(56, 108)">
            {/* Mom dress body */}
            <path d="M -12 18 L 12 18 L 18 52 L -18 52 Z" fill={softBg('#EC4899')} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
            <line x1="-8" y1="52" x2="-10" y2="82" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="8" y1="52" x2="10" y2="82" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            {/* Mom head */}
            <circle cx="0" cy="-2" r="16" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
            <path d="M -7 -4 Q -4 -8 -1 -4 M 1 -4 Q 4 -8 7 -4" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
            <path d="M -6 5 Q 0 11 6 5" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
            {/* Ribbon */}
            <polygon points="10,-16 20,-22 18,-10" fill="#EC4899" stroke={INK} strokeWidth="1.6" />
            {/* Baby held up on shoulder */}
            <g transform="translate(22, -26)">
              <circle cx="0" cy="-14" r="11.5" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
              <LoopHair x={0} y={-25.5} />
              <circle cx="-4" cy="-15" r="1.5" fill={INK} />
              <circle cx="4" cy="-15" r="1.5" fill={INK} />
              <path d="M -4 -9 Q 0 -5 4 -9" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
              <rect x="-8" y="-2" width="16" height="22" rx="6" fill={softBg('#FDBA74')} stroke={INK} strokeWidth="2.2" />
            </g>
            {/* Mom arm lifting baby */}
            <path d="M 10 22 L 22 -2" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          </g>

          {/* Right: Giant Anatomy Fraction Box */}
          <rect x="125" y="54" width="102" height="92" rx="6" fill={INK} />
          <rect x="121" y="50" width="102" height="92" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
          <SvgFrac x={156} y={96} num={3} den={4} scale={1.75} numColor="#EA580C" denColor="#1D4ED8" />
          <text x="198" y="81" textAnchor="middle" className="font-game" fontSize="10.2" fill="#EA580C">분자</text>
          <text x="198" y="93" textAnchor="middle" className="font-game" fontSize="8.8" fill="#EA580C">(부분)</text>
          <line x1="176" y1="96" x2="216" y2="96" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3 2" />
          <text x="198" y="114" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">분모</text>
          <text x="198" y="126" textAnchor="middle" className="font-game" fontSize="8.8" fill="#1D4ED8">(전체)</text>

          {/* Mini 4-bar visual */}
          <g transform="translate(122, 154)">
            {[0, 1, 2, 3].map((i) => (
              <rect
                key={i}
                x={i * 25}
                y="0"
                width="25"
                height="24"
                fill={i < 3 ? '#FB923C' : '#FFFFFF'}
                stroke={INK}
                strokeWidth="2.2"
              />
            ))}
          </g>

          <text x="120" y="215" textAnchor="middle" className="font-game" fontSize="12.2" fill="#92400E">
            엄마(분모 4)가 아기(분자 3)를 어부바!
          </text>
        </svg>
      );

    /* 04: 분수 읽기·쓰기 (스카이 블루 + 로켓 밑→위 발사!) */
    case 'fracdec3_read_write':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.6" />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="14.2" fill="#1D4ED8">
            읽을 땐 무조건 밑 → 위!!
          </text>

          {/* Giant 3/5 card */}
          <rect x="20" y="40" width="90" height="98" rx="6" fill={INK} />
          <rect x="16" y="36" width="90" height="98" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
          <SvgFrac x={61} y={85} num={3} den={5} scale={2.05} numColor="#EA580C" denColor="#1D4ED8" />

          {/* Big rocket arrow launching UP */}
          <path d="M 122 136 L 122 54" stroke="#DC2626" strokeWidth="5.5" strokeLinecap="round" />
          <polygon points="122,38 110,59 134,59" fill="#DC2626" />
          <text x="122" y="152" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            밑에서 위로!
          </text>

          {/* Big reading badge */}
          <rect x="142" y="46" width="88" height="58" rx="6" fill={INK} />
          <rect x="138" y="42" width="88" height="58" rx="6" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2.6" />
          <text x="182" y="79" textAnchor="middle" className="font-game" fontSize="18.5" fill="#1D4ED8">
            5분의 3
          </text>

          {/* Write order mini badge */}
          <rect x="138" y="110" width="88" height="34" rx="4" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
          <text x="182" y="131" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">
            ① ─ ② 5 ③ 3
          </text>

          <Stickman x={54} y={152} scale={0.75} pose="headband" armL={[-13, 18]} armR={[20, -4]} />
          <text x="150" y="177" textAnchor="middle" className="font-game" fontSize="12.5" fill="#DC2626">
            “3분의 5 라고 하면 땡!”
          </text>

          <text x="120" y="215" textAnchor="middle" className="font-game" fontSize="12" fill="#1E40AF">
            아래 분모(5)부터 불러서 “5분의 3”!
          </text>
        </svg>
      );

    /* 05: [함정] 색칠한 부분 vs 남은 부분 (볼드 로즈 + 경고줄) */
    case 'fracdec3_shaded_trap':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#FFF1F2')} />
          {!isInkSaving && (
            <g>
              <rect x="0" y="0" width="240" height="10" fill="#DC2626" />
              {[0, 28, 56, 84, 112, 140, 168, 196, 224].map((sx) => (
                <polygon key={sx} points={`${sx},0 ${sx + 14},0 ${sx + 6},10 ${sx - 8},10`} fill="#FACC15" />
              ))}
            </g>
          )}
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.6" />

          <text x="120" y="30" textAnchor="middle" className="font-game" fontSize="13.5" fill="#B91C1C">
            🚨 “색칠 안 한” 부분 낚시 주의!
          </text>

          {/* Big 2x2 grid */}
          <g transform="translate(20, 44)">
            <rect x="0" y="0" width="46" height="46" fill="#FB923C" stroke={INK} strokeWidth="2.6" />
            <rect x="46" y="0" width="46" height="46" fill="#FB923C" stroke={INK} strokeWidth="2.6" />
            <rect x="0" y="46" width="46" height="46" fill="#FB923C" stroke={INK} strokeWidth="2.6" />
            <rect x="46" y="46" width="46" height="46" fill="#FEF08A" stroke="#DC2626" strokeWidth="3.2" strokeDasharray="5 3" />
            <text x="69" y="79" textAnchor="middle" className="font-game" fontSize="28" fill="#DC2626">?</text>
          </g>

          {/* Right comparison stamps */}
          <rect x="128" y="44" width="98" height="42" rx="5" fill={softBg('#FFEDD5')} stroke="#EA580C" strokeWidth="2.4" />
          <text x="177" y="61" textAnchor="middle" className="font-game" fontSize="10.2" fill="#EA580C">색칠한 칸</text>
          <text x="177" y="79" textAnchor="middle" className="font-game" fontSize="17" fill="#EA580C">3/4 ❌</text>

          <rect x="131" y="96" width="98" height="45" rx="5" fill={INK} />
          <rect x="128" y="93" width="98" height="45" rx="5" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="2.8" />
          <text x="177" y="111" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">안 칠한 빈칸!</text>
          <text x="177" y="131" textAnchor="middle" className="font-game" fontSize="19" fill="#059669">1/4 ⭕</text>

          <Stickman x={48} y={152} scale={0.75} pose="crying" sweat armL={[-13, 18]} armR={[20, -4]} />
          <rect x="78" y="151" width="148" height="32" rx="4" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.2" />
          <text x="152" y="171" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            “3/4 썼다가 빨간 비 ㅠㅠ”
          </text>

          <text x="120" y="215" textAnchor="middle" className="font-game" fontSize="11.8" fill="#991B1B">
            문제 끝 “남은 / 안 칠한”에 꼭 밑줄!
          </text>
        </svg>
      );

    /* 06: 전체 1을 채우는 짝꿍 분수 (볼드 민트 + 퍼즐 짝꿍 합체!) */
    case 'fracdec3_complement':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.6" />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="14.2" fill="#047857">
            합치면 딱 1! 짝꿍 분수 찾기
          </text>

          {/* Giant 5-bar puzzle snap */}
          <g transform="translate(20, 44)">
            {[0, 1].map((i) => (
              <rect key={`a-${i}`} x={i * 40} y="0" width="40" height="44" fill="#34D399" stroke={INK} strokeWidth="2.6" />
            ))}
            {[2, 3, 4].map((i) => (
              <rect key={`b-${i}`} x={i * 40} y="0" width="40" height="44" fill="#93C5FD" stroke={INK} strokeWidth="2.6" />
            ))}
            <text x="40" y="29" textAnchor="middle" className="font-game" fontSize="19" fill={INK}>2/5</text>
            <text x="140" y="29" textAnchor="middle" className="font-game" fontSize="19" fill="#1E3A8A">3/5</text>
            {/* Brace labels */}
            <text x="40" y="61" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">먹은 2칸</text>
            <text x="140" y="61" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">짝꿍 3칸!</text>
          </g>

          {/* Big equation ribbon */}
          <rect x="20" y="106" width="200" height="33" rx="6" fill="#FFFFFF" stroke="#059669" strokeWidth="2.6" />
          <text x="120" y="129" textAnchor="middle" className="font-game" fontSize="16.5" fill="#047857">
            2/5 + <tspan fill="#2563EB">3/5</tspan> = 5/5 = <tspan fill="#DC2626">1!</tspan>
          </text>

          {/* Two happy J-men high-fiving! */}
          <Stickman x={84} y={154} scale={0.7} pose="happy" armL={[-13, 18]} armR={[24, -12]} />
          <Stickman x={128} y={154} scale={0.7} pose="sunglasses" armL={[-24, -12]} armR={[13, 18]} />
          <text x="106" y="148" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">짝!</text>
          <text x="184" y="175" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            5 − 2 = 3!
          </text>

          <text x="120" y="215" textAnchor="middle" className="font-game" fontSize="12" fill="#065F46">
            분자끼리 더해 분모와 같아지면 전체 1판!
          </text>
        </svg>
      );

    /* 07: 분모=분자면 무조건 1 (다크 네이비 + 3-2-4 레전드 UFO 빔 변신!) */
    case 'fracdec3_whole_one': {
      const darkBg = !isInkSaving;
      const gold = darkBg ? '#FDE047' : '#B45309';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={darkBg ? '#0F172A' : '#FFFFFF'} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={darkBg ? '#475569' : INK} strokeWidth="2.4" />

          {/* UFO + glowing tractor beam */}
          <polygon points="72,48 34,160 110,160" fill={darkBg ? '#10B981' : '#D1FAE5'} opacity={darkBg ? '0.28' : '0.65'} />
          <ellipse cx="72" cy="46" rx="28" ry="9" fill={darkBg ? '#94A3B8' : '#CBD5E1'} stroke={darkBg ? '#FFFFFF' : INK} strokeWidth="2" />
          <path d="M 56 44 Q 72 24 88 44 Z" fill={darkBg ? '#38BDF8' : '#BAE6FD'} stroke={darkBg ? '#FFFFFF' : INK} strokeWidth="2" />
          <circle cx="58" cy="47" r="2.2" fill="#FACC15" />
          <circle cx="72" cy="49" r="2.2" fill="#FACC15" />
          <circle cx="86" cy="47" r="2.2" fill="#FACC15" />

          {/* Top comic speech */}
          <rect x="122" y="14" width="106" height="36" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="175" y="30" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            “999/999는 얼마게?”
          </text>
          <text x="175" y="44" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            무조건 1!!
          </text>

          {/* Left: 4/4 J-man getting beamed */}
          <g transform="translate(72, 114)">
            <circle cx="0" cy="-22" r="19" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
            <text x="0" y="-14" textAnchor="middle" className="font-game" fontSize="22" fill="#EA580C">4</text>
            <rect x="-15" y="-2" width="30" height="34" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
            <text x="0" y="23" textAnchor="middle" className="font-game" fontSize="22" fill="#1D4ED8">4</text>
            <line x1="-8" y1="32" x2="-10" y2="56" stroke={darkBg ? '#FFFFFF' : INK} strokeWidth="3.2" />
            <line x1="8" y1="32" x2="10" y2="56" stroke={darkBg ? '#FFFFFF' : INK} strokeWidth="3.2" />
          </g>

          {/* Yellow transform arrow */}
          <text x="126" y="114" textAnchor="middle" className="font-game" fontSize="10.5" fill={gold}>빔 맞고 뿅!</text>
          <path d="M 106 126 L 146 126" stroke="#FACC15" strokeWidth="4.5" strokeLinecap="round" />
          <polygon points="142,118 156,126 142,134" fill="#FACC15" />

          {/* Right: Giant cool sunglasses 1 character */}
          <g transform="translate(186, 112)">
            <path d="M -18 -20 L 0 -38 L 12 -38 L 12 42 L -8 42 L -8 -12 L -18 -4 Z" fill="#FFFFFF" stroke={darkBg ? '#FACC15' : INK} strokeWidth="3.2" strokeLinejoin="round" />
            {/* Sunglasses */}
            <rect x="-6" y="-28" width="9" height="6" rx="1" fill={INK} />
            <rect x="4" y="-28" width="9" height="6" rx="1" fill={INK} />
            <line x1="-4" y1="42" x2="-8" y2="62" stroke={darkBg ? '#FFFFFF' : INK} strokeWidth="3.2" />
            <line x1="8" y1="42" x2="12" y2="62" stroke={darkBg ? '#FFFFFF' : INK} strokeWidth="3.2" />
          </g>

          {/* Bottom banner */}
          <rect x="16" y="162" width="208" height="25" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="179" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            2/2 = 4/4 = 8/8 = <tspan fill="#DC2626">전부 1!</tspan>
          </text>

          <text x="120" y="215" textAnchor="middle" className="font-game" fontSize="12.2" fill={gold}>
            분모와 분자가 쌍둥이면 무조건 1!!
          </text>
        </svg>
      );
    }

    /* 08: 단위분수 (라벤더 + 레고 블록 조립!) */
    case 'fracdec3_unit_fraction':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.6" />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="13.8" fill="#6D28D9">
            단위분수 = 분자가 1인 레고 블록!
          </text>

          {/* 3 chunky Lego unit-fraction blocks */}
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${16 + i * 44}, 54)`}>
              {/* Lego top studs */}
              <rect x="7" y="-7" width="10" height="7" rx="1" fill={softBg('#6EE7B7')} stroke={INK} strokeWidth="1.8" />
              <rect x="23" y="-7" width="10" height="7" rx="1" fill={softBg('#6EE7B7')} stroke={INK} strokeWidth="1.8" />
              <rect x="2" y="2" width="40" height="58" rx="4" fill={INK} />
              <rect x="0" y="0" width="40" height="58" rx="4" fill={softBg('#A7F3D0')} stroke={INK} strokeWidth="2.4" />
              <SvgFrac x={20} y={29} num={1} den={4} scale={1.1} numColor="#DC2626" denColor="#1D4ED8" />
            </g>
          ))}

          <text x="158" y="88" textAnchor="middle" className="font-game" fontSize="22" fill="#6D28D9">=</text>

          {/* Big assembled 3/4 */}
          <rect x="176" y="54" width="52" height="62" rx="6" fill={INK} />
          <rect x="172" y="50" width="52" height="62" rx="6" fill={softBg('#FEF08A')} stroke="#6D28D9" strokeWidth="2.6" />
          <SvgFrac x={198} y={81} num={3} den={4} scale={1.38} numColor="#DC2626" denColor="#1D4ED8" />

          {/* Hero J-man lifting + explanation */}
          <Stickman x={54} y={150} scale={0.78} pose="hero" armL={[-13, 18]} armR={[20, -6]} />
          <text x="150" y="150" textAnchor="middle" className="font-game" fontSize="13.5" fill="#6D28D9">
            1/2, 1/3, 1/4, 1/5…
          </text>
          <text x="150" y="172" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            “3/4 = 1/4 블록 3개!”
          </text>

          <text x="120" y="215" textAnchor="middle" className="font-game" fontSize="12" fill="#5B21B6">
            분자가 1인 대표 조각 = 단위분수!
          </text>
        </svg>
      );

    /* 09: 분모가 같은 분수 크기 비교 (웜 옐로우 + 왕관 승리 4/5!) */
    case 'fracdec3_compare_same_den':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#FEF9C3')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.6" />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="13.8" fill="#92400E">
            분모 같으면? 분자 큰 쪽이 승리!!
          </text>

          {/* 3/5 bar */}
          <text x="32" y="72" textAnchor="middle" className="font-game" fontSize="16" fill="#1D4ED8">3/5</text>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={`t-${i}`}
              x={54 + i * 33}
              y="50"
              width="33"
              height="32"
              fill={i < 3 ? '#93C5FD' : '#FFFFFF'}
              stroke={INK}
              strokeWidth="2.2"
            />
          ))}

          {/* 4/5 bar + crown */}
          <text x="32" y="118" textAnchor="middle" className="font-game" fontSize="16" fill="#EA580C">4/5</text>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={`b-${i}`}
              x={54 + i * 33}
              y="96"
              width="33"
              height="32"
              fill={i < 4 ? '#FB923C' : '#FFFFFF'}
              stroke={INK}
              strokeWidth="2.2"
            />
          ))}
          <polygon points="160,94 163,83 169,89 173,81 177,89 183,83 186,94" fill="#FACC15" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />

          {/* Cool sunglasses J-man + giant inequality */}
          <Stickman x={54} y={152} scale={0.76} pose="sunglasses" armL={[-13, 18]} armR={[20, -4]} />
          <rect x="98" y="141" width="124" height="44" rx="6" fill={INK} />
          <rect x="94" y="137" width="124" height="44" rx="6" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.6" />
          <text x="156" y="167" textAnchor="middle" className="font-game" fontSize="22" fill="#DC2626">
            3/5 &lt; <tspan fill="#EA580C">4/5!</tspan>
          </text>

          <text x="120" y="215" textAnchor="middle" className="font-game" fontSize="12" fill="#92400E">
            1칸 크기 같을 땐 더 많이 가진 쪽이 커!
          </text>
        </svg>
      );

    /* 10: [최대 함정] 단위분수 크기 비교 (볼드 로즈 + 1/2 거인 vs 1/8 쪼그라듦!) */
    case 'fracdec3_compare_unit_trap':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#FFF1F2')} />
          {!isInkSaving && (
            <g>
              <rect x="0" y="0" width="240" height="10" fill="#DC2626" />
              {[0, 28, 56, 84, 112, 140, 168, 196, 224].map((sx) => (
                <polygon key={sx} points={`${sx},0 ${sx + 14},0 ${sx + 6},10 ${sx - 8},10`} fill="#FACC15" />
              ))}
            </g>
          )}
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.6" />

          <text x="120" y="30" textAnchor="middle" className="font-game" fontSize="13.2" fill="#B91C1C">
            🚨 8이 크다고 1/8이 큰 게 아니야!
          </text>

          {/* Giant 1/2 */}
          <text x="30" y="70" textAnchor="middle" className="font-game" fontSize="17" fill="#047857">1/2</text>
          <rect x="52" y="46" width="88" height="36" fill="#4ADE80" stroke={INK} strokeWidth="2.6" />
          <rect x="140" y="46" width="88" height="36" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="96" y="70" textAnchor="middle" className="font-game" fontSize="14" fill="#065F46">왕 큼!!</text>

          {/* Tiny microscopic 1/8 */}
          <text x="30" y="118" textAnchor="middle" className="font-game" fontSize="17" fill="#DC2626">1/8</text>
          {Array.from({ length: 8 }).map((_, i) => (
            <rect
              key={i}
              x={52 + i * 22}
              y="96"
              width="22"
              height="32"
              fill={i === 0 ? '#F87171' : '#FFFFFF'}
              stroke={INK}
              strokeWidth="1.8"
            />
          ))}
          <text x="108" y="141" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
            ▲ 코딱지 조각…
          </text>

          {/* Panic J-man screaming */}
          <Stickman x={48} y={152} scale={0.75} pose="panic" sweat armL={[-15, 6]} armR={[16, 6]} />
          <rect x="80" y="149" width="146" height="35" rx="5" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.4" />
          <text x="153" y="172" textAnchor="middle" className="font-game" fontSize="18" fill="#047857">
            1/2 <tspan fill="#DC2626">&gt;</tspan> <tspan fill="#DC2626">1/8</tspan> !
          </text>

          <text x="120" y="215" textAnchor="middle" className="font-game" fontSize="11.8" fill="#991B1B">
            단위분수는 분모가 작을수록 조각이 크다!
          </text>
        </svg>
      );

    /* 11: 소수의 탄생 1/10 = 0.1 (다크 슬레이트 + 변신 번개 빔!) */
    case 'fracdec3_decimal_birth': {
      const darkBg = !isInkSaving;
      const gold = darkBg ? '#FDE047' : '#B45309';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={darkBg ? '#1E293B' : '#FFFFFF'} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={darkBg ? '#475569' : INK} strokeWidth="2.4" />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="14.2" fill={gold}>
            ⚡ 소수 탄생! 1/10 = 0.1
          </text>

          {/* 10-grid bar */}
          <g transform="translate(16, 40)">
            {Array.from({ length: 10 }).map((_, i) => (
              <rect
                key={i}
                x={i * 20.8}
                y="0"
                width="20.8"
                height="28"
                fill={i === 0 ? '#FB923C' : darkBg ? '#334155' : '#FEF9C3'}
                stroke={darkBg ? '#FFFFFF' : INK}
                strokeWidth="1.8"
              />
            ))}
          </g>

          {/* Giant 1/10 -> lightning -> glowing 0.1 */}
          <rect x="20" y="78" width="68" height="58" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
          <SvgFrac x={54} y={107} num={1} den={10} scale={1.38} numColor="#EA580C" denColor="#1D4ED8" />

          {/* Lightning bolt */}
          <path d="M 118 76 L 106 106 L 120 106 L 110 138" fill="none" stroke="#FACC15" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />

          <rect x="136" y="78" width="84" height="58" rx="6" fill={darkBg ? '#7C2D12' : '#FFEDD5'} stroke="#FACC15" strokeWidth="2.8" />
          <text x="178" y="119" textAnchor="middle" className="font-game" fontSize="34" fill={darkBg ? '#FEF08A' : '#EA580C'}>
            0.1
          </text>

          <Stickman x={54} y={152} scale={0.73} pose="hero" armL={[-13, 18]} armR={[20, -4]} />
          <text x="150" y="177" textAnchor="middle" className="font-game" fontSize="13.5" fill={darkBg ? '#F8FAFC' : INK}>
            “영 점 일” (쌍둥이!)
          </text>

          <text x="120" y="215" textAnchor="middle" className="font-game" fontSize="12" fill={gold}>
            10칸 중 1칸은 분수로 1/10, 소수로 0.1!
          </text>
        </svg>
      );
    }

    /* 12: 소수 읽기와 소수점 자리 규칙 (스카이 블루 + 초대형 빨간 점 .) */
    case 'fracdec3_decimal_read':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.6" />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="14.2" fill="#1D4ED8">
            빨간 점(.)이 경계선! 영 점 칠!
          </text>

          {/* Giant 0 . 7 display */}
          <rect x="20" y="42" width="200" height="96" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
          <text x="72" y="108" textAnchor="middle" className="font-game" fontSize="56" fill="#1D4ED8">0</text>
          <circle cx="120" cy="103" r="9.5" fill="#DC2626" stroke={INK} strokeWidth="2.2" />
          <text x="168" y="108" textAnchor="middle" className="font-game" fontSize="56" fill="#EA580C">7</text>

          {/* Labels */}
          <text x="72" y="59" textAnchor="middle" className="font-game" fontSize="9.8" fill="#1D4ED8">자연수 없음</text>
          <text x="120" y="129" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">소수점(.)!</text>
          <text x="168" y="59" textAnchor="middle" className="font-game" fontSize="9.8" fill="#EA580C">0.1이 7개</text>

          {/* Sunglasses J-man pointing */}
          <Stickman x={54} y={152} scale={0.75} pose="sunglasses" armL={[-13, 18]} armR={[20, -4]} />
          <rect x="96" y="146" width="124" height="38" rx="6" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2.4" />
          <text x="158" y="171" textAnchor="middle" className="font-game" fontSize="18" fill="#047857">
            “영 점 칠!”
          </text>

          <text x="120" y="215" textAnchor="middle" className="font-game" fontSize="12" fill="#1E40AF">
            7/10 = 0.7! 점(.) 뒤가 0.1 조각 개수!
          </text>
        </svg>
      );

    /* 13: 소수는 0.1이 몇 개인지 세기 (볼드 민트 + 0.1 기차 블록!) */
    case 'fracdec3_decimal_blocks':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.6" />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="14.2" fill="#047857">
            0.1 블록이 몇 개인지 세면 끝!
          </text>

          {/* 6 connected 0.1 train cars */}
          <g transform="translate(14, 46)">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <g key={i}>
                <rect x={i * 35} y="0" width="32" height="36" rx="4" fill="#34D399" stroke={INK} strokeWidth="2.2" />
                <text x={i * 35 + 16} y="23" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>0.1</text>
                {i < 5 && <line x1={i * 35 + 32} y1="18" x2={i * 35 + 35} y2="18" stroke={INK} strokeWidth="2.6" />}
              </g>
            ))}
          </g>

          {/* Big result badge */}
          <rect x="20" y="96" width="200" height="44" rx="6" fill={INK} />
          <rect x="16" y="92" width="200" height="44" rx="6" fill="#FFFFFF" stroke="#059669" strokeWidth="2.6" />
          <text x="116" y="121" textAnchor="middle" className="font-game" fontSize="19" fill="#047857">
            6개 = <tspan fill="#DC2626">0.6!</tspan>
          </text>

          {/* Bonus turbo tip: 13 -> 1.3 */}
          <Stickman x={54} y={152} scale={0.75} pose="happy" armL={[-13, 18]} armR={[20, -4]} />
          <rect x="92" y="146" width="132" height="36" rx="5" fill={softBg('#FEF9C3')} stroke="#D97706" strokeWidth="2.4" />
          <text x="158" y="169" textAnchor="middle" className="font-game" fontSize="14" fill="#B45309">
            13개 모이면 <tspan fill="#DC2626">1.3!</tspan>
          </text>

          <text x="120" y="215" textAnchor="middle" className="font-game" fontSize="12" fill="#065F46">
            0.1이 10개 넘으면 소수점 앞이 1로 변신!
          </text>
        </svg>
      );

    /* 14: 자연수 + 소수 합체 (웜 크림 + 자석 1 + 0.4 = 1.4!) */
    case 'fracdec3_whole_decimal':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.6" />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="14.2" fill="#B45309">
            자연수 1 + 소수 0.4 = 착 합체!
          </text>

          {/* Giant 1 bar + 0.4 bar */}
          <rect x="18" y="48" width="94" height="38" rx="4" fill="#60A5FA" stroke={INK} strokeWidth="2.6" />
          <text x="65" y="73" textAnchor="middle" className="font-game" fontSize="15.5" fill="#FFFFFF">1 (1 cm)</text>

          <text x="124" y="75" textAnchor="middle" className="font-game" fontSize="22" fill="#DC2626">+</text>

          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={136 + i * 21}
              y="48"
              width="21"
              height="38"
              fill="#FB923C"
              stroke={INK}
              strokeWidth="2.2"
            />
          ))}
          <text x="178" y="102" textAnchor="middle" className="font-game" fontSize="10.8" fill="#EA580C">
            0.4 (4 mm)
          </text>

          {/* Magnet arrow down */}
          <text x="120" y="108" textAnchor="middle" className="font-game" fontSize="12" fill="#059669">▼ 합체!</text>

          {/* Giant 1.4 cm badge */}
          <rect x="50" y="116" width="144" height="52" rx="6" fill={INK} />
          <rect x="46" y="112" width="144" height="52" rx="6" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="2.8" />
          <text x="118" y="149" textAnchor="middle" className="font-game" fontSize="30" fill="#047857">
            <tspan fill="#1D4ED8">1</tspan>.<tspan fill="#EA580C">4</tspan> cm
          </text>

          <Stickman x={28} y={152} scale={0.72} pose="hero" armL={[-10, 18]} armR={[16, -2]} />

          <text x="120" y="215" textAnchor="middle" className="font-game" fontSize="12" fill="#92400E">
            0 자리에 1이 쏙! “일 점 사” 완성!
          </text>
        </svg>
      );

    /* 15: [함정] 0.9 vs 1.2 크기 비교 (다크 네이비 + 앞자리 스포트라이트!) */
    case 'fracdec3_decimal_compare_trap': {
      const darkBg = !isInkSaving;
      const gold = darkBg ? '#FDE047' : '#DC2626';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={darkBg ? '#0F172A' : '#FFFFFF'} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={darkBg ? '#475569' : INK} strokeWidth="2.4" />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="13.5" fill={gold}>
            9에 속지 마! 앞자리(0 vs 1)!!
          </text>

          {/* Left 0.9 spotlight on 0 */}
          <rect x="14" y="44" width="88" height="84" rx="6" fill={darkBg ? '#450A0A' : '#FEE2E2'} stroke="#EF4444" strokeWidth="2.8" />
          <circle cx="42" cy="86" r="21" fill="none" stroke={gold} strokeWidth="3" strokeDasharray="4 2" />
          <text x="58" y="99" textAnchor="middle" className="font-game" fontSize="34">
            <tspan fill={darkBg ? '#FCA5A5' : '#DC2626'}>0</tspan>
            <tspan fill={darkBg ? '#94A3B8' : '#64748B'}>.9</tspan>
          </text>
          <text x="58" y="120" textAnchor="middle" className="font-game" fontSize="10" fill={darkBg ? '#FCA5A5' : '#B91C1C'}>
            앞이 0 (작음!)
          </text>

          <text x="120" y="98" textAnchor="middle" className="font-game" fontSize="30" fill={darkBg ? '#6EE7B7' : '#059669'}>
            &lt;
          </text>

          {/* Right 1.2 spotlight on 1 + crown */}
          <rect x="138" y="44" width="88" height="84" rx="6" fill={darkBg ? '#064E3B' : '#DCFCE7'} stroke={darkBg ? '#34D399' : '#059669'} strokeWidth="2.8" />
          <polygon points="154,52 157,41 163,47 167,39 171,47 177,41 180,52" fill="#FACC15" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="166" cy="86" r="21" fill="none" stroke="#FACC15" strokeWidth="3" />
          <text x="182" y="99" textAnchor="middle" className="font-game" fontSize="34">
            <tspan fill={darkBg ? '#FEF08A' : '#059669'}>1</tspan>
            <tspan fill={darkBg ? '#E2E8F0' : INK}>.2</tspan>
          </text>
          <text x="182" y="120" textAnchor="middle" className="font-game" fontSize="10" fill={darkBg ? '#6EE7B7' : '#047857'}>
            앞이 1 (승리!)
          </text>

          {/* Crying J-man tricked by 9 */}
          <Stickman x={54} y={152} scale={0.75} pose="crying" sweat armL={[-13, 18]} armR={[20, -4]} />
          <text x="150" y="168" textAnchor="middle" className="font-game" fontSize="13.2" fill={darkBg ? '#F8FAFC' : INK}>
            “9 보고 골랐다가 낚임ㅠㅠ”
          </text>

          <text x="120" y="215" textAnchor="middle" className="font-game" fontSize="12" fill={gold}>
            소수점 앞 자연수부터 먼저 비교하자!
          </text>
        </svg>
      );
    }

    /* 16: 최종 보스 */
    case 'fracdec3_boss': {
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

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="12.2" fill={bwMode ? INK : lightMode ? '#B45309' : '#FACC15'}>
            최종 보스! 분수와 소수 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              4칸 중 3칸
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              안 칠한?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <SvgFrac x={-15} y={9} num={1} den={3} scale={0.72} />
            <text x="0" y="13" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
              ○
            </text>
            <SvgFrac x={15} y={9} num={1} den={7} scale={0.72} />
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="8.6" fill={INK}>
              0.9 ○ 1.1
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              크기 비교!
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
            “남은 부분 &amp; 단위분수 역전!”
          </text>

          {/* Crisp white podium for blank boxes */}
          <rect x="64" y="132" width="164" height="60" rx="2" fill={bossShadow} />
          <rect x="61" y="129" width="164" height="60" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <g transform="translate(91, 159) scale(0.88)">
            <rect x="-10" y="-22" width="20" height="18" rx="1.5" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
            <rect x="-10" y="4" width="20" height="18" rx="1.5" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="3 2" />
          </g>
          <g transform="translate(143, 159)">
            <circle cx="0" cy="0" r="14" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="13.5" fill="#DC2626">
              ?
            </text>
          </g>
          <g transform="translate(195, 159)">
            <circle cx="0" cy="0" r="14" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="13.5" fill="#DC2626">
              ?
            </text>
          </g>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="12" fill={bossTextColor}>
            빈칸 3개 정답을 머릿속으로 외쳐 보자!
          </text>
        </svg>
      );
    }

    case 'fracdec3_praise':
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
            3학년 1학기 6단원 완주!!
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
          <text x="119" y="138" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            멋진 도전자, 분수와 소수 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            3-1 분수와 소수 개념 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 분수·소수 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
