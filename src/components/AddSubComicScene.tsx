import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface AddSubComicSceneProps {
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

type StickPose = 'sunglasses' | 'happy' | 'headband' | 'hero' | 'panic' | 'crying' | 'strain' | 'punch';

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
          <path d="M -7 -2 Q -4.5 -5 -2 -2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 2 -2 Q 4.5 -5 7 -2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -5 4.5 Q 0 10 5 4.5 Z" fill="#EF4444" stroke={INK} strokeWidth="1.5" />
        </g>
      )}
      {pose === 'panic' && (
        <g>
          <circle cx="-4.8" cy="-2" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          <circle cx="-4.8" cy="-2" r="1" fill={INK} />
          <circle cx="4.8" cy="-2" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          <circle cx="4.8" cy="-2" r="1" fill={INK} />
          <ellipse cx="0" cy="6.2" rx="3.2" ry="4" fill="#EF4444" stroke={INK} strokeWidth="1.5" />
        </g>
      )}
      {pose === 'crying' && (
        <g>
          <path d="M -7 -3 L -3.5 -0.5 L -7 2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 7 -3 L 3.5 -0.5 L 7 2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -7 2.5 L -11 12" stroke="#38BDF8" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M 7 2.5 L 11 12" stroke="#38BDF8" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="-11.5" cy="15" r="1.6" fill="#38BDF8" />
          <circle cx="11.5" cy="15" r="1.6" fill="#38BDF8" />
          <ellipse cx="0" cy="7.5" rx="3" ry="2.2" fill="#EF4444" />
        </g>
      )}
      {pose === 'strain' && (
        <g>
          <polyline points="-8,-4 -3,-1 -8,2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="8,-4 3,-1 8,2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M -4 6 Q 0 3 4 6" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        </g>
      )}
      {(pose === 'headband' || isHero || pose === 'punch') && (
        <g>
          <line x1="-8" y1="-2" x2="-2" y2="-0.5" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <line x1="8" y1="-2" x2="2" y2="-0.5" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <circle cx="-4.8" cy="1" r="1.7" fill={INK} />
          <circle cx="4.8" cy="1" r="1.7" fill={INK} />
          <path d="M -3.5 7 Q 0 4.5 3.5 7" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        </g>
      )}

      <line x1="0" y1={headR} x2="0" y2="34" stroke={strokeColor} strokeWidth="3.2" strokeLinecap="round" />
      <line x1="0" y1="20" x2={resolvedArmL[0]} y2={resolvedArmL[1]} stroke={strokeColor} strokeWidth="2.6" strokeLinecap="round" />
      <line x1="0" y1="20" x2={resolvedArmR[0]} y2={resolvedArmR[1]} stroke={strokeColor} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx={resolvedArmL[0]} cy={resolvedArmL[1]} r="2.6" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      {pose === 'punch' ? (
        <circle cx={resolvedArmR[0]} cy={resolvedArmR[1]} r="5.2" fill="#EF4444" stroke={INK} strokeWidth="1.8" />
      ) : (
        <circle cx={resolvedArmR[0]} cy={resolvedArmR[1]} r="2.6" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      )}

      <line x1="0" y1="34" x2={resolvedLegL[0]} y2={resolvedLegL[1]} stroke={strokeColor} strokeWidth="2.8" strokeLinecap="round" />
      <line x1="0" y1="34" x2={resolvedLegR[0]} y2={resolvedLegR[1]} stroke={strokeColor} strokeWidth="2.8" strokeLinecap="round" />
      <ellipse cx={resolvedLegL[0] - 2} cy={resolvedLegL[1] + 1.5} rx="4.6" ry="2.5" fill={shoeColor} stroke={INK} strokeWidth="1.3" />
      <ellipse cx={resolvedLegR[0] + 2} cy={resolvedLegR[1] + 1.5} rx="4.6" ry="2.5" fill={shoeColor} stroke={INK} strokeWidth="1.3" />
    </g>
  );
};

/* 감전 뼈다귀 J-man */
const SkeletonJollaman: React.FC<{ x: number; y: number; scale?: number; rotate?: number }> = ({
  x,
  y,
  scale = 1,
  rotate = 0,
}) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
    <path d="M -9 -14 L -5 -21 L 0 -15 L 5 -21 L 9 -14" fill="none" stroke="#FACC15" strokeWidth="2.2" />
    <circle cx="0" cy="0" r="13" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
    <circle cx="-4.8" cy="-2" r="2.1" fill={INK} />
    <circle cx="4.8" cy="-2" r="2.1" fill={INK} />
    <line x1="0" y1="13" x2="0" y2="36" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" />
    <line x1="0" y1="13" x2="0" y2="36" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
    <line x1="-6" y1="20" x2="6" y2="20" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
    <line x1="-5" y1="26" x2="5" y2="26" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
    <line x1="-4" y1="32" x2="4" y2="32" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
    <path d="M 0 18 L -16 10" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    <path d="M 0 18 L 16 10" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    <circle cx="-17" cy="10" r="3" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
    <circle cx="17" cy="10" r="3" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
    <line x1="0" y1="36" x2="-8" y2="50" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    <line x1="0" y1="36" x2="8" y2="50" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="-10" cy="52" rx="5" ry="2.8" fill="#7C3AED" stroke={INK} strokeWidth="1.3" />
    <ellipse cx="10" cy="52" rx="5" ry="2.8" fill="#7C3AED" stroke={INK} strokeWidth="1.3" />
  </g>
);

