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
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F8FAFC')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            6-1 분수의 나눗셈 18장 도감!
          </text>

          <rect x="14" y="34" width="100" height="68" rx="2" fill="#EFF6FF" stroke={INK} strokeWidth="2" />
          <text x="42" y="66" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>3 ÷ 4</text>
          <text x="72" y="66" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>=</text>
          <Frac x={94} y={62} num={3} den={4} />
          <text x="64" y="92" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">
            자연수 ÷ 자연수
          </text>

          <rect x="126" y="34" width="100" height="68" rx="2" fill="#ECFDF5" stroke={INK} strokeWidth="2" />
          <Frac x={144} y={62} num={3} den={5} size={11} />
          <text x="167" y="66" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>÷2 =</text>
          <Frac x={202} y={62} num={3} den={10} size={11} />
          <text x="176" y="92" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">
            분수 × (1 / 자연수)
          </text>

          <Stickman x={54} y={156} scale={0.82} pose="sunglasses" armR={[18, 2]} />

          <rect x="92" y="120" width="136" height="82" rx="2" fill={INK} />
          <rect x="89" y="117" width="136" height="82" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="157" y="137" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            ① ▲ ÷ ● = ▲ / ● (앞이 위!)
          </text>
          <text x="157" y="155" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            ② ÷ 자연수 → × 1/자연수
          </text>
          <text x="157" y="173" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            ③ 대분수는 무조건 가분수로!
          </text>
          <text x="157" y="191" textAnchor="middle" className="font-game" fontSize="9.4" fill="#475569">
            약분 &amp; 단위량 문장제까지!
          </text>
        </svg>
      );
    }

    /* 01: 선수학습 대분수->가분수 & 약분 */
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
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#BE123C">
            BOSS! 리본 6도막 → 정사각형 한 변!
          </text>

          <rect x="14" y="34" width="212" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="54" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            4와 1/2 m 리본을 6도막으로 나눈 뒤,
          </text>
          <text x="120" y="73" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">
            한 도막으로 정사각형을 만들면 한 변 길이는?
          </text>

          <rect x="14" y="96" width="146" height="114" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="2.4" />
          <text x="87" y="118" textAnchor="middle" className="font-game" fontSize="10" fill="#B45309">
            ① 한 도막 = 4와 1/2 ÷ 6
          </text>
          <text x="87" y="138" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            = 9/2 × 1/6 = 3/4 m
          </text>
          <text x="87" y="162" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            ② 정사각형 4변 → ÷ 4!
          </text>
          <text x="87" y="186" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            3/4 × 1/4 = 3/16 m!
          </text>

          <Stickman x={196} y={148} scale={0.92} pose="hero" armR={[16, -8]} />
        </svg>
      );
    }

    /* 17: 완주 칭찬 */
    case 'fracdiv6_1_praise': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF9C3')} />
          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="13" fill="#B45309">
            6-1 분수의 나눗셈 완주!
          </text>

          <g transform="translate(174, 96)">
            <path d="M -22 -24 L 22 -24 L 16 8 L -16 8 Z" fill="#FACC15" stroke={INK} strokeWidth="2.4" />
            <rect x="-5" y="8" width="10" height="16" fill="#F59E0B" stroke={INK} strokeWidth="2" />
            <rect x="-16" y="24" width="32" height="8" rx="1.5" fill="#B45309" stroke={INK} strokeWidth="2" />
            <text x="0" y="-4" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>PRO</text>
          </g>

          <Stickman x={64} y={102} scale={0.95} pose="hero" armR={[20, -14]} />

          <rect x="14" y="156" width="212" height="58" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="178" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            자연수÷자연수 = 분수 &amp; ÷자연수 = ×1/자연수!
          </text>
          <text x="120" y="200" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            가분수 변환·약분까지 6-1 완벽 정복!
          </text>
        </svg>
      );
    }

    default:
      return null;
  }
};
