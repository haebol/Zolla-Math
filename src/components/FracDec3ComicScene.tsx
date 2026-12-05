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
          desc: "분수·소수기초 (6장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "읽기·크기비교 (4장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "단위분수·0.1 (2장)"
        },
        {
          color: "#EA580C",
          tag: "함정",
          rank: "★★★ SR",
          desc: "분모·색칠함정 (3장)"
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

    case 'fracdec3_prereq_equal':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#EFF6FF')} />
          <rect x="10" y="10" width="220" height="26" rx="4" fill="#1D4ED8" stroke={INK} strokeWidth="2" />
          <text x="120" y="27" textAnchor="middle" fontSize="11" fontWeight="900" fill="#FFFFFF">
            [선수학습] 똑같이 나누기만 분수 인정!
          </text>

          {/* Left: Equal OK */}
          <rect x="14" y="44" width="102" height="98" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <circle cx="65" cy="84" r="27" fill="#FEF08A" stroke={INK} strokeWidth="2.2" />
          <path d="M 65 57 L 65 84 L 92 84 A 27 27 0 0 0 65 57 Z" fill="#FB923C" stroke={INK} strokeWidth="1.8" />
          <line x1="65" y1="57" x2="65" y2="111" stroke={INK} strokeWidth="2" />
          <line x1="38" y1="84" x2="92" y2="84" stroke={INK} strokeWidth="2" />
          <text x="65" y="131" textAnchor="middle" fontSize="10" fontWeight="900" fill="#047857">
            O 똑같다! (1/4)
          </text>

          {/* Right: Unequal NO */}
          <rect x="124" y="44" width="102" height="98" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <rect x="142" y="60" width="66" height="48" rx="3" fill="#FEF08A" stroke={INK} strokeWidth="2.2" />
          <rect x="142" y="60" width="15" height="48" fill="#FCA5A5" stroke={INK} strokeWidth="1.8" />
          <line x1="157" y1="60" x2="157" y2="108" stroke={INK} strokeWidth="2" />
          <text x="175" y="131" textAnchor="middle" fontSize="10" fontWeight="900" fill="#DC2626">
            X 크기 다름! 반칙!
          </text>

          <Stickman x={40} y={164} scale={0.82} pose="panic" sweat armL={[-16, 6]} armR={[16, 6]} />
          <SpeechBubble x={72} y={154} w={156} h={62} tailX={56} tailY={170}>
            <text x="150" y="174" textAnchor="middle" fontSize="10" fontWeight="900" fill="#DC2626">
              작은 조각 1개 주면서 절반이라니!
            </text>
            <text x="150" y="192" textAnchor="middle" fontSize="10" fontWeight="900" fill="#1D4ED8">
              크기와 모양이 똑같이 나눠져야
            </text>
            <text x="150" y="208" textAnchor="middle" fontSize="9.8" fontWeight="900" fill="#047857">
              비로소 분수로 쓸 수 있어!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 02: [선수학습] 1 cm = 10 mm 눈금 연결 */
    case 'fracdec3_prereq_10mm':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#EFF6FF')} />
          <rect x="10" y="10" width="220" height="26" rx="4" fill="#1D4ED8" stroke={INK} strokeWidth="2" />
          <text x="120" y="27" textAnchor="middle" fontSize="10.8" fontWeight="900" fill="#FFFFFF">
            [선수학습] 3-1 길이 1 cm = 10 mm 연결!
          </text>

          {/* Magnified 1 cm ruler */}
          <rect x="14" y="46" width="212" height="92" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <rect x="26" y="64" width="188" height="36" fill="#FEF9C3" stroke={INK} strokeWidth="2" />
          <rect x="26" y="64" width="18.8" height="36" fill="#FB923C" opacity="0.85" />
          {Array.from({ length: 11 }).map((_, idx) => {
            const tx = 26 + idx * 18.8;
            const h = idx === 0 || idx === 10 ? 18 : idx === 5 ? 14 : 9;
            return (
              <line
                key={idx}
                x1={tx}
                y1="64"
                x2={tx}
                y2={64 + h}
                stroke={INK}
                strokeWidth={idx === 0 || idx === 10 ? 2.2 : 1.3}
              />
            );
          })}
          <text x="26" y="116" textAnchor="middle" fontSize="9.5" fontWeight="900" fill={INK}>
            0
          </text>
          <text x="214" y="116" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#1D4ED8">
            1 cm (10 mm)
          </text>
          <text x="115" y="130" textAnchor="middle" fontSize="10" fontWeight="900" fill="#EA580C">
            1칸 = 1 mm = 1/10 cm = 0.1 cm!
          </text>

          <Stickman x={40} y={162} scale={0.82} pose="sunglasses" armR={[18, 8]} />
          <SpeechBubble x={72} y={152} w={156} h={64} tailX={56} tailY={166}>
            <text x="150" y="172" textAnchor="middle" fontSize="10" fontWeight="900" fill="#1D4ED8">
              이미 자 눈금에서 만나봤지?!
            </text>
            <text x="150" y="190" textAnchor="middle" fontSize="10" fontWeight="900" fill="#EA580C">
              1 cm를 10칸 나눈 1 mm가 바로
            </text>
            <text x="150" y="207" textAnchor="middle" fontSize="10" fontWeight="900" fill="#047857">
              분수 1/10, 소수 0.1의 정체!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 03: 분수의 뜻 3/4 */
    case 'fracdec3_meaning':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#EFF6FF')} />
          <rect x="10" y="10" width="220" height="26" rx="4" fill="#2563EB" stroke={INK} strokeWidth="2" />
          <text x="120" y="27" textAnchor="middle" fontSize="11.2" fontWeight="900" fill="#FFFFFF">
            분수의 뜻: 전체 4조각 중 3조각!
          </text>

          {/* 4-bar chocolate */}
          <rect x="16" y="46" width="120" height="90" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={26 + i * 25}
              y="62"
              width="25"
              height="44"
              fill={i < 3 ? '#FB923C' : '#F1F5F9'}
              stroke={INK}
              strokeWidth="2"
            />
          ))}
          <text x="76" y="125" textAnchor="middle" fontSize="9.8" fontWeight="900" fill={INK}>
            전체 4칸 중 색칠 3칸!
          </text>

          {/* Big Anatomy Fraction */}
          <rect x="144" y="46" width="82" height="90" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <SvgFrac x={172} y={90} num={3} den={4} scale={1.3} />
          <text x="206" y="75" textAnchor="middle" fontSize="8.8" fontWeight="900" fill="#EA580C">
            분자(부분)
          </text>
          <text x="206" y="114" textAnchor="middle" fontSize="8.8" fontWeight="900" fill="#1D4ED8">
            분모(전체)
          </text>

          <Stickman x={40} y={162} scale={0.82} pose="happy" armR={[18, 6]} />
          <SpeechBubble x={72} y={152} w={156} h={64} tailX={56} tailY={166}>
            <text x="150" y="172" textAnchor="middle" fontSize="10" fontWeight="900" fill="#1D4ED8">
              아래 분모가 전체(4)를 받치고
            </text>
            <text x="150" y="190" textAnchor="middle" fontSize="10" fontWeight="900" fill="#EA580C">
              위 분자가 색칠한 부분(3)을 표시!
            </text>
            <text x="150" y="207" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#047857">
              엄마(분모)가 아기(분자)를 어부바!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 04: 분수 읽기·쓰기 */
    case 'fracdec3_read_write':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#EFF6FF')} />
          <rect x="10" y="10" width="220" height="26" rx="4" fill="#2563EB" stroke={INK} strokeWidth="2" />
          <text x="120" y="27" textAnchor="middle" fontSize="11" fontWeight="900" fill="#FFFFFF">
            읽기·쓰기: 무조건 밑에서 위로!
          </text>

          <rect x="16" y="46" width="208" height="94" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <SvgFrac x={64} y={92} num={3} den={5} scale={1.45} />

          {/* Arrow going up */}
          <path d="M 96 116 L 96 68" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
          <polygon points="96,60 90,71 102,71" fill="#DC2626" />
          <text x="96" y="130" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#DC2626">
            밑 → 위
          </text>

          <text x="164" y="76" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#1D4ED8">
            "5분의 3"
          </text>
          <text x="164" y="98" textAnchor="middle" fontSize="9.5" fontWeight="900" fill={INK}>
            쓸 때: 가로선(─) 먼저!
          </text>
          <text x="164" y="116" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#047857">
            ② 분모(5) → ③ 분자(3)
          </text>

          <Stickman x={40} y={164} scale={0.82} pose="headband" armR={[18, 6]} />
          <SpeechBubble x={72} y={154} w={156} h={62} tailX={56} tailY={168}>
            <text x="150" y="174" textAnchor="middle" fontSize="10" fontWeight="900" fill="#DC2626">
              "3분의 5"라고 읽으면 대참사!
            </text>
            <text x="150" y="192" textAnchor="middle" fontSize="10" fontWeight="900" fill="#1D4ED8">
              밑에 깔린 5부터 불러서 "5분의 3"!
            </text>
            <text x="150" y="208" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#047857">
              분모(전체)가 항상 먼저 주인공!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 05: [함정] 색칠한 부분 vs 남은 부분 */
    case 'fracdec3_shaded_trap':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#FFF7ED')} />
          <rect x="10" y="10" width="220" height="26" rx="4" fill="#EA580C" stroke={INK} strokeWidth="2" />
          <text x="120" y="27" textAnchor="middle" fontSize="10.8" fontWeight="900" fill="#FFFFFF">
            [함정] "색칠한" vs "색칠하지 않은" 부분!
          </text>

          <rect x="16" y="44" width="208" height="98" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          {/* 4-grid square: 3 orange, 1 white with ? */}
          <rect x="28" y="56" width="36" height="36" fill="#FB923C" stroke={INK} strokeWidth="2" />
          <rect x="64" y="56" width="36" height="36" fill="#FB923C" stroke={INK} strokeWidth="2" />
          <rect x="28" y="92" width="36" height="36" fill="#FB923C" stroke={INK} strokeWidth="2" />
          <rect x="64" y="92" width="36" height="36" fill="#FEF08A" stroke="#DC2626" strokeWidth="2.4" strokeDasharray="3 2" />
          <text x="82" y="116" textAnchor="middle" fontSize="14" fontWeight="900" fill="#DC2626">
            ?
          </text>

          <text x="162" y="68" textAnchor="middle" fontSize="9.8" fontWeight="900" fill="#EA580C">
            색칠한 부분 = 3/4
          </text>
          <line x1="114" y1="80" x2="212" y2="80" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="162" y="98" textAnchor="middle" fontSize="10.2" fontWeight="900" fill="#DC2626">
            색칠 안 한 부분 = 1/4!
          </text>
          <text x="162" y="120" textAnchor="middle" fontSize="9" fontWeight="900" fill={INK}>
            문제 끝 4글자에 밑줄!
          </text>

          <Stickman x={40} y={166} scale={0.82} pose="crying" sweat />
          <SpeechBubble x={72} y={154} w={156} h={64} tailX={56} tailY={170}>
            <text x="150" y="174" textAnchor="middle" fontSize="10" fontWeight="900" fill="#DC2626">
              색칠된 3/4 썼다가 빨간 비 ㅠㅠ
            </text>
            <text x="150" y="191" textAnchor="middle" fontSize="9.8" fontWeight="900" fill="#1D4ED8">
              "남은 / 색칠하지 않은"이면
            </text>
            <text x="150" y="208" textAnchor="middle" fontSize="10" fontWeight="900" fill="#047857">
              하얀 빈 칸만 세서 1/4 적자!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 06: 전체 1을 채우는 짝꿍 분수 */
    case 'fracdec3_complement':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#ECFDF5')} />
          <rect x="10" y="10" width="220" height="26" rx="4" fill="#059669" stroke={INK} strokeWidth="2" />
          <text x="120" y="27" textAnchor="middle" fontSize="11" fontWeight="900" fill="#FFFFFF">
            [필살] 전체 1을 만드는 짝꿍 분수!
          </text>

          <rect x="16" y="46" width="208" height="92" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={26 + i * 38}
              y="60"
              width="38"
              height="36"
              fill={i < 2 ? '#34D399' : '#BAE6FD'}
              stroke={INK}
              strokeWidth="2"
            />
          ))}
          <text x="64" y="82" textAnchor="middle" fontSize="10" fontWeight="900" fill={INK}>
            2/5
          </text>
          <text x="159" y="82" textAnchor="middle" fontSize="10" fontWeight="900" fill="#1D4ED8">
            짝꿍 3/5
          </text>
          <text x="120" y="122" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#047857">
            2/5 + 3/5 = 5/5 = 1 (완성!)
          </text>

          <Stickman x={40} y={162} scale={0.82} pose="happy" armR={[18, 6]} />
          <SpeechBubble x={72} y={152} w={156} h={64} tailX={56} tailY={166}>
            <text x="150" y="172" textAnchor="middle" fontSize="10" fontWeight="900" fill="#047857">
              분모 5를 다 채우려면
            </text>
            <text x="150" y="190" textAnchor="middle" fontSize="10" fontWeight="900" fill="#1D4ED8">
              2조각 먹고 남은 건 5 − 2 = 3조각!
            </text>
            <text x="150" y="207" textAnchor="middle" fontSize="9.8" fontWeight="900" fill="#EA580C">
              분자끼리 더해서 분모가 되면 1!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 07: 분모=분자면 무조건 1 */
    case 'fracdec3_whole_one':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#FFFBEB')} />
          <rect x="10" y="10" width="220" height="26" rx="4" fill="#D97706" stroke={INK} strokeWidth="2" />
          <text x="120" y="27" textAnchor="middle" fontSize="11" fontWeight="900" fill="#FFFFFF">
            [핵심] 분모 = 분자이면 무조건 1!
          </text>

          <rect x="14" y="46" width="212" height="94" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          {/* 2/2 pizza */}
          <circle cx="48" cy="84" r="22" fill="#FDE047" stroke={INK} strokeWidth="2" />
          <line x1="48" y1="62" x2="48" y2="106" stroke={INK} strokeWidth="1.8" />
          <text x="48" y="124" textAnchor="middle" fontSize="10" fontWeight="900" fill="#B45309">
            2/2 = 1
          </text>

          <text x="84" y="88" textAnchor="middle" fontSize="14" fontWeight="900" fill="#DC2626">
            =
          </text>

          {/* 4/4 pizza */}
          <circle cx="120" cy="84" r="22" fill="#FB923C" stroke={INK} strokeWidth="2" />
          <line x1="120" y1="62" x2="120" y2="106" stroke={INK} strokeWidth="1.6" />
          <line x1="98" y1="84" x2="142" y2="84" stroke={INK} strokeWidth="1.6" />
          <text x="120" y="124" textAnchor="middle" fontSize="10" fontWeight="900" fill="#B45309">
            4/4 = 1
          </text>

          <text x="156" y="88" textAnchor="middle" fontSize="14" fontWeight="900" fill="#DC2626">
            =
          </text>

          <rect x="172" y="64" width="44" height="40" rx="4" fill="#FEF08A" stroke={INK} strokeWidth="2" />
          <text x="194" y="90" textAnchor="middle" className="font-game" fontSize="22" fill="#DC2626">
            1
          </text>
          <text x="194" y="124" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#047857">
            한 판 전체!
          </text>

          <Stickman x={40} y={164} scale={0.82} pose="hero" armR={[18, 6]} />
          <SpeechBubble x={72} y={154} w={156} h={62} tailX={56} tailY={168}>
            <text x="150" y="174" textAnchor="middle" fontSize="10" fontWeight="900" fill="#B45309">
              몇 조각으로 자르든 전부 모으면
            </text>
            <text x="150" y="191" textAnchor="middle" fontSize="10.2" fontWeight="900" fill="#DC2626">
              2/2도, 4/4도, 100/100도 딱 1!
            </text>
            <text x="150" y="208" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#047857">
              분모와 분자가 쌍둥이면 = 1!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 08: 단위분수 */
    case 'fracdec3_unit_fraction':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#ECFDF5')} />
          <rect x="10" y="10" width="220" height="26" rx="4" fill="#059669" stroke={INK} strokeWidth="2" />
          <text x="120" y="27" textAnchor="middle" fontSize="11" fontWeight="900" fill="#FFFFFF">
            [필살] 단위분수 = 분자가 1인 블록!
          </text>

          <rect x="16" y="46" width="208" height="94" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          {/* 3 blocks of 1/4 */}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect
                x={26 + i * 40}
                y="62"
                width="36"
                height="38"
                rx="3"
                fill="#A7F3D0"
                stroke={INK}
                strokeWidth="2"
              />
              <SvgFrac x={44 + i * 40} y={81} num={1} den={4} scale={0.8} />
            </g>
          ))}
          <text x="156" y="85" textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>
            =
          </text>
          <SvgFrac x={190} y={81} num={3} den={4} scale={1.15} />
          <text x="120" y="126" textAnchor="middle" fontSize="10" fontWeight="900" fill="#047857">
            3/4 은 단위분수 1/4 이 3개 모인 것!
          </text>

          <Stickman x={40} y={164} scale={0.82} pose="sunglasses" armR={[18, 6]} />
          <SpeechBubble x={72} y={154} w={156} h={62} tailX={56} tailY={168}>
            <text x="150" y="174" textAnchor="middle" fontSize="10" fontWeight="900" fill="#047857">
              1/2, 1/3, 1/4, 1/5처럼
            </text>
            <text x="150" y="191" textAnchor="middle" fontSize="10" fontWeight="900" fill="#EA580C">
              분자가 1인 1조각이 "단위분수"!
            </text>
            <text x="150" y="208" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#1D4ED8">
              모든 분수는 단위분수 조립품!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 09: 분모가 같은 분수의 크기 비교 */
    case 'fracdec3_compare_same_den':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#EFF6FF')} />
          <rect x="10" y="10" width="220" height="26" rx="4" fill="#2563EB" stroke={INK} strokeWidth="2" />
          <text x="120" y="27" textAnchor="middle" fontSize="11" fontWeight="900" fill="#FFFFFF">
            분모 같으면 분자 큰 쪽이 승리!
          </text>

          <rect x="16" y="46" width="208" height="94" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          {/* Top bar 3/5 */}
          <text x="34" y="75" textAnchor="middle" fontSize="11" fontWeight="900" fill="#1D4ED8">
            3/5
          </text>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={`t-${i}`}
              x={56 + i * 30}
              y="58"
              width="30"
              height="24"
              fill={i < 3 ? '#93C5FD' : '#F8FAFC'}
              stroke={INK}
              strokeWidth="1.8"
            />
          ))}

          {/* Bottom bar 4/5 */}
          <text x="34" y="112" textAnchor="middle" fontSize="11" fontWeight="900" fill="#EA580C">
            4/5
          </text>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={`b-${i}`}
              x={56 + i * 30}
              y="94"
              width="30"
              height="24"
              fill={i < 4 ? '#FB923C' : '#F8FAFC'}
              stroke={INK}
              strokeWidth="1.8"
            />
          ))}
          <text x="120" y="133" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#DC2626">
            3/5 &lt; 4/5 (1칸 더 길다!)
          </text>

          <Stickman x={40} y={164} scale={0.82} pose="happy" armR={[18, 6]} />
          <SpeechBubble x={72} y={154} w={156} h={62} tailX={56} tailY={168}>
            <text x="150" y="174" textAnchor="middle" fontSize="10" fontWeight="900" fill="#1D4ED8">
              분모 5가 같으면 1칸 크기 동일!
            </text>
            <text x="150" y="191" textAnchor="middle" fontSize="10" fontWeight="900" fill="#EA580C">
              1/5이 3개 vs 4개 → 4/5 승리!
            </text>
            <text x="150" y="208" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#047857">
              분모 같을 땐 분자만 비교하자!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 10: [최대 함정] 단위분수는 분모가 클수록 작다 */
    case 'fracdec3_compare_unit_trap':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#FFF7ED')} />
          <rect x="10" y="10" width="220" height="26" rx="4" fill="#DC2626" stroke={INK} strokeWidth="2" />
          <text x="120" y="27" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#FFFFFF">
            [최대 함정] 단위분수는 분모 클수록 작다!
          </text>

          <rect x="14" y="44" width="212" height="98" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          {/* 1/2 bar */}
          <text x="34" y="74" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#047857">
            1/2
          </text>
          <rect x="54" y="56" width="80" height="26" fill="#4ADE80" stroke={INK} strokeWidth="2" />
          <rect x="134" y="56" width="80" height="26" fill="#F8FAFC" stroke={INK} strokeWidth="2" />

          {/* 1/8 bar */}
          <text x="34" y="110" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#DC2626">
            1/8
          </text>
          {Array.from({ length: 8 }).map((_, i) => (
            <rect
              key={i}
              x={54 + i * 20}
              y="92"
              width="20"
              height="26"
              fill={i === 0 ? '#FCA5A5' : '#F8FAFC'}
              stroke={INK}
              strokeWidth="1.6"
            />
          ))}
          <text x="120" y="135" textAnchor="middle" fontSize="11" fontWeight="900" fill="#DC2626">
            1/2 &gt; 1/8 (8조각은 쪼그라듦!)
          </text>

          <Stickman x={40} y={166} scale={0.82} pose="panic" sweat />
          <SpeechBubble x={72} y={154} w={156} h={64} tailX={56} tailY={170}>
            <text x="150" y="174" textAnchor="middle" fontSize="10" fontWeight="900" fill="#DC2626">
              8이 2보다 크다고 1/8 고르면 땡!
            </text>
            <text x="150" y="191" textAnchor="middle" fontSize="9.8" fontWeight="900" fill="#047857">
              피자 1판을 8명이 나누면 코딱지!
            </text>
            <text x="150" y="208" textAnchor="middle" fontSize="9.8" fontWeight="900" fill="#1D4ED8">
              분자=1일 땐 분모 작을수록 큼!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 11: 소수의 탄생 1/10 = 0.1 */
    case 'fracdec3_decimal_birth':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#FFFBEB')} />
          <rect x="10" y="10" width="220" height="26" rx="4" fill="#D97706" stroke={INK} strokeWidth="2" />
          <text x="120" y="27" textAnchor="middle" fontSize="11.2" fontWeight="900" fill="#FFFFFF">
            [핵심] 소수 변신! 1/10 = 0.1
          </text>

          <rect x="14" y="46" width="212" height="94" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          {/* 10 grid */}
          {Array.from({ length: 10 }).map((_, i) => (
            <rect
              key={i}
              x={22 + i * 19.6}
              y="58"
              width="19.6"
              height="28"
              fill={i === 0 ? '#FB923C' : '#FEF9C3'}
              stroke={INK}
              strokeWidth="1.6"
            />
          ))}

          {/* 1/10 -> 0.1 */}
          <SvgFrac x={76} y={114} num={1} den={10} scale={1.05} />
          <text x="116" y="119" textAnchor="middle" fontSize="16" fontWeight="900" fill="#DC2626">
            =
          </text>
          <text x="164" y="122" textAnchor="middle" className="font-game" fontSize="22" fill="#EA580C">
            0.1
          </text>

          <Stickman x={40} y={164} scale={0.82} pose="hero" armR={[18, 6]} />
          <SpeechBubble x={72} y={154} w={156} h={62} tailX={56} tailY={168}>
            <text x="150" y="174" textAnchor="middle" fontSize="10" fontWeight="900" fill="#B45309">
              10칸 중 1칸은 분수로 1/10!
            </text>
            <text x="150" y="191" textAnchor="middle" fontSize="10.2" fontWeight="900" fill="#EA580C">
              점(.)을 달고 소수로 변신하면 0.1!
            </text>
            <text x="150" y="208" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#047857">
              1/10 과 0.1 은 완전히 똑같은 크기!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 12: 소수 읽기와 소수점 자리 규칙 */
    case 'fracdec3_decimal_read':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#EFF6FF')} />
          <rect x="10" y="10" width="220" height="26" rx="4" fill="#2563EB" stroke={INK} strokeWidth="2" />
          <text x="120" y="27" textAnchor="middle" fontSize="11" fontWeight="900" fill="#FFFFFF">
            소수 읽기와 소수점(.) 자리 규칙!
          </text>

          <rect x="16" y="46" width="208" height="94" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="86" y="98" textAnchor="middle" className="font-game" fontSize="34" fill="#1D4ED8">
            0
          </text>
          <circle cx="112" cy="96" r="4.5" fill="#DC2626" />
          <text x="138" y="98" textAnchor="middle" className="font-game" fontSize="34" fill="#EA580C">
            7
          </text>

          <text x="64" y="64" textAnchor="middle" fontSize="8.8" fontWeight="900" fill="#1D4ED8">
            자연수(없음)
          </text>
          <text x="112" y="122" textAnchor="middle" fontSize="9.2" fontWeight="900" fill="#DC2626">
            소수점(.)
          </text>
          <text x="164" y="64" textAnchor="middle" fontSize="8.8" fontWeight="900" fill="#EA580C">
            0.1이 7개!
          </text>
          <text x="184" y="96" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#047857">
            "영 점 칠"
          </text>

          <Stickman x={40} y={164} scale={0.82} pose="sunglasses" armR={[18, 6]} />
          <SpeechBubble x={72} y={154} w={156} h={62} tailX={56} tailY={168}>
            <text x="150" y="174" textAnchor="middle" fontSize="10" fontWeight="900" fill="#1D4ED8">
              7/10 = 0.7 ("영 점 칠")!
            </text>
            <text x="150" y="191" textAnchor="middle" fontSize="9.8" fontWeight="900" fill="#DC2626">
              빨간 점(.)은 1 이상과 1 미만 경계!
            </text>
            <text x="150" y="208" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#047857">
              점 뒤 숫자가 0.1 조각 개수야!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 13: 소수는 0.1이 몇 개인지 세기 */
    case 'fracdec3_decimal_blocks':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#ECFDF5')} />
          <rect x="10" y="10" width="220" height="26" rx="4" fill="#059669" stroke={INK} strokeWidth="2" />
          <text x="120" y="27" textAnchor="middle" fontSize="11" fontWeight="900" fill="#FFFFFF">
            [필살] 0.1이 몇 개인지 세면 끝!
          </text>

          <rect x="14" y="46" width="212" height="94" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          {Array.from({ length: 10 }).map((_, i) => (
            <rect
              key={i}
              x={22 + i * 19.6}
              y="56"
              width="19.6"
              height="26"
              fill={i < 6 ? '#34D399' : '#F1F5F9'}
              stroke={INK}
              strokeWidth="1.6"
            />
          ))}
          <text x="81" y="73" textAnchor="middle" fontSize="9.5" fontWeight="900" fill={INK}>
            0.1 × 6칸 = 0.6
          </text>

          <text x="120" y="106" textAnchor="middle" fontSize="10.2" fontWeight="900" fill="#1D4ED8">
            0.1이 6개 → 0.6 (6/10)
          </text>
          <text x="120" y="126" textAnchor="middle" fontSize="10.2" fontWeight="900" fill="#EA580C">
            0.1이 13개 → 1.3 (1과 0.3)!
          </text>

          <Stickman x={40} y={164} scale={0.82} pose="happy" armR={[18, 6]} />
          <SpeechBubble x={72} y={154} w={156} h={62} tailX={56} tailY={168}>
            <text x="150" y="174" textAnchor="middle" fontSize="10" fontWeight="900" fill="#047857">
              0.1 블록이 10개 모이면 딱 1!
            </text>
            <text x="150" y="191" textAnchor="middle" fontSize="10" fontWeight="900" fill="#EA580C">
              10개 넘으면 소수점 앞이 1로 변신!
            </text>
            <text x="150" y="208" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#1D4ED8">
              0.1 개수 세기는 10원 동전 세기와 같아!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 14: 자연수 + 소수 합체 */
    case 'fracdec3_whole_decimal':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#ECFDF5')} />
          <rect x="10" y="10" width="220" height="26" rx="4" fill="#059669" stroke={INK} strokeWidth="2" />
          <text x="120" y="27" textAnchor="middle" fontSize="11" fontWeight="900" fill="#FFFFFF">
            [필살] 1과 0.4 합체 = 1.4!
          </text>

          <rect x="14" y="46" width="212" height="94" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          {/* 1 bar + 0.4 bar */}
          <rect x="24" y="58" width="90" height="24" fill="#60A5FA" stroke={INK} strokeWidth="1.8" />
          <text x="69" y="74" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#FFFFFF">
            자연수 1 (1 cm)
          </text>
          <text x="122" y="74" textAnchor="middle" fontSize="12" fontWeight="900" fill={INK}>
            +
          </text>
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={132 + i * 16}
              y="58"
              width="16"
              height="24"
              fill="#FB923C"
              stroke={INK}
              strokeWidth="1.6"
            />
          ))}
          <text x="164" y="95" textAnchor="middle" fontSize="9" fontWeight="900" fill="#EA580C">
            0.4 (4 mm)
          </text>

          <text x="120" y="124" textAnchor="middle" className="font-game" fontSize="16" fill="#047857">
            1 + 0.4 = 1.4 ("일 점 사")
          </text>

          <Stickman x={40} y={164} scale={0.82} pose="hero" armR={[18, 6]} />
          <SpeechBubble x={72} y={154} w={156} h={62} tailX={56} tailY={168}>
            <text x="150" y="174" textAnchor="middle" fontSize="10" fontWeight="900" fill="#1D4ED8">
              0 자리에 자연수 1이 쏙 들어가서
            </text>
            <text x="150" y="191" textAnchor="middle" fontSize="10" fontWeight="900" fill="#EA580C">
              1 cm 4 mm = 1.4 cm로 변신!
            </text>
            <text x="150" y="208" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#047857">
              1보다 큰 수와 0.몇의 합체 공식!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 15: [함정] 0.9 vs 1.2 크기 비교 */
    case 'fracdec3_decimal_compare_trap':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#FFF7ED')} />
          <rect x="10" y="10" width="220" height="26" rx="4" fill="#DC2626" stroke={INK} strokeWidth="2" />
          <text x="120" y="27" textAnchor="middle" fontSize="10.8" fontWeight="900" fill="#FFFFFF">
            [함정] 0.9 vs 1.2 — 자연수부터 봐!
          </text>

          <rect x="16" y="46" width="208" height="94" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          {/* 0.9 */}
          <rect x="28" y="60" width="66" height="46" rx="4" fill="#FEF2F2" stroke="#DC2626" strokeWidth="2" />
          <text x="61" y="90" textAnchor="middle" className="font-game" fontSize="22">
            <tspan fill="#DC2626">0</tspan>
            <tspan fill={INK}>.9</tspan>
          </text>
          <text x="61" y="122" textAnchor="middle" fontSize="9" fontWeight="900" fill="#DC2626">
            앞이 0 (1 미만)
          </text>

          <text x="120" y="90" textAnchor="middle" className="font-game" fontSize="22" fill="#047857">
            &lt;
          </text>

          {/* 1.2 */}
          <rect x="146" y="60" width="66" height="46" rx="4" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <text x="179" y="90" textAnchor="middle" className="font-game" fontSize="22">
            <tspan fill="#059669">1</tspan>
            <tspan fill={INK}>.2</tspan>
          </text>
          <text x="179" y="122" textAnchor="middle" fontSize="9" fontWeight="900" fill="#047857">
            앞이 1 (1 이상!)
          </text>

          <Stickman x={40} y={164} scale={0.82} pose="crying" sweat />
          <SpeechBubble x={72} y={154} w={156} h={62} tailX={56} tailY={168}>
            <text x="150" y="174" textAnchor="middle" fontSize="10" fontWeight="900" fill="#DC2626">
              9가 크다고 0.9 고르면 완전 낚임!
            </text>
            <text x="150" y="191" textAnchor="middle" fontSize="10" fontWeight="900" fill="#047857">
              소수점 앞 자연수(0 vs 1) 먼저 비교!
            </text>
            <text x="150" y="208" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#1D4ED8">
              자연수 같을 때만 소수점 뒤 비교!
            </text>
          </SpeechBubble>
        </svg>
      );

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