export const AddSubComicScene: React.FC<AddSubComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isLightPrint = inkMode !== 'full';
  const isBw = inkMode === 'bw_worksheet';

  const softBg = (hex: string) => (isLightPrint ? '#FFFFFF' : hex);
  const hlBg = (hex: string) => (isLightPrint ? '#F8FAFC' : hex);
  const shadowInk = isLightPrint ? '#CBD5E1' : INK;

  switch (sceneType) {
    /* 00. 1-2 덧셈·뺄셈(3) 도감 설명서 */
    case 'addsub_guide': {
      const legend = [
        { color: '#2563EB', tag: '기본', rank: '★ N', desc: '세 수의 계산 (1장)' },
        { color: '#059669', tag: '필살', rank: '★★ R', desc: '10만들기·펀치 (5장)' },
        { color: '#D97706', tag: '핵심', rank: '★★★ SR', desc: '덧·뺄셈 짝꿍 (1장)' },
        { color: '#EA580C', tag: '함정·도전', rank: '★★★ SR', desc: '눈물1·표규칙 (3장)' },
        { color: '#0F172A', tag: '보스·칭찬', rank: '★★★★ SSR', desc: '최종보스·완주보상 (2장)' },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F8FAFC')} />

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
            <ellipse cx="-9" cy="54" rx="5" ry="2.8" fill={isBw ? INK : '#7C3AED'} stroke={INK} strokeWidth="1.2" />
            <ellipse cx="9" cy="54" rx="5" ry="2.8" fill={isBw ? INK : '#7C3AED'} stroke={INK} strokeWidth="1.2" />
          </g>

          <text x="136" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            J-man 포카 도감!
          </text>
          <text x="136" y="40" textAnchor="middle" className="font-game" fontSize="9.8" fill={isBw ? INK : '#EA580C'}>
            오늘도 숫자한테 당하는 J-man 모으기!
          </text>

          {/* 1. Order bar */}
          <rect x="12" y="54" width="220" height="30" rx="2" fill={shadowInk} />
          <rect x="10" y="52" width="220" height="30" rx="2" fill={isLightPrint ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2.2" />
          <text x="120" y="71" textAnchor="middle" className="font-game" fontSize="9.6" fill={INK}>
            순서: 세 수 계산 → 10 만들기 → 완주
          </text>

          {/* 2. Role & Rarity Table */}
          <rect x="12" y="94" width="220" height="128" rx="2" fill={shadowInk} />
          <rect x="10" y="92" width="220" height="128" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="20" y="109" className="font-game" fontSize="10.5" fill={INK}>
            역할 &amp; 희귀도 피라미드 (표지 1 + 12장)
          </text>
          {legend.map((row, idx) => {
            const ry = 127 + idx * 20;
            const rowColor = isBw ? INK : row.color;
            return (
              <g key={row.tag}>
                <rect x="16" y={ry - 7.5} width="9" height="9" rx="1" fill={isBw ? '#FFFFFF' : row.color} stroke={INK} strokeWidth="1.3" />
                <text x="29" y={ry} className="font-game" fontSize="8.8" fill={rowColor}>
                  {row.tag}
                </text>
                <text x="76" y={ry} className="font-mono-num font-bold" fontSize="7.4" fill={INK}>
                  {row.rank}
                </text>
                <text x="129" y={ry} className="font-body font-bold" fontSize="8.2" fill={isBw ? INK : '#475569'}>
                  {row.desc}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    /* 01. [선수학습] 10 모으기와 가르기 — 태권 촙 가르기 & 점프 합체! */
    case 'addsub_make_split_10': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="186" x2="240" y2="186" stroke={INK} strokeWidth="2.2" />

          {/* Left: Karate Jollaman slicing a 10-cube into 7 & 3 */}
          <text x="58" y="25" textAnchor="middle" className="font-game" fontSize="12.5" fill="#DC2626">
            가르기! 이얍!
          </text>

          {/* Split 10 halves flying apart */}
          <g transform="translate(30, 86) rotate(-14)">
            <rect x="-15" y="-14" width="30" height="28" rx="4" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.4" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="18" fill="#DC2626">
              7
            </text>
          </g>
          <g transform="translate(86, 86) rotate(14)">
            <rect x="-15" y="-14" width="30" height="28" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.4" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="18" fill="#2563EB">
              3
            </text>
          </g>

          {/* Lightning slice line */}
          <path d="M 58 46 L 54 66 L 62 72 L 58 98" fill="none" stroke="#FACC15" strokeWidth="3.2" strokeLinecap="round" />
          <text x="58" y="45" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            10 쪼개기!
          </text>

          {/* Flying Karate Jollaman below */}
          <Stickman
            x={58}
            y={132}
            scale={0.76}
            rotate={-8}
            pose="headband"
            armL={[-16, 12]}
            armR={[4, -18]}
            legL={[-14, 42]}
            legR={[16, 36]}
          />

          {/* Vertical comic divider */}
          <line x1="120" y1="14" x2="120" y2="184" stroke="#93C5FD" strokeWidth="2" strokeDasharray="4 3" />

          {/* Right: Two tiny Jollaman running & slamming 7 + 3 together -> 10! */}
          <text x="180" y="25" textAnchor="middle" className="font-game" fontSize="12.5" fill="#059669">
            모으기! 합체!
          </text>

          {/* Giant 10 star burst at top right */}
          <polygon
            points="180,36 186,48 200,48 190,57 194,70 180,63 166,70 170,57 160,48 174,48"
            fill={hlBg('#FEF08A')}
            stroke="#059669"
            strokeWidth="2.2"
          />
          <text x="180" y="61" textAnchor="middle" className="font-game" fontSize="18" fill="#047857">
            10
          </text>

          {/* Two Stickmen rushing together pushing 7 and 3 up */}
          <Stickman x={144} y={136} scale={0.68} pose="happy" armL={[-12, 16]} armR={[18, -6]} legL={[-12, 42]} legR={[6, 42]} />
          <circle cx="156" cy="112" r="12" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.2" />
          <text x="156" y="118" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">
            7
          </text>

          <Stickman x={216} y={136} scale={0.68} pose="sunglasses" armL={[-18, -6]} armR={[12, 16]} legL={[-6, 42]} legR={[12, 42]} />
          <circle cx="204" cy="112" r="12" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
          <text x="204" y="118" textAnchor="middle" className="font-game" fontSize="14" fill="#2563EB">
            3
          </text>

          {/* Merging arrows */}
          <path d="M 159 98 Q 166 80 174 74" fill="none" stroke="#059669" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M 201 98 Q 194 80 186 74" fill="none" stroke="#059669" strokeWidth="2.4" strokeLinecap="round" />

          <text x="120" y="212" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            가르고 모아도 <tspan fill="#DC2626">7</tspan> + <tspan fill="#2563EB">3</tspan> = <tspan fill="#059669">10</tspan> 은 짝꿍!
          </text>
        </svg>
      );
    }

    /* 02. [선수학습] 10의 보수 5쌍 외우기! — 무지개 10 짝꿍 다리 + 바벨 J-man */
    case 'addsub_complement_10': {
      const pairs = [
        { a: '1', b: '9', color: '#DC2626', r: 90, y: 120 },
        { a: '2', b: '8', color: '#EA580C', r: 72, y: 120 },
        { a: '3', b: '7', color: '#059669', r: 54, y: 120 },
        { a: '4', b: '6', color: '#2563EB', r: 36, y: 120 },
        { a: '5', b: '5', color: '#7C3AED', r: 18, y: 120 },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill="#B45309">
            합쳐서 10! 무지개 보수 5쌍!
          </text>

          {/* 5 Rainbow Complement Arcs connecting 1-9, 2-8, 3-7, 4-6, 5-5 */}
          {pairs.map((p) => (
            <path
              key={p.a}
              d={`M ${120 - p.r} ${p.y} A ${p.r} ${p.r * 0.78} 0 0 1 ${120 + p.r} ${p.y}`}
              fill="none"
              stroke={p.color}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          ))}

          {/* Golden 10 crown badge floating at the top of the rainbow */}
          <circle cx="120" cy="48" r="14" fill={hlBg('#FEF08A')} stroke={INK} strokeWidth="2.2" />
          <text x="120" y="54" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            10
          </text>

          {/* Number badges along the baseline */}
          {[
            { num: '1', x: 30, color: '#DC2626' },
            { num: '2', x: 48, color: '#EA580C' },
            { num: '3', x: 66, color: '#059669' },
            { num: '4', x: 84, color: '#2563EB' },
            { num: '5', x: 102, color: '#7C3AED' },
            { num: '5', x: 138, color: '#7C3AED' },
            { num: '6', x: 156, color: '#2563EB' },
            { num: '7', x: 174, color: '#059669' },
            { num: '8', x: 192, color: '#EA580C' },
            { num: '9', x: 210, color: '#DC2626' },
          ].map((item, idx) => (
            <g key={idx}>
              <circle cx={item.x} cy="128" r="8.5" fill="#FFFFFF" stroke={item.color} strokeWidth="2" />
              <text x={item.x} y="132" textAnchor="middle" className="font-game" fontSize="11" fill={item.color}>
                {item.num}
              </text>
            </g>
          ))}

          {/* Bottom: Jollaman lifting a 3 + 7 = 10kg barbell! */}
          <Stickman
            x={120}
            y={162}
            scale={0.72}
            pose="strain"
            sweat
            armL={[-24, 4]}
            armR={[24, 4]}
            legL={[-12, 42]}
            legR={[12, 42]}
          />
          <line x1="76" y1="165" x2="164" y2="165" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <circle cx="72" cy="165" r="12" fill="#D1FAE5" stroke="#059669" strokeWidth="2.2" />
          <text x="72" y="170" textAnchor="middle" className="font-game" fontSize="13" fill="#047857">
            3
          </text>
          <circle cx="168" cy="165" r="12" fill="#D1FAE5" stroke="#059669" strokeWidth="2.2" />
          <text x="168" y="170" textAnchor="middle" className="font-game" fontSize="13" fill="#047857">
            7
          </text>
          <text x="40" y="170" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            끄응!
          </text>
          <text x="200" y="170" textAnchor="middle" className="font-game" fontSize="11" fill="#059669">
            합=10!
          </text>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            <tspan fill="#DC2626">1·9</tspan> / <tspan fill="#EA580C">2·8</tspan> / <tspan fill="#059669">3·7</tspan> /{' '}
            <tspan fill="#2563EB">4·6</tspan> / <tspan fill="#7C3AED">5·5</tspan> 딱 붙이면 무조건 10!
          </text>
        </svg>
      );
    }

    /* 03. 세 수의 계산 — 징검다리 10 점프! */
    case 'addsub_three_nums': {
      const cBlue = isBw ? INK : '#2563EB';
      const cBlueText = isBw ? INK : '#1D4ED8';
      const cOrange = isBw ? INK : '#EA580C';
      const cEmerald = isBw ? INK : '#059669';
      const cEmeraldText = isBw ? INK : '#047857';
      const cRed = isBw ? INK : '#DC2626';
      const cPurple = isBw ? INK : '#7C3AED';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={cBlueText}>
            세 수 징검다리! 10 섬부터 밟아!
          </text>

          {/* Top Track: 4 + 6 -> 10 Island -> + 3 -> 13 */}
          <ellipse cx="42" cy="96" rx="22" ry="12" fill={isBw ? '#FFFFFF' : '#DBEAFE'} stroke={cBlue} strokeWidth="2.2" />
          <text x="42" y="100" textAnchor="middle" className="font-game" fontSize="13" fill={cBlueText}>
            4 + 6
          </text>

          {/* Golden 10 Island */}
          <ellipse cx="118" cy="96" rx="22" ry="14" fill={isBw ? '#FFFFFF' : hlBg('#FEF08A')} stroke={cOrange} strokeWidth="2.6" />
          <text x="118" y="101" textAnchor="middle" className="font-game" fontSize="16" fill={cOrange}>
            10!
          </text>

          {/* Final 13 Island */}
          <ellipse cx="196" cy="96" rx="22" ry="12" fill={isBw ? '#FFFFFF' : '#D1FAE5'} stroke={cEmerald} strokeWidth="2.2" />
          <text x="196" y="101" textAnchor="middle" className="font-game" fontSize="15" fill={cEmeraldText}>
            13!
          </text>

          {/* Leaping arcs */}
          <path d="M 46 82 Q 80 42 112 80" fill="none" stroke={cBlue} strokeWidth="2.6" strokeDasharray="4 2" />
          <path d="M 106 76 L 113 81 L 114 73" fill="none" stroke={cBlue} strokeWidth="2.4" strokeLinecap="round" />
          <text x="74" y="54" textAnchor="middle" className="font-game" fontSize="10.5" fill={cBlue}>
            ① 10 착지!
          </text>

          <path d="M 126 80 Q 160 46 190 82" fill="none" stroke={cEmerald} strokeWidth="2.6" />
          <path d="M 183 80 L 191 83 L 190 74" fill="none" stroke={cEmerald} strokeWidth="2.4" strokeLinecap="round" />
          <text x="164" y="54" textAnchor="middle" className="font-game" fontSize="11" fill={cEmerald}>
            ② + 3!
          </text>

          {/* Jollaman mid-air landing on 10 Island! */}
          <Stickman x={118} y={54} scale={0.56} pose="hero" armL={[-14, 14]} armR={[16, 4]} legL={[-10, 34]} legR={[10, 34]} />

          <line x1="18" y1="126" x2="222" y2="126" stroke={isBw ? '#CBD5E1' : '#BFDBFE'} strokeWidth="1.8" strokeDasharray="4 3" />

          {/* Bottom Track: 12 - 2 -> 10 -> - 4 -> 6 */}
          <text x="120" y="148" textAnchor="middle" className="font-game" fontSize="12" fill={cRed}>
            뺄셈도 앞에서부터 10 먼저!
          </text>

          <text x="52" y="176" textAnchor="middle" className="font-game" fontSize="18" fill={cRed}>
            12 - 2
          </text>
          <path d="M 80 171 L 100 171" stroke={cRed} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M 95 166 L 101 171 L 95 176" fill="none" stroke={cRed} strokeWidth="2.4" strokeLinecap="round" />

          <circle cx="118" cy="171" r="14" fill={isBw ? '#FFFFFF' : hlBg('#FEF08A')} stroke={cRed} strokeWidth="2.2" />
          <text x="118" y="176" textAnchor="middle" className="font-game" fontSize="14.5" fill={cRed}>
            10
          </text>

          <path d="M 135 171 L 166 171" stroke={cPurple} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M 161 166 L 167 171 L 161 176" fill="none" stroke={cPurple} strokeWidth="2.4" strokeLinecap="round" />
          <text x="150" y="163" textAnchor="middle" className="font-game" fontSize="11" fill={cPurple}>
            -4
          </text>

          <circle cx="186" cy="171" r="14" fill={isBw ? '#FFFFFF' : '#F5F3FF'} stroke={cPurple} strokeWidth="2.2" />
          <text x="186" y="176" textAnchor="middle" className="font-game" fontSize="16" fill={cPurple}>
            6!
          </text>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            앞에서부터 차례대로! 10 만들면 슈퍼 패스!
          </text>
        </svg>
      );
    }

    /* 04. 10 만들어 더하기 ① 앞수 채우기 — 8+5=13 영상 속 캡쳐 화면 (05카드와 동일 톤) */
    case 'addsub_make10_front': {
      const lightMode = inkMode !== 'full';
      const bwMode = inkMode === 'bw_worksheet';
      const hillTop = 178;
      const skyBg = lightMode ? '#FFFFFF' : '#ECFDF5';
      const rayFill = lightMode ? '#F8FAFC' : '#D1FAE5';
      const hillBack = lightMode ? '#F1F5F9' : '#A7F3D0';
      const hillFront = lightMode ? '#E2E8F0' : '#6EE7B7';
      const ansFill = bwMode ? INK : '#047857';
      const addFill = bwMode ? INK : '#2563EB';
      const splitRed = bwMode ? INK : '#DC2626';
      const barStroke = bwMode ? INK : '#059669';
      const barText = bwMode ? INK : '#065F46';

      const x8 = 74;
      const xPlus = 104;
      const x5 = 134;
      const xEq = 165;
      const xAns = 198;
      const eqY = 62;

      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={skyBg} />

          {/* Soft Pastel Studio Rays */}
          <g opacity={lightMode ? '0.45' : '0.75'}>
            <polygon points="120,104 0,0 44,0" fill={rayFill} />
            <polygon points="120,104 88,0 144,0" fill={rayFill} />
            <polygon points="120,104 190,0 240,0 240,34" fill={rayFill} />
            <polygon points="120,104 240,68 240,122" fill={rayFill} />
            <polygon points="120,104 0,68 0,122" fill={rayFill} />
          </g>

          {/* Soft Rolling Hill */}
          <path
            d={`M 0 ${hillTop} Q 72 ${hillTop - 7} 145 ${hillTop - 1} T 240 ${hillTop - 4} L 240 230 L 0 230 Z`}
            fill={hillBack}
          />
          <path
            d={`M 0 ${hillTop + 10} Q 110 ${hillTop + 5} 240 ${hillTop + 9} L 240 230 L 0 230 Z`}
            fill={hillFront}
          />

          {/* Red Grouping Loop Around 8 + Carried 2 Squares */}
          <ellipse
            cx={x8}
            cy="63"
            rx="18"
            ry="25"
            fill={bwMode ? 'none' : 'rgba(16, 185, 129, 0.12)'}
            stroke={bwMode ? INK : '#EF4444'}
            strokeWidth="2"
          />

          {/* Horizontal Equation: 8 + 5 = 13 */}
          <text
            x={x8}
            y={eqY}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="27"
            fill={INK}
            stroke="#FFFFFF"
            strokeWidth="4.2"
            paintOrder="stroke"
          >
            8
          </text>
          {/* Golden Padlock on 8 */}
          <g transform="translate(57, 42) scale(0.58)">
            <path d="M -5 -4 L -5 -9 A 5 5 0 0 1 5 -9 L 5 -4" fill="none" stroke={bwMode ? INK : '#B45309'} strokeWidth="2.8" strokeLinecap="round" />
            <rect x="-8" y="-4" width="16" height="12" rx="3" fill={bwMode ? '#FFFFFF' : '#FACC15'} stroke={INK} strokeWidth="2" />
            <circle cx="0" cy="2" r="1.8" fill={INK} />
          </g>

          <text
            x={xPlus}
            y={eqY - 1}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="20"
            fill={INK}
            stroke="#FFFFFF"
            strokeWidth="3.5"
            paintOrder="stroke"
          >
            +
          </text>
          <text
            x={x5}
            y={eqY}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="27"
            fill={addFill}
            stroke="#FFFFFF"
            strokeWidth="4.2"
            paintOrder="stroke"
          >
            5
          </text>
          <text
            x={xEq}
            y={eqY - 1}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="20"
            fill={INK}
            stroke="#FFFFFF"
            strokeWidth="3.5"
            paintOrder="stroke"
          >
            =
          </text>
          <text
            x={xAns}
            y={eqY}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="27"
            fill={ansFill}
            stroke="#FFFFFF"
            strokeWidth="4.2"
            paintOrder="stroke"
          >
            13
          </text>

          {/* Gentler 'ㅅ' Split Under 5 -> 2 (near 8) & 3 */}
          <line x1={x5 - 3} y1="70" x2="100" y2="87" stroke={splitRed} strokeWidth="2.1" strokeLinecap="round" />
          <line x1={x5 + 3} y1="70" x2="165" y2="87" stroke={addFill} strokeWidth="2.1" strokeLinecap="round" />
          <text
            x="96"
            y="104"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="16"
            fill={splitRed}
            stroke="#FFFFFF"
            strokeWidth="3"
            paintOrder="stroke"
          >
            2
          </text>
          <text
            x="169"
            y="104"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="16"
            fill={addFill}
            stroke="#FFFFFF"
            strokeWidth="3"
            paintOrder="stroke"
          >
            3
          </text>

          {/* 2 Green Squares Carried Beside 8 */}
          {[x8 - 5, x8 + 5].map((sqX, idx) => (
            <rect
              key={idx}
              x={sqX - 4}
              y={73}
              width="8"
              height="8"
              rx="1.6"
              fill={bwMode ? '#FFFFFF' : '#D1FAE5'}
              stroke={bwMode ? INK : '#059669'}
              strokeWidth="1.4"
            />
          ))}

          {/* '10' Pill Under 8+2 Grouping Loop */}
          <g transform={`translate(${x8}, 95)`}>
            <rect
              x="-12"
              y="-7.5"
              width="24"
              height="15"
              rx="6.5"
              fill={bwMode ? '#FFFFFF' : '#FEF08A'}
              stroke={bwMode ? INK : '#D97706'}
              strokeWidth="1.5"
            />
            <text x="0" y="3.2" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.8" fill={bwMode ? INK : '#B45309'}>
              10
            </text>
          </g>

          {/* 3 Blue Squares Below '3' */}
          {[159, 169, 179].map((sqX, idx) => (
            <rect
              key={idx}
              x={sqX - 4}
              y={113}
              width="8"
              height="8"
              rx="1.6"
              fill={bwMode ? '#FFFFFF' : '#DBEAFE'}
              stroke={bwMode ? INK : '#2563EB'}
              strokeWidth="1.4"
            />
          ))}

          {/* J-man (matching 05 & 3-1-4-04 clean sunglasses pose) */}
          <g transform="translate(211, 140) rotate(-4) scale(0.66)">
            <Stickman x={0} y={0} scale={1} pose="sunglasses" armL={[-15, 16]} armR={[15, -4]} />
          </g>

          {/* Bottom Summary Bar */}
          <g transform="translate(10, 198)">
            <rect
              x="1.5"
              y="1.5"
              width="220"
              height="23"
              rx="4"
              fill={lightMode ? '#CBD5E1' : INK}
            />
            <rect
              x="0"
              y="0"
              width="220"
              height="23"
              rx="4"
              fill="#FFFFFF"
              stroke={barStroke}
              strokeWidth="2"
            />
            <text
              x="110"
              y="15.5"
              textAnchor="middle"
              className="font-game"
              fontSize="9.8"
              fill={barText}
            >
              8 + 5 = 10 + 3 = 13
            </text>
          </g>
        </svg>
      );
    }

    /* 05. 10 만들어 더하기 ② 8+5=13 받아올림 (04와 숫자 통일 + 계산완료 밝은 무대) */
    case 'addsub_make10_back': {
      const lightMode = inkMode !== 'full';
      const bwMode = inkMode === 'bw_worksheet';
      const railTensX = 114;
      const railOnesX = 152;
      const hillTop = 178;
      const skyBg = lightMode ? '#FFFFFF' : '#ECFDF5';
      const rayFill = lightMode ? '#F8FAFC' : '#D1FAE5';
      const hillBack = lightMode ? '#F1F5F9' : '#A7F3D0';
      const hillFront = lightMode ? '#E2E8F0' : '#6EE7B7';
      const railStroke = lightMode ? '#CBD5E1' : 'rgba(5, 150, 105, 0.18)';
      const ansFill = bwMode ? INK : '#047857';
      const addFill = bwMode ? INK : '#2563EB';
      const barStroke = bwMode ? INK : '#059669';
      const barText = bwMode ? INK : '#065F46';

      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={skyBg} />

          {/* Soft Pastel Studio Rays (matching 04, 08 & 3-1-4-04) */}
          <g opacity={lightMode ? '0.45' : '0.75'}>
            <polygon points="120,104 0,0 44,0" fill={rayFill} />
            <polygon points="120,104 88,0 144,0" fill={rayFill} />
            <polygon points="120,104 190,0 240,0 240,34" fill={rayFill} />
            <polygon points="120,104 240,68 240,122" fill={rayFill} />
            <polygon points="120,104 0,68 0,122" fill={rayFill} />
          </g>

          {/* Soft Rolling Hill */}
          <path
            d={`M 0 ${hillTop} Q 72 ${hillTop - 7} 145 ${hillTop - 1} T 240 ${hillTop - 4} L 240 230 L 0 230 Z`}
            fill={hillBack}
          />
          <path
            d={`M 0 ${hillTop + 10} Q 110 ${hillTop + 5} 240 ${hillTop + 9} L 240 230 L 0 230 Z`}
            fill={hillFront}
          />

          {/* Clean Place-Value Rails (십 · 일) */}
          {(
            [
              { label: '십', x: railTensX, color: bwMode ? INK : '#047857' },
              { label: '일', x: railOnesX, color: bwMode ? INK : '#2563EB' },
            ] as const
          ).map((col) => (
            <g key={col.label}>
              <line
                x1={col.x}
                y1="26"
                x2={col.x}
                y2={hillTop + 10}
                stroke={railStroke}
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              <text
                x={col.x}
                y="19"
                textAnchor="middle"
                className="font-game"
                fontSize="9.5"
                fill={col.color}
              >
                {col.label}
              </text>
            </g>
          ))}

          {/* Bottom-Left Grounded 10-Partner Mini Card (2 ↔ 8 highlighted) */}
          <g transform="translate(12, 102)">
            <rect x="1.5" y="1.5" width="54" height="76" rx="3" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="54" height="76" rx="3" fill="#FFFFFF" stroke={barStroke} strokeWidth="1.8" />
            <rect x="0" y="0" width="54" height="14" rx="2.5" fill={bwMode ? INK : '#7C3AED'} />
            <text x="27" y="10.2" textAnchor="middle" className="font-game" fontSize="7.6" fill="#FFFFFF">
              10 짝꿍수
            </text>
            {[
              { a: 1, b: 9, hit: false },
              { a: 2, b: 8, hit: true },
              { a: 3, b: 7, hit: false },
              { a: 4, b: 6, hit: false },
              { a: 5, b: 5, hit: false },
            ].map((row, rIdx) => {
              const ry = 24 + rIdx * 10.5;
              return (
                <g key={row.a}>
                  {row.hit && (
                    <rect
                      x="3.5"
                      y={ry - 7.8}
                      width="47"
                      height="10"
                      rx="2"
                      fill={bwMode ? '#E2E8F0' : '#FEF08A'}
                      stroke={bwMode ? INK : '#D97706'}
                      strokeWidth="1"
                    />
                  )}
                  <text
                    x="27"
                    y={ry}
                    textAnchor="middle"
                    className="font-mono-num font-bold"
                    fontSize={row.hit ? '8.4' : '7.6'}
                    fill={row.hit ? (bwMode ? INK : '#B45309') : '#64748B'}
                  >
                    {row.a} ↔ {row.b}
                  </text>
                </g>
              );
            })}
          </g>

          {/* Clean Grouping Arc (8 + Top 2 Squares = 10) */}
          <path
            d="M 141 64 C 141 92, 184 92, 185 60"
            fill="none"
            stroke={bwMode ? INK : '#EF4444'}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <text
            x="189"
            y="63"
            textAnchor="start"
            className="font-mono-num font-bold"
            fontSize="10"
            fill={bwMode ? INK : '#DC2626'}
            stroke="#FFFFFF"
            strokeWidth="2.5"
            paintOrder="stroke"
          >
            2
          </text>

          {/* Top Digit: 8 (aligned at 일 column) + Golden Padlock */}
          <text
            x={railOnesX}
            y="74"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="29"
            fill={INK}
            stroke="#FFFFFF"
            strokeWidth="4.5"
            paintOrder="stroke"
          >
            8
          </text>
          <g transform="translate(134, 50) scale(0.62)">
            <path d="M -5 -4 L -5 -9 A 5 5 0 0 1 5 -9 L 5 -4" fill="none" stroke={bwMode ? INK : '#B45309'} strokeWidth="2.8" strokeLinecap="round" />
            <rect x="-8" y="-4" width="16" height="12" rx="3" fill={bwMode ? '#FFFFFF' : '#FACC15'} stroke={INK} strokeWidth="2" />
            <circle cx="0" cy="2" r="1.8" fill={INK} />
          </g>

          {/* + Operator & Intact Digit 5 */}
          <text
            x="104"
            y="108"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="21"
            fill={INK}
            stroke="#FFFFFF"
            strokeWidth="3.5"
            paintOrder="stroke"
          >
            +
          </text>
          <text
            x={railOnesX}
            y="111"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="29"
            fill={addFill}
            stroke="#FFFFFF"
            strokeWidth="4.5"
            paintOrder="stroke"
          >
            5
          </text>

          {/* 5 Dot-Free Small Unit Squares: 2 Green Beside 8 + 3 Blue Beside 5 */}
          {[56, 68, 93, 103, 113].map((sqY, idx) => (
            <rect
              key={idx}
              x="171"
              y={sqY - 4}
              width="7.8"
              height="7.8"
              rx="1.6"
              fill={idx < 2 ? (bwMode ? '#FFFFFF' : '#D1FAE5') : bwMode ? '#FFFFFF' : '#DBEAFE'}
              stroke={idx < 2 ? (bwMode ? INK : '#059669') : bwMode ? INK : '#2563EB'}
              strokeWidth="1.4"
            />
          ))}

          {/* Horizontal Bar */}
          <line x1="90" y1="123" x2="180" y2="123" stroke="#FFFFFF" strokeWidth="5.4" strokeLinecap="round" />
          <line x1="90" y1="123" x2="180" y2="123" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />

          {/* Completed Answer: 13 */}
          <text
            x={railTensX}
            y="159"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="28"
            fill={ansFill}
            stroke="#FFFFFF"
            strokeWidth="4.5"
            paintOrder="stroke"
          >
            1
          </text>
          <text
            x={railOnesX}
            y="159"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="28"
            fill={ansFill}
            stroke="#FFFFFF"
            strokeWidth="4.5"
            paintOrder="stroke"
          >
            3
          </text>

          {/* J-man (matching 04, 08 & 3-1-4-04 clean sunglasses pose) */}
          <g transform="translate(211, 140) rotate(-4) scale(0.66)">
            <Stickman x={0} y={0} scale={1} pose="sunglasses" armL={[-15, 16]} armR={[15, -4]} />
          </g>

          {/* Bottom Summary Bar */}
          <g transform="translate(10, 198)">
            <rect
              x="1.5"
              y="1.5"
              width="220"
              height="23"
              rx="4"
              fill={lightMode ? '#CBD5E1' : INK}
            />
            <rect
              x="0"
              y="0"
              width="220"
              height="23"
              rx="4"
              fill="#FFFFFF"
              stroke={barStroke}
              strokeWidth="2"
            />
            <text
              x="110"
              y="15.5"
              textAnchor="middle"
              className="font-game"
              fontSize="9.8"
              fill={barText}
            >
              8 + 5 = 10 + 3 = 13
            </text>
          </g>
        </svg>
      );
    }

    /* 06. 받아올림 까먹음 주의! 27+5=32 (1-2-6-05 바이블 계산완료 화면) */
    case 'addsub_carry_forget_trap': {
      const lightMode = inkMode !== 'full';
      const bwMode = inkMode === 'bw_worksheet';
      const railTensX = 114;
      const railOnesX = 152;
      const hillTop = 178;
      const skyBg = lightMode ? '#FFFFFF' : '#ECFDF5';
      const rayFill = lightMode ? '#F8FAFC' : '#D1FAE5';
      const hillBack = lightMode ? '#F1F5F9' : '#A7F3D0';
      const hillFront = lightMode ? '#E2E8F0' : '#6EE7B7';
      const railStroke = lightMode ? '#CBD5E1' : 'rgba(5, 150, 105, 0.18)';
      const ansFill = bwMode ? INK : '#047857';
      const addFill = bwMode ? INK : '#2563EB';
      const barStroke = bwMode ? INK : '#059669';
      const barText = bwMode ? INK : '#065F46';

      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={skyBg} />

          {/* Soft Pastel Studio Rays (1-2-6-05 Bible) */}
          <g opacity={lightMode ? '0.45' : '0.75'}>
            <polygon points="120,104 0,0 44,0" fill={rayFill} />
            <polygon points="120,104 88,0 144,0" fill={rayFill} />
            <polygon points="120,104 190,0 240,0 240,34" fill={rayFill} />
            <polygon points="120,104 240,68 240,122" fill={rayFill} />
            <polygon points="120,104 0,68 0,122" fill={rayFill} />
          </g>

          {/* Soft Rolling Hill */}
          <path
            d={`M 0 ${hillTop} Q 72 ${hillTop - 7} 145 ${hillTop - 1} T 240 ${hillTop - 4} L 240 230 L 0 230 Z`}
            fill={hillBack}
          />
          <path
            d={`M 0 ${hillTop + 10} Q 110 ${hillTop + 5} 240 ${hillTop + 9} L 240 230 L 0 230 Z`}
            fill={hillFront}
          />

          {/* Clean Place-Value Rails (십 · 일) */}
          {(
            [
              { label: '십', x: railTensX, color: bwMode ? INK : '#047857' },
              { label: '일', x: railOnesX, color: bwMode ? INK : '#2563EB' },
            ] as const
          ).map((col) => (
            <g key={col.label}>
              <line
                x1={col.x}
                y1="26"
                x2={col.x}
                y2={hillTop + 10}
                stroke={railStroke}
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              <text
                x={col.x}
                y="19"
                textAnchor="middle"
                className="font-game"
                fontSize="9.5"
                fill={col.color}
              >
                {col.label}
              </text>
            </g>
          ))}

          {/* Top-left mini trap pill (22 ❌) */}
          <g transform="translate(12, 46)">
            <rect x="0" y="0" width="54" height="22" rx="4" fill={bwMode ? '#FFFFFF' : '#FEE2E2'} stroke={bwMode ? INK : '#DC2626'} strokeWidth="1.5" />
            <text x="27" y="14.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="10" fill={bwMode ? INK : '#DC2626'}>
              22 ❌
            </text>
          </g>

          {/* Bottom-Left Grounded 10-Partner Mini Card (3 ↔ 7 highlighted) */}
          <g transform="translate(12, 102)">
            <rect x="1.5" y="1.5" width="54" height="76" rx="3" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="54" height="76" rx="3" fill="#FFFFFF" stroke={barStroke} strokeWidth="1.8" />
            <rect x="0" y="0" width="54" height="14" rx="2.5" fill={bwMode ? INK : '#7C3AED'} />
            <text x="27" y="10.2" textAnchor="middle" className="font-game" fontSize="7.6" fill="#FFFFFF">
              10 짝꿍수
            </text>
            {[
              { a: 1, b: 9, hit: false },
              { a: 2, b: 8, hit: false },
              { a: 3, b: 7, hit: true },
              { a: 4, b: 6, hit: false },
              { a: 5, b: 5, hit: false },
            ].map((row, rIdx) => {
              const ry = 24 + rIdx * 10.5;
              return (
                <g key={row.a}>
                  {row.hit && (
                    <rect
                      x="3.5"
                      y={ry - 7.8}
                      width="47"
                      height="10"
                      rx="2"
                      fill={bwMode ? '#E2E8F0' : '#FEF08A'}
                      stroke={bwMode ? INK : '#D97706'}
                      strokeWidth="1"
                    />
                  )}
                  <text
                    x="27"
                    y={ry}
                    textAnchor="middle"
                    className="font-mono-num font-bold"
                    fontSize={row.hit ? '8.4' : '7.6'}
                    fill={row.hit ? (bwMode ? INK : '#B45309') : '#64748B'}
                  >
                    {row.a} ↔ {row.b}
                  </text>
                </g>
              );
            })}
          </g>

          {/* Carry 1 Badge above Tens digit 2 */}
          <g transform={`translate(${railTensX}, 40)`}>
            <circle cx="0" cy="0" r="8.5" fill={bwMode ? '#FFFFFF' : '#FEF08A'} stroke={bwMode ? INK : '#EA580C'} strokeWidth="1.7" />
            <text x="0" y="3.8" textAnchor="middle" className="font-mono-num font-bold" fontSize="11.5" fill={bwMode ? INK : '#DC2626'}>
              1
            </text>
          </g>

          {/* Clean Grouping Arc (7 + Top 3 Squares = 10) */}
          <path
            d="M 141 64 C 141 92, 184 92, 185 60"
            fill="none"
            stroke={bwMode ? INK : '#EF4444'}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <text
            x="189"
            y="63"
            textAnchor="start"
            className="font-mono-num font-bold"
            fontSize="10"
            fill={bwMode ? INK : '#DC2626'}
            stroke="#FFFFFF"
            strokeWidth="2.5"
            paintOrder="stroke"
          >
            3
          </text>

          {/* Top Number: 27 + Golden Padlock on 7 */}
          <text
            x={railTensX}
            y="74"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="29"
            fill={INK}
            stroke="#FFFFFF"
            strokeWidth="4.5"
            paintOrder="stroke"
          >
            2
          </text>
          <text
            x={railOnesX}
            y="74"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="29"
            fill={INK}
            stroke="#FFFFFF"
            strokeWidth="4.5"
            paintOrder="stroke"
          >
            7
          </text>
          <g transform="translate(134, 50) scale(0.62)">
            <path d="M -5 -4 L -5 -9 A 5 5 0 0 1 5 -9 L 5 -4" fill="none" stroke={bwMode ? INK : '#B45309'} strokeWidth="2.8" strokeLinecap="round" />
            <rect x="-8" y="-4" width="16" height="12" rx="3" fill={bwMode ? '#FFFFFF' : '#FACC15'} stroke={INK} strokeWidth="2" />
            <circle cx="0" cy="2" r="1.8" fill={INK} />
          </g>

          {/* + Operator & Intact Digit 5 */}
          <text
            x="86"
            y="108"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="21"
            fill={INK}
            stroke="#FFFFFF"
            strokeWidth="3.5"
            paintOrder="stroke"
          >
            +
          </text>
          <text
            x={railOnesX}
            y="111"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="29"
            fill={addFill}
            stroke="#FFFFFF"
            strokeWidth="4.5"
            paintOrder="stroke"
          >
            5
          </text>

          {/* 5 Unit Squares: 3 Green beside 7 + 2 Blue beside 5 */}
          {[54, 64, 74, 96, 108].map((sqY, idx) => (
            <rect
              key={idx}
              x="171"
              y={sqY - 4}
              width="7.4"
              height="7.4"
              rx="1.6"
              fill={idx < 3 ? (bwMode ? '#FFFFFF' : '#D1FAE5') : bwMode ? '#FFFFFF' : '#DBEAFE'}
              stroke={idx < 3 ? (bwMode ? INK : '#059669') : bwMode ? INK : '#2563EB'}
              strokeWidth="1.4"
            />
          ))}

          {/* Horizontal Bar */}
          <line x1="74" y1="123" x2="180" y2="123" stroke="#FFFFFF" strokeWidth="5.4" strokeLinecap="round" />
          <line x1="74" y1="123" x2="180" y2="123" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />

          {/* Completed Answer: 32 */}
          <text
            x={railTensX}
            y="159"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="28"
            fill={ansFill}
            stroke="#FFFFFF"
            strokeWidth="4.5"
            paintOrder="stroke"
          >
            3
          </text>
          <text
            x={railOnesX}
            y="159"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="28"
            fill={ansFill}
            stroke="#FFFFFF"
            strokeWidth="4.5"
            paintOrder="stroke"
          >
            2
          </text>

          {/* Sunglasses J-man */}
          <g transform="translate(211, 140) rotate(-4) scale(0.66)">
            <Stickman x={0} y={0} scale={1} pose="sunglasses" armL={[-15, 16]} armR={[15, -4]} />
          </g>

          {/* Bottom Summary Bar */}
          <g transform="translate(10, 198)">
            <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="220" height="23" rx="4" fill="#FFFFFF" stroke={barStroke} strokeWidth="2" />
            <text x="110" y="15.5" textAnchor="middle" className="font-game" fontSize="9.4" fill={barText}>
              27 + 5 = 32 (올린 1도 꼭 더하기!)
            </text>
          </g>
        </svg>
      );
    }

    /* 07. 10 만들어 빼기 ① 13-5=8 가로셈 (5→3·2 가르기, 13-3=10, 10-2=8 밝은 계산완료 화면) */
    case 'addsub_sub10_split': {
      const lightMode = inkMode !== 'full';
      const bwMode = inkMode === 'bw_worksheet';
      const hillTop = 178;
      const skyBg = lightMode ? '#FFFFFF' : '#ECFDF5';
      const rayFill = lightMode ? '#F8FAFC' : '#D1FAE5';
      const hillBack = lightMode ? '#F1F5F9' : '#A7F3D0';
      const hillFront = lightMode ? '#E2E8F0' : '#6EE7B7';
      const ansFill = bwMode ? INK : '#047857';
      const blueCol = bwMode ? INK : '#2563EB';
      const redCol = bwMode ? INK : '#DC2626';
      const barStroke = bwMode ? INK : '#059669';
      const barText = bwMode ? INK : '#065F46';

      const x13 = 54;
      const xMinus = 88;
      const x5 = 118;
      const xEq = 148;
      const xAns = 178;
      const eqY = 58;

      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={skyBg} />

          {/* Soft Pastel Studio Rays */}
          <g opacity={lightMode ? '0.45' : '0.75'}>
            <polygon points="120,104 0,0 44,0" fill={rayFill} />
            <polygon points="120,104 88,0 144,0" fill={rayFill} />
            <polygon points="120,104 190,0 240,0 240,34" fill={rayFill} />
            <polygon points="120,104 240,68 240,122" fill={rayFill} />
            <polygon points="120,104 0,68 0,122" fill={rayFill} />
          </g>

          {/* Soft Rolling Hill */}
          <path
            d={`M 0 ${hillTop} Q 72 ${hillTop - 7} 145 ${hillTop - 1} T 240 ${hillTop - 4} L 240 230 L 0 230 Z`}
            fill={hillBack}
          />
          <path
            d={`M 0 ${hillTop + 10} Q 110 ${hillTop + 5} 240 ${hillTop + 9} L 240 230 L 0 230 Z`}
            fill={hillFront}
          />

          {/* Horizontal Equation: 13 - 5 = 8 */}
          <text
            x={x13}
            y={eqY}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="27"
            fill={INK}
            stroke="#FFFFFF"
            strokeWidth="4.2"
            paintOrder="stroke"
          >
            13
          </text>
          <text
            x={xMinus}
            y={eqY - 1}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="20"
            fill={INK}
            stroke="#FFFFFF"
            strokeWidth="3.5"
            paintOrder="stroke"
          >
            -
          </text>
          <text
            x={x5}
            y={eqY}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="27"
            fill={blueCol}
            stroke="#FFFFFF"
            strokeWidth="4.2"
            paintOrder="stroke"
          >
            5
          </text>
          <text
            x={xEq}
            y={eqY - 1}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="20"
            fill={INK}
            stroke="#FFFFFF"
            strokeWidth="3.5"
            paintOrder="stroke"
          >
            =
          </text>
          <text
            x={xAns}
            y={eqY}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="27"
            fill={ansFill}
            stroke="#FFFFFF"
            strokeWidth="4.2"
            paintOrder="stroke"
          >
            8
          </text>

          {/* Gentler 'ㅅ' Split Under 5 -> 3 (left, matching 13's 3) & 2 (right) */}
          <line x1={x5 - 3} y1="67" x2="90" y2="85" stroke={redCol} strokeWidth="2.1" strokeLinecap="round" />
          <line x1={x5 + 3} y1="67" x2="146" y2="85" stroke={blueCol} strokeWidth="2.1" strokeLinecap="round" />

          <text
            x="88"
            y="101"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="16"
            fill={redCol}
            stroke="#FFFFFF"
            strokeWidth="3"
            paintOrder="stroke"
          >
            3
          </text>
          <text
            x="148"
            y="101"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="16"
            fill={blueCol}
            stroke="#FFFFFF"
            strokeWidth="3"
            paintOrder="stroke"
          >
            2
          </text>

          {/* Step 1: 13 - 3 = 10 Grouping Loop + '-' Badge */}
          <path
            d="M 54 66 Q 56 100 80 96"
            fill="none"
            stroke={redCol}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <g transform="translate(62, 88)">
            <circle cx="0" cy="0" r="5.8" fill={bwMode ? '#FFFFFF' : '#FEE2E2'} stroke={redCol} strokeWidth="1.4" />
            <text x="0" y="2.8" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.5" fill={redCol}>
              -
            </text>
          </g>

          {/* '10' Pill From 13 - 3 */}
          <g transform="translate(64, 126)">
            <rect
              x="-13"
              y="-8"
              width="26"
              height="16"
              rx="7"
              fill={bwMode ? '#FFFFFF' : '#FEF08A'}
              stroke={bwMode ? INK : '#D97706'}
              strokeWidth="1.6"
            />
            <text x="0" y="3.4" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.2" fill={bwMode ? INK : '#B45309'}>
              10
            </text>
          </g>

          {/* Step 2: Blue Curved Arrow 10 - 2 -> 8 */}
          <path
            d="M 79 128 Q 124 134 144 109"
            fill="none"
            stroke={blueCol}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <polygon points="146,104 139,108 145,112" fill={blueCol} />
          <g transform="translate(115, 129)">
            <circle cx="0" cy="0" r="6.4" fill={bwMode ? '#FFFFFF' : '#DBEAFE'} stroke={blueCol} strokeWidth="1.5" />
            <text x="0" y="3" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.5" fill={blueCol}>
              -
            </text>
          </g>

          {/* Emerald '8' Result Pill */}
          <text
            x="116"
            y="160"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="18"
            fill={ansFill}
            stroke="#FFFFFF"
            strokeWidth="3.2"
            paintOrder="stroke"
          >
            8
          </text>

          {/* J-man (matching 04, 05, 08, 09 clean sunglasses pose) */}
          <g transform="translate(211, 140) rotate(-4) scale(0.66)">
            <Stickman x={0} y={0} scale={1} pose="sunglasses" armL={[-15, 16]} armR={[15, -4]} />
          </g>

          {/* Bottom Summary Bar */}
          <g transform="translate(10, 198)">
            <rect
              x="1.5"
              y="1.5"
              width="220"
              height="23"
              rx="4"
              fill={lightMode ? '#CBD5E1' : INK}
            />
            <rect
              x="0"
              y="0"
              width="220"
              height="23"
              rx="4"
              fill="#FFFFFF"
              stroke={barStroke}
              strokeWidth="2"
            />
            <text
              x="110"
              y="15.5"
              textAnchor="middle"
              className="font-game"
              fontSize="9.8"
              fill={barText}
            >
              13 - 5 = (13 - 3) - 2 = 8
            </text>
          </g>
        </svg>
      );
    }

    /* 08. 10 만들어 빼기 ② 받아내림 세로셈 13-5=8 (검정 직전 밝은 계산완료 화면) */
    case 'addsub_sub10_twice': {
      const lightMode = inkMode !== 'full';
      const bwMode = inkMode === 'bw_worksheet';
      const railTensX = 82;
      const railOnesX = 114;
      const hillTop = 178;
      const skyBg = lightMode ? '#FFFFFF' : '#ECFDF5';
      const rayFill = lightMode ? '#F8FAFC' : '#D1FAE5';
      const hillBack = lightMode ? '#F1F5F9' : '#A7F3D0';
      const hillFront = lightMode ? '#E2E8F0' : '#6EE7B7';
      const railStroke = lightMode ? '#CBD5E1' : 'rgba(5, 150, 105, 0.18)';
      const ansFill = bwMode ? INK : '#047857';
      const blueCol = bwMode ? INK : '#2563EB';
      const redCol = bwMode ? INK : '#DC2626';
      const barStroke = bwMode ? INK : '#059669';
      const barText = bwMode ? INK : '#065F46';

      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={skyBg} />

          {/* Soft Pastel Studio Rays (matching 04, 05 & 3-1-4-04) */}
          <g opacity={lightMode ? '0.45' : '0.75'}>
            <polygon points="120,104 0,0 44,0" fill={rayFill} />
            <polygon points="120,104 88,0 144,0" fill={rayFill} />
            <polygon points="120,104 190,0 240,0 240,34" fill={rayFill} />
            <polygon points="120,104 240,68 240,122" fill={rayFill} />
            <polygon points="120,104 0,68 0,122" fill={rayFill} />
          </g>

          {/* Soft Rolling Hill */}
          <path
            d={`M 0 ${hillTop} Q 72 ${hillTop - 7} 145 ${hillTop - 1} T 240 ${hillTop - 4} L 240 230 L 0 230 Z`}
            fill={hillBack}
          />
          <path
            d={`M 0 ${hillTop + 10} Q 110 ${hillTop + 5} 240 ${hillTop + 9} L 240 230 L 0 230 Z`}
            fill={hillFront}
          />

          {/* Clean Place-Value Rails (십 · 일) */}
          {(
            [
              { label: '십', x: railTensX, color: bwMode ? INK : '#047857' },
              { label: '일', x: railOnesX, color: bwMode ? INK : '#2563EB' },
            ] as const
          ).map((col) => (
            <g key={col.label}>
              <line
                x1={col.x}
                y1="26"
                x2={col.x}
                y2={hillTop + 10}
                stroke={railStroke}
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              <text
                x={col.x}
                y="19"
                textAnchor="middle"
                className="font-game"
                fontSize="9.5"
                fill={col.color}
              >
                {col.label}
              </text>
            </g>
          ))}

          {/* Top Tens Digit: 1 (slashed + 0 above) */}
          <text
            x={railTensX}
            y="78"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="27"
            fill="#94A3B8"
            stroke="#FFFFFF"
            strokeWidth="4.2"
            paintOrder="stroke"
          >
            1
          </text>
          <line x1={railTensX - 10} y1="76" x2={railTensX + 10} y2="58" stroke={redCol} strokeWidth="2.4" strokeLinecap="round" />
          <text
            x={railTensX}
            y="50"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="11.5"
            fill={redCol}
            stroke="#FFFFFF"
            strokeWidth="2.5"
            paintOrder="stroke"
          >
            0
          </text>

          {/* Borrowed '10' Pill Above '3' */}
          <g transform={`translate(${railOnesX}, 45)`}>
            <rect
              x="-12"
              y="-7.5"
              width="24"
              height="15"
              rx="6.5"
              fill={bwMode ? '#FFFFFF' : '#FEF08A'}
              stroke={bwMode ? INK : '#D97706'}
              strokeWidth="1.5"
            />
            <text
              x="0"
              y="3.2"
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize="9.8"
              fill={bwMode ? INK : '#B45309'}
            >
              10
            </text>
          </g>

          {/* Top Ones Digit: 3 */}
          <text
            x={railOnesX}
            y="78"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="27"
            fill={INK}
            stroke="#FFFFFF"
            strokeWidth="4.2"
            paintOrder="stroke"
          >
            3
          </text>

          {/* Minus Operator & Bottom Digit: 5 */}
          <text
            x="54"
            y="109"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="21"
            fill={INK}
            stroke="#FFFFFF"
            strokeWidth="3.5"
            paintOrder="stroke"
          >
            -
          </text>
          <text
            x={railOnesX}
            y="112"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="27"
            fill={blueCol}
            stroke="#FFFFFF"
            strokeWidth="4.2"
            paintOrder="stroke"
          >
            5
          </text>

          {/* Blue Downward Parabolic Arrow (10 -> 5) with '-' */}
          <path
            d="M 129 44 C 188 46, 188 106, 128 108"
            fill="none"
            stroke={blueCol}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <polygon points="124,108 131,104 131,112" fill={blueCol} />
          <g transform="translate(173, 72)">
            <circle cx="0" cy="0" r="6.8" fill={bwMode ? '#FFFFFF' : '#DBEAFE'} stroke={blueCol} strokeWidth="1.5" />
            <text x="0" y="3.2" textAnchor="middle" className="font-mono-num font-bold" fontSize="11" fill={blueCol}>
              -
            </text>
          </g>

          {/* Result '5' Beside Blue Arrow (Red!) */}
          <text
            x="150"
            y="100"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="15.5"
            fill={redCol}
            stroke="#FFFFFF"
            strokeWidth="3"
            paintOrder="stroke"
          >
            5
          </text>

          {/* Red Upward Parabolic Arrow (5 -> 3) with '+' */}
          <path
            d="M 149 85 Q 145 66 128 73"
            fill="none"
            stroke={redCol}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <polygon points="124,74 129,69 131,76" fill={redCol} />
          <g transform="translate(142, 67)">
            <circle cx="0" cy="0" r="6.5" fill={bwMode ? '#FFFFFF' : '#FEE2E2'} stroke={redCol} strokeWidth="1.5" />
            <text x="0" y="3.1" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.2" fill={redCol}>
              +
            </text>
          </g>

          {/* Horizontal Bar */}
          <line x1="44" y1="123" x2="142" y2="123" stroke="#FFFFFF" strokeWidth="5.4" strokeLinecap="round" />
          <line x1="44" y1="123" x2="142" y2="123" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />

          {/* Completed Answer: 8 */}
          <text
            x={railOnesX}
            y="159"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="28"
            fill={ansFill}
            stroke="#FFFFFF"
            strokeWidth="4.5"
            paintOrder="stroke"
          >
            8
          </text>

          {/* J-man (matching 04, 05 & 3-1-4-04 clean sunglasses pose) */}
          <g transform="translate(211, 140) rotate(-4) scale(0.66)">
            <Stickman x={0} y={0} scale={1} pose="sunglasses" armL={[-15, 16]} armR={[15, -4]} />
          </g>

          {/* Bottom Summary Bar */}
          <g transform="translate(10, 198)">
            <rect
              x="1.5"
              y="1.5"
              width="220"
              height="23"
              rx="4"
              fill={lightMode ? '#CBD5E1' : INK}
            />
            <rect
              x="0"
              y="0"
              width="220"
              height="23"
              rx="4"
              fill="#FFFFFF"
              stroke={barStroke}
              strokeWidth="2"
            />
            <text
              x="110"
              y="15.5"
              textAnchor="middle"
              className="font-game"
              fontSize="9.8"
              fill={barText}
            >
              13 - 5 = (10 - 5) + 3 = 8
            </text>
          </g>
        </svg>
      );
    }

    /* 09. 받아내림 펀치! 십의 자리 -1 변신 (23 - 7 = 16, 검정 직전 밝은 계산완료 종료카드) */
    case 'addsub_borrow_punch': {
      const lightMode = inkMode !== 'full';
      const bwMode = inkMode === 'bw_worksheet';
      const railTensX = 82;
      const railOnesX = 114;
      const hillTop = 178;
      const skyBg = lightMode ? '#FFFFFF' : '#ECFDF5';
      const rayFill = lightMode ? '#F8FAFC' : '#D1FAE5';
      const hillBack = lightMode ? '#F1F5F9' : '#A7F3D0';
      const hillFront = lightMode ? '#E2E8F0' : '#6EE7B7';
      const railStroke = lightMode ? '#CBD5E1' : 'rgba(5, 150, 105, 0.18)';
      const ansFill = bwMode ? INK : '#047857';
      const blueCol = bwMode ? INK : '#2563EB';
      const redCol = bwMode ? INK : '#DC2626';
      const barStroke = bwMode ? INK : '#059669';
      const barText = bwMode ? INK : '#065F46';

      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={skyBg} />

          {/* Soft Pastel Studio Rays (matching 04, 05, 07, 08) */}
          <g opacity={lightMode ? '0.45' : '0.75'}>
            <polygon points="120,104 0,0 44,0" fill={rayFill} />
            <polygon points="120,104 88,0 144,0" fill={rayFill} />
            <polygon points="120,104 190,0 240,0 240,34" fill={rayFill} />
            <polygon points="120,104 240,68 240,122" fill={rayFill} />
            <polygon points="120,104 0,68 0,122" fill={rayFill} />
          </g>

          {/* Soft Rolling Hill */}
          <path
            d={`M 0 ${hillTop} Q 72 ${hillTop - 7} 145 ${hillTop - 1} T 240 ${hillTop - 4} L 240 230 L 0 230 Z`}
            fill={hillBack}
          />
          <path
            d={`M 0 ${hillTop + 10} Q 110 ${hillTop + 5} 240 ${hillTop + 9} L 240 230 L 0 230 Z`}
            fill={hillFront}
          />

          {/* Clean Place-Value Rails (십 · 일) */}
          {(
            [
              { label: '십', x: railTensX, color: bwMode ? INK : '#047857' },
              { label: '일', x: railOnesX, color: bwMode ? INK : '#2563EB' },
            ] as const
          ).map((col) => (
            <g key={col.label}>
              <line
                x1={col.x}
                y1="26"
                x2={col.x}
                y2={hillTop + 10}
                stroke={railStroke}
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              <text
                x={col.x}
                y="19"
                textAnchor="middle"
                className="font-game"
                fontSize="9.5"
                fill={col.color}
              >
                {col.label}
              </text>
            </g>
          ))}

          {/* Top Tens Digit: 2 (slashed -> red 1 above) */}
          <text
            x={railTensX}
            y="78"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="27"
            fill="#94A3B8"
            stroke="#FFFFFF"
            strokeWidth="4.2"
            paintOrder="stroke"
          >
            2
          </text>
          <line x1={railTensX - 10} y1="76" x2={railTensX + 10} y2="58" stroke={redCol} strokeWidth="2.4" strokeLinecap="round" />
          <text
            x={railTensX}
            y="50"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="11.5"
            fill={redCol}
            stroke="#FFFFFF"
            strokeWidth="2.5"
            paintOrder="stroke"
          >
            1
          </text>

          {/* Borrowed '10' Pill Above '3' */}
          <g transform={`translate(${railOnesX}, 45)`}>
            <rect
              x="-12"
              y="-7.5"
              width="24"
              height="15"
              rx="6.5"
              fill={bwMode ? '#FFFFFF' : '#FEF08A'}
              stroke={bwMode ? INK : '#D97706'}
              strokeWidth="1.5"
            />
            <text
              x="0"
              y="3.2"
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize="9.8"
              fill={bwMode ? INK : '#B45309'}
            >
              10
            </text>
          </g>

          {/* Top Ones Digit: 3 */}
          <text
            x={railOnesX}
            y="78"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="27"
            fill={INK}
            stroke="#FFFFFF"
            strokeWidth="4.2"
            paintOrder="stroke"
          >
            3
          </text>

          {/* Minus Operator & Bottom Digit: 7 */}
          <text
            x="54"
            y="109"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="21"
            fill={INK}
            stroke="#FFFFFF"
            strokeWidth="3.5"
            paintOrder="stroke"
          >
            -
          </text>
          <text
            x={railOnesX}
            y="112"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="27"
            fill={blueCol}
            stroke="#FFFFFF"
            strokeWidth="4.2"
            paintOrder="stroke"
          >
            7
          </text>

          {/* Blue Downward Parabolic Arrow (10 -> 7) with '-' */}
          <path
            d="M 129 44 C 188 46, 188 106, 128 108"
            fill="none"
            stroke={blueCol}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <polygon points="124,108 131,104 131,112" fill={blueCol} />
          <g transform="translate(173, 72)">
            <circle cx="0" cy="0" r="6.8" fill={bwMode ? '#FFFFFF' : '#DBEAFE'} stroke={blueCol} strokeWidth="1.5" />
            <text x="0" y="3.2" textAnchor="middle" className="font-mono-num font-bold" fontSize="11" fill={blueCol}>
              -
            </text>
          </g>

          {/* Result '3' Beside Blue Arrow (Red!) */}
          <text
            x="150"
            y="100"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="15.5"
            fill={redCol}
            stroke="#FFFFFF"
            strokeWidth="3"
            paintOrder="stroke"
          >
            3
          </text>

          {/* Red Upward Parabolic Arrow (3 -> 3) with '+' */}
          <path
            d="M 149 85 Q 145 66 128 73"
            fill="none"
            stroke={redCol}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <polygon points="124,74 129,69 131,76" fill={redCol} />
          <g transform="translate(142, 67)">
            <circle cx="0" cy="0" r="6.5" fill={bwMode ? '#FFFFFF' : '#FEE2E2'} stroke={redCol} strokeWidth="1.5" />
            <text x="0" y="3.1" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.2" fill={redCol}>
              +
            </text>
          </g>

          {/* Horizontal Bar */}
          <line x1="44" y1="123" x2="142" y2="123" stroke="#FFFFFF" strokeWidth="5.4" strokeLinecap="round" />
          <line x1="44" y1="123" x2="142" y2="123" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />

          {/* Completed Answer: 16 */}
          <text
            x={railTensX}
            y="159"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="28"
            fill={ansFill}
            stroke="#FFFFFF"
            strokeWidth="4.5"
            paintOrder="stroke"
          >
            1
          </text>
          <text
            x={railOnesX}
            y="159"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="28"
            fill={ansFill}
            stroke="#FFFFFF"
            strokeWidth="4.5"
            paintOrder="stroke"
          >
            6
          </text>

          {/* J-man (matching 04, 05, 07, 08 clean sunglasses pose) */}
          <g transform="translate(211, 140) rotate(-4) scale(0.66)">
            <Stickman x={0} y={0} scale={1} pose="sunglasses" armL={[-15, 16]} armR={[15, -4]} />
          </g>

          {/* Bottom Summary Bar */}
          <g transform="translate(10, 198)">
            <rect
              x="1.5"
              y="1.5"
              width="220"
              height="23"
              rx="4"
              fill={lightMode ? '#CBD5E1' : INK}
            />
            <rect
              x="0"
              y="0"
              width="220"
              height="23"
              rx="4"
              fill="#FFFFFF"
              stroke={barStroke}
              strokeWidth="2"
            />
            <text
              x="110"
              y="15.5"
              textAnchor="middle"
              className="font-game"
              fontSize="9.6"
              fill={barText}
            >
              23 - 7 = 10 + (10 - 7 + 3) = 16
            </text>
          </g>
        </svg>
      );
    }

    /* 10. 거꾸로 빼면 절대 땡! (23 - 7 = 16, 1-2-6-08 바이블 계산완료 화면) */
    case 'addsub_reverse_sub_trap': {
      const lightMode = inkMode !== 'full';
      const bwMode = inkMode === 'bw_worksheet';
      const railTensX = 82;
      const railOnesX = 114;
      const hillTop = 178;
      const skyBg = lightMode ? '#FFFFFF' : '#FFF7ED';
      const rayFill = lightMode ? '#F8FAFC' : '#FFEDD5';
      const hillBack = lightMode ? '#F1F5F9' : '#A7F3D0';
      const hillFront = lightMode ? '#E2E8F0' : '#6EE7B7';
      const railStroke = lightMode ? '#CBD5E1' : 'rgba(234, 88, 12, 0.16)';
      const ansFill = bwMode ? INK : '#047857';
      const blueCol = bwMode ? INK : '#2563EB';
      const redCol = bwMode ? INK : '#DC2626';
      const barStroke = bwMode ? INK : '#EA580C';
      const barText = bwMode ? INK : '#9A3412';

      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={skyBg} />

          <g opacity={lightMode ? '0.45' : '0.75'}>
            <polygon points="120,104 0,0 44,0" fill={rayFill} />
            <polygon points="120,104 88,0 144,0" fill={rayFill} />
            <polygon points="120,104 190,0 240,0 240,34" fill={rayFill} />
            <polygon points="120,104 240,68 240,122" fill={rayFill} />
            <polygon points="120,104 0,68 0,122" fill={rayFill} />
          </g>

          <path
            d={`M 0 ${hillTop} Q 72 ${hillTop - 7} 145 ${hillTop - 1} T 240 ${hillTop - 4} L 240 230 L 0 230 Z`}
            fill={hillBack}
          />
          <path
            d={`M 0 ${hillTop + 10} Q 110 ${hillTop + 5} 240 ${hillTop + 9} L 240 230 L 0 230 Z`}
            fill={hillFront}
          />

          {/* Place-Value Rails (십 · 일) */}
          {(
            [
              { label: '십', x: railTensX, color: bwMode ? INK : '#047857' },
              { label: '일', x: railOnesX, color: bwMode ? INK : '#2563EB' },
            ] as const
          ).map((col) => (
            <g key={col.label}>
              <line
                x1={col.x}
                y1="26"
                x2={col.x}
                y2={hillTop + 10}
                stroke={railStroke}
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              <text
                x={col.x}
                y="19"
                textAnchor="middle"
                className="font-game"
                fontSize="9.5"
                fill={col.color}
              >
                {col.label}
              </text>
            </g>
          ))}

          {/* Top-Left Reverse Subtraction Trap Badge */}
          <g transform="translate(8, 12)">
            <rect x="0" y="0" width="58" height="44" rx="4" fill="#FFFFFF" stroke={redCol} strokeWidth="1.6" />
            <rect x="0" y="0" width="58" height="13" rx="3" fill={redCol} />
            <text x="29" y="9.5" textAnchor="middle" className="font-game" fontSize="7.2" fill="#FFFFFF">
              거꾸로 금지!
            </text>
            <text x="29" y="27" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.6" fill={bwMode ? INK : '#94A3B8'}>
              7−3=4 ❌
            </text>
            <line x1="9" y1="20" x2="46" y2="29" stroke={redCol} strokeWidth="1.5" strokeLinecap="round" />
            <text x="29" y="39" textAnchor="middle" className="font-game" fontSize="7.8" fill={ansFill}>
              10 빌려 16!
            </text>
          </g>

          {/* Top Tens Digit: 2 (slashed -> red 1 above) */}
          <text
            x={railTensX}
            y="78"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="27"
            fill="#94A3B8"
            stroke="#FFFFFF"
            strokeWidth="4.2"
            paintOrder="stroke"
          >
            2
          </text>
          <line x1={railTensX - 10} y1="76" x2={railTensX + 10} y2="58" stroke={redCol} strokeWidth="2.4" strokeLinecap="round" />
          <text
            x={railTensX}
            y="50"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="11.5"
            fill={redCol}
            stroke="#FFFFFF"
            strokeWidth="2.5"
            paintOrder="stroke"
          >
            1
          </text>

          {/* Borrowed '10' Pill Above '3' */}
          <g transform={`translate(${railOnesX}, 45)`}>
            <rect
              x="-12"
              y="-7.5"
              width="24"
              height="15"
              rx="6.5"
              fill={bwMode ? '#FFFFFF' : '#FEF08A'}
              stroke={bwMode ? INK : '#D97706'}
              strokeWidth="1.5"
            />
            <text
              x="0"
              y="3.2"
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize="9.8"
              fill={bwMode ? INK : '#B45309'}
            >
              10
            </text>
          </g>

          {/* Top Ones Digit: 3 */}
          <text
            x={railOnesX}
            y="78"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="27"
            fill={INK}
            stroke="#FFFFFF"
            strokeWidth="4.2"
            paintOrder="stroke"
          >
            3
          </text>

          {/* Minus Operator & Bottom Digit: 7 */}
          <text
            x="54"
            y="109"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="21"
            fill={INK}
            stroke="#FFFFFF"
            strokeWidth="3.5"
            paintOrder="stroke"
          >
            -
          </text>
          <text
            x={railOnesX}
            y="112"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="27"
            fill={blueCol}
            stroke="#FFFFFF"
            strokeWidth="4.2"
            paintOrder="stroke"
          >
            7
          </text>

          {/* Blue Downward Parabolic Arrow (10 -> 7) with '-' */}
          <path
            d="M 129 44 C 188 46, 188 106, 128 108"
            fill="none"
            stroke={blueCol}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <polygon points="124,108 131,104 131,112" fill={blueCol} />
          <g transform="translate(173, 72)">
            <circle cx="0" cy="0" r="6.8" fill={bwMode ? '#FFFFFF' : '#DBEAFE'} stroke={blueCol} strokeWidth="1.5" />
            <text x="0" y="3.2" textAnchor="middle" className="font-mono-num font-bold" fontSize="11" fill={blueCol}>
              -
            </text>
          </g>

          {/* Result '3' Beside Blue Arrow (Red!) */}
          <text
            x="150"
            y="100"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="15.5"
            fill={redCol}
            stroke="#FFFFFF"
            strokeWidth="3"
            paintOrder="stroke"
          >
            3
          </text>

          {/* Red Upward Parabolic Arrow (3 -> 3) with '+' */}
          <path
            d="M 149 85 Q 145 66 128 73"
            fill="none"
            stroke={redCol}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <polygon points="124,74 129,69 131,76" fill={redCol} />
          <g transform="translate(142, 67)">
            <circle cx="0" cy="0" r="6.5" fill={bwMode ? '#FFFFFF' : '#FEE2E2'} stroke={redCol} strokeWidth="1.5" />
            <text x="0" y="3.1" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.2" fill={redCol}>
              +
            </text>
          </g>

          {/* Horizontal Bar */}
          <line x1="44" y1="123" x2="142" y2="123" stroke="#FFFFFF" strokeWidth="5.4" strokeLinecap="round" />
          <line x1="44" y1="123" x2="142" y2="123" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />

          {/* Completed Answer: 16 */}
          <text
            x={railTensX}
            y="159"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="28"
            fill={ansFill}
            stroke="#FFFFFF"
            strokeWidth="4.5"
            paintOrder="stroke"
          >
            1
          </text>
          <text
            x={railOnesX}
            y="159"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="28"
            fill={ansFill}
            stroke="#FFFFFF"
            strokeWidth="4.5"
            paintOrder="stroke"
          >
            6
          </text>

          {/* Sunglasses J-man */}
          <g transform="translate(211, 140) rotate(-4) scale(0.66)">
            <Stickman x={0} y={0} scale={1} pose="sunglasses" armL={[-15, 16]} armR={[15, -4]} />
          </g>

          {/* Bottom Summary Bar */}
          <g transform="translate(10, 198)">
            <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="220" height="23" rx="4" fill="#FFFFFF" stroke={barStroke} strokeWidth="2" />
            <text x="110" y="15.5" textAnchor="middle" className="font-game" fontSize="9.1" fill={barText}>
              23 - 7: 거꾸로 빼기 ❌! 10 빌려 16!
            </text>
          </g>
        </svg>
      );
    }

    /* 11. 덧셈과 뺄셈은 짝꿍 가족! — 대장 13 아래 시소 가족 */
    case 'addsub_family_relation': {
      const cAmber = isBw ? INK : '#B45309';
      const cBlue = isBw ? INK : '#2563EB';
      const cBlueText = isBw ? INK : '#1D4ED8';
      const cEmerald = isBw ? INK : '#059669';
      const cEmeraldText = isBw ? INK : '#047857';
      const cOrange = isBw ? INK : '#EA580C';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />

          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={cAmber}>
            세 숫자(8 · 5 · 13)는 짝꿍 가족!
          </text>

          {/* Balance Scale / Family Roof */}
          <polygon points="120,42 54,108 186,108" fill="none" stroke={isBw ? INK : '#F59E0B'} strokeWidth="2.4" strokeDasharray="4 3" />

          {/* Top King 13 */}
          <circle cx="120" cy="52" r="17" fill={isBw ? '#FFFFFF' : hlBg('#FEF08A')} stroke={INK} strokeWidth="2.4" />
          <text x="120" y="59" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
            13
          </text>

          {/* Left 8 and Right 5 riding balance bar */}
          <line x1="46" y1="112" x2="194" y2="112" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <polygon points="120,112 110,126 130,126" fill={isBw ? '#FFFFFF' : '#F59E0B'} stroke={INK} strokeWidth="1.8" />

          <circle cx="64" cy="100" r="14.5" fill={isBw ? '#FFFFFF' : '#DBEAFE'} stroke={cBlue} strokeWidth="2.4" />
          <text x="64" y="106" textAnchor="middle" className="font-game" fontSize="17" fill={cBlueText}>
            8
          </text>
          <circle cx="176" cy="100" r="14.5" fill={isBw ? '#FFFFFF' : '#D1FAE5'} stroke={cEmerald} strokeWidth="2.4" />
          <text x="176" y="106" textAnchor="middle" className="font-game" fontSize="17" fill={cEmeraldText}>
            5
          </text>

          {/* Jollaman balancing on top/side holding double arrow */}
          <Stickman x={120} y={84} scale={0.56} pose="sunglasses" armL={[-16, 4]} armR={[16, 4]} legL={[-7, 30]} legR={[7, 30]} />

          {/* 3 Clean Equations with colored connectors */}
          <text x="120" y="152" textAnchor="middle" className="font-game" fontSize="16" fill={cOrange}>
            <tspan fill={cBlue}>8</tspan> + <tspan fill={cEmerald}>5</tspan> = <tspan fill={INK}>13</tspan>
          </text>

          <path d="M 90 156 L 72 168" stroke={cBlue} strokeWidth="2" />
          <path d="M 150 156 L 168 168" stroke={cEmerald} strokeWidth="2" />

          <text x="64" y="185" textAnchor="middle" className="font-game" fontSize="14.5" fill={cBlue}>
            13 - 8 = 5
          </text>
          <text x="176" y="185" textAnchor="middle" className="font-game" fontSize="14.5" fill={cEmerald}>
            13 - 5 = 8
          </text>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            덧셈 1개만 알면 뺄셈 2개가 공짜 변신!
          </text>
        </svg>
      );
    }

    /* 12. 덧셈표 · 뺄셈표 대각선 비밀! — 돋보기 탐정 J-man */
    case 'addsub_table_pattern': {
      const cells = [
        ['+', '2', '3', '4', '5'],
        ['6', '8', '9', '10', '11'],
        ['7', '9', '10', '11', '12'],
        ['8', '10', '11', '12', '13'],
        ['9', '11', '12', '13', '14'],
      ];
      const cViolet = isBw ? INK : '#5B21B6';
      const cRed = isBw ? INK : '#DC2626';
      const cBlue = isBw ? INK : '#2563EB';
      const cOrange = isBw ? INK : '#EA580C';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />

          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={cViolet}>
            덧셈표 대각선은 답이 똑같아!
          </text>

          {/* Compact 5x5 Addition Table */}
          <g transform="translate(16, 36)">
            {cells.map((row, r) =>
              row.map((val, c) => {
                const x = c * 28;
                const y = r * 26;
                const isHeader = r === 0 || c === 0;
                const isDiag11 = (r === 1 && c === 4) || (r === 2 && c === 3) || (r === 3 && c === 2) || (r === 4 && c === 1);
                return (
                  <g key={`${r}-${c}`}>
                    <rect
                      x={x}
                      y={y}
                      width="28"
                      height="26"
                      fill={isBw ? (isHeader ? '#F1F5F9' : isDiag11 ? '#E2E8F0' : '#FFFFFF') : isHeader ? '#EDE9FE' : isDiag11 ? '#FEF08A' : '#FFFFFF'}
                      stroke={INK}
                      strokeWidth="1.5"
                    />
                    <text
                      x={x + 14}
                      y={y + 17.5}
                      textAnchor="middle"
                      className="font-game"
                      fontSize="11.5"
                      fill={isDiag11 ? cRed : isHeader ? cViolet : INK}
                    >
                      {val}
                    </text>
                  </g>
                );
              })
            )}
            <path d="M 122 34 L 40 120" stroke={cRed} strokeWidth="2.2" strokeDasharray="3 2" opacity="0.75" />
          </g>

          {/* Detective Jollaman holding magnifying glass over the 11 diagonal! */}
          <Stickman x={198} y={64} scale={0.62} pose="sunglasses" armL={[-24, 12]} armR={[14, 16]} />
          <circle cx="174" cy="76" r="9" fill={isBw ? '#FFFFFF' : '#E0F2FE'} stroke={INK} strokeWidth="2" opacity="0.85" />
          <line x1="168" y1="82" x2="160" y2="90" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />

          {/* +/-1 Rule Callout */}
          <text x="198" y="122" textAnchor="middle" className="font-game" fontSize="11" fill={cBlue}>
            앞 수 +1
          </text>
          <text x="198" y="138" textAnchor="middle" className="font-game" fontSize="11" fill={cOrange}>
            뒷 수 -1
          </text>
          <path d="M 198 144 L 198 156" stroke={cRed} strokeWidth="2.2" />
          <text x="198" y="172" textAnchor="middle" className="font-game" fontSize="13.5" fill={cRed}>
            합은 11!
          </text>

          <text x="120" y="196" textAnchor="middle" className="font-game" fontSize="11" fill={cViolet}>
            6+5 = 7+4 = 8+3 = 9+2 = 11!
          </text>
          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            노란 대각선 줄은 전부 똑같은 합!
          </text>
        </svg>
      );
    }

    /* 13. 최종 보스! 10의 마법 3관문 */
    case 'addsub_boss': {
      const bossStroke = isLightPrint ? INK : '#FFFFFF';
      const bossTextColor = isBw ? INK : isLightPrint ? '#B45309' : '#FDE047';
      const bossShadow = isLightPrint ? '#CBD5E1' : '#FACC15';
      const gateRed = isBw ? INK : '#DC2626';
      const headbandFill = isBw ? INK : '#EF4444';
      const shoeFill = isBw ? INK : '#7C3AED';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={isLightPrint ? '#FFFFFF' : '#0F172A'} />
          <polygon points="0,0 50,0 120,120 0,90" fill={isLightPrint ? '#F8FAFC' : '#1E293B'} opacity="0.65" />
          <polygon points="240,0 190,0 120,120 240,90" fill={isLightPrint ? '#F8FAFC' : '#1E293B'} opacity="0.65" />
          <path d="M 16 18 L 26 30 L 18 32 L 28 45" fill="none" stroke={isBw ? INK : isLightPrint ? '#D97706' : '#FACC15'} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 224 18 L 214 30 L 222 32 L 212 45" fill="none" stroke={isBw ? INK : isLightPrint ? '#D97706' : '#FACC15'} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : isLightPrint ? '#B45309' : '#FACC15'}>
            최종 보스! 10의 마법 3관문
          </text>

          {/* 3 Boss Contenders in sharp gold-shadowed frames */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-9" textAnchor="middle" className="font-game" fontSize="9.2" fill={gateRed}>
              1관문
            </text>
            <text x="-1" y="13" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
              8 + 6
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-9" textAnchor="middle" className="font-game" fontSize="9.2" fill={gateRed}>
              2관문
            </text>
            <text x="-1" y="13" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
              15 − 7
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-9" textAnchor="middle" className="font-game" fontSize="9.2" fill={gateRed}>
              3관문
            </text>
            <text x="-1" y="13" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
              24 − 8
            </text>
          </g>

          {/* Exact Bible Hero Jollaman with yellow face outline & red headband */}
          <g transform="translate(36, 134) scale(0.76)">
            <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={isLightPrint ? INK : '#FACC15'} strokeWidth="3" />
            <path d="M 0 -14 C -2 -23, 8 -23, 5 -14" fill="none" stroke={isLightPrint ? INK : '#FACC15'} strokeWidth="2.4" strokeLinecap="round" />
            <rect x="-13" y="-7" width="26" height="4" rx="1" fill={headbandFill} />
            <path d="M -13 -5 L -22 -9 M -13 -3 L -21 -2" stroke={headbandFill} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="-4" cy="0" r="1.8" fill={INK} />
            <circle cx="4" cy="0" r="1.8" fill={INK} />
            <path d="M -4 6 Q 0 9 4 6" fill="none" stroke={INK} strokeWidth="1.8" />
            <line x1="0" y1="14" x2="0" y2="38" stroke={bossStroke} strokeWidth="4.4" strokeLinecap="round" />
            <path d="M 0 21 L 24 16" stroke={bossStroke} strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 0 21 L -14 29" stroke={bossStroke} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="0" y1="38" x2="-9" y2="55" stroke={bossStroke} strokeWidth="3.4" strokeLinecap="round" />
            <line x1="0" y1="38" x2="9" y2="55" stroke={bossStroke} strokeWidth="3.4" strokeLinecap="round" />
            <ellipse cx="-11" cy="57" rx="5.5" ry="3.2" fill={shoeFill} stroke={isLightPrint ? INK : '#FFFFFF'} strokeWidth="1.2" />
            <ellipse cx="11" cy="57" rx="5.5" ry="3.2" fill={shoeFill} stroke={isLightPrint ? INK : '#FFFFFF'} strokeWidth="1.2" />
          </g>

          <text x="144" y="120" textAnchor="middle" className="font-game" fontSize="11.5" fill={bossTextColor}>
            “10 만들기 &amp; 펀치면 1초 컷!”
          </text>

          {/* Crisp white podium for blank boxes */}
          <rect x="64" y="132" width="164" height="60" rx="2" fill={bossShadow} />
          <rect x="61" y="129" width="164" height="60" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {[0, 1, 2].map((idx) => (
            <g key={idx} transform={`translate(${91 + idx * 52}, 159)`}>
              <rect x="-18" y="-14" width="36" height="28" rx="2" fill={isBw ? '#FFFFFF' : '#FFF7ED'} stroke={isBw ? INK : '#EA580C'} strokeWidth="2" strokeDasharray="3 2" />
              <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="14" fill={gateRed}>
                ?
              </text>
            </g>
          ))}

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="12" fill={bossTextColor}>
            빈칸 3개 정답을 머릿속으로 외쳐 보자!
          </text>
        </svg>
      );
    }

    /* 14. 1-2 덧셈·뺄셈(3) 완주 칭찬 포카 */
    case 'addsub_praise':
    default: {
      const goldAccent = isBw ? INK : isLightPrint ? '#B45309' : '#FACC15';
      const goldText = isBw ? INK : isLightPrint ? '#B45309' : '#FDE047';
      const rayFill = isLightPrint ? '#F8FAFC' : '#332C14';
      const capeFill = isBw ? INK : '#EF4444';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={isLightPrint ? '#FFFFFF' : '#0F172A'} />

          <g opacity={isLightPrint ? '0.6' : '0.45'}>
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
            stroke={isLightPrint ? INK : '#FACC15'}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <text x="120" y="46" textAnchor="middle" className="font-game" fontSize="14.5" fill={goldText}>
            1학년 2학기 6단원 완주!!
          </text>

          {/* Exact Bible Champion Sunglasses Jollaman with gold halo & red hero cape */}
          <g transform="translate(64, 90)">
            <path d="M -16 24 Q 0 14 16 24 L 22 36 L -22 36 Z" fill={capeFill} stroke={INK} strokeWidth="1.8" />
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
              fill={isBw ? '#FFFFFF' : isLightPrint ? '#FEF08A' : '#FACC15'}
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
          <rect x="23" y="121" width="198" height="68" rx="4" fill={isLightPrint ? '#CBD5E1' : '#000000'} />
          <rect x="20" y="118" width="198" height="68" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="119" y="138" textAnchor="middle" className="font-game" fontSize="12.5" fill={isBw ? INK : '#1D4ED8'}>
            멋진 도전자, 덧셈·뺄셈 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill={isBw ? INK : '#334155'}>
            1-2 덧셈·뺄셈(3) 개념 포카 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill={isBw ? INK : '#DC2626'}>
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 10의 마법 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
