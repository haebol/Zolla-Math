import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface FracAdd5ComicSceneProps {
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
  whole?: number | string;
  scale?: number;
  numColor?: string;
  denColor?: string;
  barWidth?: number;
}> = ({
  x,
  y,
  num,
  den,
  whole,
  scale = 1,
  numColor = '#EA580C',
  denColor = '#1D4ED8',
  barWidth = 22,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {whole !== undefined && whole !== 0 && whole !== '' && (
      <text
        x={-barWidth / 2 - 9}
        y="7"
        textAnchor="middle"
        className="font-game"
        fontSize="21"
        fill="#047857"
      >
        {whole}
      </text>
    )}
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

export const FracAdd5ComicScene: React.FC<FracAdd5ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'fracadd5_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "진분수통분합차 (3장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "대분수2법·세분수 (4장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "통분필수·기약분수 (3장)"
        },
        {
          color: "#EA580C",
          tag: "함정·도전",
          rank: "★★★ SR",
          desc: "받아내림10함정 (5장)"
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
            순서: 통분합차 → 대분수2법 → 받아내림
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

    case 'fracadd5_prereq_comm': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            [선수학습] 분모가 같아야 더하고 뺀다!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="54" textAnchor="middle" className="font-game" fontSize="11.5" fill="#059669">
            ① 조각 크기(분모) 같으면 바로 계산!
          </text>
          <Frac x={64} y={84} num={2} den={5} scale={0.85} />
          <text x="86" y="88" className="font-game" fontSize="13" fill={INK}>+</text>
          <Frac x={108} y={84} num={1} den={5} scale={0.85} />
          <text x="130" y="88" className="font-game" fontSize="13" fill={INK}>=</text>
          <Frac x={156} y={84} num={3} den={5} scale={0.9} />
          <text x="120" y="122" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            ② 다르면 최소공배수로 통분부터!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="happy" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            “4학년 동분모 + 5-1 통분 합체!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            통분만 끝내면 계산은 1초 컷!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            분모가 다를 땐 먼저 최소공배수로 통분하자!
          </text>
        </svg>
      );
    }

    /* 02: 받아올림 없는 이분모 진분수 덧셈 */
    case 'fracadd5_proper_sum_lt1': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#B45309">
            1/2 + 1/3 → 최소공배수 6으로 통분!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          <Frac x={40} y={62} num={1} den={2} scale={0.9} />
          <text x="64" y="66" className="font-game" fontSize="14" fill={INK}>+</text>
          <Frac x={88} y={62} num={1} den={3} scale={0.9} />
          <text x="114" y="66" className="font-game" fontSize="13" fill="#059669">=</text>
          <Frac x={138} y={62} num={3} den={6} scale={0.9} />
          <text x="158" y="66" className="font-game" fontSize="14" fill={INK}>+</text>
          <Frac x={178} y={62} num={2} den={6} scale={0.9} />
          <text x="196" y="66" className="font-game" fontSize="13" fill="#DC2626">=</text>
          <Frac x={214} y={62} num={5} den={6} scale={0.95} />

          {/* 6-part bar */}
          <g transform="translate(30, 96)">
            {[0, 1, 2].map((i) => (
              <rect key={`a-${i}`} x={i * 30} y="0" width="30" height="22" fill={softBg('#FDBA74')} stroke={INK} strokeWidth="1.8" />
            ))}
            {[3, 4].map((i) => (
              <rect key={`b-${i}`} x={i * 30} y="0" width="30" height="22" fill={softBg('#93C5FD')} stroke={INK} strokeWidth="1.8" />
            ))}
            <rect x="150" y="0" width="30" height="22" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          </g>

          <Stickman x={44} y={145} scale={0.85} pose="sunglasses" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#B45309">
            “3조각 + 2조각 = 총 5조각(5/6)!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            분모 6은 그대로 두고 분자만 더해!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            이분모 덧셈: 통분 → 분자끼리 더하기!
          </text>
        </svg>
      );
    }

    /* 03: [오답 1위] 분모끼리 더하기 함정 */
    case 'fracadd5_denom_add_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            [오답 1위] 1/2 + 1/3 = 2/5 ?! 절대 땡!!
          </text>

          <rect x="12" y="34" width="104" height="100" rx="2" fill={softBg('#FEE2E2')} stroke="#EF4444" strokeWidth="2.2" />
          <text x="64" y="51" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            분모 더하기 ❌
          </text>
          <Frac x={30} y={84} num={1} den={2} scale={0.82} />
          <text x="46" y="88" className="font-game" fontSize="12" fill="#DC2626">+</text>
          <Frac x={62} y={84} num={1} den={3} scale={0.82} />
          <text x="78" y="88" className="font-game" fontSize="12" fill="#DC2626">=</text>
          <Frac x={96} y={84} num={2} den={5} scale={0.85} numColor="#DC2626" denColor="#DC2626" />
          <line x1="80" y1="62" x2="112" y2="106" stroke="#EF4444" strokeWidth="2.8" />
          <text x="64" y="124" textAnchor="middle" className="font-game" fontSize="9.8" fill="#B91C1C">
            반(1/2)보다 작아짐?!
          </text>

          <rect x="124" y="34" width="104" height="100" rx="2" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="2.2" />
          <text x="176" y="51" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            통분 후 분자만 ⭕
          </text>
          <Frac x={144} y={84} num={3} den={6} scale={0.8} />
          <text x="160" y="88" className="font-game" fontSize="12" fill={INK}>+</text>
          <Frac x={176} y={84} num={2} den={6} scale={0.8} />
          <text x="192" y="88" className="font-game" fontSize="12" fill={INK}>=</text>
          <Frac x={210} y={84} num={5} den={6} scale={0.88} numColor="#059669" />
          <text x="176" y="124" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            5/6 완벽 정답!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="panic" armL={[-13, 10]} armR={[14, 10]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            “분모끼리 더하면 피자 크기 망가짐!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            반드시 통분 후 분자만 더하자!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            분수의 덧·뺄셈에서 분모끼리 더하거나 빼면 무조건 땡!
          </text>
        </svg>
      );
    }

    /* 04: 합이 1 이상인 진분수 덧셈 */
    case 'fracadd5_proper_sum_gt1': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            합이 1보다 크면? 대분수로 변신!!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <Frac x={34} y={76} num={3} den={4} scale={0.92} />
          <text x="53" y="80" className="font-game" fontSize="13" fill={INK}>+</text>
          <Frac x={72} y={76} num={2} den={3} scale={0.92} />
          <text x="92" y="80" className="font-game" fontSize="13" fill={INK}>=</text>
          <Frac x={118} y={76} num={17} den={12} scale={0.92} />
          <text x="142" y="80" className="font-game" fontSize="13" fill="#059669">=</text>
          <rect x="155" y="48" width="60" height="56" rx="2" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="2" />
          <Frac x={190} y={76} whole={1} num={5} den={12} scale={0.95} />
          <text x="120" y="122" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            9/12 + 8/12 = 17/12 → 12조각 묶어 1과 5/12!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="happy" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            “가분수는 대분수로 고쳐 쓰자!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            17 ÷ 12 = 1…5 → 1과 5/12!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            답이 가분수면 1 이상이므로 대분수로 마무리!
          </text>
        </svg>
      );
    }

    /* 05: [함정] 마지막 약분 깜빡 */
    case 'fracadd5_no_reduce_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            [함정] 다 풀고 마지막 약분 깜빡 금지!!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="54" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            1/4 + 7/12 = 3/12 + 7/12
          </text>

          <rect x="26" y="68" width="76" height="52" rx="2" fill={softBg('#FEE2E2')} stroke="#EF4444" strokeWidth="2" />
          <Frac x={64} y={90} num={10} den={12} scale={0.95} />
          <text x="64" y="114" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">
            약분 안 하면 감점!
          </text>

          <path d="M 108 94 L 136 94" stroke="#059669" strokeWidth="2.6" />
          <polygon points="133,90 140,94 133,98" fill="#059669" />
          <text x="122" y="84" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            ÷2
          </text>

          <rect x="142" y="68" width="72" height="52" rx="2" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="2.2" />
          <Frac x={178} y={90} num={5} den={6} scale={1.0} />
          <text x="178" y="114" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">
            기약분수 ⭕
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="crying" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            “10/12를 5/6로 안 줄여서 틀림ㅠ”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            답 쓴 뒤 꼭 1초 약분 검사!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            문제에 ‘기약분수’ 조건이 있으면 끝까지 약분!
          </text>
        </svg>
      );
    }

    /* 06: 대분수 덧셈 ① 따로따로 */
    case 'fracadd5_mixed_add_split': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            대분수 덧셈 ① 자연수끼리 + 분수끼리!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="54" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>
            <tspan fill="#047857">1</tspan>과 1/2 + <tspan fill="#047857">2</tspan>와 1/3
          </text>

          <rect x="22" y="64" width="90" height="36" rx="2" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="1.8" />
          <text x="67" y="86" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            자연수: 1+2 = 3
          </text>

          <rect x="120" y="64" width="98" height="36" rx="2" fill={softBg('#FEF9C3')} stroke="#D97706" strokeWidth="1.8" />
          <text x="169" y="86" textAnchor="middle" className="font-game" fontSize="11.5" fill="#B45309">
            분수: 3/6+2/6=5/6
          </text>

          <text x="120" y="122" textAnchor="middle" className="font-game" fontSize="13.5" fill="#DC2626">
            합체 = 3과 5/6!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="sunglasses" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            “숫자가 작아서 통분이 초간단!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            따로 계산해 합치면 1초 컷!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            자연수는 자연수끼리, 분수는 통분해 분수끼리!
          </text>
        </svg>
      );
    }

    /* 07: 대분수 덧셈 ② 가분수 변환 */
    case 'fracadd5_mixed_add_improper': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            대분수 덧셈 ② 가분수로 몽땅 변신!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="54" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            1과 1/2 + 2와 1/3 → 가분수로!
          </text>

          <Frac x={38} y={84} num={3} den={2} scale={0.9} />
          <text x="58" y="88" className="font-game" fontSize="13" fill={INK}>+</text>
          <Frac x={78} y={84} num={7} den={3} scale={0.9} />
          <text x="98" y="88" className="font-game" fontSize="13" fill={INK}>=</text>
          <Frac x={122} y={84} num={9} den={6} scale={0.85} />
          <text x="140" y="88" className="font-game" fontSize="13" fill={INK}>+</text>
          <Frac x={158} y={84} num={14} den={6} scale={0.85} />
          <text x="178" y="88" className="font-game" fontSize="13" fill="#059669">=</text>
          <Frac x={202} y={84} num={23} den={6} scale={0.9} />

          <text x="120" y="122" textAnchor="middle" className="font-game" fontSize="12" fill="#059669">
            23/6 = 3과 5/6 (결과 100% 일치!)
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="hero" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            “받아올림 헷갈릴 때 만능 치트키!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            가분수로 고쳐 더한 뒤 대분수 복귀!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            자연수·분수 따로 vs 가분수 통일, 편한 걸로 선택!
          </text>
        </svg>
      );
    }

    /* 08: 받아올림 대분수 덧셈 */
    case 'fracadd5_mixed_add_carry': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            받아올림 대분수 덧셈: 17/12 → 1 올라감!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="54" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            1과 3/4 + 2와 2/3 = 1과 9/12 + 2와 8/12
          </text>

          <text x="120" y="82" textAnchor="middle" className="font-game" fontSize="13.5" fill="#2563EB">
            = 3과 17/12 (가분수 넘침!!)
          </text>

          <path d="M 120 88 L 120 100" stroke="#DC2626" strokeWidth="2.2" />
          <text x="120" y="120" textAnchor="middle" className="font-game" fontSize="13" fill="#DC2626">
            3 + 1과 5/12 = <tspan fill="#059669">4과 5/12!</tspan>
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="happy" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            “분수가 1을 넘기면 자연수 +1!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            3과 17/12 그대로 두면 안 돼!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            대분수 옆 분수는 언제나 진분수여야 완성!
          </text>
        </svg>
      );
    }

    /* 09: 진분수 뺄셈 */
    case 'fracadd5_proper_sub': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            이분모 진분수 뺄셈: 통분 → 분자 빼기!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <Frac x={36} y={76} num={3} den={4} scale={0.95} />
          <text x="56" y="80" className="font-game" fontSize="15" fill={INK}>-</text>
          <Frac x={76} y={76} num={2} den={3} scale={0.95} />
          <text x="98" y="80" className="font-game" fontSize="14" fill={INK}>=</text>
          <Frac x={122} y={76} num={9} den={12} scale={0.9} />
          <text x="142" y="80" className="font-game" fontSize="15" fill={INK}>-</text>
          <Frac x={162} y={76} num={8} den={12} scale={0.9} />
          <text x="182" y="80" className="font-game" fontSize="14" fill="#DC2626">=</text>
          <Frac x={206} y={76} num={1} den={12} scale={0.95} />

          <text x="120" y="122" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            공통분모 12로 맞춘 뒤 9 - 8 = 1!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="sunglasses" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            “덧셈과 똑같이 최소공배수로 통분!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            분모 12는 그대로, 분자만 쏙 빼기!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            분모가 다른 진분수 뺄셈도 통분만 하면 1초 컷!
          </text>
        </svg>
      );
    }

    /* 10: 받아내림 없는 대분수 뺄셈 */
    case 'fracadd5_mixed_sub_easy': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            앞 분자가 크면? 자연수·분수 따로 빼기!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="54" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            3과 3/4 - 1과 1/3 = 3과 9/12 - 1과 4/12
          </text>

          <rect x="22" y="66" width="90" height="34" rx="2" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="1.8" />
          <text x="67" y="87" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            자연수: 3-1 = 2
          </text>

          <rect x="120" y="66" width="98" height="34" rx="2" fill={softBg('#DBEAFE')} stroke="#2563EB" strokeWidth="1.8" />
          <text x="169" y="87" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            분수: 9/12-4/12=5/12
          </text>

          <text x="120" y="122" textAnchor="middle" className="font-game" fontSize="13.5" fill="#DC2626">
            정답 = 2과 5/12!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="happy" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            “9에서 4를 바로 뺄 수 있네!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            자연수끼리, 분수끼리 쏙 빼서 합체!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            통분한 앞 분자가 뒤 분자보다 크면 바로 뺀다!
          </text>
        </svg>
      );
    }

    /* 11: 받아내림 대분수 뺄셈 ① 자연수 1 빌리기 */
    case 'fracadd5_mixed_sub_borrow': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            받아내림 ① 자연수 1 빌려 분모만큼 더해!!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="54" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            3과 2/12 - 1과 9/12 (2에서 9 못 뺌!)
          </text>

          <rect x="24" y="64" width="192" height="34" rx="2" fill={softBg('#FEF08A')} stroke="#D97706" strokeWidth="1.8" />
          <text x="120" y="86" textAnchor="middle" className="font-game" fontSize="12.5" fill="#DC2626">
            3과 2/12 → <tspan fill="#059669">2와 (12+2)/12 = 2와 14/12!</tspan>
          </text>

          <text x="120" y="120" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            2와 14/12 - 1과 9/12 = <tspan fill="#DC2626">1과 5/12!</tspan>
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="headband" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#B45309">
            “자연수 1 = 12/12를 빌려 14/12!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            이제 14 - 9 = 5로 시원하게 뺀다!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            자연수 1을 내리면 분자에는 분모(12)를 더한다!
          </text>
        </svg>
      );
    }

    /* 12: 받아내림 대분수 뺄셈 ② 가분수 변신 */
    case 'fracadd5_mixed_sub_improper': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            받아내림 ② 가분수로 싹 다 바꿔 빼기!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="54" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            3과 1/6 - 1과 3/4
          </text>

          <Frac x={38} y={84} num={19} den={6} scale={0.88} />
          <text x="58" y="88" className="font-game" fontSize="13" fill={INK}>-</text>
          <Frac x={78} y={84} num={7} den={4} scale={0.88} />
          <text x="98" y="88" className="font-game" fontSize="13" fill={INK}>=</text>
          <Frac x={122} y={84} num={38} den={12} scale={0.85} />
          <text x="142" y="88" className="font-game" fontSize="13" fill={INK}>-</text>
          <Frac x={162} y={84} num={21} den={12} scale={0.85} />
          <text x="182" y="88" className="font-game" fontSize="13" fill="#059669">=</text>
          <Frac x={204} y={84} num={17} den={12} scale={0.88} />

          <text x="120" y="122" textAnchor="middle" className="font-game" fontSize="12" fill="#059669">
            17/12 = 1과 5/12! (실수 ZERO!)
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="sunglasses" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            “빌려오기 실수할 바엔 가분수로!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            언제든 통하는 안전한 치트키!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            가분수로 바꾸면 받아내림 없이 한 번에 뺄 수 있어!
          </text>
        </svg>
      );
    }

    /* 13: [대참사 함정] 받아내림할 때 10 빌리기 금지 */
    case 'fracadd5_borrow_10_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            [함정] 받아내림할 때 ‘10’ 빌려오면 땡!!
          </text>

          <rect x="14" y="34" width="212" height="30" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="54" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            2와 1/6 - 1과 5/6 (자연수 2 → 1 + 1)
          </text>

          <rect x="14" y="70" width="102" height="64" rx="2" fill={softBg('#FEE2E2')} stroke="#EF4444" strokeWidth="2.2" />
          <text x="65" y="88" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            10 빌리기 ❌
          </text>
          <text x="65" y="110" textAnchor="middle" className="font-game" fontSize="14" fill="#B91C1C">
            1과 11/6 ❌
          </text>
          <line x1="28" y1="95" x2="102" y2="117" stroke="#EF4444" strokeWidth="2.8" />
          <text x="65" y="128" textAnchor="middle" className="font-game" fontSize="9.5" fill="#B91C1C">
            소수가 아니라고!
          </text>

          <rect x="124" y="70" width="102" height="64" rx="2" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="2.2" />
          <text x="175" y="88" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            분모(6) 빌리기 ⭕
          </text>
          <text x="175" y="110" textAnchor="middle" className="font-game" fontSize="14" fill="#047857">
            1과 7/6 ⭕
          </text>
          <text x="175" y="128" textAnchor="middle" className="font-game" fontSize="9.5" fill="#059669">
            1+6=7 → 답 2/6=1/3!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="panic" armL={[-13, 10]} armR={[14, 10]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            “분수에선 10이 아니라 분모(6)!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            자연수 1 = 6/6이니까 6만 더해!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            받아내림할 때 빌려오는 값은 무조건 ‘분모 크기’!
          </text>
        </svg>
      );
    }

    /* 14: [스페셜] 세 분수 혼합 */
    case 'fracadd5_three_fractions': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#6D28D9">
            [스페셜] 세 분모 한 번에 통분! (12)
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="56" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            1/2 + 1/3 - 1/4
          </text>

          <text x="120" y="84" textAnchor="middle" className="font-game" fontSize="12.5" fill="#2563EB">
            = 6/12 + 4/12 - 3/12
          </text>

          <rect x="44" y="96" width="152" height="28" rx="2" fill={softBg('#EDE9FE')} stroke="#7C3AED" strokeWidth="1.8" />
          <text x="120" y="115" textAnchor="middle" className="font-game" fontSize="13" fill="#6D28D9">
            = (6 + 4 - 3)/12 = 7/12!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="happy" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#6D28D9">
            “2, 3, 4 최소공배수 12로 1초 통분!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            앞에서부터 순서대로, 괄호 있으면 먼저!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            세 분모의 최소공배수로 통분하면 한 줄에 끝!
          </text>
        </svg>
      );
    }

    /* 15: [도전] 잘못 계산한 식 바로잡기 */
    case 'fracadd5_reverse_box': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#6D28D9">
            [도전] 어떤 수 □ 구하고 바르게 계산하기!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="52" textAnchor="middle" className="font-game" fontSize="10.8" fill="#DC2626">
            잘못한 식: □ + 1/3 = 5/6 (원랜 - 1/3!)
          </text>

          <rect x="24" y="62" width="192" height="28" rx="2" fill={softBg('#DBEAFE')} stroke="#2563EB" strokeWidth="1.6" />
          <text x="120" y="81" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            ① □ = 5/6 - 1/3 = 3/6 (= 1/2)
          </text>

          <rect x="24" y="96" width="192" height="28" rx="2" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="1.8" />
          <text x="120" y="115" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            ② 바른 답 = 1/2 - 1/3 = 1/6!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="headband" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#6D28D9">
            “□ 찾고 멈추지 말고 ②번까지!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            원래 하려던 뺄셈까지 마쳐야 정답!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            ① 거꾸로 □ 구하기 → ② 원래 식에 대입해 계산!
          </text>
        </svg>
      );
    }

    /* 16: [최종 보스] 분수 카드 최대 합 / 최소 차 */
    case 'fracadd5_boss': {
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
            최종 보스! 이분모 합차 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="8.6" fill={INK}>
              1/6,1/2,2/3
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="8.6" fill="#2563EB">
              3/4 가장큰수?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              큰 둘 합
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="8.6" fill="#2563EB">
              3/4 + 2/3?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              작은 둘 합
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="8.6" fill="#2563EB">
              1/6 + 1/2?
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
            “12로 통분해서 크기 줄 세우기!”
          </text>

          {/* Crisp white podium for blank boxes */}
          <rect x="64" y="132" width="164" height="60" rx="2" fill={bossShadow} />
          <rect x="61" y="129" width="164" height="60" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <g transform="translate(91, 159) scale(0.88)">
            <rect x="-10" y="-22" width="20" height="18" rx="1.5" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
            <rect x="-10" y="4" width="20" height="18" rx="1.5" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="3 2" />
          </g>
          <g transform="translate(147, 159) scale(0.88)">
            <rect x="-32" y="-11" width="17" height="22" rx="1.5" fill="#ECFDF5" stroke="#059669" strokeWidth="2" strokeDasharray="3 2" />
            <rect x="-10" y="-22" width="20" height="18" rx="1.5" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
            <rect x="-10" y="4" width="20" height="18" rx="1.5" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="3 2" />
          </g>
          <g transform="translate(198, 159) scale(0.88)">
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

    case 'fracadd5_praise':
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
            5학년 1학기 5단원 완주!!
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
            멋진 도전자, 분수 덧·뺄셈 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            5-1 분수 덧셈·뺄셈 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 통분 덧뺄셈 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
