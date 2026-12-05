import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface FracDiv6_1ComicSceneProps {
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

type StickPose = 'sunglasses' | 'happy' | 'headband' | 'hero' | 'panic' | 'crying';

const Stickman: React.FC<{
  x: number;
  y: number;
  scale?: number;
  pose?: StickPose;
  armL?: [number, number];
  armR?: [number, number];
}> = ({
  x,
  y,
  scale = 1,
  pose = 'sunglasses',
  armL = [-14, 24],
  armR = [14, 10],
}) => {
  const headR = 13.5;
  const isHero = pose === 'hero';
  const hasHeadband = pose === 'headband' || isHero;
  const shoeColor = isHero ? '#FACC15' : '#7C3AED';

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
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
          d="M 10 -6 L 20 -11 L 17 -4 L 22 0 L 11 -2"
          fill="#EF4444"
          stroke={INK}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      )}
      <circle cx="0" cy="0" r={headR} fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
      <LoopHair x={0} y={-headR} />
      {hasHeadband && (
        <rect
          x={-headR + 0.8}
          y="-7.5"
          width={headR * 2 - 1.6}
          height="4.4"
          rx="1.5"
          fill="#EF4444"
          stroke={INK}
          strokeWidth="1.3"
        />
      )}
      {pose === 'sunglasses' || isHero ? (
        <g>
          <rect x="-10" y="-4" width="8.8" height="5" rx="1.2" fill={INK} />
          <rect x="1.2" y="-4" width="8.8" height="5" rx="1.2" fill={INK} />
          <line x1="-1.2" y1="-1.5" x2="1.2" y2="-1.5" stroke={INK} strokeWidth="1.6" />
          <path d="M -4 5.5 Q 0 8.5 5 5.5" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      ) : pose === 'panic' || pose === 'crying' ? (
        <g>
          <circle cx="-4.8" cy="-2" r="2.2" fill={INK} />
          <circle cx="4.8" cy="-2" r="2.2" fill={INK} />
          {pose === 'crying' && (
            <>
              <line x1="-6" y1="1" x2="-8" y2="8" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="6" y1="1" x2="8" y2="8" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" />
            </>
          )}
          <ellipse cx="0" cy="6.5" rx="3.4" ry="2.6" fill="#EF4444" stroke={INK} strokeWidth="1.3" />
        </g>
      ) : (
        <g>
          <circle cx="-4.6" cy="-1.8" r="1.9" fill={INK} />
          <circle cx="4.6" cy="-1.8" r="1.9" fill={INK} />
          <path d="M -4 4.8 Q 0 8.2 4 4.8" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
      <line x1="0" y1={headR} x2="0" y2="36" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
      <path d={`M 0 18 L ${armL[0]} ${armL[1]}`} stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d={`M 0 18 L ${armR[0]} ${armR[1]}`} stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx={armL[0]} cy={armL[1]} r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
      <circle cx={armR[0]} cy={armR[1]} r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
      <line x1="0" y1="36" x2="-8" y2="54" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <line x1="0" y1="36" x2="8" y2="54" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <ellipse cx="-10" cy="55.5" rx="5.2" ry="3" fill={shoeColor} stroke={INK} strokeWidth="1.4" />
      <ellipse cx="10" cy="55.5" rx="5.2" ry="3" fill={shoeColor} stroke={INK} strokeWidth="1.4" />
    </g>
  );
};

const Frac: React.FC<{
  x: number;
  y: number;
  whole?: number | string;
  num: number | string;
  den: number | string;
  size?: number;
  numCol?: string;
  denCol?: string;
}> = ({ x, y, whole, num, den, size = 13, numCol = '#EA580C', denCol = '#1D4ED8' }) => (
  <g transform={`translate(${x}, ${y})`}>
    {whole !== undefined && (
      <text x="-17" y="5" textAnchor="middle" className="font-game" fontSize={size + 3} fill="#047857">
        {whole}
      </text>
    )}
    <text x="0" y="-4" textAnchor="middle" className="font-game" fontSize={size} fill={numCol}>
      {num}
    </text>
    <line x1="-11" y1="0" x2="11" y2="0" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
    <text x="0" y={size + 1} textAnchor="middle" className="font-game" fontSize={size} fill={denCol}>
      {den}
    </text>
  </g>
);

