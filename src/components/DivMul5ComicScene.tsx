import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface DivMul5ComicSceneProps {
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
      <line x1="0" y1="33" x2="-9" y2="50" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <line x1="0" y1="33" x2="9" y2="50" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <ellipse cx="-11" cy="52" rx="5" ry="2.8" fill={shoeColor} stroke={INK} strokeWidth="1.5" />
      <ellipse cx="11" cy="52" rx="5" ry="2.8" fill={shoeColor} stroke={INK} strokeWidth="1.5" />
    </g>
  );
};

export const DivMul5ComicScene: React.FC<DivMul5ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isBw = inkMode === 'bw_worksheet';
  const isLight = inkMode !== 'full';

  const softBg = (hex: string) => (isLight ? '#FFFFFF' : hex);
  const hlBg = (hex: string) => (isLight ? '#F8FAFC' : hex);
  const shadowInk = isLight ? '#CBD5E1' : INK;
  const colBlue = isBw ? INK : '#1D4ED8';
  const colRed = isBw ? INK : '#DC2626';
  const colGreen = isBw ? INK : '#059669';
  const colViolet = isBw ? INK : '#7C3AED';
  const colAmber = isBw ? INK : '#B45309';

  switch (sceneType) {
    /* 0. 도감 설명서 */
    case 'divmul5_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "약수·배수기초 (2장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "나눗셈·거꾸로법 (3장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "공약수·최소공배 (4장)"
        },
        {
          color: "#EA580C",
          tag: "함정·도전",
          rank: "★★★ SR",
          desc: "1함정·공약공배 (6장)"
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
            순서: 약수·배수 → 공약수·배수 → 완주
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

    case 'divmul5_prereq_mul_div': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />

          <rect x="8" y="8" width="110" height="122" rx="2" fill={hlBg('#DCFCE7')} stroke={INK} strokeWidth="1.8" />
          <text x="63" y="25" textAnchor="middle" className="font-game" fontSize="10.5" fill={colGreen}>
            나머지 0 = 통과! ⭕
          </text>
          <text x="63" y="54" textAnchor="middle" className="font-mono-num font-bold" fontSize="15" fill={INK}>
            12 ÷ 3 = 4
          </text>
          <text x="63" y="76" textAnchor="middle" className="font-game" fontSize="10.5" fill={colGreen}>
            나머지 없음!
          </text>
          <text x="63" y="102" textAnchor="middle" className="font-mono-num font-bold" fontSize="11.5" fill={colBlue}>
            ↔ 3 × 4 = 12
          </text>
          <text x="63" y="120" textAnchor="middle" className="font-body font-bold" fontSize="8.2" fill="#475569">
            (3과 4는 12의 약수!)
          </text>

          <rect x="123" y="8" width="109" height="122" rx="2" fill={hlBg('#FEE2E2')} stroke={INK} strokeWidth="1.8" />
          <text x="177.5" y="25" textAnchor="middle" className="font-game" fontSize="10.5" fill={colRed}>
            나머지 남으면 ❌
          </text>
          <text x="177.5" y="54" textAnchor="middle" className="font-mono-num font-bold" fontSize="13.5" fill={INK}>
            12 ÷ 5 = 2 … 2
          </text>
          <text x="177.5" y="78" textAnchor="middle" className="font-game" fontSize="10.5" fill={colRed}>
            나머지 2가 남음!
          </text>
          <text x="177.5" y="104" textAnchor="middle" className="font-body font-bold" fontSize="9" fill={colRed}>
            5는 12의 약수 탈락!
          </text>

          <rect x="8" y="138" width="224" height="84" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <Stickman x={30} y={152} scale={0.55} pose="happy" />
          <text x="138" y="160" textAnchor="middle" className="font-game" fontSize="11" fill={colBlue}>
            “나누어떨어진다” = 나머지 0!
          </text>
          <text x="138" y="182" textAnchor="middle" className="font-body font-bold" fontSize="9.2" fill={INK}>
            곱셈구구를 거꾸로 떠올리면
          </text>
          <text x="138" y="200" textAnchor="middle" className="font-body font-bold" fontSize="9.2" fill={colGreen}>
            약수와 배수를 1초 만에 찾을 수 있어!
          </text>
        </svg>
      );
    }

    /* 2. 약수 뜻 */
    case 'divmul5_divisor_meaning': {
      const trials = [
        { d: 1, q: '6 ÷ 1 = 6', ok: true },
        { d: 2, q: '6 ÷ 2 = 3', ok: true },
        { d: 3, q: '6 ÷ 3 = 2', ok: true },
        { d: 4, q: '6 ÷ 4 = 1…2', ok: false },
        { d: 5, q: '6 ÷ 5 = 1…1', ok: false },
        { d: 6, q: '6 ÷ 6 = 1', ok: true },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />

          <rect x="8" y="8" width="224" height="148" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="25" textAnchor="middle" className="font-game" fontSize="11" fill={colAmber}>
            6을 나누어떨어지게 하는 수 찾기!
          </text>

          {trials.map((t, idx) => {
            const col = idx % 2;
            const row = Math.floor(idx / 2);
            const bx = 14 + col * 108;
            const by = 34 + row * 38;
            return (
              <g key={t.d}>
                <rect
                  x={bx}
                  y={by}
                  width="102"
                  height="32"
                  rx="2"
                  fill={t.ok ? hlBg('#DCFCE7') : hlBg('#FEE2E2')}
                  stroke={t.ok ? colGreen : colRed}
                  strokeWidth="1.5"
                />
                <text x={bx + 51} y={by + 20} textAnchor="middle" className="font-mono-num font-bold" fontSize="10.2" fill={t.ok ? colGreen : colRed}>
                  {t.q} {t.ok ? '⭕' : '❌'}
                </text>
              </g>
            );
          })}

          <rect x="8" y="164" width="224" height="58" rx="2" fill={hlBg('#FEF08A')} stroke={INK} strokeWidth="2" />
          <Stickman x={29} y={175} scale={0.5} pose="hero" />
          <text x="137" y="185" textAnchor="middle" className="font-game" fontSize="11.2" fill={colGreen}>
            6의 약수 = 1, 2, 3, 6 (총 4개!)
          </text>
          <text x="137" y="205" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill={INK}>
            나누어떨어지게 하는 ‘나누는 수’가 바로 약수!
          </text>
        </svg>
      );
    }

    /* 3. 약수 짝꿍 찾기 무지개 */
    case 'divmul5_divisor_pairs': {
      const nums = [1, 2, 3, 4, 6, 12];
      const xs = [26, 63, 100, 140, 177, 214];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />

          <rect x="8" y="8" width="224" height="145" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="26" textAnchor="middle" className="font-game" fontSize="11" fill={colGreen}>
            12의 약수 짝꿍 무지개! (곱하면 12)
          </text>

          {/* Rainbow arcs */}
          <path d="M 26 98 Q 120 26 214 98" fill="none" stroke={colRed} strokeWidth="2.4" />
          <path d="M 63 98 Q 120 48 177 98" fill="none" stroke={colBlue} strokeWidth="2.4" />
          <path d="M 100 98 Q 120 70 140 98" fill="none" stroke={colGreen} strokeWidth="2.4" />

          <text x="120" y="54" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.5" fill={colRed}>1 × 12 = 12</text>
          <text x="120" y="72" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.5" fill={colBlue}>2 × 6 = 12</text>
          <text x="120" y="89" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.5" fill={colGreen}>3 × 4 = 12</text>

          {nums.map((n, i) => (
            <g key={n}>
              <circle cx={xs[i]} cy="112" r="13" fill={hlBg('#FEF08A')} stroke={INK} strokeWidth="1.8" />
              <text x={xs[i]} y="116" textAnchor="middle" className="font-mono-num font-bold" fontSize="11" fill={INK}>{n}</text>
            </g>
          ))}
          <text x="120" y="143" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill={colGreen}>
            양끝에서 안쪽으로 짝지어 적으면 0% 누락!
          </text>

          <rect x="8" y="160" width="224" height="62" rx="2" fill={hlBg('#D1FAE5')} stroke={INK} strokeWidth="2" />
          <Stickman x={29} y={172} scale={0.5} pose="sunglasses" />
          <text x="137" y="182" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            팁: 똑같은 수 곱(4×4=16)은 한 번만 적기!
          </text>
          <text x="137" y="202" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.2" fill={colBlue}>
            16의 약수: 1, 2, 4, 8, 16 (5개!)
          </text>
        </svg>
      );
    }

    /* 4. 배수 뜻 */
    case 'divmul5_multiple_meaning': {
      const jumps = [
        { k: 1, v: 4, x: 28 },
        { k: 2, v: 8, x: 76 },
        { k: 3, v: 12, x: 124 },
        { k: 4, v: 16, x: 172 },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />

          <rect x="8" y="8" width="224" height="145" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="27" textAnchor="middle" className="font-game" fontSize="11.2" fill={colAmber}>
            4의 배수 = 4를 1배, 2배, 3배… 점프!
          </text>

          {/* Jump Boxes */}
          {jumps.map((j) => (
            <g key={j.k}>
              <text x={j.x + 18} y="55" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.2" fill={colBlue}>
                ×{j.k}배
              </text>
              <line x1={j.x + 18} y1="60" x2={j.x + 18} y2="74" stroke={colBlue} strokeWidth="2" />
              <rect x={j.x} y="76" width="36" height="32" rx="2" fill={hlBg('#FEF08A')} stroke={INK} strokeWidth="2" />
              <text x={j.x + 18} y="97" textAnchor="middle" className="font-mono-num font-bold" fontSize="13.5" fill={INK}>
                {j.v}
              </text>
            </g>
          ))}
          <text x="220" y="96" textAnchor="middle" className="font-game" fontSize="14" fill={colRed}>…</text>

          <text x="120" y="135" textAnchor="middle" className="font-game" fontSize="10.2" fill={colRed}>
            끝없이 계속 커져서 개수가 무한대(∞)!
          </text>

          <rect x="8" y="160" width="224" height="62" rx="2" fill={hlBg('#DBEAFE')} stroke={INK} strokeWidth="2" />
          <Stickman x={29} y={172} scale={0.5} pose="happy" />
          <text x="137" y="182" textAnchor="middle" className="font-game" fontSize="10.5" fill={colBlue}>
            약수(유한) vs 배수(무한)!
          </text>
          <text x="137" y="202" textAnchor="middle" className="font-body font-bold" fontSize="9" fill={INK}>
            “4의 배수를 작은 수부터 5개 쓰시오”처럼 개수를 끊어 내!
          </text>
        </svg>
      );
    }

    /* 5. [오답 1위] 1과 자기 자신 함정 */
    case 'divmul5_self_one_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />

          <rect x="8" y="7" width="224" height="26" rx="2" fill={isLight ? '#FFFFFF' : '#DC2626'} stroke={INK} strokeWidth="2" />
          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="11" fill={isLight ? colRed : '#FFFFFF'}>
            1과 자기 자신 빼먹으면 즉시 감점!!
          </text>

          {/* Left: Divisor Trap */}
          <rect x="8" y="40" width="110" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="63" y="56" textAnchor="middle" className="font-game" fontSize="10" fill={colBlue}>
            8의 약수 쓰기
          </text>
          <text x="63" y="78" textAnchor="middle" className="font-mono-num font-bold" fontSize="11" fill={colRed}>
            2, 4 ❌ (땡!)
          </text>
          <text x="63" y="104" textAnchor="middle" className="font-mono-num font-bold" fontSize="11.5" fill={colGreen}>
            1, 2, 4, 8 ⭕
          </text>
          <text x="63" y="126" textAnchor="middle" className="font-body font-bold" fontSize="8.5" fill={INK}>
            1(제일작음) · 8(제일큼)
          </text>
          <text x="63" y="141" textAnchor="middle" className="font-body font-bold" fontSize="8.5" fill={colBlue}>
            무조건 포함!
          </text>

          {/* Right: Multiple Trap */}
          <rect x="123" y="40" width="109" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="177.5" y="56" textAnchor="middle" className="font-game" fontSize="10" fill={colViolet}>
            8의 배수 첫 번째?
          </text>
          <text x="177.5" y="78" textAnchor="middle" className="font-mono-num font-bold" fontSize="11" fill={colRed}>
            16부터 ❌ (땡!)
          </text>
          <text x="177.5" y="104" textAnchor="middle" className="font-mono-num font-bold" fontSize="11.5" fill={colGreen}>
            8, 16, 24… ⭕
          </text>
          <text x="177.5" y="126" textAnchor="middle" className="font-body font-bold" fontSize="8.5" fill={INK}>
            8 × 1 = 8 (1배!)
          </text>
          <text x="177.5" y="141" textAnchor="middle" className="font-body font-bold" fontSize="8.5" fill={colRed}>
            가장 작은 배수=자기자신
          </text>

          <rect x="8" y="162" width="224" height="60" rx="2" fill={hlBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <Stickman x={28} y={173} scale={0.5} pose="panic" />
          <text x="136" y="184" textAnchor="middle" className="font-game" fontSize="10.5" fill={colRed}>
            약수이면서 배수인 유일한 수 = 자기 자신!
          </text>
          <text x="136" y="204" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill={INK}>
            8은 8의 가장 큰 약수이자 가장 작은 배수야!
          </text>
        </svg>
      );
    }

    /* 6. 약수와 배수의 관계 */
    case 'divmul5_relation': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />

          <rect x="8" y="10" width="224" height="145" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="34" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill={INK}>
            12 = 3 × 4
          </text>

          {/* Left arrow up: 배수 */}
          <rect x="16" y="54" width="96" height="44" rx="2" fill={hlBg('#DBEAFE')} stroke={colBlue} strokeWidth="1.8" />
          <text x="64" y="73" textAnchor="middle" className="font-game" fontSize="10.5" fill={colBlue}>
            12는 3과 4의
          </text>
          <text x="64" y="90" textAnchor="middle" className="font-game" fontSize="12" fill={colBlue}>
            배수!
          </text>

          {/* Right arrow: 약수 */}
          <rect x="128" y="54" width="96" height="44" rx="2" fill={hlBg('#DCFCE7')} stroke={colGreen} strokeWidth="1.8" />
          <text x="176" y="73" textAnchor="middle" className="font-game" fontSize="10.5" fill={colGreen}>
            3과 4는 12의
          </text>
          <text x="176" y="90" textAnchor="middle" className="font-game" fontSize="12" fill={colGreen}>
            약수!
          </text>

          <text x="120" y="122" textAnchor="middle" className="font-game" fontSize="10" fill={colRed}>
            주의: “12는 약수다”만 쓰면 틀림!
          </text>
          <text x="120" y="139" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill="#475569">
            항상 “~는 ~의 약수/배수” 짝으로 말하기!
          </text>

          <rect x="8" y="162" width="224" height="60" rx="2" fill={hlBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <Stickman x={29} y={173} scale={0.5} pose="sunglasses" />
          <text x="137" y="184" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            큰 수(곱한 결과) = 배수 | 작은 수 = 약수!
          </text>
          <text x="137" y="203" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill={colBlue}>
            20 = 4 × 5 → 20은 4,5의 배수 / 4,5는 20의 약수!
          </text>
        </svg>
      );
    }

    /* 7. 공약수와 최대공약수 */
    case 'divmul5_gcd_meaning': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />

          <rect x="8" y="8" width="224" height="146" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="25" textAnchor="middle" className="font-game" fontSize="10.8" fill={colAmber}>
            12와 18의 공약수 · 최대공약수!
          </text>

          {/* Row 12 */}
          <text x="24" y="54" className="font-game" fontSize="10" fill={colBlue}>12:</text>
          <text x="48" y="54" className="font-mono-num font-bold" fontSize="11.5" fill={INK}>
            1,  2,  3,  4,  6,  12
          </text>

          {/* Row 18 */}
          <text x="24" y="84" className="font-game" fontSize="10" fill={colGreen}>18:</text>
          <text x="48" y="84" className="font-mono-num font-bold" fontSize="11.5" fill={INK}>
            1,  2,  3,  6,  9,  18
          </text>

          {/* Highlight Box */}
          <rect x="16" y="100" width="208" height="44" rx="2" fill={hlBg('#FEF08A')} stroke={INK} strokeWidth="1.6" />
          <text x="120" y="117" textAnchor="middle" className="font-game" fontSize="10.2" fill={colBlue}>
            공통 약수(공약수): 1, 2, 3, 6
          </text>
          <text x="120" y="135" textAnchor="middle" className="font-game" fontSize="11.5" fill={colRed}>
            그중 가장 큰 대장 = 최대공약수 6!
          </text>

          <rect x="8" y="161" width="224" height="61" rx="2" fill={hlBg('#DBEAFE')} stroke={INK} strokeWidth="2" />
          <Stickman x={29} y={173} scale={0.5} pose="hero" />
          <text x="137" y="184" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            최대공약수가 1뿐인 두 수 = “서로소”!
          </text>
          <text x="137" y="203" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill={colBlue}>
            예: 4와 9는 공약수가 1뿐 → 더 나눌 수 없어!
          </text>
        </svg>
      );
    }

    /* 8. [핵심 성질] 공약수 = 최대공약수의 약수 */
    case 'divmul5_gcd_property': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />

          <rect x="8" y="8" width="224" height="145" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="26" textAnchor="middle" className="font-game" fontSize="10.8" fill={colViolet}>
            최대공약수만 찾으면 공약수는 공짜!
          </text>

          <rect x="52" y="38" width="136" height="34" rx="2" fill={hlBg('#EDE9FE')} stroke={colViolet} strokeWidth="2" />
          <text x="120" y="59" textAnchor="middle" className="font-game" fontSize="11.5" fill={colViolet}>
            최대공약수 = 12 라면?
          </text>

          <text x="120" y="92" textAnchor="middle" className="font-game" fontSize="14" fill={colRed}>
            ↓ 12의 약수 구하기 ↓
          </text>

          <rect x="20" y="104" width="200" height="36" rx="2" fill={hlBg('#FEF08A')} stroke={INK} strokeWidth="1.8" />
          <text x="120" y="126" textAnchor="middle" className="font-mono-num font-bold" fontSize="12" fill={INK}>
            공약수 = 1, 2, 3, 4, 6, 12!
          </text>

          <rect x="8" y="160" width="224" height="62" rx="2" fill={hlBg('#DCFCE7')} stroke={INK} strokeWidth="2" />
          <Stickman x={29} y={172} scale={0.5} pose="happy" />
          <text x="137" y="183" textAnchor="middle" className="font-game" fontSize="10.2" fill={colGreen}>
            공약수 개수도 12의 약수 개수(6개)와 같다!
          </text>
          <text x="137" y="202" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill={INK}>
            일일이 두 수의 약수 다 안 써도 100% 맞혀!
          </text>
        </svg>
      );
    }

    /* 9. 최대공약수 ㄴ자 사다리 */
    case 'divmul5_gcd_ladder': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />

          <rect x="8" y="8" width="224" height="148" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="26" textAnchor="middle" className="font-game" fontSize="10.8" fill={colGreen}>
            최대공약수 ㄴ자 사다리 1초 컷!
          </text>

          {/* Ladder 18 and 24 */}
          <rect x="28" y="42" width="32" height="62" rx="2" fill={hlBg('#FEF08A')} stroke={colRed} strokeWidth="2" strokeDasharray="3 2" />
          <text x="44" y="64" textAnchor="middle" className="font-mono-num font-bold" fontSize="15" fill={colRed}>2</text>
          <text x="44" y="94" textAnchor="middle" className="font-mono-num font-bold" fontSize="15" fill={colRed}>3</text>

          <line x1="66" y1="45" x2="66" y2="72" stroke={INK} strokeWidth="2.4" />
          <line x1="66" y1="72" x2="176" y2="72" stroke={INK} strokeWidth="2.4" />
          <text x="121" y="65" textAnchor="middle" className="font-mono-num font-bold" fontSize="16" fill={INK}>18    24</text>

          <line x1="66" y1="76" x2="66" y2="103" stroke={INK} strokeWidth="2.4" />
          <line x1="66" y1="103" x2="176" y2="103" stroke={INK} strokeWidth="2.4" />
          <text x="121" y="96" textAnchor="middle" className="font-mono-num font-bold" fontSize="16" fill={INK}> 9    12</text>

          <text x="121" y="126" textAnchor="middle" className="font-mono-num font-bold" fontSize="16" fill={colBlue}> 3     4</text>
          <text x="195" y="124" className="font-body font-bold" fontSize="8.5" fill="#64748B">끝!(공약수1)</text>

          <text x="120" y="147" textAnchor="middle" className="font-game" fontSize="11" fill={colRed}>
            최대공약수 = 왼쪽 줄만 곱하기 = 2 × 3 = 6!
          </text>

          <rect x="8" y="162" width="224" height="60" rx="2" fill={hlBg('#D1FAE5')} stroke={INK} strokeWidth="2" />
          <Stickman x={29} y={173} scale={0.5} pose="hero" />
          <text x="137" y="184" textAnchor="middle" className="font-game" fontSize="10.2" fill={colGreen}>
            한 번에 큰 수(6)로 바로 나눠도 OK!
          </text>
          <text x="137" y="203" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill={INK}>
            더 이상 1 빼고 공통으로 나눌 수 없을 때 STOP!
          </text>
        </svg>
      );
    }

    /* 10. 공배수와 최소공배수 */
    case 'divmul5_lcm_meaning': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />

          <rect x="8" y="8" width="224" height="146" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="25" textAnchor="middle" className="font-game" fontSize="10.8" fill={colAmber}>
            4와 6의 공배수 · 최소공배수!
          </text>

          <text x="20" y="54" className="font-game" fontSize="10" fill={colBlue}>4배수:</text>
          <text x="58" y="54" className="font-mono-num font-bold" fontSize="11" fill={INK}>
            4, 8, 12, 16, 20, 24…
          </text>

          <text x="20" y="84" className="font-game" fontSize="10" fill={colGreen}>6배수:</text>
          <text x="58" y="84" className="font-mono-num font-bold" fontSize="11" fill={INK}>
            6, 12, 18, 24, 30…
          </text>

          <rect x="16" y="100" width="208" height="44" rx="2" fill={hlBg('#FEF08A')} stroke={INK} strokeWidth="1.6" />
          <text x="120" y="117" textAnchor="middle" className="font-game" fontSize="10.2" fill={colBlue}>
            공통 배수(공배수): 12, 24, 36, 48…
          </text>
          <text x="120" y="135" textAnchor="middle" className="font-game" fontSize="11.5" fill={colRed}>
            제일 먼저 만나는 막내 = 최소공배수 12!
          </text>

          <rect x="8" y="161" width="224" height="61" rx="2" fill={hlBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <Stickman x={29} y={173} scale={0.5} pose="sunglasses" />
          <text x="137" y="184" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            팁: 둘이 서로소(예: 4와 5)면 둘이 바로 곱!
          </text>
          <text x="137" y="203" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.2" fill={colRed}>
            4와 5의 최소공배수 = 4 × 5 = 20!
          </text>
        </svg>
      );
    }

    /* 11. 최소공배수의 배수 = 모든 공배수 */
    case 'divmul5_lcm_property': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />

          <rect x="8" y="8" width="224" height="145" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="26" textAnchor="middle" className="font-game" fontSize="10.8" fill={colViolet}>
            최소공배수의 배수 = 공배수 무한 생성기!
          </text>

          <rect x="52" y="38" width="136" height="32" rx="2" fill={hlBg('#EDE9FE')} stroke={colViolet} strokeWidth="2" />
          <text x="120" y="58" textAnchor="middle" className="font-game" fontSize="11.5" fill={colViolet}>
            최소공배수 = 12
          </text>

          <text x="120" y="88" textAnchor="middle" className="font-game" fontSize="12" fill={colBlue}>
            ×1, ×2, ×3, ×4… 곱하면!
          </text>

          <rect x="16" y="100" width="208" height="40" rx="2" fill={hlBg('#DBEAFE')} stroke={INK} strokeWidth="1.8" />
          <text x="120" y="124" textAnchor="middle" className="font-mono-num font-bold" fontSize="12" fill={colBlue}>
            12, 24, 36, 48, 60… 전부 공배수!
          </text>

          <rect x="8" y="160" width="224" height="62" rx="2" fill={hlBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <Stickman x={29} y={172} scale={0.5} pose="happy" />
          <text x="137" y="183" textAnchor="middle" className="font-game" fontSize="10.2" fill={colRed}>
            “50에 가장 가까운 공배수” → 48!
          </text>
          <text x="137" y="202" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill={INK}>
            최소공배수만 구하면 어떤 공배수도 바로 찾아!
          </text>
        </svg>
      );
    }

    /* 12. 최소공배수 L라인 곱하기 */
    case 'divmul5_lcm_ladder': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />

          <rect x="8" y="8" width="224" height="148" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="26" textAnchor="middle" className="font-game" fontSize="10.8" fill={colBlue}>
            최소공배수는 L자 모양 싹 다 곱하기!
          </text>

          {/* L-shape highlight */}
          <path
            d="M 28 42 H 60 V 104 H 176 V 134 H 28 Z"
            fill={hlBg('#DBEAFE')}
            stroke={colBlue}
            strokeWidth="2"
            strokeDasharray="4 2"
          />

          <text x="44" y="64" textAnchor="middle" className="font-mono-num font-bold" fontSize="15" fill={colBlue}>2</text>
          <text x="44" y="94" textAnchor="middle" className="font-mono-num font-bold" fontSize="15" fill={colBlue}>3</text>

          <line x1="66" y1="45" x2="66" y2="72" stroke={INK} strokeWidth="2.4" />
          <line x1="66" y1="72" x2="176" y2="72" stroke={INK} strokeWidth="2.4" />
          <text x="121" y="65" textAnchor="middle" className="font-mono-num font-bold" fontSize="16" fill={INK}>18    24</text>

          <line x1="66" y1="76" x2="66" y2="103" stroke={INK} strokeWidth="2.4" />
          <line x1="66" y1="103" x2="176" y2="103" stroke={INK} strokeWidth="2.4" />
          <text x="121" y="96" textAnchor="middle" className="font-mono-num font-bold" fontSize="16" fill={INK}> 9    12</text>

          <text x="121" y="125" textAnchor="middle" className="font-mono-num font-bold" fontSize="16" fill={colRed}> 3     4</text>

          <text x="120" y="149" textAnchor="middle" className="font-game" fontSize="10.5" fill={colBlue}>
            최소공배수 = 2 × 3 × 3 × 4 = 72!
          </text>

          <rect x="8" y="162" width="224" height="60" rx="2" fill={hlBg('#FEF08A')} stroke={INK} strokeWidth="2" />
          <Stickman x={29} y={173} scale={0.5} pose="hero" />
          <text x="137" y="184" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            최대공약수(왼쪽 1줄) vs 최소공배수(L자 전체)!
          </text>
          <text x="137" y="203" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.2" fill={colRed}>
            6 × 12 = 72 | 둘의 곱: 18×24 = 6×72!
          </text>
        </svg>
      );
    }

    /* 13. [함정] 최대공배수 / 최소공약수 낚시 */
    case 'divmul5_impossible_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />

          <rect x="8" y="8" width="224" height="26" rx="2" fill={isLight ? '#FFFFFF' : '#DC2626'} stroke={INK} strokeWidth="2" />
          <text x="120" y="25" textAnchor="middle" className="font-game" fontSize="11" fill={isLight ? colRed : '#FFFFFF'}>
            존재하지 않는 유령 문제 주의!!
          </text>

          <rect x="8" y="42" width="110" height="112" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="63" y="60" textAnchor="middle" className="font-game" fontSize="10.5" fill={colRed}>
            최대공배수? ❌
          </text>
          <text x="63" y="84" textAnchor="middle" className="font-mono-num font-bold" fontSize="10" fill={INK}>
            12, 24, 36, 48…
          </text>
          <text x="63" y="108" textAnchor="middle" className="font-game" fontSize="10.2" fill={colRed}>
            끝이 없어서
          </text>
          <text x="63" y="126" textAnchor="middle" className="font-game" fontSize="10.2" fill={colRed}>
            구할 수 없음!!
          </text>

          <rect x="123" y="42" width="109" height="112" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="177.5" y="60" textAnchor="middle" className="font-game" fontSize="10.5" fill={colBlue}>
            최소공약수?
          </text>
          <text x="177.5" y="84" textAnchor="middle" className="font-mono-num font-bold" fontSize="10" fill={INK}>
            1, 2, 3, 6…
          </text>
          <text x="177.5" y="108" textAnchor="middle" className="font-game" fontSize="10.2" fill={colBlue}>
            어떤 수든 무조건
          </text>
          <text x="177.5" y="128" textAnchor="middle" className="font-game" fontSize="12.5" fill={colBlue}>
            항상 1!!
          </text>

          <rect x="8" y="162" width="224" height="60" rx="2" fill={hlBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <Stickman x={28} y={173} scale={0.5} pose="crying" />
          <text x="136" y="185" textAnchor="middle" className="font-game" fontSize="10.5" fill={colRed}>
            그래서 시험엔 최대공약수 · 최소공배수만 나와!
          </text>
          <text x="136" y="204" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill={INK}>
            말장난 OX 문제에 절대 속지 말자!
          </text>
        </svg>
      );
    }

    /* 14. [문장제 판별] 나누어주기 vs 다시 만나기 */
    case 'divmul5_word_problem_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />

          <rect x="8" y="8" width="110" height="145" rx="2" fill={hlBg('#DCFCE7')} stroke={INK} strokeWidth="1.8" />
          <text x="63" y="26" textAnchor="middle" className="font-game" fontSize="10.5" fill={colGreen}>
            최대공약수 신호!
          </text>
          <text x="63" y="48" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill={INK}>
            사탕 18개, 초코 24개를
          </text>
          <text x="63" y="63" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill={colGreen}>
            “남김없이 똑같이”
          </text>
          <text x="63" y="78" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill={colRed}>
            “가장 많은 친구에게”
          </text>
          <line x1="18" y1="90" x2="108" y2="90" stroke="#94A3B8" strokeWidth="1.2" />
          <text x="63" y="109" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            쪼개서 나눠 줌!
          </text>
          <text x="63" y="130" textAnchor="middle" className="font-game" fontSize="11.5" fill={colGreen}>
            → 최대공약수 (6명)
          </text>

          <rect x="123" y="8" width="109" height="145" rx="2" fill={hlBg('#DBEAFE')} stroke={INK} strokeWidth="1.8" />
          <text x="177.5" y="26" textAnchor="middle" className="font-game" fontSize="10.5" fill={colBlue}>
            최소공배수 신호!
          </text>
          <text x="177.5" y="48" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill={INK}>
            12분·15분마다 버스가
          </text>
          <text x="177.5" y="63" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill={colBlue}>
            “동시에 출발해”
          </text>
          <text x="177.5" y="78" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill={colRed}>
            “처음으로 다시 만남”
          </text>
          <line x1="133" y1="90" x2="222" y2="90" stroke="#94A3B8" strokeWidth="1.2" />
          <text x="177.5" y="109" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            시간이 커지며 만남!
          </text>
          <text x="177.5" y="130" textAnchor="middle" className="font-game" fontSize="11.5" fill={colBlue}>
            → 최소공배수 (60분)
          </text>

          <rect x="8" y="160" width="224" height="62" rx="2" fill={hlBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <Stickman x={29} y={172} scale={0.5} pose="hero" />
          <text x="137" y="183" textAnchor="middle" className="font-game" fontSize="10.5" fill={colRed}>
            핵심: 작아지면 GCD / 커지면 LCM!
          </text>
          <text x="137" y="203" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill={INK}>
            구하려는 답이 원래 수보다 작은지 큰지 먼저 생각해!
          </text>
        </svg>
      );
    }

    /* 15. 세 수의 최대공약수·최소공배수 */
    case 'divmul5_three_numbers': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />

          <rect x="8" y="8" width="224" height="148" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="10.2" fill={colViolet}>
            세 수(12, 18, 30)의 ㄴ자 주의 규칙!
          </text>

          <text x="26" y="48" className="font-mono-num font-bold" fontSize="13" fill={colGreen}>2</text>
          <line x1="40" y1="34" x2="40" y2="54" stroke={INK} strokeWidth="2" />
          <line x1="40" y1="54" x2="152" y2="54" stroke={INK} strokeWidth="2" />
          <text x="96" y="48" textAnchor="middle" className="font-mono-num font-bold" fontSize="13.5" fill={INK}>12   18   30</text>

          <text x="26" y="72" className="font-mono-num font-bold" fontSize="13" fill={colGreen}>3</text>
          <line x1="40" y1="58" x2="40" y2="78" stroke={INK} strokeWidth="2" />
          <line x1="40" y1="78" x2="152" y2="78" stroke={INK} strokeWidth="2" />
          <text x="96" y="72" textAnchor="middle" className="font-mono-num font-bold" fontSize="13.5" fill={INK}> 6    9   15</text>

          <text x="192" y="72" textAnchor="middle" className="font-game" fontSize="9" fill={colGreen}>
            ← GCD 끝 (6)!
          </text>

          <text x="26" y="96" className="font-mono-num font-bold" fontSize="13" fill={colRed}>2</text>
          <line x1="40" y1="82" x2="40" y2="102" stroke={INK} strokeWidth="2" />
          <line x1="40" y1="102" x2="152" y2="102" stroke={INK} strokeWidth="2" />
          <text x="96" y="96" textAnchor="middle" className="font-mono-num font-bold" fontSize="13.5" fill={colBlue}> 2    3    5</text>

          <text x="192" y="96" textAnchor="middle" className="font-game" fontSize="8.8" fill={colRed}>
            2개만 나눠져도!
          </text>

          <text x="96" y="119" textAnchor="middle" className="font-mono-num font-bold" fontSize="13.5" fill={colRed}> 1    3    5</text>
          <text x="192" y="119" textAnchor="middle" className="font-body font-bold" fontSize="8.2" fill={colRed}>
            3·5는 그대로!
          </text>

          <text x="120" y="144" textAnchor="middle" className="font-game" fontSize="10" fill={colViolet}>
            GCD = 2×3 = 6  |  LCM = 2×3×2×1×3×5 = 180
          </text>

          <rect x="8" y="162" width="224" height="60" rx="2" fill={hlBg('#EDE9FE')} stroke={INK} strokeWidth="2" />
          <Stickman x={29} y={173} scale={0.5} pose="panic" />
          <text x="137" y="184" textAnchor="middle" className="font-game" fontSize="10" fill={colRed}>
            안 나눠지는 수(3, 5)는 그대로 밑으로 내리기!
          </text>
          <text x="137" y="203" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill={INK}>
            GCD는 셋 다 공통일 때만, LCM은 둘만 나눠져도 계속!
          </text>
        </svg>
      );
    }

    /* 16. [최종 보스] 직사각형 자르기 vs 붙이기 */
    case 'divmul5_boss': {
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

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="13.5" fill={bwMode ? INK : lightMode ? '#B45309' : '#FACC15'}>
            최종 보스! 약수·배수 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              24×16 자름
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              최대 한 변?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              24×16 붙임
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              최소 한 변?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              24와 16의
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="8.6" fill="#2563EB">
              GCD×LCM=?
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
            “잘라내면 GCD · 붙이면 LCM!”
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

    case 'divmul5_praise': {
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
            5학년 1학기 2단원 완주!!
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
            멋진 도전자, 약수와 배수 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            5-1 약수와 배수 개념 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 약수·배수 챔피언 등극!!
          </text>
        </svg>
      );
    }
    default:
      return null;
  }
};
