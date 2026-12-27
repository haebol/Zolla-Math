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
          desc: "약수·배수관계 (1장)"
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
          <text x="120" y="71" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
            순서: 약수·배수 → 공약수·배수 → 문장제 → 보스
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

    /* 2. 약수 뜻 (연노랑 배경 + 큰 6 블럭 + 합격/탈락 도장!) */
    case 'divmul5_divisor_meaning': {
      const trials = [
        { d: 1, q: '6÷1=6', ok: true, x: 44, y: 56 },
        { d: 2, q: '6÷2=3', ok: true, x: 120, y: 56 },
        { d: 3, q: '6÷3=2', ok: true, x: 196, y: 56 },
        { d: 4, q: '6÷4=1…2', ok: false, x: 44, y: 96 },
        { d: 5, q: '6÷5=1…1', ok: false, x: 120, y: 96 },
        { d: 6, q: '6÷6=1', ok: true, x: 196, y: 96 },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF9C3')} />

          <text x="120" y="25" textAnchor="middle" className="font-game" fontSize="13.2" fill="#92400E">
            6을 <tspan fill="#059669">나머지 0</tspan>으로 딱 나누는 수!
          </text>

          {trials.map((t) => (
            <g key={t.d} transform={`translate(${t.x}, ${t.y})`}>
              <rect
                x="-35"
                y="-16"
                width="70"
                height="32"
                rx="16"
                fill={t.ok ? '#FFFFFF' : hlBg('#FEE2E2')}
                stroke={t.ok ? '#059669' : '#DC2626'}
                strokeWidth="2.4"
              />
              <text
                x="0"
                y="5"
                textAnchor="middle"
                className="font-game"
                fontSize={t.ok ? '12.5' : '10.6'}
                fill={t.ok ? '#059669' : '#DC2626'}
              >
                {t.q}
              </text>
              {!t.ok && (
                <text x="27" y="-11" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
                  ✕
                </text>
              )}
              {t.ok && (
                <circle cx="27" cy="-12" r="6" fill="#059669">
                </circle>
              )}
              {t.ok && (
                <text x="27" y="-8.5" textAnchor="middle" className="font-game" fontSize="8" fill="#FFFFFF">
                  O
                </text>
              )}
            </g>
          ))}

          {/* Left: Buff J-man holding Giant "6" sign */}
          <g transform="translate(46, 148)">
            <circle cx="0" cy="-24" r="11.5" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
            <LoopHair x={0} y={-35.5} />
            <rect x="-11" y="-29" width="22" height="3.6" rx="1" fill="#7C3AED" />
            <circle cx="-4" cy="-24" r="1.6" fill={INK} />
            <circle cx="4" cy="-24" r="1.6" fill={INK} />
            <path d="M -4 -18 Q 0 -14 4 -18" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
            <rect x="-20" y="-10" width="40" height="40" rx="8" fill="#059669" stroke={INK} strokeWidth="2.6" />
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="26" fill="#FFFFFF">6</text>
            <line x1="-10" y1="30" x2="-12" y2="43" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <line x1="10" y1="30" x2="12" y2="43" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="-14" cy="44" rx="5.5" ry="3" fill="#7C3AED" stroke={INK} strokeWidth="1.4" />
            <ellipse cx="14" cy="44" rx="5.5" ry="3" fill="#7C3AED" stroke={INK} strokeWidth="1.4" />
          </g>

          {/* Bold comic shadow answer box */}
          <rect x="91" y="131" width="136" height="58" rx="6" fill={shadowInk} />
          <rect x="88" y="128" width="136" height="58" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="156" y="148" textAnchor="middle" className="font-game" fontSize="11.5" fill="#B45309">
            6의 약수 (총 4개!)
          </text>
          <text x="156" y="175" textAnchor="middle" className="font-game" fontSize="21" fill="#059669">
            1, 2, 3, 6
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.6" fill="#92400E">
            나머지 없이 딱 떨어지게 하는 수 = <tspan fill="#059669">약수!</tspan>
          </text>
        </svg>
      );
    }

    /* 3. 약수 짝꿍 찾기 무지개 (민트 배경 + 대형 무지개 아치 + 짝꿍 J-man!) */
    case 'divmul5_divisor_pairs': {
      const nums = [1, 2, 3, 4, 6, 12];
      const xs = [26, 63, 100, 140, 177, 214];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13" fill="#065F46">
            12의 <tspan fill="#DC2626">짝꿍 무지개!</tspan> 곱하면 12
          </text>

          {/* Giant colorful rainbow arcs */}
          <path d="M 26 112 Q 120 12 214 112" fill="none" stroke={colRed} strokeWidth="3.6" />
          <path d="M 63 112 Q 120 42 177 112" fill="none" stroke={colBlue} strokeWidth="3.6" />
          <path d="M 100 112 Q 120 72 140 112" fill="none" stroke={colGreen} strokeWidth="3.6" />

          <rect x="86" y="34" width="68" height="17" rx="8.5" fill="#DC2626" stroke={INK} strokeWidth="1.5" />
          <text x="120" y="46.2" textAnchor="middle" className="font-game" fontSize="10.2" fill="#FFFFFF">1 × 12 = 12</text>

          <rect x="88" y="59" width="64" height="17" rx="8.5" fill="#1D4ED8" stroke={INK} strokeWidth="1.5" />
          <text x="120" y="71.2" textAnchor="middle" className="font-game" fontSize="10.2" fill="#FFFFFF">2 × 6 = 12</text>

          <rect x="88" y="84" width="64" height="17" rx="8.5" fill="#059669" stroke={INK} strokeWidth="1.5" />
          <text x="120" y="96.2" textAnchor="middle" className="font-game" fontSize="10.2" fill="#FFFFFF">3 × 4 = 12</text>

          {nums.map((n, i) => (
            <g key={n}>
              <circle cx={xs[i]} cy="120" r="15.5" fill="#FEF08A" stroke={INK} strokeWidth="2.4" />
              <text x={xs[i]} y="125.5" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
                {n}
              </text>
            </g>
          ))}

          {/* Bottom comic warning box + sunglasses J-man */}
          <Stickman x={38} y={160} scale={0.72} pose="sunglasses" armL={[-13, 12]} armR={[19, -4]} />
          <rect x="75" y="152" width="154" height="44" rx="6" fill={shadowInk} />
          <rect x="72" y="149" width="154" height="44" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="149" y="168" textAnchor="middle" className="font-game" fontSize="11.2" fill="#DC2626">
            4×4=16 같은 수는 1번만!
          </text>
          <text x="149" y="185" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            16의 약수: 1, 2, 4, 8, 16
          </text>

          <text x="120" y="218" textAnchor="middle" className="font-game" fontSize="11.2" fill="#065F46">
            양끝에서 짝지어 적으면 0% 누락!
          </text>
        </svg>
      );
    }

    /* 4. 배수 뜻 (다크 네이비 로켓 무한 점프 개그!) */
    case 'divmul5_multiple_meaning': {
      const jumps = [
        { k: 1, v: 4, x: 34, y: 122, fill: '#FEF08A' },
        { k: 2, v: 8, x: 84, y: 102, fill: '#FDE68A' },
        { k: 3, v: 12, x: 134, y: 82, fill: '#FDBA74' },
        { k: 4, v: 16, x: 184, y: 62, fill: '#FCA5A5' },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#1E293B')} />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="13.2" fill={isLight ? INK : '#FDE047'}>
            4를 1배·2배·3배… <tspan fill={isLight ? '#0284C7' : '#38BDF8'}>우주 발사!</tspan>
          </text>

          {/* Diagonal rocket exhaust trail */}
          <line x1="20" y1="138" x2="216" y2="52" stroke="#FACC15" strokeWidth="4" strokeDasharray="6 4" opacity="0.8" />

          {/* Tiny stars */}
          <circle cx="24" cy="48" r="2" fill={isLight ? '#94A3B8' : '#FFFFFF'} />
          <circle cx="110" cy="40" r="2" fill={isLight ? '#D97706' : '#FACC15'} />
          <circle cx="166" cy="136" r="2.2" fill="#38BDF8" />
          <circle cx="218" cy="116" r="1.8" fill={isLight ? '#94A3B8' : '#FFFFFF'} />

          {/* Stepping planets */}
          {jumps.map((j) => (
            <g key={j.k}>
              <text x={j.x} y={j.y - 25} textAnchor="middle" className="font-game" fontSize="11.2" fill={isLight ? '#0284C7' : '#38BDF8'}>
                ×{j.k}
              </text>
              <circle cx={j.x} cy={j.y} r="19" fill={j.fill} stroke={INK} strokeWidth="2.6" />
              <text x={j.x} y={j.y + 6.5} textAnchor="middle" className="font-game" fontSize="17.5" fill={INK}>
                {j.v}
              </text>
            </g>
          ))}
          <text x="219" y="50" textAnchor="middle" className="font-game" fontSize="22" fill={isLight ? '#B45309' : '#FACC15'}>
            ∞!
          </text>

          {/* J-man riding rocket on bottom-left */}
          <g transform="translate(52, 166) rotate(-14)">
            <ellipse cx="0" cy="0" rx="22" ry="10" fill="#EF4444" stroke={INK} strokeWidth="2.2" />
            <polygon points="20,-8 34,0 20,8" fill="#FACC15" stroke={INK} strokeWidth="2" />
            <polygon points="-22,-5 -36,0 -22,5" fill="#FB923C" />
            <circle cx="-2" cy="-14" r="9.5" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
            <rect x="-8" y="-17" width="6.5" height="4" rx="1" fill={INK} />
            <rect x="1.5" y="-17" width="6.5" height="4" rx="1" fill={INK} />
            <text x="0" y="3.5" textAnchor="middle" className="font-game" fontSize="9.2" fill="#FFFFFF">4배!</text>
          </g>

          {/* Bottom info banner */}
          <rect x="100" y="142" width="128" height="48" rx="7" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2.4" />
          <text x="164" y="162" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            약수(유한) vs 배수(∞!)
          </text>
          <text x="164" y="180" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            끝이 없어 개수 끊기!
          </text>

          <rect x="0" y="198" width="240" height="32" fill={softBg('#0F172A')} />
          <text x="120" y="218" textAnchor="middle" className="font-game" fontSize="11.2" fill={isLight ? INK : '#FDE047'}>
            어떤 수를 1배, 2배, 3배… 한 수 = 배수!
          </text>
        </svg>
      );
    }

    /* 5. [오답 1위] 1과 자기 자신 함정 (연분홍 경고 사이렌!) */
    case 'divmul5_self_one_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />

          {/* Bold hazard stripe bar */}
          <rect x="0" y="0" width="240" height="32" fill="#DC2626" />
          <text x="120" y="21.5" textAnchor="middle" className="font-game" fontSize="12.8" fill="#FEF08A">
            ⚠ 1과 자기 자신 빼면 즉시 땡!
          </text>

          {/* Left panel: Divisor */}
          <rect x="10" y="42" width="104" height="86" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.4" />
          <text x="62" y="61" textAnchor="middle" className="font-game" fontSize="11.8" fill="#1D4ED8">
            8의 약수는?
          </text>
          <text x="62" y="83" textAnchor="middle" className="font-game" fontSize="13.5" fill="#DC2626">
            2, 4 ❌
          </text>
          <text x="62" y="109" textAnchor="middle" className="font-game" fontSize="15.5" fill="#059669">
            1,2,4,8 ⭕
          </text>

          {/* Right panel: Multiple */}
          <rect x="126" y="42" width="104" height="86" rx="8" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.4" />
          <text x="178" y="61" textAnchor="middle" className="font-game" fontSize="11.8" fill="#7C3AED">
            8의 첫 배수?
          </text>
          <text x="178" y="83" textAnchor="middle" className="font-game" fontSize="13.5" fill="#DC2626">
            16부터 ❌
          </text>
          <text x="178" y="109" textAnchor="middle" className="font-game" fontSize="14.5" fill="#059669">
            8,16,24… ⭕
          </text>

          {/* Panic J-man + giant speech bubble */}
          <Stickman x={40} y={156} scale={0.78} pose="panic" armL={[-13, 8]} armR={[15, 2]} />

          <rect x="74" y="140" width="154" height="52" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <polygon points="75,163 75,172 64,167" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <rect x="73" y="162" width="4" height="11" fill="#FFFFFF" />
          <text x="151" y="160" textAnchor="middle" className="font-game" fontSize="11.2" fill={INK}>
            약수·배수 둘 다 되는 수?
          </text>
          <text x="151" y="182" textAnchor="middle" className="font-game" fontSize="16" fill="#DC2626">
            = 자기 자신 (8)!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.2" fill="#9F1239">
            1은 최소 약수 · 자기 자신은 최소 배수!
          </text>
        </svg>
      );
    }

    /* 6. 약수와 배수의 관계 (연하늘 배경 + 거대 12가 3·4를 어깨에 번쩍!) */
    case 'divmul5_relation': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />

          {/* Huge formula header */}
          <rect x="24" y="10" width="192" height="44" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
          <text x="120" y="42" textAnchor="middle" className="font-game" fontSize="29" fill={INK}>
            <tspan fill="#DC2626">12</tspan> = <tspan fill="#059669">3</tspan> × <tspan fill="#1D4ED8">4</tspan>
          </text>

          {/* Giant 12 Body J-man carrying mini 3 & 4 J-men! */}
          <g transform="translate(120, 118)">
            {/* Mini 3 on left shoulder */}
            <g transform="translate(-44, -22) scale(0.75)">
              <circle cx="0" cy="-16" r="11" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
              <LoopHair x={0} y={-27} />
              <text x="0" y="16" textAnchor="middle" className="font-game" fontSize="26" fill="#059669">3</text>
            </g>
            {/* Mini 4 on right shoulder */}
            <g transform="translate(44, -22) scale(0.75)">
              <circle cx="0" cy="-16" r="11" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
              <LoopHair x={0} y={-27} />
              <text x="0" y="16" textAnchor="middle" className="font-game" fontSize="26" fill="#1D4ED8">4</text>
            </g>
            {/* Buff giant 12 center */}
            <circle cx="0" cy="-34" r="12.5" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
            <LoopHair x={0} y={-46.5} />
            <rect x="-9" y="-38" width="8" height="4.8" rx="1" fill={INK} />
            <rect x="1" y="-38" width="8" height="4.8" rx="1" fill={INK} />
            <rect x="-26" y="-18" width="52" height="50" rx="12" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.8" />
            <text x="0" y="18" textAnchor="middle" className="font-game" fontSize="30" fill="#DC2626">12</text>
            {/* Buff arms lifting up */}
            <path d="M -26 -2 L -44 -2 L -44 -14" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 26 -2 L 44 -2 L 44 -14" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* Two bold pill labels */}
          <rect x="12" y="158" width="102" height="32" rx="16" fill="#DC2626" stroke={INK} strokeWidth="2" />
          <text x="63" y="178.5" textAnchor="middle" className="font-game" fontSize="11.2" fill="#FFFFFF">
            큰 수 12 = 배수!
          </text>

          <rect x="126" y="158" width="102" height="32" rx="16" fill="#059669" stroke={INK} strokeWidth="2" />
          <text x="177" y="178.5" textAnchor="middle" className="font-game" fontSize="11.2" fill="#FFFFFF">
            작은 3·4 = 약수!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.2" fill="#1E40AF">
            “12는 약수다” ✕ → 항상 짝으로 말하기!
          </text>
        </svg>
      );
    }

    /* 7. 공약수와 최대공약수 (다크 네이비 스포트라이트 + 왕관 6 킹!) */
    case 'divmul5_gcd_meaning': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#0F172A')} />

          {!isLight && (
            <polygon points="154,0 198,0 218,176 134,176" fill="#312E81" opacity="0.6" />
          )}

          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="12.8" fill={isLight ? INK : '#FDE047'}>
            12와 18의 공통 약수 <tspan fill={isLight ? '#0284C7' : '#38BDF8'}>대장 뽑기!</tspan>
          </text>

          {/* White board for number comparison */}
          <rect x="10" y="34" width="220" height="72" rx="8" fill="#FFFFFF" stroke="#FACC15" strokeWidth="2.4" />
          <rect x="52" y="42" width="20" height="56" rx="10" fill="#FEF08A" stroke="#2563EB" strokeWidth="1.6" strokeDasharray="3 2" />
          <rect x="78" y="42" width="20" height="56" rx="10" fill="#FEF08A" stroke="#2563EB" strokeWidth="1.6" strokeDasharray="3 2" />
          <rect x="104" y="42" width="20" height="56" rx="10" fill="#FEF08A" stroke="#2563EB" strokeWidth="1.6" strokeDasharray="3 2" />
          <rect x="155" y="40" width="26" height="60" rx="13" fill="#FECACA" stroke="#DC2626" strokeWidth="2.4" />

          <text x="27" y="61" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">12:</text>
          <text x="62" y="61" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>1</text>
          <text x="88" y="61" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>2</text>
          <text x="114" y="61" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>3</text>
          <text x="140" y="61" textAnchor="middle" className="font-game" fontSize="14" fill="#94A3B8">4</text>
          <text x="168" y="62" textAnchor="middle" className="font-game" fontSize="16.5" fill="#DC2626">6</text>
          <text x="201" y="61" textAnchor="middle" className="font-game" fontSize="14" fill="#94A3B8">12</text>

          <text x="27" y="91" textAnchor="middle" className="font-game" fontSize="12.5" fill="#059669">18:</text>
          <text x="62" y="91" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>1</text>
          <text x="88" y="91" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>2</text>
          <text x="114" y="91" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>3</text>
          <text x="168" y="92" textAnchor="middle" className="font-game" fontSize="16.5" fill="#DC2626">6</text>
          <text x="195" y="91" textAnchor="middle" className="font-game" fontSize="14" fill="#94A3B8">9</text>
          <text x="216" y="91" textAnchor="middle" className="font-game" fontSize="14" fill="#94A3B8">18</text>

          {/* Giant Crowned King "6" J-man */}
          <g transform="translate(184, 152)">
            <polygon points="-10,-32 -13,-43 -5,-37 0,-46 5,-37 13,-43 10,-32" fill="#FACC15" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
            <circle cx="0" cy="-20" r="12" fill="#FFFFFF" stroke="#FACC15" strokeWidth="2.6" />
            <rect x="-8.5" y="-24" width="7.5" height="4.5" rx="1" fill={INK} />
            <rect x="1" y="-24" width="7.5" height="4.5" rx="1" fill={INK} />
            <rect x="-18" y="-6" width="36" height="36" rx="10" fill="#DC2626" stroke="#FACC15" strokeWidth="2.6" />
            <text x="0" y="21" textAnchor="middle" className="font-game" fontSize="24" fill="#FFFFFF">6</text>
          </g>

          <rect x="12" y="128" width="142" height="58" rx="8" fill="#1E293B" stroke="#38BDF8" strokeWidth="2.2" />
          <text x="83" y="150" textAnchor="middle" className="font-game" fontSize="12.5" fill="#FACC15">
            공약수 1, 2, 3, 6
          </text>
          <text x="83" y="172" textAnchor="middle" className="font-game" fontSize="11.2" fill="#38BDF8">
            1뿐인 사이 = 서로소!
          </text>

          <text x="120" y="215" textAnchor="middle" className="font-game" fontSize="11.8" fill={isLight ? INK : '#FDE047'}>
            공약수 중 가장 큰 대장 = <tspan fill={isLight ? '#B45309' : '#FACC15'}>최대공약수 6!</tspan>
          </text>
        </svg>
      );
    }

    /* 8. [핵심 성질] 공약수 = 최대공약수의 약수 (연보라 보물상자 1초 복제!) */
    case 'divmul5_gcd_property': {
      const ds = [1, 2, 3, 4, 6, 12];
      const dxs = [28, 65, 102, 139, 176, 213];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />

          <rect x="34" y="12" width="172" height="38" rx="19" fill="#7C3AED" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="36.5" textAnchor="middle" className="font-game" fontSize="16" fill="#FFFFFF">
            최대공약수 = <tspan fill="#FEF08A">12!</tspan>
          </text>

          <text x="120" y="72" textAnchor="middle" className="font-game" fontSize="12.8" fill="#DC2626">
            ▼ 12의 약수만 구하면 공짜! ▼
          </text>

          {ds.map((n, idx) => (
            <g key={n}>
              <circle cx={dxs[idx]} cy="102" r="16" fill="#FEF08A" stroke={INK} strokeWidth="2.4" />
              <text x={dxs[idx]} y="108" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
                {n}
              </text>
            </g>
          ))}

          {/* Treasure chest + cheering J-man */}
          <g transform="translate(52, 166)">
            <rect x="-22" y="-8" width="44" height="26" rx="4" fill="#D97706" stroke={INK} strokeWidth="2.2" />
            <rect x="-24" y="-16" width="48" height="10" rx="3" fill="#FACC15" stroke={INK} strokeWidth="2.2" />
            <circle cx="0" cy="-2" r="4" fill="#FEF08A" stroke={INK} strokeWidth="1.5" />
          </g>
          <Stickman x={106} y={152} scale={0.68} pose="happy" armL={[-16, -6]} armR={[16, -6]} />

          <rect x="136" y="142" width="92" height="46" rx="7" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.2" />
          <text x="182" y="162" textAnchor="middle" className="font-game" fontSize="11.2" fill="#059669">
            공약수 6개
          </text>
          <text x="182" y="179" textAnchor="middle" className="font-game" fontSize="10.8" fill="#7C3AED">
            1초 득템!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            두 수의 공약수 = 최대공약수의 약수!
          </text>
        </svg>
      );
    }

    /* 9. 최대공약수 ㄴ자 사다리 (민트 배경 + 왼쪽 세로줄 슬라이드!) */
    case 'divmul5_gcd_ladder': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="12.8" fill="#065F46">
            ㄴ자 사다리: <tspan fill="#DC2626">왼쪽 줄만 곱!</tspan>
          </text>

          {/* Highlight vertical left slide shaft */}
          <rect x="14" y="36" width="38" height="72" rx="10" fill="#FEF08A" stroke="#DC2626" strokeWidth="2.6" strokeDasharray="4 2" />
          <text x="33" y="61" textAnchor="middle" className="font-game" fontSize="20" fill="#DC2626">2</text>
          <text x="33" y="95" textAnchor="middle" className="font-game" fontSize="20" fill="#DC2626">3</text>

          <path d="M 59 39 L 59 69 L 154 69" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <text x="86" y="61" textAnchor="middle" className="font-game" fontSize="19" fill={INK}>18</text>
          <text x="128" y="61" textAnchor="middle" className="font-game" fontSize="19" fill={INK}>24</text>

          <path d="M 59 74 L 59 104 L 154 104" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <text x="86" y="95" textAnchor="middle" className="font-game" fontSize="19" fill={INK}>9</text>
          <text x="128" y="95" textAnchor="middle" className="font-game" fontSize="19" fill={INK}>12</text>

          <text x="86" y="131" textAnchor="middle" className="font-game" fontSize="19" fill="#1D4ED8">3</text>
          <text x="128" y="131" textAnchor="middle" className="font-game" fontSize="19" fill="#1D4ED8">4</text>
          <text x="150" y="130" textAnchor="start" className="font-game" fontSize="10.2" fill="#475569">서로소 STOP!</text>

          {/* Big red arrow down left slide to answer! */}
          <path d="M 33 111 L 33 142" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
          <polygon points="26,138 33,150 40,138" fill="#DC2626" />

          <rect x="14" y="153" width="124" height="38" rx="7" fill="#DC2626" stroke={INK} strokeWidth="2.2" />
          <text x="76" y="177.5" textAnchor="middle" className="font-game" fontSize="16" fill="#FFFFFF">
            2 × 3 = <tspan fill="#FEF08A">6!</tspan>
          </text>

          <Stickman x={196} y={145} scale={0.76} pose="hero" armL={[-15, 10]} armR={[18, -8]} />

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            최대공약수 = ㄴ자 왼쪽 세로줄만 곱하기!
          </text>
        </svg>
      );
    }

    /* 10. 공배수와 최소공배수 (연노랑 배경 + 4 vs 6 기차 첫 만남 12 하이파이브!) */
    case 'divmul5_lcm_meaning': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF9C3')} />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="12.8" fill="#92400E">
            4와 6이 <tspan fill="#DC2626">처음 만나는 막내!</tspan>
          </text>

          <rect x="10" y="34" width="220" height="72" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <rect x="92" y="40" width="28" height="60" rx="14" fill="#FECACA" stroke="#DC2626" strokeWidth="2.4" />
          <rect x="179" y="40" width="28" height="60" rx="14" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.8" strokeDasharray="3 2" />

          <text x="27" y="61" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">4배수:</text>
          <text x="58" y="61" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>4</text>
          <text x="79" y="61" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>8</text>
          <text x="106" y="62" textAnchor="middle" className="font-game" fontSize="16.5" fill="#DC2626">12</text>
          <text x="135" y="61" textAnchor="middle" className="font-game" fontSize="14" fill="#94A3B8">16</text>
          <text x="162" y="61" textAnchor="middle" className="font-game" fontSize="14" fill="#94A3B8">20</text>
          <text x="193" y="61" textAnchor="middle" className="font-game" fontSize="15" fill="#1D4ED8">24</text>
          <text x="218" y="61" textAnchor="middle" className="font-game" fontSize="13" fill="#94A3B8">…</text>

          <text x="27" y="91" textAnchor="middle" className="font-game" fontSize="11.5" fill="#059669">6배수:</text>
          <text x="66" y="91" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>6</text>
          <text x="106" y="92" textAnchor="middle" className="font-game" fontSize="16.5" fill="#DC2626">12</text>
          <text x="148" y="91" textAnchor="middle" className="font-game" fontSize="14" fill="#94A3B8">18</text>
          <text x="193" y="91" textAnchor="middle" className="font-game" fontSize="15" fill="#1D4ED8">24</text>
          <text x="218" y="91" textAnchor="middle" className="font-game" fontSize="13" fill="#94A3B8">…</text>

          {/* Two J-men bumping high-five at 12! */}
          <Stickman x={54} y={145} scale={0.68} pose="happy" armL={[-12, 12]} armR={[24, -6]} />
          <Stickman x={100} y={145} scale={0.68} pose="sunglasses" armL={[-24, -6]} armR={[12, 12]} />
          <circle cx="77" cy="142" r="13" fill="#DC2626" stroke={INK} strokeWidth="2" />
          <text x="77" y="147" textAnchor="middle" className="font-game" fontSize="13" fill="#FFFFFF">12!</text>

          <rect x="128" y="132" width="100" height="54" rx="7" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="178" y="152" textAnchor="middle" className="font-game" fontSize="10.4" fill={INK}>
            서로소(4, 5)는?
          </text>
          <text x="178" y="174" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">
            4×5 = 20!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            공배수 중 가장 작은 수 = <tspan fill="#DC2626">최소공배수!</tspan>
          </text>
        </svg>
      );
    }

    /* 11. 최소공배수의 배수 = 모든 공배수 (연보라 복사기 뿜뿜 개그!) */
    case 'divmul5_lcm_property': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />

          <rect x="34" y="12" width="172" height="38" rx="19" fill="#1D4ED8" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="36.5" textAnchor="middle" className="font-game" fontSize="16" fill="#FFFFFF">
            최소공배수 = <tspan fill="#FEF08A">12!</tspan>
          </text>

          {/* Copier machine shooting out multiples */}
          <rect x="14" y="70" width="60" height="48" rx="6" fill="#7C3AED" stroke={INK} strokeWidth="2.4" />
          <text x="44" y="91" textAnchor="middle" className="font-game" fontSize="10.8" fill="#FFFFFF">×1,×2…</text>
          <text x="44" y="108" textAnchor="middle" className="font-game" fontSize="10.5" fill="#FEF08A">복사기!</text>

          <path d="M 78 94 L 96 94" stroke="#7C3AED" strokeWidth="4" strokeLinecap="round" />
          <polygon points="92,88 103,94 92,100" fill="#7C3AED" />

          {/* Giant ejected badges */}
          <rect x="106" y="70" width="122" height="48" rx="8" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.4" />
          <text x="167" y="91" textAnchor="middle" className="font-game" fontSize="15.5" fill="#1D4ED8">
            12, 24, 36
          </text>
          <text x="167" y="110" textAnchor="middle" className="font-game" fontSize="15.5" fill="#DC2626">
            48, 60 … ∞!
          </text>

          <Stickman x={46} y={150} scale={0.76} pose="happy" armL={[-15, 10]} armR={[19, -8]} />

          <rect x="86" y="140" width="142" height="50" rx="8" fill={shadowInk} />
          <rect x="83" y="137" width="142" height="50" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="154" y="157" textAnchor="middle" className="font-game" fontSize="11.2" fill="#DC2626">
            “50에 가장 가까운 수?”
          </text>
          <text x="154" y="177" textAnchor="middle" className="font-game" fontSize="15.5" fill="#1D4ED8">
            바로 48!!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            두 수의 공배수 = 최소공배수의 배수!
          </text>
        </svg>
      );
    }

    /* 12. 최소공배수 L라인 곱하기 (다크 네이비 네온 L자 레이저 쇼!) */
    case 'divmul5_lcm_ladder': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#1E293B')} />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13" fill={isLight ? INK : '#FDE047'}>
            ㄴ자 사다리: <tspan fill={isLight ? '#0284C7' : '#38BDF8'}>L자 싹 다 곱!</tspan>
          </text>

          {/* Neon L-shape glowing highlight */}
          <path
            d="M 14 36 H 50 V 104 H 152 V 138 H 14 Z"
            fill={isLight ? '#DBEAFE' : '#312E81'}
            stroke="#38BDF8"
            strokeWidth="3"
            strokeDasharray="5 3"
          />

          <text x="32" y="61" textAnchor="middle" className="font-game" fontSize="19" fill={isLight ? '#B45309' : '#FACC15'}>2</text>
          <text x="32" y="95" textAnchor="middle" className="font-game" fontSize="19" fill={isLight ? '#B45309' : '#FACC15'}>3</text>

          <path d="M 56 39 L 56 69 L 146 69" fill="none" stroke={isLight ? INK : '#FFFFFF'} strokeWidth="2.8" strokeLinecap="round" />
          <text x="82" y="61" textAnchor="middle" className="font-game" fontSize="18.5" fill={isLight ? INK : '#FFFFFF'}>18</text>
          <text x="124" y="61" textAnchor="middle" className="font-game" fontSize="18.5" fill={isLight ? INK : '#FFFFFF'}>24</text>

          <path d="M 56 74 L 56 102 L 146 102" fill="none" stroke={isLight ? INK : '#FFFFFF'} strokeWidth="2.8" strokeLinecap="round" />
          <text x="82" y="95" textAnchor="middle" className="font-game" fontSize="18.5" fill={isLight ? INK : '#FFFFFF'}>9</text>
          <text x="124" y="95" textAnchor="middle" className="font-game" fontSize="18.5" fill={isLight ? INK : '#FFFFFF'}>12</text>

          <text x="82" y="129" textAnchor="middle" className="font-game" fontSize="19.5" fill={isLight ? '#B45309' : '#FACC15'}>3</text>
          <text x="124" y="129" textAnchor="middle" className="font-game" fontSize="19.5" fill={isLight ? '#B45309' : '#FACC15'}>4</text>

          {/* Right giant result */}
          <rect x="160" y="42" width="70" height="72" rx="8" fill="#0F172A" stroke="#FACC15" strokeWidth="2.6" />
          <text x="195" y="66" textAnchor="middle" className="font-game" fontSize="11.5" fill="#38BDF8">
            2×3×3×4
          </text>
          <text x="195" y="98" textAnchor="middle" className="font-game" fontSize="24" fill="#FACC15">
            = 72!
          </text>

          {/* Bottom hero summary */}
          <rect x="0" y="152" width="240" height="78" fill={softBg('#0F172A')} />
          <line x1="0" y1="152" x2="240" y2="152" stroke="#38BDF8" strokeWidth="2.2" />
          <text x="144" y="178" textAnchor="middle" className="font-game" fontSize="12" fill={isLight ? INK : '#FFFFFF'}>
            최대(왼쪽) vs 최소(L자 전체!)
          </text>
          <text x="144" y="200" textAnchor="middle" className="font-game" fontSize="12" fill={isLight ? '#B45309' : '#FACC15'}>
            꿀공식: 18×24 = 6 × 72!
          </text>
          <g transform="translate(36, 174) scale(0.68)">
            <polygon points="-2,16 -20,34 -12,42 -1,29" fill="#EF4444" stroke={INK} strokeWidth="2" />
            <circle cx="0" cy="0" r="13" fill="#FFFFFF" stroke={isLight ? INK : '#FACC15'} strokeWidth="2.8" />
            <rect x="-9" y="-4" width="8" height="4.8" rx="1" fill={INK} />
            <rect x="1" y="-4" width="8" height="4.8" rx="1" fill={INK} />
            <line x1="0" y1="13" x2="0" y2="33" stroke={isLight ? INK : '#FFFFFF'} strokeWidth="3.2" />
            <line x1="0" y1="20" x2="18" y2="8" stroke={isLight ? INK : '#FFFFFF'} strokeWidth="3" />
          </g>
        </svg>
      );
    }

    /* 13. [함정] 최대공배수 / 최소공약수 유령 퇴치 (연분홍 배경!) */
    case 'divmul5_impossible_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />

          <rect x="0" y="0" width="240" height="32" fill="#BE123C" />
          <text x="120" y="21.5" textAnchor="middle" className="font-game" fontSize="12.5" fill="#FEF08A">
            ⚠ 유령 문제! 절대 속지 마!
          </text>

          {/* Left: Ghost 최대공배수 */}
          <rect x="10" y="44" width="104" height="86" rx="8" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.4" strokeDasharray="5 3" />
          <text x="62" y="64" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            최대공배수? ❌
          </text>
          <text x="62" y="88" textAnchor="middle" className="font-game" fontSize="12" fill="#475569">
            12, 24, 36…
          </text>
          <text x="62" y="114" textAnchor="middle" className="font-game" fontSize="16" fill="#DC2626">
            ∞ 못 잡아!
          </text>

          {/* Right: Stone 최소공약수 */}
          <rect x="126" y="44" width="104" height="86" rx="8" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.4" />
          <text x="178" y="64" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            최소공약수?
          </text>
          <text x="178" y="88" textAnchor="middle" className="font-game" fontSize="12" fill="#475569">
            1, 2, 3, 6…
          </text>
          <text x="178" y="114" textAnchor="middle" className="font-game" fontSize="16" fill="#1D4ED8">
            무조건 1!!
          </text>

          <Stickman x={40} y={156} scale={0.78} pose="crying" armL={[-13, 12]} armR={[15, 4]} />

          <rect x="74" y="140" width="154" height="52" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="151" y="161" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            시험엔 최대공약수·최소공배수만!
          </text>
          <text x="151" y="180" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            말장난 OX 즉시 간파!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.2" fill="#9F1239">
            배수는 끝없고 · 공약수의 최소는 항상 1!
          </text>
        </svg>
      );
    }

    /* 14. [문장제 판별] 나누어주기(GCD) vs 다시 만나기(LCM) (연하늘 배경 + 좌우 대결!) */
    case 'divmul5_word_problem_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />

          {/* Left Green Card: GCD */}
          <rect x="8" y="14" width="106" height="122" rx="8" fill="#FFFFFF" stroke="#059669" strokeWidth="2.6" />
          <rect x="8" y="14" width="106" height="28" rx="6" fill="#059669" />
          <text x="61" y="33" textAnchor="middle" className="font-game" fontSize="10.6" fill="#FFFFFF">
            나누기 = 최대공약수
          </text>
          <text x="61" y="64" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            “남김없이 똑같이”
          </text>
          <text x="61" y="84" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            “가장 많은 친구”
          </text>
          <text x="61" y="116" textAnchor="middle" className="font-game" fontSize="16" fill="#059669">
            ↓ 작아짐!
          </text>

          {/* VS burst */}
          <circle cx="120" cy="74" r="13" fill="#FACC15" stroke={INK} strokeWidth="2" />
          <text x="120" y="79" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>VS</text>

          {/* Right Blue Card: LCM */}
          <rect x="126" y="14" width="106" height="122" rx="8" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.6" />
          <rect x="126" y="14" width="106" height="28" rx="6" fill="#1D4ED8" />
          <text x="179" y="33" textAnchor="middle" className="font-game" fontSize="10.6" fill="#FFFFFF">
            만나기 = 최소공배수
          </text>
          <text x="179" y="64" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            “동시에 출발해”
          </text>
          <text x="179" y="84" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            “처음으로 다시”
          </text>
          <text x="179" y="116" textAnchor="middle" className="font-game" fontSize="16" fill="#1D4ED8">
            ↑ 커짐!
          </text>

          <Stickman x={40} y={158} scale={0.76} pose="hero" armL={[-15, 10]} armR={[19, -6]} />
          <rect x="74" y="148" width="154" height="44" rx="7" fill={shadowInk} />
          <rect x="71" y="145" width="154" height="44" rx="7" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="148" y="164" textAnchor="middle" className="font-game" fontSize="11.2" fill="#059669">
            쪼개기(작아짐) → 최대공약수
          </text>
          <text x="148" y="182" textAnchor="middle" className="font-game" fontSize="11.2" fill="#1D4ED8">
            모으기(커짐) → 최소공배수
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="10.6" fill="#1E40AF">
            작아지면 최대공약수 · 커지면 최소공배수!
          </text>
        </svg>
      );
    }

    /* 15. 세 수의 최대공약수·최소공배수 (민트 배경 + 낙하산 5 개그!) */
    case 'divmul5_three_numbers': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />

          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="12.5" fill="#065F46">
            세 수(12, 18, 30) <tspan fill="#7C3AED">ㄴ자 규칙 차이!</tspan>
          </text>

          {/* Left white card: GCD (all 3 must divide) */}
          <rect x="8" y="34" width="124" height="106" rx="8" fill="#FFFFFF" stroke="#059669" strokeWidth="2.4" />
          <text x="70" y="51" textAnchor="middle" className="font-game" fontSize="9.8" fill="#059669">
            최대공약수: 셋 다 ÷
          </text>
          <text x="22" y="71" textAnchor="middle" className="font-game" fontSize="14.5" fill="#059669">2</text>
          <path d="M 32 57 L 32 76 L 122 76" fill="none" stroke={INK} strokeWidth="2.1" />
          <text x="77" y="71" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>12  18  30</text>

          <text x="22" y="95" textAnchor="middle" className="font-game" fontSize="14.5" fill="#059669">3</text>
          <path d="M 32 81 L 32 100 L 122 100" fill="none" stroke={INK} strokeWidth="2.1" />
          <text x="77" y="95" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>6   9  15</text>

          <text x="77" y="119" textAnchor="middle" className="font-game" fontSize="14" fill="#1D4ED8">2   3   5</text>
          <text x="70" y="135" textAnchor="middle" className="font-game" fontSize="9.6" fill="#059669">
            최대공약수 = 2×3 = 6
          </text>

          {/* Right white card: LCM (even 2 numbers divide, parachute 5 down!) */}
          <rect x="138" y="34" width="94" height="106" rx="8" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.4" />
          <text x="185" y="51" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">
            최소공배수: 둘만!
          </text>
          <text x="151" y="74" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">2</text>
          <path d="M 160 60 L 160 80 L 222 80" fill="none" stroke="#DC2626" strokeWidth="2.1" />
          <text x="191" y="74" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>4  6  5</text>

          {/* Parachute arrow dropping 5 straight down */}
          <path d="M 211 78 L 211 91" stroke="#DC2626" strokeWidth="2" strokeDasharray="2 1.5" />
          <text x="191" y="106" textAnchor="middle" className="font-game" fontSize="14.5" fill="#1D4ED8">
            2  3  <tspan fill="#DC2626">5</tspan>
          </text>
          <text x="185" y="128" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
            안 되면 그대로 ↓
          </text>

          <Stickman x={38} y={160} scale={0.72} pose="panic" armL={[-13, 10]} armR={[14, 4]} />
          <rect x="70" y="148" width="158" height="44" rx="7" fill={shadowInk} />
          <rect x="67" y="145" width="158" height="44" rx="7" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="146" y="164" textAnchor="middle" className="font-game" fontSize="10.4" fill="#059669">
            최대공약수 = 2×3 = 6
          </text>
          <text x="146" y="182" textAnchor="middle" className="font-game" fontSize="9.8" fill="#7C3AED">
            최소공배수 = 2×3×2×3×5 = 180
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="9.8" fill="#065F46">
            최대공약수는 셋 다 · 최소공배수는 둘만 돼도 계속!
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

          {/* 3 Clean Boss Cards */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-21" width="66" height="48" rx="4" fill={bossShadow} />
            <rect x="-34" y="-24" width="66" height="48" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-6" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="13" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
              자르기
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-21" width="66" height="48" rx="4" fill={bossShadow} />
            <rect x="-33" y="-24" width="66" height="48" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-6" textAnchor="middle" className="font-game" fontSize="10" fill="#2563EB">
              종이
            </text>
            <text x="0" y="13" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
              24 × 16
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-21" width="66" height="48" rx="4" fill={bossShadow} />
            <rect x="-33" y="-24" width="66" height="48" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-6" textAnchor="middle" className="font-game" fontSize="10" fill="#059669">
              2관문
            </text>
            <text x="0" y="13" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
              붙이기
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

          <text x="144" y="120" textAnchor="middle" className="font-game" fontSize="9.8" fill={bossTextColor}>
            “자르면 최대공약수 · 붙이면 최소공배수!”
          </text>

          {/* Crisp white podium for blank boxes */}
          <rect x="64" y="132" width="164" height="60" rx="4" fill={bossShadow} />
          <rect x="61" y="129" width="164" height="60" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <g transform="translate(91, 159)">
            <text x="0" y="-17" textAnchor="middle" className="font-game" fontSize="8.2" fill="#DC2626">자르기</text>
            <rect x="-18" y="-12" width="36" height="28" rx="3" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <text x="0" y="7" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">
              ?
            </text>
          </g>
          <g transform="translate(143, 159)">
            <text x="0" y="-17" textAnchor="middle" className="font-game" fontSize="8.2" fill="#059669">붙이기</text>
            <rect x="-18" y="-12" width="36" height="28" rx="3" fill="#ECFDF5" stroke="#059669" strokeWidth="2" strokeDasharray="3 2" />
            <text x="0" y="7" textAnchor="middle" className="font-game" fontSize="14" fill="#059669">
              ?
            </text>
          </g>
          <g transform="translate(195, 159)">
            <text x="0" y="-17" textAnchor="middle" className="font-game" fontSize="8.2" fill="#1D4ED8">두 수 곱</text>
            <rect x="-18" y="-12" width="36" height="28" rx="3" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="3 2" />
            <text x="0" y="7" textAnchor="middle" className="font-game" fontSize="14" fill="#1D4ED8">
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
            5-1 약수와 배수 17장 완전 정복!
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