export const FracDiv6_1ComicScene: React.FC<FracDiv6_1ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'fracdiv6_1_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "몫분수기초 (2장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "×1/자연수·약분 (5장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "앞이위·가분수 (2장)"
        },
        {
          color: "#EA580C",
          tag: "함정·도전",
          rank: "★★★ SR",
          desc: "분자곱함정·단위 (6장)"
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
            순서: 자연수÷자연수 → 분수÷자연수 → 완주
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

    case 'fracdiv6_1_prereq_equiv': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            [선수학습] 가분수 변신 &amp; 기약분수 약분!
          </text>

          <rect x="14" y="34" width="212" height="80" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="52" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">
            1. 대분수 → 가분수로 바꾸기!
          </text>
          <Frac x={66} y={84} whole={2} num={1} den={4} size={14} />
          <text x="108" y="88" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>=</text>
          <Frac x={156} y={84} num="2×4+1" den={4} size={12} />
          <text x="190" y="88" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>=</text>
          <Frac x={210} y={84} num={9} den={4} size={14} />

          <rect x="14" y="126" width="212" height="84" rx="2" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="120" y="146" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">
            2. 분모·분자를 공약수로 나누어 약분!
          </text>
          <Frac x={68} y={180} num={6} den={8} size={14} />
          <text x="116" y="184" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">÷2 →</text>
          <Frac x={164} y={180} num={3} den={4} size={15} />
        </svg>
      );
    }

    /* 02: 1 ÷ 자연수 */
    case 'fracdiv6_1_one_div_nat': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            1 ÷ (자연수) = 1 / (자연수)!
          </text>

          <rect x="14" y="34" width="212" height="104" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <g transform="translate(76, 86)">
            <circle cx="0" cy="0" r="34" fill="#FEF3C7" stroke={INK} strokeWidth="2.2" />
            <path d="M 0 0 L 0 -34 A 34 34 0 0 1 34 0 Z" fill="#F97316" stroke={INK} strokeWidth="1.8" />
            <line x1="-34" y1="0" x2="34" y2="0" stroke={INK} strokeWidth="1.8" />
            <line x1="0" y1="-34" x2="0" y2="34" stroke={INK} strokeWidth="1.8" />
          </g>
          <text x="144" y="88" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>1 ÷ 4 =</text>
          <Frac x={192} y={84} num={1} den={4} size={17} />

          <rect x="14" y="150" width="212" height="60" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="174" textAnchor="middle" className="font-game" fontSize="10.8" fill={INK}>
            피자 1판을 4명이 똑같이 나누면?
          </text>
          <text x="120" y="196" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            한 사람은 1/4판! (나누는 수 4가 분모!)
          </text>
        </svg>
      );
    }

    /* 03: 핵심 자연수 ÷ 자연수 */
    case 'fracdiv6_1_nat_div_nat': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF3C7')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            ★핵심★ ▲ ÷ ● = ▲ / ●!
          </text>

          <rect x="14" y="34" width="212" height="96" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${44 + i * 50}, 76)`}>
              <circle cx="0" cy="0" r="19" fill="#FEF3C7" stroke={INK} strokeWidth="1.8" />
              <path d="M 0 0 L 0 -19 A 19 19 0 0 1 19 0 Z" fill="#F97316" stroke={INK} strokeWidth="1.4" />
              <line x1="-19" y1="0" x2="19" y2="0" stroke={INK} strokeWidth="1.2" />
              <line x1="0" y1="-19" x2="0" y2="19" stroke={INK} strokeWidth="1.2" />
            </g>
          ))}
          <text x="120" y="116" textAnchor="middle" className="font-game" fontSize="10.2" fill="#475569">
            피자 3판에서 각 1/4조각씩 모으면 1/4이 3개!
          </text>

          <rect x="14" y="142" width="212" height="68" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="82" y="180" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
            3 ÷ 4 =
          </text>
          <Frac x={136} y={175} num={3} den={4} size={17} />
          <text x="190" y="170" textAnchor="middle" className="font-game" fontSize="9.5" fill="#EA580C">앞 → 위!</text>
          <text x="190" y="188" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">뒤 → 아래!</text>
        </svg>
      );
    }

    /* 04: 몫이 1보다 큰 경우 */
    case 'fracdiv6_1_improper_quotient': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            앞 수가 더 클 때: 가분수 → 대분수!
          </text>

          <rect x="14" y="34" width="212" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="64" y="88" textAnchor="middle" className="font-game" fontSize="15.5" fill={INK}>5 ÷ 3 =</text>
          <Frac x={116} y={83} num={5} den={3} size={16} />
          <text x="146" y="88" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>=</text>
          <Frac x={188} y={83} whole={1} num={2} den={3} size={16} />
          <text x="120" y="124" textAnchor="middle" className="font-game" fontSize="9.8" fill="#047857">
            빵 5개를 3명이 나누면 한 사람당 1개 넘게 먹지!
          </text>

          <rect x="14" y="150" width="212" height="60" rx="2" fill="#DCFCE7" stroke="#047857" strokeWidth="2" />
          <text x="120" y="174" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            예: 8 ÷ 6 = 8/6 = 4/3(약분) = 1과 1/3!
          </text>
          <text x="120" y="195" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            약분과 대분수 고치기 둘 다 챙기자!
          </text>
        </svg>
      );
    }

    /* 05: 분자·분모 순서 함정 */
    case 'fracdiv6_1_order_swap_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#C2410C">
            주의! 3 ÷ 5 를 5/3으로 뒤집으면 ✕!
          </text>

          <rect x="14" y="36" width="100" height="174" rx="2" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="64" y="56" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">실수 (✕)</text>
          <text x="64" y="80" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>3 ÷ 5 =</text>
          <Frac x={64} y={114} num={5} den={3} size={16} numCol="#DC2626" denCol="#DC2626" />
          <text x="64" y="152" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">“큰 수가 아래겠지?”</text>
          <Stickman x={64} y={178} scale={0.5} pose="panic" />

          <rect x="126" y="36" width="100" height="174" rx="2" fill="#DCFCE7" stroke="#047857" strokeWidth="2.2" />
          <text x="176" y="56" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">정답 (○)</text>
          <text x="176" y="80" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>3 ÷ 5 =</text>
          <Frac x={176} y={114} num={3} den={5} size={17} />
          <text x="176" y="152" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">앞(3)이 위! 뒤(5)가 아래!</text>
          <Stickman x={176} y={178} scale={0.5} pose="hero" />
        </svg>
      );
    }

    /* 06: 분자가 나누어떨어질 때 */
    case 'fracdiv6_1_num_divisible': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            분자가 배수면? 분자만 ÷ 자연수!
          </text>

          <rect x="14" y="34" width="212" height="72" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          {Array.from({ length: 7 }).map((_, i) => (
            <rect
              key={i}
              x={22 + i * 28}
              y="46"
              width="26"
              height="26"
              fill={i < 2 ? '#34D399' : i < 4 ? '#60A5FA' : i < 6 ? '#FBBF24' : '#F1F5F9'}
              stroke={INK}
              strokeWidth="1.5"
            />
          ))}
          <text x="120" y="92" textAnchor="middle" className="font-game" fontSize="10" fill="#475569">
            1/7 조각 6개를 3명에게 똑같이 주면 각 2조각(2/7)!
          </text>

          <rect x="14" y="118" width="212" height="92" rx="2" fill="#FFFFFF" stroke="#047857" strokeWidth="2.2" />
          <Frac x={44} y={162} num={6} den={7} size={15} />
          <text x="72" y="166" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>÷ 3 =</text>
          <Frac x={128} y={162} num="6 ÷ 3" den={7} size={13} />
          <text x="166" y="166" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>
          <Frac x={196} y={162} num={2} den={7} size={16} />
          <text x="120" y="198" textAnchor="middle" className="font-game" fontSize="9.8" fill="#047857">
            분모 7은 절대 변하지 않아!
          </text>
        </svg>
      );
    }

    /* 07: 안 나누어떨어질 때 배수 분수 변신 */
    case 'fracdiv6_1_equiv_scale': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.2" fill="#047857">
            방법① 크기가 같은 분수로 변신시켜 나누기!
          </text>

          <rect x="14" y="34" width="212" height="176" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <Frac x={44} y={76} num={3} den={5} size={15} />
          <text x="72" y="80" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>÷ 2</text>
          <text x="146" y="80" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            3 ÷ 2 가 안 떨어지네?!
          </text>

          <rect x="26" y="102" width="188" height="36" rx="2" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.6" />
          <text x="120" y="124" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            분모·분자에 ×2! → 3/5 = 6/10 으로 쪼개기!
          </text>

          <Frac x={54} y={172} num={6} den={10} size={14} />
          <text x="86" y="176" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>÷ 2 =</text>
          <Frac x={136} y={172} num="6 ÷ 2" den={10} size={13} />
          <text x="172" y="176" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>=</text>
          <Frac x={200} y={172} num={3} den={10} size={15} />
        </svg>
      );
    }

    /* 08: 핵심 ÷자연수 = ×(1/자연수) */
    case 'fracdiv6_1_mul_reciprocal': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF3C7')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            ★핵심★ ÷ ● = × (1 / ●) 만능 법칙!
          </text>

          <rect x="14" y="34" width="212" height="96" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <Frac x={44} y={76} num={3} den={5} size={15} />
          <text x="72" y="80" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">÷ 4</text>
          <text x="98" y="80" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>
          <Frac x={122} y={76} num={3} den={5} size={15} />
          <text x="148" y="80" textAnchor="middle" className="font-game" fontSize="14" fill="#047857">×</text>
          <Frac x={170} y={76} num={1} den={4} size={15} />
          <text x="192" y="80" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>
          <Frac x={210} y={76} num={3} den={20} size={14} />
          <text x="120" y="116" textAnchor="middle" className="font-game" fontSize="10" fill="#B45309">
            4등분한다는 건 전체의 1/4을 구하는 것과 같아!
          </text>

          <rect x="14" y="142" width="212" height="68" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="2" />
          <text x="120" y="168" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            나누어떨어지든 말든 이 공식 1개면 만사 OK!
          </text>
          <text x="120" y="190" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">
            분모 × 자연수! 대각선 약분도 가능!
          </text>
        </svg>
      );
    }

    /* 09: 분자 곱셈 착각 함정 */
    case 'fracdiv6_1_mul_instead_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.2" fill="#C2410C">
            주의! 자연수를 분자에 곱하면 대참사!
          </text>

          <rect x="14" y="36" width="100" height="174" rx="2" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="64" y="56" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">실수 (✕)</text>
          <text x="64" y="80" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>3/5 ÷ 2 =</text>
          <Frac x={64} y={114} num="3×2" den={5} size={13} numCol="#DC2626" />
          <text x="64" y="148" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">= 6/5 (2배 커짐!)</text>
          <Stickman x={64} y={178} scale={0.5} pose="panic" />

          <rect x="126" y="36" width="100" height="174" rx="2" fill="#DCFCE7" stroke="#047857" strokeWidth="2.2" />
          <text x="176" y="56" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">정답 (○)</text>
          <text x="176" y="80" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>3/5 ÷ 2 =</text>
          <Frac x={176} y={114} num={3} den="5×2" size={13} denCol="#047857" />
          <text x="176" y="148" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">= 3/10 (○)</text>
          <Stickman x={176} y={178} scale={0.5} pose="hero" />
        </svg>
      );
    }

    /* 10: 가분수 ÷ 자연수 (약분) */
    case 'fracdiv6_1_improper_div_nat': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            (가분수) ÷ (자연수): 대각선 약분부터!
          </text>

          <rect x="14" y="34" width="212" height="176" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <Frac x={44} y={78} num={9} den={4} size={15} />
          <text x="72" y="82" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>÷ 6 =</text>
          <Frac x={116} y={78} num={9} den={4} size={15} />
          <text x="140" y="82" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>×</text>
          <Frac x={164} y={78} num={1} den={6} size={15} />

          {/* 약분 빗금 */}
          <line x1="108" y1="74" x2="124" y2="62" stroke="#EF4444" strokeWidth="2" />
          <text x="116" y="54" textAnchor="middle" className="font-game" fontSize="11" fill="#EF4444">3</text>
          <line x1="156" y1="96" x2="172" y2="84" stroke="#EF4444" strokeWidth="2" />
          <text x="164" y="112" textAnchor="middle" className="font-game" fontSize="11" fill="#EF4444">2</text>

          <rect x="30" y="130" width="180" height="64" rx="2" fill="#DCFCE7" stroke="#047857" strokeWidth="1.8" />
          <text x="120" y="154" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            분자 9와 분모 6을 3으로 먼저 약분!
          </text>
          <text x="120" y="178" textAnchor="middle" className="font-game" fontSize="13.5" fill="#047857">
            3/4 × 1/2 = 3/8 완성!
          </text>
        </svg>
      );
    }

    /* 11: 대분수 ÷ 자연수 3단계 */
    case 'fracdiv6_1_mixed_div_nat': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            (대분수) ÷ (자연수) 표준 3단계!
          </text>

          <rect x="14" y="34" width="212" height="44" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="61" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            2와 2/3 ÷ 4 = ?
          </text>

          {[
            { step: '1단계: 가분수 변신', math: '2와 2/3 → 8/3', bg: '#EFF6FF', col: '#1D4ED8' },
            { step: '2단계: × 1/자연수', math: '8/3 ÷ 4 = 8/3 × 1/4', bg: '#FEF9C3', col: '#B45309' },
            { step: '3단계: 약분 & 답!', math: '(8과 4 약분) → 2/3!', bg: '#DCFCE7', col: '#047857' },
          ].map((r, i) => (
            <g key={i} transform={`translate(14, ${88 + i * 42})`}>
              <rect x="0" y="0" width="212" height="34" rx="2" fill={r.bg} stroke={INK} strokeWidth="1.8" />
              <text x="56" y="21" textAnchor="middle" className="font-game" fontSize="9.5" fill={r.col}>{r.step}</text>
              <text x="156" y="21" textAnchor="middle" className="font-game" fontSize="10.8" fill={INK}>{r.math}</text>
            </g>
          ))}
        </svg>
      );
    }

    /* 12: 대분수 따로 나누기 함정 */
    case 'fracdiv6_1_mixed_split_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.2" fill="#C2410C">
            주의! 대분수의 자연수만 나누고 분수 깜빡!
          </text>

          <rect x="14" y="34" width="212" height="34" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="56" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            문제: 4와 1/3 ÷ 2 = ?
          </text>

          <rect x="14" y="76" width="100" height="134" rx="2" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="64" y="96" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">실수 (✕)</text>
          <text x="64" y="120" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>(4÷2) + 1/3 그대로</text>
          <text x="64" y="146" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">= 2와 1/3 (✕)</text>
          <Stickman x={64} y={178} scale={0.5} pose="panic" />

          <rect x="126" y="76" width="100" height="134" rx="2" fill="#DCFCE7" stroke="#047857" strokeWidth="2.2" />
          <text x="176" y="96" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">정답 (○)</text>
          <text x="176" y="120" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>13/3 × 1/2 = 13/6</text>
          <text x="176" y="146" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">= 2와 1/6 (○)</text>
          <Stickman x={176} y={178} scale={0.5} pose="hero" />
        </svg>
      );
    }

    /* 13: 약분 깜빡 함정 */
    case 'fracdiv6_1_forget_reduce_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#C2410C">
            주의! 마지막 기약분수 약분 깜빡 함정!
          </text>

          <rect x="14" y="34" width="212" height="58" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <Frac x={62} y={63} num={6} den={8} size={14} />
          <text x="92" y="67" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>÷ 3 =</text>
          <Frac x={132} y={63} num={6} den={24} size={14} />
          <text x="184" y="67" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">여기서 멈추면 △!</text>

          <rect x="14" y="102" width="212" height="108" rx="2" fill="#DCFCE7" stroke="#047857" strokeWidth="2.2" />
          <text x="120" y="124" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            분모·분자를 공약수 6으로 한 번 더 약분!
          </text>
          <Frac x={76} y={168} num={6} den={24} size={14} />
          <text x="122" y="172" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">÷6 →</text>
          <Frac x={166} y={168} num={1} den={4} size={16} />
        </svg>
      );
    }

    /* 14: 도형 응용 넓이 ÷ 가로 */
    case 'fracdiv6_1_area_length': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#6D28D9">
            도형 응용: 넓이 ÷ 가로 = 세로 길이!
          </text>

          <rect x="44" y="42" width="152" height="64" rx="2" fill="#EDE9FE" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="78" textAnchor="middle" className="font-game" fontSize="11.5" fill="#6D28D9">
            넓이 = 2와 4/5 cm²
          </text>
          <text x="120" y="122" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>가로 = 7 cm</text>
          <text x="26" y="78" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">?</text>

          <rect x="14" y="134" width="212" height="78" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="156" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            세로 = 2와 4/5 ÷ 7 = 14/5 × 1/7
          </text>
          <rect x="44" y="168" width="152" height="32" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="1.8" />
          <text x="120" y="189" textAnchor="middle" className="font-game" fontSize="12" fill="#6D28D9">
            (14와 7 약분) = 2/5 cm!
          </text>
        </svg>
      );
    }

    /* 15: 단위량 문장제 */
    case 'fracdiv6_1_unit_rate': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#6D28D9">
            실생활 응용: ‘1m당 무게’ 구하기!
          </text>

          <rect x="14" y="34" width="212" height="62" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <line x1="28" y1="60" x2="212" y2="60" stroke="#6D28D9" strokeWidth="4" strokeLinecap="round" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line key={i} x1={28 + i * 36.8} y1="53" x2={28 + i * 36.8} y2="67" stroke={INK} strokeWidth="1.8" />
          ))}
          <text x="120" y="84" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            철사 5m 무게 = 3과 3/4 kg → 1m 무게는?
          </text>

          <rect x="14" y="108" width="212" height="102" rx="2" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="2.2" />
          <text x="120" y="130" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            팁: ‘1◯당’의 단위(m)가 무조건 ÷ 뒤로!
          </text>
          <text x="120" y="154" textAnchor="middle" className="font-game" fontSize="10.8" fill="#1D4ED8">
            (무게) ÷ (길이) = 3과 3/4 ÷ 5
          </text>
          <rect x="34" y="168" width="172" height="30" rx="2" fill="#EDE9FE" stroke={INK} strokeWidth="1.8" />
          <text x="120" y="188" textAnchor="middle" className="font-game" fontSize="11.5" fill="#6D28D9">
            15/4 × 1/5 = 3/4 kg!
          </text>
        </svg>
      );
    }

    /* 16: 보스전 */
    case 'fracdiv6_1_boss': {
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
            최종 보스! 분수 나눗셈 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              4와1/2 m
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              가분수 변신?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              6도막 자름
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="8.6" fill="#2563EB">
              한 도막(m)?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              정사각 4변
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              한 변(m)?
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

          <text x="144" y="120" textAnchor="middle" className="font-game" fontSize="10.2" fill={bossTextColor}>
            “가분수 변신 후 ÷자연수는 ×1/수!”
          </text>

          {/* Crisp white podium for blank boxes */}
          <rect x="64" y="132" width="164" height="60" rx="2" fill={bossShadow} />
          <rect x="61" y="129" width="164" height="60" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <g transform="translate(91, 159) scale(0.88)">
            <rect x="-10" y="-22" width="20" height="18" rx="1.5" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
            <rect x="-10" y="4" width="20" height="18" rx="1.5" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="3 2" />
          </g>
          <g transform="translate(143, 159) scale(0.88)">
            <rect x="-10" y="-22" width="20" height="18" rx="1.5" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
            <rect x="-10" y="4" width="20" height="18" rx="1.5" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="3 2" />
          </g>
          <g transform="translate(195, 159) scale(0.88)">
            <rect x="-10" y="-22" width="20" height="18" rx="1.5" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
            <rect x="-10" y="4" width="20" height="18" rx="1.5" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="3 2" />
          </g>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="12" fill={bossTextColor}>
            빈칸 3개 정답을 머릿속으로 외쳐 보자!
          </text>
        </svg>
      );
    }

    case 'fracdiv6_1_praise': {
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
            6학년 1학기 1단원 완주!!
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
            멋진 도전자, 분수의 나눗셈 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            6-1 분수의 나눗셈 개념 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 분수 나눗셈 챔피언 등극!!
          </text>
        </svg>
      );
    }
    default:
      return null;
  }
};
