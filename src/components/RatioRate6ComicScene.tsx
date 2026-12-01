import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface RatioRate6ComicSceneProps {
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
  | 'crying';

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
          d={`M ${-headR + 1} -6 L ${-headR - 8} -9 Q ${-headR - 11} -6 ${-headR - 9} -2`}
          fill="none"
          stroke="#EF4444"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      )}
      <circle cx="0" cy="0" r={headR} fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
      <LoopHair x={0} y={-headR} />
      {hasHeadband && (
        <path
          d={`M ${-headR + 0.5} -5.5 Q 0 -3.5 ${headR - 0.5} -5.5`}
          fill="none"
          stroke="#EF4444"
          strokeWidth="3.6"
          strokeLinecap="round"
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
      {(pose === 'headband' || pose === 'hero') && (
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
      <line x1="0" y1={headR} x2="0" y2="33" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <line x1="0" y1="19" x2={armL[0]} y2={armL[1]} stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <line x1="0" y1="19" x2={armR[0]} y2={armR[1]} stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <circle cx={armL[0]} cy={armL[1]} r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <circle cx={armR[0]} cy={armR[1]} r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <line x1="0" y1="33" x2="-8" y2="51" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <line x1="0" y1="33" x2="8" y2="51" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="-10" cy="52" rx="5.2" ry="3" fill={shoeColor} stroke={INK} strokeWidth="1.4" />
      <ellipse cx="10" cy="52" rx="5.2" ry="3" fill={shoeColor} stroke={INK} strokeWidth="1.4" />
    </g>
  );
};

const Frac: React.FC<{
  x: number;
  y: number;
  num: number | string;
  den: number | string;
  scale?: number;
  numColor?: string;
  denColor?: string;
  barWidth?: number;
}> = ({
  x,
  y,
  num,
  den,
  scale = 1,
  numColor = '#EA580C',
  denColor = '#1D4ED8',
  barWidth = 22,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <text x="0" y="-5" textAnchor="middle" className="font-game" fontSize="16" fill={numColor}>
      {num}
    </text>
    <line
      x1={-barWidth / 2}
      y1="0"
      x2={barWidth / 2}
      y2="0"
      stroke={INK}
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <text x="0" y="16" textAnchor="middle" className="font-game" fontSize="16" fill={denColor}>
      {den}
    </text>
  </g>
);

export const RatioRate6ComicScene: React.FC<RatioRate6ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00: 6-1 비와 비율 도감 설명서 */
    case 'ratiorate6_guide': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="15" y="11" width="214" height="32" rx="2" fill={INK} />
          <rect x="12" y="8" width="214" height="32" rx="2" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2.4" />
          <text x="119" y="29" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            6-1 비와 비율 도감 · 18장 완전 정복!
          </text>

          <g transform="translate(14, 52)">
            <rect x="2" y="2" width="64" height="80" rx="2" fill={INK} />
            <rect x="0" y="0" width="64" height="80" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <rect x="0" y="0" width="64" height="17" fill={softBg('#FEF3C7')} stroke={INK} strokeWidth="2" />
            <text x="32" y="12.5" textAnchor="middle" className="font-game" fontSize="9.5" fill="#B45309">
              비 · 4읽기
            </text>
            <text x="32" y="48" textAnchor="middle" className="font-game" fontSize="19" fill={INK}>
              3 : 5
            </text>
            <text x="32" y="71" textAnchor="middle" className="font-game" fontSize="9" fill="#475569">
              ~에 대한=뒤!
            </text>
          </g>

          <g transform="translate(88, 52)">
            <rect x="2" y="2" width="64" height="80" rx="2" fill={INK} />
            <rect x="0" y="0" width="64" height="80" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <rect x="0" y="0" width="64" height="17" fill={softBg('#D1FAE5')} stroke={INK} strokeWidth="2" />
            <text x="32" y="12.5" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">
              비율(÷)
            </text>
            <Frac x={21} y={44} num={3} den={5} scale={0.78} />
            <text x="45" y="48" textAnchor="middle" className="font-game" fontSize="12" fill="#059669">
              =0.6
            </text>
            <text x="32" y="71" textAnchor="middle" className="font-game" fontSize="9" fill="#047857">
              비교÷기준
            </text>
          </g>

          <g transform="translate(162, 52)">
            <rect x="2" y="2" width="64" height="80" rx="2" fill={INK} />
            <rect x="0" y="0" width="64" height="80" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <rect x="0" y="0" width="64" height="17" fill={softBg('#EDE9FE')} stroke={INK} strokeWidth="2" />
            <text x="32" y="12.5" textAnchor="middle" className="font-game" fontSize="9.5" fill="#6D28D9">
              백분율(%)
            </text>
            <text x="32" y="48" textAnchor="middle" className="font-game" fontSize="19" fill="#7C3AED">
              60%
            </text>
            <text x="32" y="71" textAnchor="middle" className="font-game" fontSize="9" fill="#6D28D9">
              세일·소금물
            </text>
          </g>

          <Stickman x={38} y={142} scale={0.95} pose="hero" armL={[-13, 18]} armR={[16, 4]} />
          <rect x="75" y="143" width="154" height="44" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="152" y="162" textAnchor="middle" className="font-game" fontSize="11.2" fill={INK}>
            “비(3:5) → 비율(0.6) → 백분율(60%)!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#EA580C">
            할인율·소금물 진하기 보스까지 정복!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            6-2 비례식과 비례배분의 뿌리가 되는 핵심 18장!
          </text>
        </svg>
      );
    }

    /* 01: [선수학습] 나눗셈 → 분수·소수 */
    case 'ratiorate6_prereq_div_frac': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            [선수학습] 나눗셈 1초 분수·소수 변신!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          <text x="44" y="84" textAnchor="middle" className="font-game" fontSize="19" fill={INK}>
            3 ÷ 4
          </text>
          <path d="M 72 78 L 96 78" stroke="#2563EB" strokeWidth="2.5" />
          <polygon points="93,74 100,78 93,82" fill="#2563EB" />

          <Frac x={120} y={78} num={3} den={4} scale={1.15} />

          <path d="M 142 78 L 166 78" stroke="#059669" strokeWidth="2.5" />
          <polygon points="163,74 170,78 163,82" fill="#059669" />
          <text x="155" y="68" textAnchor="middle" className="font-game" fontSize="9.5" fill="#059669">
            ×25
          </text>

          <text x="196" y="84" textAnchor="middle" className="font-game" fontSize="18" fill="#059669">
            0.75
          </text>
          <text x="120" y="122" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            앞 숫자(3)는 분자! 뒤 숫자(4)는 분모!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="sunglasses" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            “3 ÷ 4 = 3/4 = 75/100 = 0.75!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            이것만 알면 비율 계산 절반 끝!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            나눗셈 ÷ 뒤의 수가 항상 분모 자리로 간다!
          </text>
        </svg>
      );
    }

    /* 02: 뺄셈 비교 vs 나눗셈 비교 */
    case 'ratiorate6_diff_vs_mul': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#B45309">
            사과 6개 vs 배 3개! 두 가지 비교법
          </text>

          {/* Left: subtraction */}
          <rect x="12" y="34" width="104" height="100" rx="2" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.2" />
          <text x="64" y="51" textAnchor="middle" className="font-game" fontSize="11" fill="#475569">
            ① 뺄셈 비교 (차이)
          </text>
          <text x="64" y="82" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
            6 - 3 = 3
          </text>
          <text x="64" y="114" textAnchor="middle" className="font-game" fontSize="10.5" fill="#64748B">
            사과가 3개 더 많아!
          </text>

          {/* Right: division */}
          <rect x="124" y="34" width="104" height="100" rx="2" fill={softBg('#FEF9C3')} stroke="#D97706" strokeWidth="2.4" />
          <text x="176" y="51" textAnchor="middle" className="font-game" fontSize="11" fill="#B45309">
            ② 나눗셈 비교 (비율)
          </text>
          <text x="176" y="82" textAnchor="middle" className="font-game" fontSize="17" fill="#DC2626">
            6 ÷ 3 = 2배!
          </text>
          <text x="176" y="114" textAnchor="middle" className="font-game" fontSize="10.5" fill="#B45309">
            2배 많이 있네! ★
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="happy" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#B45309">
            “수가 2배(12, 6)로 커져도”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            “나눗셈 비교는 똑같이 2배 유지!”
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            ‘몇 배인가?’를 따지는 나눗셈 비교에서 비가 탄생!
          </text>
        </svg>
      );
    }

    /* 03: 비(比) 3 : 5 */
    case 'ratiorate6_ratio_meaning': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#B45309">
            기호 : (콜론) 으로 두 수를 나란히!
          </text>

          <rect x="16" y="34" width="208" height="98" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {/* 3 apples */}
          <g transform="translate(46, 56)">
            <circle cx="-18" cy="0" r="7" fill="#EF4444" stroke={INK} strokeWidth="1.6" />
            <circle cx="0" cy="0" r="7" fill="#EF4444" stroke={INK} strokeWidth="1.6" />
            <circle cx="18" cy="0" r="7" fill="#EF4444" stroke={INK} strokeWidth="1.6" />
          </g>
          {/* 5 pears */}
          <g transform="translate(170, 56)">
            <circle cx="-26" cy="0" r="6" fill="#FACC15" stroke={INK} strokeWidth="1.5" />
            <circle cx="-13" cy="0" r="6" fill="#FACC15" stroke={INK} strokeWidth="1.5" />
            <circle cx="0" cy="0" r="6" fill="#FACC15" stroke={INK} strokeWidth="1.5" />
            <circle cx="13" cy="0" r="6" fill="#FACC15" stroke={INK} strokeWidth="1.5" />
            <circle cx="26" cy="0" r="6" fill="#FACC15" stroke={INK} strokeWidth="1.5" />
          </g>

          <text x="120" y="106" textAnchor="middle" className="font-game" fontSize="34" fill={INK}>
            <tspan fill="#EA580C">3</tspan> : <tspan fill="#1D4ED8">5</tspan>
          </text>
          <text x="64" y="124" textAnchor="middle" className="font-game" fontSize="10" fill="#EA580C">
            비교하는 양
          </text>
          <text x="176" y="124" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            기준량
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="sunglasses" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            “사과 3개와 배 5개의 비 = 3 : 5!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#B45309">
            두 수의 나눗셈 비교 표시가 바로 ‘:’!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            두 수의 비는 기호 : 를 사이에 두고 쓴다!
          </text>
        </svg>
      );
    }

    /* 04: 비 읽는 법 4가지 */
    case 'ratiorate6_reading_four': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            표현은 4가지! 뜻은 모두 3 : 5!
          </text>

          <rect x="14" y="32" width="212" height="104" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <g transform="translate(22, 48)" className="font-game" fontSize="12">
            <text x="0" y="6" fill={INK}>
              ① <tspan fill="#EA580C">3</tspan> 대 <tspan fill="#1D4ED8">5</tspan>
            </text>
            <text x="0" y="28" fill={INK}>
              ② <tspan fill="#EA580C">3</tspan>과 <tspan fill="#1D4ED8">5</tspan>의 비
            </text>
            <text x="0" y="50" fill={INK}>
              ③ <tspan fill="#1D4ED8">5에 대한</tspan> <tspan fill="#EA580C">3</tspan>의 비
            </text>
            <text x="0" y="72" fill={INK}>
              ④ <tspan fill="#EA580C">3</tspan>의 <tspan fill="#1D4ED8">5에 대한</tspan> 비
            </text>
          </g>

          <rect x="150" y="50" width="66" height="66" rx="2" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="2.2" />
          <text x="183" y="88" textAnchor="middle" className="font-game" fontSize="22" fill={INK}>
            3 : 5
          </text>
          <text x="183" y="106" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">
            전부 똑같아!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="happy" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            “③번, ④번 문장만 조심하면 끝!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            ‘~에 대한’ 붙은 5가 무조건 뒤로!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            문장 순서에 속지 말고 ‘~에 대한’을 찾자!
          </text>
        </svg>
      );
    }

    /* 05: [오답 1위] ‘~에 대한’ 순서 뒤집기 함정 */
    case 'ratiorate6_order_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            [함정] “5에 대한 3의 비”를 5 : 3 쓰면 땡!!
          </text>

          <rect x="14" y="34" width="212" height="44" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="61" textAnchor="middle" className="font-game" fontSize="15.5" fill={INK}>
            “ <tspan fill="#1D4ED8">5에 대한</tspan>  <tspan fill="#EA580C">3</tspan>의 비 ”
          </text>

          {/* Left wrong */}
          <rect x="14" y="86" width="102" height="52" rx="2" fill={softBg('#FEE2E2')} stroke="#EF4444" strokeWidth="2.2" />
          <text x="65" y="114" textAnchor="middle" className="font-game" fontSize="20" fill="#DC2626">
            5 : 3
          </text>
          <line x1="36" y1="92" x2="94" y2="124" stroke="#EF4444" strokeWidth="3" />
          <text x="65" y="132" textAnchor="middle" className="font-game" fontSize="9.5" fill="#B91C1C">
            눈에 보이는 순서 ❌
          </text>

          {/* Right correct */}
          <rect x="124" y="86" width="102" height="52" rx="2" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="2.2" />
          <text x="175" y="114" textAnchor="middle" className="font-game" fontSize="20" fill="#047857">
            3 : 5
          </text>
          <text x="175" y="132" textAnchor="middle" className="font-game" fontSize="9.5" fill="#059669">
            ‘~에 대한’=뒤! ⭕
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="panic" armL={[-13, 10]} armR={[14, 10]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            “‘~에 대한’ 꼬리표 = 기준량(뒤)!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            무조건 뒤로 보내면 100점!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            “B에 대한 A의 비” = A : B ! 순서 절대 헷갈리지 마!
          </text>
        </svg>
      );
    }

    /* 06: 기준량 vs 비교하는 양 */
    case 'ratiorate6_base_vs_comp': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            앞 = 비교하는 양!  뒤 = 기준량(받침대)!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          {/* Big 3 : 5 with boxes */}
          <rect x="26" y="46" width="80" height="50" rx="2" fill={softBg('#FFEDD5')} stroke="#EA580C" strokeWidth="2.2" />
          <text x="66" y="74" textAnchor="middle" className="font-game" fontSize="22" fill="#EA580C">
            3
          </text>
          <text x="66" y="90" textAnchor="middle" className="font-game" fontSize="10" fill="#C2410C">
            비교하는 양 (분자)
          </text>

          <text x="120" y="78" textAnchor="middle" className="font-game" fontSize="26" fill={INK}>
            :
          </text>

          <rect x="134" y="46" width="80" height="50" rx="2" fill={softBg('#DBEAFE')} stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="174" y="74" textAnchor="middle" className="font-game" fontSize="22" fill="#1D4ED8">
            5
          </text>
          <text x="174" y="90" textAnchor="middle" className="font-game" fontSize="10" fill="#1E40AF">
            기준량 (분모)
          </text>

          <text x="120" y="122" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            기준량(뒤)이 분모로 들어가서 받쳐 준다!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="sunglasses" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            “주인공(앞) 3을 받침대(뒤) 5로 나눠!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            자리가 딱 고정돼 있어서 외우기 쉽다!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            앞 = 비교하는 양(분자), 뒤 = 기준량(분모)!
          </text>
        </svg>
      );
    }

    /* 07: 비율 = 비교하는 양 ÷ 기준량 */
    case 'ratiorate6_rate_meaning': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#B45309">
            비율 = 비교하는 양 ÷ 기준량!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="42" y="84" textAnchor="middle" className="font-game" fontSize="22" fill={INK}>
            3 : 5
          </text>
          <path d="M 74 78 L 96 78" stroke="#D97706" strokeWidth="2.4" />
          <polygon points="93,74 100,78 93,82" fill="#D97706" />

          <Frac x={122} y={78} num={3} den={5} scale={1.18} />

          <text x="152" y="83" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            =
          </text>
          <text x="192" y="84" textAnchor="middle" className="font-game" fontSize="22" fill="#059669">
            0.6
          </text>

          <text x="120" y="122" textAnchor="middle" className="font-game" fontSize="11" fill="#B45309">
            비는 ‘3 : 5’ / 비율은 ‘3/5 또는 0.6’!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="happy" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            “3 ÷ 5 하면 분수 3/5, 소수 0.6!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            비율은 분수나 소수 딱 1개 숫자로 써!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            분수로 쓰든 소수로 쓰든 같은 비율! 문제 조건만 확인!
          </text>
        </svg>
      );
    }

    /* 08: [함정] 기준량(분모) 뒤집기 함정 */
    case 'ratiorate6_rate_reverse_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            [함정] 전체(20)로 나눠야지 20÷8 하면 땡!!
          </text>

          <rect x="14" y="34" width="212" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="56" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            “전체 <tspan fill="#1D4ED8">20명</tspan> 중 안경 <tspan fill="#EA580C">8명</tspan>의 비율은?”
          </text>

          <rect x="14" y="78" width="102" height="58" rx="2" fill={softBg('#FEE2E2')} stroke="#EF4444" strokeWidth="2.2" />
          <text x="65" y="102" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">
            20 ÷ 8 = 2.5
          </text>
          <line x1="26" y1="84" x2="104" y2="118" stroke="#EF4444" strokeWidth="2.8" />
          <text x="65" y="126" textAnchor="middle" className="font-game" fontSize="10" fill="#B91C1C">
            큰 수 앞세우기 ❌
          </text>

          <rect x="124" y="78" width="102" height="58" rx="2" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="2.2" />
          <text x="175" y="102" textAnchor="middle" className="font-game" fontSize="14" fill="#047857">
            8 ÷ 20 = 0.4
          </text>
          <text x="175" y="126" textAnchor="middle" className="font-game" fontSize="10" fill="#059669">
            전체 20이 분모! ⭕
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="crying" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            “20이 커서 20÷8 했다가 틀림ㅠ”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            전체(기준량) 20이 무조건 분모!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            일부의 비율 = 일부 ÷ 전체! 절대 거꾸로 나누지 마!
          </text>
        </svg>
      );
    }

    /* 09: 백분율(%) = 비율 × 100 */
    case 'ratiorate6_percent_meaning': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#B45309">
            백분율(%) = 기준량을 100으로! (비율 × 100)
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          <Frac x={42} y={76} num={3} den={5} scale={1.08} />
          <text x="68" y="80" className="font-game" fontSize="13" fill={INK}>
            =
          </text>
          <text x="95" y="82" textAnchor="middle" className="font-game" fontSize="17" fill="#059669">
            0.6
          </text>

          <path d="M 116 76 L 150 76" stroke="#EA580C" strokeWidth="2.6" />
          <polygon points="146,71 154,76 146,81" fill="#EA580C" />
          <text x="133" y="66" textAnchor="middle" className="font-game" fontSize="10.5" fill="#EA580C">
            ×100
          </text>

          <rect x="160" y="50" width="56" height="52" rx="2" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2.2" />
          <text x="188" y="84" textAnchor="middle" className="font-game" fontSize="22" fill="#7C3AED">
            60%
          </text>

          <text x="120" y="122" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            반대로 60% → 60 ÷ 100 = 0.6!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="hero" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#7C3AED">
            “비율에 ×100만 하면 % 변신!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#EA580C">
            소수점이 오른쪽으로 두 칸 쓩!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            0.6 × 100 = 60% ! 기호 %(퍼센트) 꼭 붙이기!
          </text>
        </svg>
      );
    }

    /* 10: 분수 ↔ 소수 ↔ 백분율 황금 변신표 */
    case 'ratiorate6_convert_triangle': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            단골 분수·소수·백분율(%) 황금 변신표!
          </text>

          <rect x="14" y="32" width="212" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {/* Table header */}
          <rect x="14" y="32" width="212" height="22" fill={softBg('#D1FAE5')} stroke={INK} strokeWidth="2" />
          <text x="50" y="47" textAnchor="middle" className="font-game" fontSize="11" fill="#065F46">
            분수
          </text>
          <text x="120" y="47" textAnchor="middle" className="font-game" fontSize="11" fill="#065F46">
            소수
          </text>
          <text x="190" y="47" textAnchor="middle" className="font-game" fontSize="11" fill="#065F46">
            백분율
          </text>

          <g className="font-game" fontSize="11.5" textAnchor="middle">
            <text x="50" y="70" fill="#EA580C">1/2</text>
            <text x="120" y="70" fill="#1D4ED8">0.5</text>
            <text x="190" y="70" fill="#7C3AED">50%</text>

            <text x="50" y="90" fill="#EA580C">1/4</text>
            <text x="120" y="90" fill="#1D4ED8">0.25</text>
            <text x="190" y="90" fill="#7C3AED">25%</text>

            <text x="50" y="110" fill="#EA580C">3/4</text>
            <text x="120" y="110" fill="#1D4ED8">0.75</text>
            <text x="190" y="110" fill="#7C3AED">75%</text>

            <text x="50" y="130" fill="#EA580C">1/5</text>
            <text x="120" y="130" fill="#1D4ED8">0.2</text>
            <text x="190" y="130" fill="#7C3AED">20%</text>
          </g>

          <Stickman x={44} y={145} scale={0.85} pose="sunglasses" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            “이 4줄은 구구단처럼 바로 암기!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10" fill="#475569">
            (참고: 1/8 = 0.125 = 12.5%!)
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            분수·소수·%가 자유자재로 변신하면 1초 컷!
          </text>
        </svg>
      );
    }

    /* 11: [함정] 100% 넘는 비율도 있다! */
    case 'ratiorate6_over_100_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            [함정] 100%가 최대라고? 125%도 있다!!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {/* Bus capacity 40 vs 50 riders */}
          <rect x="24" y="44" width="124" height="26" rx="2" fill={softBg('#DBEAFE')} stroke="#2563EB" strokeWidth="2" />
          <text x="86" y="61" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            버스 정원: 40명 (100%)
          </text>

          <rect x="24" y="78" width="155" height="26" rx="2" fill={softBg('#FEE2E2')} stroke="#DC2626" strokeWidth="2" />
          <text x="101" y="95" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            실제 탑승: 50명 (초과!!)
          </text>

          <text x="120" y="124" textAnchor="middle" className="font-game" fontSize="12" fill="#7C3AED">
            50 ÷ 40 = 1.25 → ×100 = 125%!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="panic" armL={[-13, 10]} armR={[14, 10]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            “비교하는 양이 더 크면 100% 초과!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#7C3AED">
            125%, 200% 나와도 당황 금지!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            기준량을 넘기면 백분율도 100%보다 커질 수 있어!
          </text>
        </svg>
      );
    }

    /* 12: 실생활 비율 ① 속력 & 인구밀도 */
    case 'ratiorate6_speed_pop': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            실생활 비율 ① 빠르기(속력) = 거리 ÷ 시간
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {/* A car vs B train */}
          <rect x="22" y="44" width="94" height="80" rx="2" fill={softBg('#EFF6FF')} stroke="#3B82F6" strokeWidth="1.8" />
          <text x="69" y="61" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            A 버스 (2시간)
          </text>
          <text x="69" y="80" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            120 km
          </text>
          <text x="69" y="102" textAnchor="middle" className="font-game" fontSize="11" fill="#2563EB">
            120 ÷ 2
          </text>
          <text x="69" y="117" textAnchor="middle" className="font-game" fontSize="11.5" fill="#059669">
            = 시속 60 km
          </text>

          <rect x="124" y="44" width="94" height="80" rx="2" fill={softBg('#FEF9C3')} stroke="#F59E0B" strokeWidth="1.8" />
          <text x="171" y="61" textAnchor="middle" className="font-game" fontSize="11" fill="#B45309">
            B 기차 (3시간)
          </text>
          <text x="171" y="80" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            210 km
          </text>
          <text x="171" y="102" textAnchor="middle" className="font-game" fontSize="11" fill="#D97706">
            210 ÷ 3
          </text>
          <text x="171" y="117" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            = 시속 70 km 승!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="happy" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            “1시간에 간 거리로 맞춰 비교!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10" fill="#475569">
            인구밀도도 똑같이 인구 ÷ 넓이!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            시간·넓이가 다를 땐 나눗셈 비율로 1단위당 값 구하기!
          </text>
        </svg>
      );
    }

    /* 13: [스페셜] 소금물 진하기 */
    case 'ratiorate6_concentration': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#6D28D9">
            [스페셜] 소금물 진하기 = 소금 ÷ 소금물 전체!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          {/* Beaker */}
          <g transform="translate(54, 86)">
            <path d="M -22 -32 L -18 32 L 18 32 L 22 -32" fill="none" stroke={INK} strokeWidth="2.4" />
            <path d="M -19 -6 L -17 30 L 17 30 L 19 -6 Z" fill={softBg('#BAE6FD')} />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="9.5" fill="#0369A1">
              물 170g
            </text>
            <text x="0" y="22" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">
              +소금30g
            </text>
          </g>

          <g transform="translate(152, 82)">
            <text x="0" y="-22" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
              소금물 = 170+30 = 200g!
            </text>
            <Frac x={-26} y={8} num={30} den={200} scale={0.9} barWidth={34} />
            <text x="10" y="13" className="font-game" fontSize="12" fill={INK}>
              ×100 =
            </text>
            <text x="48" y="14" textAnchor="middle" className="font-game" fontSize="18" fill="#7C3AED">
              15%
            </text>
          </g>

          <Stickman x={44} y={145} scale={0.85} pose="headband" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#6D28D9">
            “분모가 170이 아니라 200이야!!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            소금까지 합친 ‘소금물’이 기준량!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            진하기(%) = 소금 양 ÷ (물 + 소금) × 100!
          </text>
        </svg>
      );
    }

    /* 14: [도전] 할인율(%) */
    case 'ratiorate6_discount_tax': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#6D28D9">
            [도전] 10000원 30% 세일! 70%만 내자!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          {/* Price bar */}
          <rect x="26" y="48" width="132" height="28" fill={softBg('#DCFCE7')} stroke={INK} strokeWidth="2" />
          <text x="92" y="66" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            내가 낼 돈: 70% (7000원!)
          </text>
          <rect x="158" y="48" width="56" height="28" fill={softBg('#FEE2E2')} stroke={INK} strokeWidth="2" />
          <text x="186" y="66" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            할인 30%
          </text>

          <text x="120" y="100" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            10000 × (1 - 0.3) = 10000 × <tspan fill="#059669">0.7</tspan>
          </text>
          <text x="120" y="122" textAnchor="middle" className="font-game" fontSize="15" fill="#7C3AED">
            = 7000원! (1초 암산!)
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="sunglasses" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#6D28D9">
            “30% 빼면 남은 70%만 곱하면 끝!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            마트 세일 가격도 척척 계산!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            할인 가격 = 정가 × (1 - 할인 비율)!
          </text>
        </svg>
      );
    }

    /* 15: [스페셜] 전체(기준량) 역추적 */
    case 'ratiorate6_find_base': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#6D28D9">
            [스페셜] 전체의 25%가 6000원! 원래 가격은?
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {/* 4 quarters */}
          <rect x="26" y="48" width="47" height="32" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2" />
          <rect x="73" y="48" width="47" height="32" fill={softBg('#F1F5F9')} stroke={INK} strokeWidth="2" />
          <rect x="120" y="48" width="47" height="32" fill={softBg('#F1F5F9')} stroke={INK} strokeWidth="2" />
          <rect x="167" y="48" width="47" height="32" fill={softBg('#F1F5F9')} stroke={INK} strokeWidth="2" />
          <text x="49.5" y="68" textAnchor="middle" className="font-game" fontSize="10" fill="#B45309">
            6000원
          </text>
          <text x="96.5" y="68" textAnchor="middle" className="font-game" fontSize="10" fill="#64748B">
            25%
          </text>
          <text x="143.5" y="68" textAnchor="middle" className="font-game" fontSize="10" fill="#64748B">
            25%
          </text>
          <text x="190.5" y="68" textAnchor="middle" className="font-game" fontSize="10" fill="#64748B">
            25%
          </text>

          <text x="120" y="104" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            전체 = 부분 ÷ 비율 = 6000 ÷ 0.25
          </text>
          <text x="120" y="123" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">
            = 6000 × 4 = 24000원!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="headband" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#6D28D9">
            “기준량 찾을 땐 비율로 ÷ !”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            25%가 4칸 모이면 100% 되니까 ×4!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            비교하는 양 = 전체×비율 / 전체 = 비교하는 양÷비율!
          </text>
        </svg>
      );
    }

    /* 16: [최종 보스] 가게 할인율 비교 */
    case 'ratiorate6_boss': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={isInkSaving ? '#FFFFFF' : '#1E1B4B'} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={isInkSaving ? INK : '#818CF8'} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill={isInkSaving ? '#DC2626' : '#FDE047'}>
            [보스] 어느 가게 할인율이 더 클까?!
          </text>

          <rect x="12" y="34" width="104" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="64" y="51" textAnchor="middle" className="font-game" fontSize="11" fill="#475569">
            A 가게
          </text>
          <text x="64" y="69" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            4000 → 3000원
          </text>
          <text x="64" y="88" textAnchor="middle" className="font-game" fontSize="10.5" fill="#2563EB">
            할인액 1000원
          </text>
          <text x="64" y="109" textAnchor="middle" className="font-game" fontSize="11.5" fill="#64748B">
            1000/4000
          </text>
          <text x="64" y="126" textAnchor="middle" className="font-game" fontSize="13.5" fill="#475569">
            = 25%
          </text>

          <rect x="124" y="34" width="104" height="100" rx="2" fill={softBg('#FEF9C3')} stroke="#DC2626" strokeWidth="2.4" />
          <text x="176" y="51" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            B 가게 ★승리!
          </text>
          <text x="176" y="69" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            5000 → 3500원
          </text>
          <text x="176" y="88" textAnchor="middle" className="font-game" fontSize="10.5" fill="#EA580C">
            할인액 1500원
          </text>
          <text x="176" y="109" textAnchor="middle" className="font-game" fontSize="11.5" fill="#B45309">
            1500/5000
          </text>
          <text x="176" y="126" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">
            = 30%!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="hero" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#4338CA">
            “원래 정가(기준량)로 꼭 나누기!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            25% vs 30% → B가게가 더 큰 할인!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill={isInkSaving ? INK : '#E0E7FF'}>
            기준량이 다를 땐 반드시 백분율(%)로 맞춰 비교!
          </text>
        </svg>
      );
    }

    /* 17: 칭찬 카드 */
    case 'ratiorate6_praise':
    default: {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <path d="M 32 42 L 35 48 L 41 50 L 35 52 L 32 58 L 29 52 L 23 50 L 29 48 Z" fill="#FACC15" stroke={INK} strokeWidth="1.2" />
          <path d="M 208 42 L 211 48 L 217 50 L 211 52 L 208 58 L 205 52 L 199 50 L 205 48 Z" fill="#FACC15" stroke={INK} strokeWidth="1.2" />

          <rect x="26" y="14" width="188" height="34" rx="2" fill={INK} />
          <rect x="23" y="11" width="188" height="34" rx="2" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2.4" />
          <text x="117" y="33" textAnchor="middle" className="font-game" fontSize="14" fill="#6D28D9">
            6-1 비와 비율 18장 완주!!
          </text>

          <g transform="translate(174, 92)">
            <path d="M -22 -24 L 22 -24 L 16 8 Q 0 20 -16 8 Z" fill="#FACC15" stroke={INK} strokeWidth="2.4" />
            <path d="M -21 -18 Q -34 -16 -30 -4 Q -26 6 -16 3" fill="none" stroke={INK} strokeWidth="2.4" />
            <path d="M 21 -18 Q 34 -16 30 -4 Q 26 6 16 3" fill="none" stroke={INK} strokeWidth="2.4" />
            <rect x="-5" y="14" width="10" height="16" fill="#F59E0B" stroke={INK} strokeWidth="2" />
            <rect x="-18" y="30" width="36" height="10" rx="1.5" fill="#7C3AED" stroke={INK} strokeWidth="2" />
            <text x="0" y="-4" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
              비율 100%
            </text>
          </g>

          <Stickman x={64} y={136} scale={1.08} pose="hero" armL={[-16, 12]} armR={[18, -2]} />

          <rect x="18" y="62" width="114" height="46" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="75" y="81" textAnchor="middle" className="font-game" fontSize="11.5" fill="#059669">
            “비 · 비율 · % 마스터!”
          </text>
          <text x="75" y="98" textAnchor="middle" className="font-game" fontSize="10.5" fill="#6D28D9">
            6-2 비례식도 식은 죽 먹기!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12" fill="#5B21B6">
            6학년 비와 비율 &amp; 백분율(%) 마스터 인증!
          </text>
        </svg>
      );
    }
  }
};
