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
          desc: "이분모·쉬운뺄셈 (2장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "대분수올림·가분수 (4장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "통분·따로·빌리기 (3장)"
        },
        {
          color: "#EA580C",
          tag: "함정·도전",
          rank: "★★★ SR",
          desc: "10함정·세분수·역산 (5장)"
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
          <rect x="0" y="0" width="240" height="230" fill={lightMode ? '#FFFFFF' : '#FEF9C3'} />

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

          <text x="136" y="23" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
            J-man 포카 도감!
          </text>
          <text x="136" y="40" textAnchor="middle" className="font-game" fontSize="9.8" fill="#EA580C">
            오늘도 숫자한테 당하는 J-man 모으기!
          </text>

          {/* 1. Order bar */}
          <rect x="12" y="54" width="220" height="30" rx="2" fill={guideShadow} />
          <rect x="10" y="52" width="220" height="30" rx="2" fill={lightMode ? '#FFFFFF' : '#FDE047'} stroke={INK} strokeWidth="2.2" />
          <text x="120" y="71" textAnchor="middle" className="font-game" fontSize="9.4" fill={INK}>
            순서: 통분합차 → 대분수2법 → 받아내림 → 보스
          </text>

          {/* 2. Role & Rarity Table */}
          <rect x="12" y="94" width="220" height="128" rx="2" fill={guideShadow} />
          <rect x="10" y="92" width="220" height="128" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="20" y="109" className="font-game" fontSize="10.5" fill={INK}>
            역할 &amp; 희귀도 피라미드 (표지 1 + 16장)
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

    /* 02: 받아올림 없는 이분모 진분수 덧셈 (웜 옐로우 + 자석 합체) */
    case 'fracadd5_proper_sum_lt1': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF9C3')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.6" />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill="#92400E">
            1/2 + 1/3 → 6으로 통분 합체!
          </text>

          {/* Left equation ribbon */}
          <rect x="17" y="37" width="212" height="44" rx="4" fill={isInkSaving ? '#CBD5E1' : INK} />
          <rect x="14" y="34" width="212" height="44" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <Frac x={38} y={56} num={1} den={2} scale={0.96} numColor="#EA580C" denColor="#1D4ED8" />
          <text x="58" y="61" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>+</text>
          <Frac x={78} y={56} num={1} den={3} scale={0.96} numColor="#2563EB" denColor="#1D4ED8" />
          <text x="101" y="61" textAnchor="middle" className="font-game" fontSize="15" fill="#059669">⇒</text>
          <Frac x={125} y={56} num={3} den={6} scale={0.96} numColor="#EA580C" denColor="#059669" />
          <text x="145" y="61" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>+</text>
          <Frac x={165} y={56} num={2} den={6} scale={0.96} numColor="#2563EB" denColor="#059669" />
          <text x="187" y="61" textAnchor="middle" className="font-game" fontSize="16" fill="#DC2626">=</text>
          <Frac x={208} y={56} num={5} den={6} scale={1.0} numColor="#DC2626" denColor="#059669" />

          {/* Giant 6-bar magnet snap */}
          <g transform="translate(24, 92)">
            {[0, 1, 2].map((i) => (
              <rect key={`a-${i}`} x={i * 32} y="0" width="32" height="32" fill="#FB923C" stroke={INK} strokeWidth="2.4" />
            ))}
            {[3, 4].map((i) => (
              <rect key={`b-${i}`} x={i * 32} y="0" width="32" height="32" fill="#60A5FA" stroke={INK} strokeWidth="2.4" />
            ))}
            <rect x="160" y="0" width="32" height="32" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" strokeDasharray="4 2" />
            <text x="48" y="22" textAnchor="middle" className="font-game" fontSize="16" fill="#FFFFFF">3칸</text>
            <text x="128" y="22" textAnchor="middle" className="font-game" fontSize="16" fill="#FFFFFF">2칸</text>
            <text x="176" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#94A3B8">빈칸</text>
          </g>

          {/* J-man holding up giant 5/6 trophy */}
          <Stickman x={52} y={145} scale={0.86} pose="sunglasses" armL={[-15, 22]} armR={[20, -4]} />
          <text x="90" y="143" textAnchor="middle" className="font-game" fontSize="9.5" fill="#B45309">철컥!</text>

          <rect x="114" y="135" width="98" height="49" rx="5" fill={INK} />
          <rect x="110" y="131" width="98" height="49" rx="5" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="2.6" />
          <Frac x={144} y={156} num={5} den={6} scale={1.18} numColor="#DC2626" denColor="#059669" />
          <text x="184" y="159" textAnchor="middle" className="font-game" fontSize="13.5" fill="#047857">완성!</text>

          <text x="120" y="215" textAnchor="middle" className="font-game" fontSize="12" fill="#92400E">
            통분만 하면 분자끼리 3 + 2 = 5 끝!
          </text>
        </svg>
      );
    }

    /* 03: [오답 1위] 분모끼리 더하기 대참사 (볼드 로즈 + 찌그러진 피자) */
    case 'fracadd5_denom_add_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
          {/* Top hazard stripe */}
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
            🚨 분모 + 분모 = 대참사!!
          </text>

          {/* Left WRONG card */}
          <rect x="13" y="42" width="104" height="102" rx="4" fill={INK} />
          <rect x="10" y="39" width="104" height="102" rx="4" fill={softBg('#FEE2E2')} stroke="#DC2626" strokeWidth="2.6" />
          <text x="62" y="57" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">절대 땡 ❌</text>
          <Frac x={29} y={89} num={1} den={2} scale={0.9} />
          <text x="46" y="94" textAnchor="middle" className="font-game" fontSize="15" fill="#DC2626">+</text>
          <Frac x={63} y={89} num={1} den={3} scale={0.9} />
          <text x="79" y="94" textAnchor="middle" className="font-game" fontSize="13" fill="#DC2626">=</text>
          <Frac x={97} y={89} num={2} den={5} scale={1.08} numColor="#DC2626" denColor="#DC2626" />
          <line x1="80" y1="64" x2="112" y2="114" stroke="#DC2626" strokeWidth="3.8" strokeLinecap="round" />
          <line x1="112" y1="64" x2="80" y2="114" stroke="#DC2626" strokeWidth="3.8" strokeLinecap="round" />
          <text x="62" y="131" textAnchor="middle" className="font-game" fontSize="10.2" fill="#991B1B">
            반 판보다 줄어듦?!
          </text>

          {/* Right CORRECT card */}
          <rect x="129" y="42" width="101" height="102" rx="4" fill={INK} />
          <rect x="126" y="39" width="101" height="102" rx="4" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="2.6" />
          <text x="176" y="57" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">통분 OK ⭕</text>
          <Frac x={144} y={89} num={3} den={6} scale={0.86} />
          <text x="160" y="94" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>+</text>
          <Frac x={176} y={89} num={2} den={6} scale={0.86} />
          <text x="192" y="94" textAnchor="middle" className="font-game" fontSize="13" fill="#059669">=</text>
          <Frac x={210} y={89} num={5} den={6} scale={1.1} numColor="#059669" denColor="#059669" />
          <text x="176" y="131" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            분모는 그대로!
          </text>

          {/* Panic J-man screaming */}
          <Stickman x={44} y={153} scale={0.73} pose="panic" armL={[-15, 6]} armR={[15, 6]} />
          <rect x="74" y="152" width="154" height="32" rx="4" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.2" />
          <text x="151" y="172" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            “피자 크기 왜 작아졌어?!!”
          </text>

          <text x="120" y="215" textAnchor="middle" className="font-game" fontSize="11.8" fill="#991B1B">
            분모끼리 더하기 절대 금지! 통분부터 먼저!
          </text>
        </svg>
      );
    }

    /* 04: 합이 1 이상인 진분수 덧셈 (볼드 민트 + 컵 넘침 대분수) */
    case 'fracadd5_proper_sum_gt1': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.6" />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill="#047857">
            넘쳤다!! 가분수 → 대분수 변신!
          </text>

          {/* Overflowing 17/12 cup */}
          <g transform="translate(18, 42)">
            <rect x="0" y="24" width="66" height="82" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
            <rect x="3" y="27" width="60" height="76" fill="#FDE68A" />
            {/* Bubbles spilling over top */}
            <circle cx="14" cy="18" r="8" fill="#FB923C" stroke={INK} strokeWidth="2" />
            <circle cx="34" cy="12" r="10" fill="#F97316" stroke={INK} strokeWidth="2" />
            <circle cx="53" cy="19" r="7" fill="#FACC15" stroke={INK} strokeWidth="2" />
            <Frac x={33} y={66} num={17} den={12} scale={1.15} numColor="#DC2626" denColor="#1D4ED8" barWidth={28} />
            <text x="33" y="100" textAnchor="middle" className="font-game" fontSize="9.8" fill="#B45309">
              9+8=17 넘침!
            </text>
          </g>

          {/* Big arrow */}
          <text x="103" y="100" textAnchor="middle" className="font-game" fontSize="24" fill="#059669">⇒</text>
          <text x="103" y="118" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">12묶음!</text>

          {/* Giant 1 and 5/12 Hero Card */}
          <rect x="124" y="47" width="104" height="98" rx="5" fill={INK} />
          <rect x="120" y="43" width="104" height="98" rx="5" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="2.8" />
          <text x="172" y="61" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            3/4 + 2/3 =
          </text>
          <Frac x={182} y={100} whole={1} num={5} den={12} scale={1.48} numColor="#DC2626" denColor="#059669" barWidth={26} />
          <text x="172" y="133" textAnchor="middle" className="font-game" fontSize="10.2" fill="#065F46">
            12/12(1) + 5/12
          </text>

          {/* Cape Hero J-man cheering */}
          <Stickman x={98} y={151} scale={0.76} pose="hero" armL={[-15, 16]} armR={[16, -6]} />
          <text x="166" y="172" textAnchor="middle" className="font-game" fontSize="12.2" fill="#047857">
            “17 ÷ 12 = 1…5!”
          </text>

          <text x="120" y="215" textAnchor="middle" className="font-game" fontSize="12" fill="#065F46">
            합이 1보다 큰 가분수는 대분수로 깔끔 마무리!
          </text>
        </svg>
      );
    }

    /* 05: [함정] 마지막 약분 깜빡 (다크 네이비 + 경찰 레이저 스캐너 ÷2!) */
    case 'fracadd5_no_reduce_trap': {
      const darkBg = !isInkSaving;
      const titleCol = darkBg ? '#FDE047' : '#DC2626';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={darkBg ? '#0F172A' : '#FFFFFF'} />
          {darkBg && (
            <polygon points="120,0 40,180 200,180" fill="#1E293B" opacity="0.7" />
          )}
          <line x1="0" y1="192" x2="240" y2="192" stroke={darkBg ? '#475569' : INK} strokeWidth="2.4" />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="13.2" fill={titleCol}>
            삐용!! 약분 안 하면 감점!!
          </text>

          <text x="120" y="45" textAnchor="middle" className="font-game" fontSize="12" fill={darkBg ? '#CBD5E1' : INK}>
            1/4 + 7/12 = 3/12 + 7/12
          </text>

          {/* Left 10/12 caught by red scanner */}
          <rect x="14" y="56" width="84" height="74" rx="5" fill={darkBg ? '#450A0A' : '#FEE2E2'} stroke="#EF4444" strokeWidth="2.8" />
          <Frac x={56} y={89} num={10} den={12} scale={1.25} numColor={darkBg ? '#FCA5A5' : '#DC2626'} denColor={darkBg ? '#FCA5A5' : '#DC2626'} barWidth={28} />
          <text x="56" y="122" textAnchor="middle" className="font-game" fontSize="10.2" fill={darkBg ? '#FCA5A5' : '#B91C1C'}>
            멈추면 -5점!
          </text>

          {/* Neon laser ÷2 */}
          <line x1="100" y1="93" x2="136" y2="93" stroke={darkBg ? '#FACC15' : '#059669'} strokeWidth="4.5" strokeLinecap="round" />
          <polygon points="133,85 145,93 133,101" fill={darkBg ? '#FACC15' : '#059669'} />
          <rect x="103" y="66" width="34" height="20" rx="4" fill={darkBg ? '#FACC15' : '#FEF08A'} stroke={INK} strokeWidth="2" />
          <text x="120" y="80" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>÷2</text>

          {/* Right glowing 5/6 */}
          <rect x="146" y="56" width="80" height="74" rx="5" fill={darkBg ? '#064E3B' : '#DCFCE7'} stroke={darkBg ? '#34D399' : '#059669'} strokeWidth="2.8" />
          <Frac x={186} y={89} num={5} den={6} scale={1.32} numColor={darkBg ? '#FEF08A' : '#DC2626'} denColor={darkBg ? '#6EE7B7' : '#059669'} barWidth={26} />
          <text x="186" y="122" textAnchor="middle" className="font-game" fontSize="10.5" fill={darkBg ? '#6EE7B7' : '#047857'}>
            기약분수 ⭕
          </text>

          {/* Crying J-man holding ticket */}
          <Stickman x={54} y={145} scale={0.82} pose="crying" armL={[-13, 20]} armR={[20, 12]} />
          <rect x="78" y="148" width="44" height="24" rx="3" fill="#EF4444" stroke={darkBg ? '#FFFFFF' : INK} strokeWidth="2" />
          <text x="100" y="164" textAnchor="middle" className="font-game" fontSize="11.5" fill="#FFFFFF">-5점</text>

          <text x="176" y="165" textAnchor="middle" className="font-game" fontSize="11.5" fill={darkBg ? '#F8FAFC' : INK}>
            끝에 1초 약분 체크!
          </text>

          <text x="120" y="215" textAnchor="middle" className="font-game" fontSize="12" fill={titleCol}>
            답 나오면 공약수로 더 안 나눠지나 검사!
          </text>
        </svg>
      );
    }

    /* 06: 대분수 덧셈 ① 따로따로 (스카이 블루 + 두 팀 시상대) */
    case 'fracadd5_mixed_add_split': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.6" />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.2" fill="#1D4ED8">
            1과 1/2 + 2와 1/3 → 팀 나눠 합체!
          </text>

          {/* Left team: Natural numbers */}
          <rect x="14" y="38" width="98" height="90" rx="5" fill={INK} />
          <rect x="11" y="35" width="98" height="90" rx="5" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="2.6" />
          <text x="60" y="54" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">자연수 팀</text>
          <text x="60" y="88" textAnchor="middle" className="font-game" fontSize="22" fill="#065F46">1 + 2</text>
          <text x="60" y="116" textAnchor="middle" className="font-game" fontSize="20" fill="#DC2626">= 3</text>

          {/* Plus fuse */}
          <circle cx="120" cy="80" r="13" fill="#FACC15" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="86" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>+</text>

          {/* Right team: Fractions */}
          <rect x="131" y="38" width="98" height="90" rx="5" fill={INK} />
          <rect x="128" y="35" width="98" height="90" rx="5" fill={softBg('#FEF9C3')} stroke="#D97706" strokeWidth="2.6" />
          <text x="177" y="54" textAnchor="middle" className="font-game" fontSize="11.5" fill="#B45309">분수 팀</text>
          <Frac x={152} y={81} num={3} den={6} scale={0.95} />
          <text x="177" y="86" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>+</text>
          <Frac x={202} y={81} num={2} den={6} scale={0.95} />
          <text x="177" y="117" textAnchor="middle" className="font-game" fontSize="16" fill="#DC2626">= 5/6</text>

          {/* J-man fusing them into giant answer */}
          <Stickman x={46} y={145} scale={0.84} pose="sunglasses" armL={[-13, 18]} armR={[20, -4]} />
          <rect x="92" y="139" width="122" height="44" rx="5" fill={INK} />
          <rect x="88" y="135" width="122" height="44" rx="5" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.6" />
          <text x="112" y="162" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">합체!</text>
          <Frac x={172} y={157} whole={3} num={5} den={6} scale={1.15} numColor="#DC2626" denColor="#059669" />

          <text x="120" y="215" textAnchor="middle" className="font-game" fontSize="12" fill="#1E40AF">
            자연수끼리, 분수끼리 따로 계산하면 초간단!
          </text>
        </svg>
      );
    }

    /* 07: 대분수 덧셈 ② 가분수 변환 (다크 슬레이트 + 변신 레이저 빔!) */
    case 'fracadd5_mixed_add_improper': {
      const darkBg = !isInkSaving;
      const accent = darkBg ? '#6EE7B7' : '#059669';
      const gold = darkBg ? '#FDE047' : '#B45309';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={darkBg ? '#1E293B' : '#FFFFFF'} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={darkBg ? '#475569' : INK} strokeWidth="2.4" />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.2" fill={gold}>
            방법 ② 몽땅 가분수 변신 빔!
          </text>

          {/* Top mixed fractions */}
          <rect x="18" y="34" width="204" height="36" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="58" textAnchor="middle" className="font-game" fontSize="15.5" fill={INK}>
            <tspan fill="#059669">1</tspan>과 1/2 + <tspan fill="#059669">2</tspan>와 1/3
          </text>

          {/* Zap beam arrow */}
          <path d="M 120 71 L 120 84" stroke={darkBg ? '#FACC15' : '#059669'} strokeWidth="4" />
          <polygon points="112,82 128,82 120,92" fill={darkBg ? '#FACC15' : '#059669'} />
          <text x="166" y="86" textAnchor="middle" className="font-game" fontSize="10.2" fill={accent}>가분수로 뿅!</text>

          {/* Neon transformation equation */}
          <rect x="15" y="97" width="216" height="46" rx="5" fill={darkBg ? '#000000' : '#CBD5E1'} />
          <rect x="12" y="94" width="216" height="46" rx="5" fill={darkBg ? '#0F172A' : '#ECFDF5'} stroke={accent} strokeWidth="2.6" />
          <Frac x={35} y={117} num={3} den={2} scale={0.92} numColor={darkBg ? '#FDE047' : '#EA580C'} denColor={darkBg ? '#93C5FD' : '#1D4ED8'} />
          <text x="53" y="122" textAnchor="middle" className="font-game" fontSize="14" fill={darkBg ? '#FFFFFF' : INK}>+</text>
          <Frac x={71} y={117} num={7} den={3} scale={0.92} numColor={darkBg ? '#FDE047' : '#EA580C'} denColor={darkBg ? '#93C5FD' : '#1D4ED8'} />
          <text x="90" y="122" textAnchor="middle" className="font-game" fontSize="13" fill={accent}>=</text>
          <Frac x={111} y={117} num={9} den={6} scale={0.88} numColor={darkBg ? '#FDBA74' : '#EA580C'} denColor={darkBg ? '#6EE7B7' : '#059669'} />
          <text x="130" y="122" textAnchor="middle" className="font-game" fontSize="14" fill={darkBg ? '#FFFFFF' : INK}>+</text>
          <Frac x={150} y={117} num={14} den={6} scale={0.88} numColor={darkBg ? '#FDBA74' : '#EA580C'} denColor={darkBg ? '#6EE7B7' : '#059669'} />
          <text x="172" y="122" textAnchor="middle" className="font-game" fontSize="14" fill={gold}>=</text>
          <Frac x={200} y={117} num={23} den={6} scale={1.08} numColor={darkBg ? '#FEF08A' : '#DC2626'} denColor={darkBg ? '#34D399' : '#059669'} barWidth={26} />

          {/* Hero J-man + result */}
          <Stickman x={48} y={152} scale={0.72} pose="hero" armL={[-13, 18]} armR={[19, -2]} />
          <text x="150" y="177" textAnchor="middle" className="font-game" fontSize="15.5" fill={gold}>
            23/6 = 3과 5/6! (똑같다!)
          </text>

          <text x="120" y="215" textAnchor="middle" className="font-game" fontSize="11.8" fill={accent}>
            받아올림 헷갈릴 때 쓰는 만능 치트키!
          </text>
        </svg>
      );
    }

    /* 08: 받아올림 대분수 덧셈 (웜 옐로우 + +1 풍선으로 3 → 4 승급!) */
    case 'fracadd5_mixed_add_carry': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF9C3')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.6" />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13" fill="#B45309">
            17/12 넘쳤다! 풍선 타고 +1!!
          </text>

          <rect x="16" y="34" width="208" height="30" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="54" textAnchor="middle" className="font-game" fontSize="12.8" fill={INK}>
            1과 9/12 + 2와 8/12 = <tspan fill="#2563EB">3과 17/12</tspan>
          </text>

          {/* Balloon lifting +1 from 17/12 over to 3 */}
          <path d="M 171 88 Q 114 48 56 88" fill="none" stroke="#DC2626" strokeWidth="3.2" strokeDasharray="5 3" />
          <polygon points="59,80 51,90 64,90" fill="#DC2626" />
          <circle cx="114" cy="70" r="13.5" fill="#EF4444" stroke={INK} strokeWidth="2.2" />
          <text x="114" y="75" textAnchor="middle" className="font-game" fontSize="12.5" fill="#FFFFFF">+1</text>

          {/* Left 3 -> 4 upgrade */}
          <rect x="18" y="92" width="84" height="48" rx="5" fill={INK} />
          <rect x="14" y="88" width="84" height="48" rx="5" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="2.6" />
          <text x="56" y="106" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">3 + 1 =</text>
          <text x="56" y="131" textAnchor="middle" className="font-game" fontSize="26" fill="#059669">4</text>

          {/* Right 17/12 -> 5/12 leftover */}
          <rect x="126" y="92" width="98" height="48" rx="5" fill={INK} />
          <rect x="122" y="88" width="98" height="48" rx="5" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.6" />
          <text x="171" y="104" textAnchor="middle" className="font-game" fontSize="9.8" fill="#B45309">12/12 보낸 나머지</text>
          <Frac x={171} y={121} num={5} den={12} scale={1.0} numColor="#DC2626" denColor="#1D4ED8" barWidth={24} />

          {/* Happy J-man */}
          <Stickman x={52} y={152} scale={0.73} pose="happy" armL={[-13, 18]} armR={[19, -4]} />
          <text x="148" y="177" textAnchor="middle" className="font-game" fontSize="16.5" fill="#DC2626">
            정답 = <tspan fill="#059669">4과 5/12!</tspan>
          </text>

          <text x="120" y="215" textAnchor="middle" className="font-game" fontSize="12" fill="#92400E">
            분수가 1을 넘으면 자연수로 +1 받아올림!
          </text>
        </svg>
      );
    }

    /* 09: 진분수 뺄셈 (라벤더 + 9조각에서 8조각 와그작!) */
    case 'fracadd5_proper_sub': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.6" />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill="#6D28D9">
            뺄셈도 똑같아! 통분 → 와그작!
          </text>

          <rect x="14" y="35" width="212" height="44" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <Frac x={38} y={57} num={3} den={4} scale={0.98} />
          <text x="60" y="62" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>−</text>
          <Frac x={82} y={57} num={2} den={3} scale={0.98} />
          <text x="106" y="62" textAnchor="middle" className="font-game" fontSize="15" fill="#6D28D9">⇒</text>
          <Frac x={134} y={57} num={9} den={12} scale={0.98} numColor="#6D28D9" denColor="#1D4ED8" />
          <text x="160" y="62" textAnchor="middle" className="font-game" fontSize="18" fill="#DC2626">−</text>
          <Frac x={188} y={57} num={8} den={12} scale={0.98} numColor="#DC2626" denColor="#1D4ED8" />

          {/* 12-part bar with 8 crossed out, 1 glowing survivor */}
          <g transform="translate(18, 86)">
            {Array.from({ length: 12 }).map((_, i) => {
              const bx = i * 17;
              const isEaten = i < 8;
              const isSurvivor = i === 8;
              return (
                <g key={i}>
                  <rect
                    x={bx}
                    y="0"
                    width="17"
                    height="30"
                    fill={
                      isSurvivor
                        ? '#FACC15'
                        : isEaten
                          ? '#E2E8F0'
                          : '#FFFFFF'
                    }
                    stroke={INK}
                    strokeWidth="1.6"
                  />
                  {isEaten && (
                    <line x1={bx + 2} y1="3" x2={bx + 15} y2="27" stroke="#EF4444" strokeWidth="2.2" />
                  )}
                </g>
              );
            })}
            <text x="68" y="43" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
              8칸 삭제!
            </text>
            <text x="145" y="43" textAnchor="middle" className="font-game" fontSize="10" fill="#B45309">
              ▲ 1칸 생존!
            </text>
          </g>

          {/* Cool sunglasses J-man + giant 1/12 */}
          <Stickman x={54} y={150} scale={0.77} pose="sunglasses" armL={[-13, 18]} armR={[20, -2]} />
          <rect x="116" y="139" width="96" height="46" rx="5" fill={INK} />
          <rect x="112" y="135" width="96" height="46" rx="5" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2.6" />
          <Frac x={144} y={158} num={1} den={12} scale={1.16} numColor="#DC2626" denColor="#1D4ED8" barWidth={26} />
          <text x="184" y="162" textAnchor="middle" className="font-game" fontSize="12.5" fill="#6D28D9">남음!</text>

          <text x="120" y="215" textAnchor="middle" className="font-game" fontSize="12" fill="#5B21B6">
            분모 12는 그대로, 분자만 9 − 8 = 1!
          </text>
        </svg>
      );
    }

    /* 10: 받아내림 없는 대분수 뺄셈 (볼드 민트 + 가라테 챱 분리 빼기!) */
    case 'fracadd5_mixed_sub_easy': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.6" />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.2" fill="#047857">
            9 &gt; 4 면 걱정 ZERO! 바로 뺀다!
          </text>

          <rect x="14" y="34" width="212" height="28" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="53" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>
            3과 9/12 − 1과 4/12
          </text>

          {/* Left: Natural subtraction */}
          <rect x="15" y="73" width="98" height="62" rx="5" fill={INK} />
          <rect x="12" y="70" width="98" height="62" rx="5" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="2.5" />
          <text x="61" y="90" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">자연수끼리</text>
          <text x="61" y="119" textAnchor="middle" className="font-game" fontSize="22" fill="#065F46">3 − 1 = <tspan fill="#DC2626">2</tspan></text>

          {/* Right: Fraction subtraction */}
          <rect x="127" y="73" width="102" height="62" rx="5" fill={INK} />
          <rect x="124" y="70" width="102" height="62" rx="5" fill={softBg('#DBEAFE')} stroke="#2563EB" strokeWidth="2.5" />
          <text x="175" y="90" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">분수끼리</text>
          <text x="175" y="118" textAnchor="middle" className="font-game" fontSize="16" fill="#1E3A8A">9 − 4 = <tspan fill="#DC2626">5/12</tspan></text>

          {/* Karate headband J-man chopping clean */}
          <Stickman x={48} y={145} scale={0.82} pose="happy" armL={[-13, 18]} armR={[20, -6]} />
          <rect x="94" y="143" width="118" height="42" rx="5" fill={INK} />
          <rect x="90" y="139" width="118" height="42" rx="5" fill="#FFFFFF" stroke="#059669" strokeWidth="2.6" />
          <text x="113" y="165" textAnchor="middle" className="font-game" fontSize="13" fill="#047857">정답!</text>
          <Frac x={170} y={160} whole={2} num={5} den={12} scale={1.12} numColor="#DC2626" denColor="#1D4ED8" barWidth={26} />

          <text x="120" y="215" textAnchor="middle" className="font-game" fontSize="12" fill="#065F46">
            앞 분자가 더 크면 자연수·분수 따로 쏙 빼기!
          </text>
        </svg>
      );
    }

    /* 11: 받아내림 대분수 뺄셈 ① 자연수 1 빌리기 (웜 크림 + 1=12/12 선물상자!) */
    case 'fracadd5_mixed_sub_borrow': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.6" />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="12.8" fill="#B45309">
            2에서 9 못 빼! 자연수 1 빌려와!
          </text>

          {/* Bank gift box scene */}
          <rect x="14" y="34" width="76" height="68" rx="5" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="2.6" />
          <text x="52" y="54" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">자연수 3</text>
          <text x="52" y="84" textAnchor="middle" className="font-game" fontSize="22" fill="#065F46">
            <tspan textDecoration="line-through" fill="#94A3B8">3</tspan> → 2
          </text>

          {/* Gift arrow 1 = 12/12 */}
          <path d="M 92 66 L 132 66" stroke="#DC2626" strokeWidth="3.5" />
          <polygon points="129,59 140,66 129,73" fill="#DC2626" />
          <rect x="94" y="40" width="38" height="21" rx="3" fill="#FACC15" stroke={INK} strokeWidth="2" />
          <text x="113" y="55" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">+12</text>

          {/* Buffed 2 and 14/12 */}
          <rect x="142" y="34" width="84" height="68" rx="5" fill={softBg('#FEF08A')} stroke="#D97706" strokeWidth="2.6" />
          <text x="184" y="51" textAnchor="middle" className="font-game" fontSize="9.8" fill="#B45309">2 + 12 = 14!</text>
          <Frac x={190} y={76} whole={2} num={14} den={12} scale={1.08} numColor="#DC2626" denColor="#1D4ED8" barWidth={26} />

          {/* Subtraction punchline */}
          <rect x="16" y="106" width="208" height="32" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="127" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
            2와 14/12 − 1과 9/12 = <tspan fill="#059669">1과 5/12!</tspan>
          </text>

          <Stickman x={54} y={152} scale={0.73} pose="headband" armL={[-13, 18]} armR={[20, -4]} />
          <text x="146" y="176" textAnchor="middle" className="font-game" fontSize="12.2" fill="#B45309">
            “이제 14 − 9 = 5 시원해!”
          </text>

          <text x="120" y="215" textAnchor="middle" className="font-game" fontSize="11.8" fill="#92400E">
            자연수 1을 빌리면 분자에 ‘분모(12)’를 더하자!
          </text>
        </svg>
      );
    }

    /* 12: 받아내림 대분수 뺄셈 ② 가분수 변신 (다크 네이비 + 치트키 콘솔!) */
    case 'fracadd5_mixed_sub_improper': {
      const darkBg = !isInkSaving;
      const gold = darkBg ? '#FDE047' : '#047857';
      const mint = darkBg ? '#6EE7B7' : '#059669';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={darkBg ? '#0F172A' : '#FFFFFF'} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={darkBg ? '#475569' : INK} strokeWidth="2.4" />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13" fill={gold}>
            🎮 치트키! 둘 다 가분수로 싹 빼기
          </text>

          <text x="120" y="47" textAnchor="middle" className="font-game" fontSize="14.5" fill={darkBg ? '#FFFFFF' : INK}>
            3과 1/6 − 1과 3/4
          </text>

          <rect x="12" y="58" width="216" height="66" rx="6" fill={darkBg ? '#1E293B' : '#ECFDF5'} stroke={mint} strokeWidth="2.8" />
          <Frac x={38} y={91} num={19} den={6} scale={1.0} numColor={darkBg ? '#FDBA74' : '#EA580C'} denColor={darkBg ? '#93C5FD' : '#1D4ED8'} barWidth={26} />
          <text x="61" y="96" textAnchor="middle" className="font-game" fontSize="16" fill={darkBg ? '#FFFFFF' : INK}>−</text>
          <Frac x={84} y={91} num={7} den={4} scale={1.0} numColor={darkBg ? '#FDBA74' : '#EA580C'} denColor={darkBg ? '#93C5FD' : '#1D4ED8'} barWidth={24} />
          <text x="105" y="96" textAnchor="middle" className="font-game" fontSize="14" fill={mint}>=</text>
          <Frac x={130} y={91} num={38} den={12} scale={0.95} numColor={darkBg ? '#FDE047' : '#DC2626'} denColor={darkBg ? '#6EE7B7' : '#059669'} barWidth={26} />
          <text x="152" y="96" textAnchor="middle" className="font-game" fontSize="16" fill={darkBg ? '#FFFFFF' : INK}>−</text>
          <Frac x={174} y={91} num={21} den={12} scale={0.95} numColor={darkBg ? '#FDE047' : '#DC2626'} denColor={darkBg ? '#6EE7B7' : '#059669'} barWidth={26} />
          <text x="193" y="96" textAnchor="middle" className="font-game" fontSize="14" fill={mint}>=</text>
          <Frac x={212} y={91} num={17} den={12} scale={0.95} numColor={darkBg ? '#FEF08A' : '#DC2626'} denColor={darkBg ? '#34D399' : '#059669'} barWidth={24} />

          {/* Sunglasses hero J-man */}
          <Stickman x={54} y={145} scale={0.8} pose="sunglasses" armL={[-13, 18]} armR={[20, -4]} />
          <rect x="92" y="138" width="128" height="40" rx="5" fill={darkBg ? '#064E3B' : '#DCFCE7'} stroke={mint} strokeWidth="2.4" />
          <text x="156" y="164" textAnchor="middle" className="font-game" fontSize="16" fill={darkBg ? '#FEF08A' : '#047857'}>
            = 1과 5/12 (실수 0!)
          </text>

          <text x="120" y="215" textAnchor="middle" className="font-game" fontSize="11.8" fill={mint}>
            빌려오기 헷갈릴 땐 가분수 변신이 안전!
          </text>
        </svg>
      );
    }

    /* 13: [대참사 함정] 받아내림할 때 10 빌리기 금지 (볼드 로즈 + 폭탄 vs 방패!) */
    case 'fracadd5_borrow_10_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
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
            💣 10 빌려오면 폭발한다!!
          </text>

          <text x="120" y="48" textAnchor="middle" className="font-game" fontSize="11.8" fill={INK}>
            2와 1/6 − 1과 5/6 (자연수 2 → 1 + 1)
          </text>

          {/* Left BOMB: borrowing 10 */}
          <rect x="13" y="59" width="102" height="84" rx="5" fill={INK} />
          <rect x="10" y="56" width="102" height="84" rx="5" fill={softBg('#FEE2E2')} stroke="#DC2626" strokeWidth="2.8" />
          <text x="61" y="74" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">10 빌리기 ❌</text>
          <text x="61" y="109" textAnchor="middle" className="font-game" fontSize="22" fill="#B91C1C">1과 11/6</text>
          <line x1="22" y1="86" x2="100" y2="118" stroke="#DC2626" strokeWidth="3.8" strokeLinecap="round" />
          <text x="61" y="131" textAnchor="middle" className="font-game" fontSize="9.8" fill="#991B1B">소수가 아니야!!</text>

          {/* Right SHIELD: borrowing 6 */}
          <rect x="131" y="59" width="99" height="84" rx="5" fill={INK} />
          <rect x="128" y="56" width="99" height="84" rx="5" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="2.8" />
          <text x="177" y="74" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">분모 6 빌리기 ⭕</text>
          <text x="177" y="109" textAnchor="middle" className="font-game" fontSize="22" fill="#047857">1과 7/6</text>
          <text x="177" y="131" textAnchor="middle" className="font-game" fontSize="9.8" fill="#065F46">1+6=7 → 답 1/3!</text>

          {/* Panic J-man blocking the fake 10 */}
          <Stickman x={46} y={153} scale={0.73} pose="panic" armL={[-15, 6]} armR={[18, 6]} />
          <rect x="76" y="152" width="150" height="31" rx="4" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.2" />
          <text x="151" y="172" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            “1 = 10이 아니라 6/6이라고!”
          </text>

          <text x="120" y="215" textAnchor="middle" className="font-game" fontSize="12" fill="#991B1B">
            받아내림 값은 무조건 ‘분모 크기’ 그대로!
          </text>
        </svg>
      );
    }

    /* 14: [스페셜] 세 분수 혼합 (스카이 블루 + 12번 특급 다리!) */
    case 'fracadd5_three_fractions': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.6" />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.2" fill="#1D4ED8">
            세 분수 한 번에! 공통분모 12 다리!
          </text>

          {/* 3 original fractions boarding */}
          <g transform="translate(0, 56)">
            <rect x="20" y="-22" width="52" height="44" rx="5" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.4" />
            <Frac x={46} y={0} num={1} den={2} scale={0.95} />
            <text x="83" y="6" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>+</text>
            <rect x="94" y="-22" width="52" height="44" rx="5" fill="#FFFFFF" stroke="#059669" strokeWidth="2.4" />
            <Frac x={120} y={0} num={1} den={3} scale={0.95} />
            <text x="157" y="6" textAnchor="middle" className="font-game" fontSize="18" fill="#DC2626">−</text>
            <rect x="168" y="-22" width="52" height="44" rx="5" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.4" />
            <Frac x={194} y={0} num={1} den={4} scale={0.95} />
          </g>

          {/* Arrows down to 12 bridge */}
          <text x="46" y="92" textAnchor="middle" className="font-game" fontSize="11" fill="#2563EB">▼ ×6</text>
          <text x="120" y="92" textAnchor="middle" className="font-game" fontSize="11" fill="#059669">▼ ×4</text>
          <text x="194" y="92" textAnchor="middle" className="font-game" fontSize="11" fill="#7C3AED">▼ ×3</text>

          {/* Giant 12 Express Bridge */}
          <rect x="18" y="99" width="204" height="46" rx="6" fill={INK} />
          <rect x="14" y="95" width="204" height="46" rx="6" fill={softBg('#EDE9FE')} stroke="#6D28D9" strokeWidth="2.8" />
          <text x="116" y="116" textAnchor="middle" className="font-game" fontSize="17" fill="#5B21B6">
            6 + 4 − 3 = <tspan fill="#DC2626">7</tspan>
          </text>
          <line x1="34" y1="121" x2="198" y2="121" stroke={INK} strokeWidth="2.4" />
          <text x="116" y="137" textAnchor="middle" className="font-game" fontSize="14.5" fill="#1D4ED8">
            공통분모 12
          </text>

          {/* Happy J-man + giant 7/12 */}
          <Stickman x={54} y={152} scale={0.72} pose="happy" armL={[-13, 18]} armR={[20, -4]} />
          <text x="146" y="176" textAnchor="middle" className="font-game" fontSize="22" fill="#6D28D9">
            정답 = <tspan fill="#DC2626">7/12!</tspan>
          </text>

          <text x="120" y="215" textAnchor="middle" className="font-game" fontSize="11.8" fill="#1E40AF">
            2·3·4 최소공배수 12로 통분하면 한 줄 컷!
          </text>
        </svg>
      );
    }

    /* 15: [도전] 잘못 계산한 식 바로잡기 (다크 슬레이트 + 탐정 되감기 ◀◀!) */
    case 'fracadd5_reverse_box': {
      const darkBg = !isInkSaving;
      const gold = darkBg ? '#FDE047' : '#6D28D9';
      const sky = darkBg ? '#93C5FD' : '#1D4ED8';
      const mint = darkBg ? '#6EE7B7' : '#059669';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={darkBg ? '#1E293B' : '#FFFFFF'} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={darkBg ? '#475569' : INK} strokeWidth="2.4" />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13" fill={gold}>
            ◀◀ 되감기 탐정! □ 찾아라!
          </text>

          <rect x="14" y="34" width="212" height="30" rx="4" fill={darkBg ? '#450A0A' : '#FEE2E2'} stroke="#EF4444" strokeWidth="2.2" />
          <text x="120" y="54" textAnchor="middle" className="font-game" fontSize="11.8" fill={darkBg ? '#FCA5A5' : '#DC2626'}>
            실수: □ + 1/3 = 5/6 (원랜 − 1/3!)
          </text>

          {/* Step 1: Giant mystery box rewind */}
          <rect x="14" y="66" width="212" height="33" rx="5" fill={darkBg ? '#0F172A' : '#DBEAFE'} stroke={sky} strokeWidth="2.4" />
          <text x="120" y="88" textAnchor="middle" className="font-game" fontSize="13.5" fill={sky}>
            ① □ = 5/6 − 1/3 = <tspan fill={gold}>1/2</tspan>
          </text>

          {/* Step 2: True answer */}
          <rect x="14" y="104" width="212" height="33" rx="5" fill={darkBg ? '#064E3B' : '#DCFCE7'} stroke={mint} strokeWidth="2.4" />
          <text x="120" y="126" textAnchor="middle" className="font-game" fontSize="14" fill={mint}>
            ② 1/2 − 1/3 = <tspan fill={gold}>1/6 정답!</tspan>
          </text>

          {/* Detective J-man with headband */}
          <Stickman x={48} y={152} scale={0.72} pose="headband" armL={[-13, 18]} armR={[20, -4]} />
          <text x="150" y="177" textAnchor="middle" className="font-game" fontSize="11.8" fill={darkBg ? '#F8FAFC' : INK}>
            ①에서 멈추면 땡! ②까지!
          </text>

          <text x="120" y="215" textAnchor="middle" className="font-game" fontSize="11.8" fill={gold}>
            거꾸로 □ 찾고, 원래 식에 다시 넣어 마무리!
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
            최종 보스! 분수 카드 최대·최소
          </text>

          {/* 4 clean single-fraction Boss Challenge cards (5-1-4 bible minimal style) */}
          <g transform="translate(36, 68)">
            <rect x="-22" y="-23" width="48" height="50" rx="4" fill={bossShadow} />
            <rect x="-25" y="-26" width="48" height="50" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <Frac x={-1} y={-1} num={1} den={6} scale={1.1} barWidth={20} />
          </g>
          <g transform="translate(92, 68)">
            <rect x="-22" y="-23" width="48" height="50" rx="4" fill={bossShadow} />
            <rect x="-25" y="-26" width="48" height="50" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <Frac x={-1} y={-1} num={1} den={2} scale={1.1} barWidth={20} />
          </g>
          <g transform="translate(148, 68)">
            <rect x="-22" y="-23" width="48" height="50" rx="4" fill={bossShadow} />
            <rect x="-25" y="-26" width="48" height="50" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <Frac x={-1} y={-1} num={2} den={3} scale={1.1} barWidth={20} />
          </g>
          <g transform="translate(204, 68)">
            <rect x="-22" y="-23" width="48" height="50" rx="4" fill={bossShadow} />
            <rect x="-25" y="-26" width="48" height="50" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <Frac x={-1} y={-1} num={3} den={4} scale={1.1} barWidth={20} />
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
            “12로 통분! 가장 큰 합 · 작은 합?”
          </text>

          {/* Crisp white podium for blank boxes (최대 합 / 최소 합) */}
          <rect x="64" y="132" width="164" height="60" rx="2" fill={bossShadow} />
          <rect x="61" y="129" width="164" height="60" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="108" y="143" textAnchor="middle" className="font-game" fontSize="8.8" fill="#DC2626">최대 합</text>
          <g transform="translate(115, 165) scale(0.72)">
            <rect x="-32" y="-11" width="17" height="22" rx="1.5" fill="#ECFDF5" stroke="#059669" strokeWidth="2" strokeDasharray="3 2" />
            <rect x="-10" y="-22" width="20" height="18" rx="1.5" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
            <rect x="-10" y="4" width="20" height="18" rx="1.5" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="3 2" />
          </g>
          <line x1="149" y1="138" x2="149" y2="181" stroke="#CBD5E1" strokeWidth="1.6" strokeDasharray="3 2" />
          <text x="187" y="143" textAnchor="middle" className="font-game" fontSize="8.8" fill="#2563EB">최소 합</text>
          <g transform="translate(187, 165) scale(0.72)">
            <rect x="-10" y="-22" width="20" height="18" rx="1.5" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
            <rect x="-10" y="4" width="20" height="18" rx="1.5" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="3 2" />
          </g>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.6" fill={bossTextColor}>
            최대 합·최소 합을 머릿속으로 외쳐 보자!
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
            5-1 분수의 덧셈과 뺄셈 17장 완전 정복!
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
