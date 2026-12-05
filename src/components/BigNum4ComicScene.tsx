import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface BigNum4ComicSceneProps {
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

export const BigNum4ComicScene: React.FC<BigNum4ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00: 4-1 큰 수 도감 설명서 */
    case 'bignum4_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "만·억·조기초 (3장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "4칸끊어읽기 (3장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "10배·자릿값 (3장)"
        },
        {
          color: "#EA580C",
          tag: "함정·도전",
          rank: "★★★ SR",
          desc: "0함정·수추리 (6장)"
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
            순서: 만·억·조 → 4칸끊기 → 비교·완주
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

    case 'bignum4_prereq_4digit': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            [선수학습] 1000이 10개 모이면 10000(만)!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {/* Stack of 1000 bills */}
          <rect x="24" y="48" width="70" height="32" rx="2" fill={softBg('#DBEAFE')} stroke="#2563EB" strokeWidth="2" />
          <text x="59" y="68" textAnchor="middle" className="font-game" fontSize="14" fill="#1D4ED8">
            1000 × 10
          </text>

          <path d="M 102 64 L 126 64" stroke="#EA580C" strokeWidth="2.5" />
          <polygon points="123,60 130,64 123,68" fill="#EA580C" />

          <rect x="134" y="45" width="82" height="38" rx="2" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2.2" />
          <text x="175" y="69" textAnchor="middle" className="font-game" fontSize="17" fill="#DC2626">
            10000!
          </text>

          <text x="120" y="106" textAnchor="middle" className="font-game" fontSize="11" fill="#475569">
            9999 + 1 = 9990 + 10 = 9900 + 100
          </text>
          <text x="120" y="123" textAnchor="middle" className="font-game" fontSize="12" fill="#059669">
            모두 똑같은 10000 (만)!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="happy" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            “천 원짜리 10장이 만 원 1장!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            다섯 자리 수 세계로 출발!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            9999 다음 숫자는 5자리 수 10000(만 또는 일만)!
          </text>
        </svg>
      );
    }

    /* 02: 만·십만·백만·천만 */
    case 'bignum4_man_meaning': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#B45309">
            ‘만’ 집안 4총사: 만 · 십만 · 백만 · 천만!
          </text>

          <rect x="14" y="34" width="212" height="102" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <g transform="translate(22, 46)" className="font-game" fontSize="11.5">
            <text x="0" y="12" fill="#EA580C">10000</text>
            <text x="72" y="12" fill={INK}>= 1만 (만)</text>

            <text x="0" y="33" fill="#EA580C">100000</text>
            <text x="72" y="33" fill={INK}>= 10만 (십만)</text>

            <text x="0" y="54" fill="#1D4ED8">1000000</text>
            <text x="72" y="54" fill={INK}>= 100만 (백만)</text>

            <text x="0" y="75" fill="#7C3AED">10000000</text>
            <text x="72" y="75" fill={INK}>= 1000만 (천만)</text>
          </g>

          <Stickman x={44} y={145} scale={0.85} pose="sunglasses" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#B45309">
            “만 뒤에 0이 4개 붙어 있어!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            일·십·백·천 똑같은 순서로 4식구!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            한 자리 왼쪽으로 갈 때마다 10배씩 커져!
          </text>
        </svg>
      );
    }

    /* 03: 다섯 자리 수 읽고 쓰기 */
    case 'bignum4_five_digits': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            다섯 자리 수: 만 자리 + 네 자리 합체!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          {/* 5 boxes: 5 | 3 2 4 0 */}
          <g transform="translate(28, 46)">
            <rect x="0" y="0" width="34" height="44" fill={softBg('#FEF08A')} stroke="#EA580C" strokeWidth="2.2" />
            <text x="17" y="26" textAnchor="middle" className="font-game" fontSize="20" fill="#EA580C">5</text>
            <text x="17" y="39" textAnchor="middle" className="font-game" fontSize="9.5" fill="#C2410C">만</text>

            {[
              { n: '3', label: '천', x: 40 },
              { n: '2', label: '백', x: 76 },
              { n: '4', label: '십', x: 112 },
              { n: '0', label: '일', x: 148 },
            ].map((item) => (
              <g key={item.label} transform={`translate(${item.x}, 0)`}>
                <rect x="0" y="0" width="34" height="44" fill={softBg('#EFF6FF')} stroke="#2563EB" strokeWidth="1.8" />
                <text x="17" y="26" textAnchor="middle" className="font-game" fontSize="20" fill={INK}>
                  {item.n}
                </text>
                <text x="17" y="39" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">
                  {item.label}
                </text>
              </g>
            ))}
          </g>

          <text x="120" y="118" textAnchor="middle" className="font-game" fontSize="12.5" fill="#059669">
            읽기: 오만 삼천이백사십!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="happy" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            “5만 + 3000 + 200 + 40 = 53240!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            0인 일의 자리는 읽지 않아!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            만 자리 읽고 ‘만’, 이어서 뒤 네 자리 읽기!
          </text>
        </svg>
      );
    }

    /* 04: [필살 비법] 뒤에서 4자리씩 끊어 읽기 */
    case 'bignum4_four_slice_cheat': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            [필살] 뒤에서 4자리씩 / 긋고 읽기!!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          {/* 3254 / 1980 */}
          <rect x="24" y="48" width="84" height="44" rx="2" fill={softBg('#FEF08A')} stroke="#EA580C" strokeWidth="2" />
          <text x="66" y="75" textAnchor="middle" className="font-game" fontSize="22" fill="#EA580C">
            3254
          </text>
          <text x="66" y="106" textAnchor="middle" className="font-game" fontSize="11" fill="#EA580C">
            앞 방 = 만!
          </text>

          <line x1="118" y1="42" x2="112" y2="98" stroke="#DC2626" strokeWidth="3.5" />

          <rect x="124" y="48" width="84" height="44" rx="2" fill={softBg('#DBEAFE')} stroke="#2563EB" strokeWidth="2" />
          <text x="166" y="75" textAnchor="middle" className="font-game" fontSize="22" fill="#1D4ED8">
            1980
          </text>
          <text x="166" y="106" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            뒷 방 = 일! (4칸)
          </text>

          <text x="120" y="126" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            삼천이백오십사만 천구백팔십!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="hero" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            “무조건 오른쪽 끝에서 4칸씩!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            3칸 쉼표(,)에 헷갈리지 말자!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            우리나라 큰 수는 4자리 단위로 이름이 바뀐다!
          </text>
        </svg>
      );
    }

    /* 05: [오답 1위] 0이 들어간 큰 수 함정 */
    case 'bignum4_zero_read_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            [함정] 읽을 땐 0 패스! 쓸 땐 0 채우기!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="58" textAnchor="middle" className="font-game" fontSize="22" fill={INK}>
            4 / <tspan fill="#94A3B8">0</tspan>5<tspan fill="#94A3B8">00</tspan>
          </text>

          <rect x="22" y="70" width="94" height="54" rx="2" fill={softBg('#FEE2E2')} stroke="#EF4444" strokeWidth="2" />
          <text x="69" y="88" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            영 읽으면 땡 ❌
          </text>
          <text x="69" y="106" textAnchor="middle" className="font-game" fontSize="10" fill="#B91C1C">
            사만 영천오백영?
          </text>
          <line x1="28" y1="92" x2="110" y2="112" stroke="#EF4444" strokeWidth="2.5" />

          <rect x="124" y="70" width="94" height="54" rx="2" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="2" />
          <text x="171" y="88" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            0 건너뛰기 ⭕
          </text>
          <text x="171" y="108" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            사만 오백!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="panic" armL={[-13, 10]} armR={[14, 10]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            “거꾸로 ‘사만 오백’ 쓸 때”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            “4500(❌) 말고 40500(⭕) 0 채워!”
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            0은 소리만 안 날 뿐, 자리 칸을 지키는 문지기!
          </text>
        </svg>
      );
    }

    /* 06: 억(億) */
    case 'bignum4_eok_unit': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#B45309">
            천만이 10개 모이면 1억! (0이 8개!)
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="56" textAnchor="middle" className="font-game" fontSize="11.5" fill="#EA580C">
            1000만 × 10 = 1억!
          </text>

          {/* 3 blocks: [1] [0000] [0000] */}
          <g transform="translate(20, 68)">
            <rect x="0" y="0" width="38" height="36" fill={softBg('#FEF08A')} stroke="#EA580C" strokeWidth="2" />
            <text x="19" y="23" textAnchor="middle" className="font-game" fontSize="17" fill="#DC2626">
              1
            </text>
            <text x="19" y="52" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
              억 방
            </text>

            <rect x="44" y="0" width="74" height="36" fill={softBg('#FFEDD5')} stroke="#EA580C" strokeWidth="1.8" />
            <text x="81" y="23" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
              0000
            </text>
            <text x="81" y="52" textAnchor="middle" className="font-game" fontSize="10.5" fill="#EA580C">
              만 방 (4칸)
            </text>

            <rect x="124" y="0" width="74" height="36" fill={softBg('#DBEAFE')} stroke="#2563EB" strokeWidth="1.8" />
            <text x="161" y="23" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
              0000
            </text>
            <text x="161" y="52" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
              일 방 (4칸)
            </text>
          </g>

          <Stickman x={44} y={145} scale={0.85} pose="sunglasses" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            “억 뒤엔 4칸+4칸 = 0이 8개!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#B45309">
            억·십억·백억·천억도 4식구!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            1억 = 10000이 10000개 모인 어마어마한 수!
          </text>
        </svg>
      );
    }

    /* 07: 조(兆) */
    case 'bignum4_jo_unit': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#B45309">
            천억이 10개 모이면 1조! (0이 12개!)
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="56" textAnchor="middle" className="font-game" fontSize="11.5" fill="#7C3AED">
            4개의 방을 순서대로 외워! 조 / 억 / 만 / 일
          </text>

          <g transform="translate(18, 68)">
            <rect x="0" y="0" width="38" height="36" fill={softBg('#EDE9FE')} stroke="#7C3AED" strokeWidth="2" />
            <text x="19" y="23" textAnchor="middle" className="font-game" fontSize="16" fill="#6D28D9">1</text>
            <text x="19" y="52" textAnchor="middle" className="font-game" fontSize="10" fill="#6D28D9">조</text>

            <rect x="42" y="0" width="52" height="36" fill={softBg('#FEF3C7')} stroke="#D97706" strokeWidth="1.8" />
            <text x="68" y="23" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>0000</text>
            <text x="68" y="52" textAnchor="middle" className="font-game" fontSize="10" fill="#B45309">억(4)</text>

            <rect x="98" y="0" width="52" height="36" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="1.8" />
            <text x="124" y="23" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>0000</text>
            <text x="124" y="52" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">만(4)</text>

            <rect x="154" y="0" width="52" height="36" fill={softBg('#DBEAFE')} stroke="#2563EB" strokeWidth="1.8" />
            <text x="180" y="23" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>0000</text>
            <text x="180" y="52" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">일(4)</text>
          </g>

          <Stickman x={44} y={145} scale={0.85} pose="happy" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#6D28D9">
            “1조 = 1000000000000 (0이 12개!)”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            [조]/[억]/[만]/[일] 4칸씩 끊으면 껌!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            조 다음엔 0이 4+4+4 = 12개 붙는다!
          </text>
        </svg>
      );
    }

    /* 08: [함정] 빈 방 0000 채우기 */
    case 'bignum4_unit_zero_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            [함정] “3억 5만” 쓸 때 만 방도 4칸 채워!!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {/* Wrong */}
          <text x="120" y="56" textAnchor="middle" className="font-game" fontSize="13" fill="#DC2626">
            3억 5만 → 350000 ❌ (35만 됨!)
          </text>
          <line x1="60" y1="45" x2="184" y2="59" stroke="#EF4444" strokeWidth="2.4" />

          {/* Correct 4-slot boxes */}
          <g transform="translate(22, 68)">
            <rect x="0" y="0" width="38" height="34" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="2" />
            <text x="19" y="22" textAnchor="middle" className="font-game" fontSize="16" fill="#047857">3</text>
            <text x="19" y="48" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">억</text>

            <rect x="44" y="0" width="72" height="34" fill={softBg('#FEF9C3')} stroke="#D97706" strokeWidth="2" />
            <text x="80" y="22" textAnchor="middle" className="font-game" fontSize="16" fill="#EA580C">0005</text>
            <text x="80" y="48" textAnchor="middle" className="font-game" fontSize="9.5" fill="#B45309">만 방 4칸!</text>

            <rect x="122" y="0" width="72" height="34" fill={softBg('#DBEAFE')} stroke="#2563EB" strokeWidth="2" />
            <text x="158" y="22" textAnchor="middle" className="font-game" fontSize="16" fill="#1D4ED8">0000</text>
            <text x="158" y="48" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">일 방 4칸!</text>
          </g>

          <Stickman x={44} y={145} scale={0.85} pose="panic" armL={[-13, 10]} armR={[14, 10]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            “3 / 0005 / 0000 → 300050000!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            4칸 방부터 그려서 채우면 실수 제로!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            글로 된 큰 수는 [억] [만 4칸] [일 4칸] 틀에 맞춰 쓰자!
          </text>
        </svg>
      );
    }

    /* 09: 자릿값 분해 */
    case 'bignum4_digit_value': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            자릿값 분해: 숫자 뒤를 0으로 채워라!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="58" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
            <tspan fill="#DC2626">4</tspan> / <tspan fill="#EA580C">7</tspan><tspan fill="#2563EB">2</tspan>00 / <tspan fill="#059669">5</tspan>000
          </text>

          <g transform="translate(26, 70)" className="font-game" fontSize="11">
            <text x="0" y="12" fill="#DC2626">4 → 400000000 (4억)</text>
            <text x="0" y="29" fill="#EA580C">7 → 70000000 (7천만)</text>
            <text x="0" y="46" fill="#2563EB">2 → 2000000 (2백만)</text>
            <text x="136" y="46" fill="#059669">5 → 5000</text>
          </g>

          <Stickman x={44} y={145} scale={0.85} pose="sunglasses" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            “전부 더하면 원래 수 4억 7200만 5000!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            자리에 따라 몸값이 완전히 달라져!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            숫자 뒤에 몇 칸이 남았는지 세어 0을 붙이면 자릿값!
          </text>
        </svg>
      );
    }

    /* 10: [단골 함정] 같은 숫자 5의 배수 비교 */
    case 'bignum4_same_digit_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            [함정] 500500에서 두 5는 몇 배 차이?!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="64" textAnchor="middle" className="font-game" fontSize="24" fill={INK}>
            <tspan fill="#DC2626">5</tspan> 0 0 <tspan fill="#2563EB">5</tspan> 0 0
          </text>

          {/* Arc showing 3 jumps */}
          <path d="M 134 72 Q 112 90 92 72" fill="none" stroke="#EA580C" strokeWidth="2.4" />
          <path d="M 98 73 L 91 71 L 95 79" fill="none" stroke="#EA580C" strokeWidth="2.2" />
          <text x="112" y="96" textAnchor="middle" className="font-game" fontSize="11" fill="#EA580C">
            왼쪽으로 3칸 점프!
          </text>
          <text x="120" y="118" textAnchor="middle" className="font-game" fontSize="13.5" fill="#059669">
            10 × 10 × 10 = 1000배!!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="crying" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            “500000 ÷ 500 = 1000배! (3배❌)”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            칸 수(3칸)만큼 0이 3개 → 1000배!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            1칸 = 10배, 2칸 = 100배, 3칸 = 1000배, 4칸 = 10000배!
          </text>
        </svg>
      );
    }

    /* 11: 큰 수 뛰어 세기 */
    case 'bignum4_skip_counting': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            뛰어 세기: 변하는 자리 숫자만 포착!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <g transform="translate(20, 48)" className="font-game" fontSize="14" textAnchor="middle">
            <rect x="0" y="0" width="44" height="34" fill={softBg('#EFF6FF')} stroke={INK} strokeWidth="1.6" />
            <text x="22" y="22" fill={INK}>2<tspan fill="#DC2626">3</tspan>0만</text>

            <rect x="52" y="0" width="44" height="34" fill={softBg('#EFF6FF')} stroke={INK} strokeWidth="1.6" />
            <text x="74" y="22" fill={INK}>2<tspan fill="#DC2626">4</tspan>0만</text>

            <rect x="104" y="0" width="44" height="34" fill={softBg('#EFF6FF')} stroke={INK} strokeWidth="1.6" />
            <text x="126" y="22" fill={INK}>2<tspan fill="#DC2626">5</tspan>0만</text>

            <rect x="156" y="0" width="44" height="34" fill={softBg('#FEF08A')} stroke="#DC2626" strokeWidth="2" />
            <text x="178" y="22" fill="#DC2626">260만</text>
          </g>

          <text x="120" y="108" textAnchor="middle" className="font-game" fontSize="11.5" fill="#2563EB">
            십만의 자리만 +1씩 → +10만씩 뛰어 세기!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="happy" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            “안 변하는 자리는 가만히 두고”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            “달라진 자리만 쏙 찾으면 1초 컷!”
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            바뀌는 자리가 천만이면 천만씩, 억이면 억씩 점프!
          </text>
        </svg>
      );
    }

    /* 12: [스페셜] 9999만 -> 1억 진급 */
    case 'bignum4_jump_unit_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#6D28D9">
            [스페셜] 9990만 다음 10만 더하면?!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          <text x="48" y="72" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            9980만
          </text>
          <text x="84" y="72" className="font-game" fontSize="12" fill="#64748B">→</text>
          <text x="122" y="72" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            9990만
          </text>
          <text x="158" y="72" className="font-game" fontSize="12" fill="#DC2626">→</text>

          <rect x="172" y="48" width="46" height="34" rx="2" fill={softBg('#FEF08A')} stroke="#DC2626" strokeWidth="2" />
          <text x="195" y="70" textAnchor="middle" className="font-game" fontSize="15" fill="#DC2626">
            1억!
          </text>

          <text x="120" y="106" textAnchor="middle" className="font-game" fontSize="11" fill="#6D28D9">
            10000만(❌) → 만 방 꽉 차서 1억 진급!
          </text>
          <text x="120" y="123" textAnchor="middle" className="font-game" fontSize="11" fill="#059669">
            그 다음엔 1억 10만 → 1억 20만…!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="headband" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#6D28D9">
            “9999 다음 10000 되는 것과 똑같아!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            9999억 + 1억 = 1조 진급!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            10000만이 되면 ‘1억’, 10000억이 되면 ‘1조’!
          </text>
        </svg>
      );
    }

    /* 13: 큰 수 크기 비교 */
    case 'bignum4_compare_size': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            큰 수 비교: ① 자릿수 길이 → ② 맨 앞자리!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <g transform="translate(22, 46)" className="font-game">
            <text x="0" y="14" fontSize="10.5" fill="#059669">① 자릿수 다르면 긴 쪽이 승!</text>
            <text x="98" y="34" textAnchor="middle" fontSize="12.5" fill={INK}>
              <tspan fill="#DC2626">100000000</tspan>(9자리) &gt; 99999999(8자리)
            </text>

            <line x1="0" y1="45" x2="196" y2="45" stroke="#E2E8F0" strokeWidth="1.5" />

            <text x="0" y="61" fontSize="10.5" fill="#1D4ED8">② 길이 같으면 맨 왼쪽부터 비교!</text>
            <text x="98" y="80" textAnchor="middle" fontSize="13" fill={INK}>
              6<tspan fill="#DC2626">5</tspan>40만  &gt;  6<tspan fill="#2563EB">3</tspan>99만
            </text>
          </g>

          <Stickman x={44} y={145} scale={0.85} pose="sunglasses" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            “9자리는 9999만보다 무조건 크다!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            길이 먼저 세고, 같을 때만 앞자리 대결!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            9로 꽉 차도 자릿수 하나 많은 100…에게 진다!
          </text>
        </svg>
      );
    }

    /* 14: 10배 · 100배 & 10분의 1 */
    case 'bignum4_ten_times_shift': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#6D28D9">
            [도전] 10배(0 붙이기) &amp; 1/10(0 떼기)!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          {/* Center number 5000만 */}
          <rect x="76" y="42" width="88" height="26" rx="2" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2" />
          <text x="120" y="60" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            5000만
          </text>

          {/* Left ÷10 */}
          <path d="M 74 55 L 48 80" stroke="#2563EB" strokeWidth="2.2" />
          <rect x="18" y="84" width="66" height="40" rx="2" fill={softBg('#DBEAFE')} stroke="#2563EB" strokeWidth="1.8" />
          <text x="51" y="100" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            10분의 1 (0 떼기)
          </text>
          <text x="51" y="117" textAnchor="middle" className="font-game" fontSize="13" fill="#1D4ED8">
            500만
          </text>

          {/* Right ×10 / ×100 */}
          <path d="M 166 55 L 188 80" stroke="#DC2626" strokeWidth="2.2" />
          <rect x="142" y="84" width="78" height="40" rx="2" fill={softBg('#FEE2E2')} stroke="#DC2626" strokeWidth="1.8" />
          <text x="181" y="100" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            10배 (0 추가!)
          </text>
          <text x="181" y="117" textAnchor="middle" className="font-game" fontSize="13.5" fill="#DC2626">
            5억!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="happy" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#6D28D9">
            “5000만 × 10 = 50000만 = 5억!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            100배면 50억! 4칸씩 다시 끊어 읽기!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            10배는 0 하나 추가! 100배는 0 두 개 추가!
          </text>
        </svg>
      );
    }

    /* 15: 숫자 카드 최대/최소 */
    case 'bignum4_card_max_min': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#6D28D9">
            [도전] 카드 [0, 2, 4, 7, 9] 최대·최소 만들기!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          {/* Cards row */}
          {[0, 2, 4, 7, 9].map((num, idx) => (
            <g key={num} transform={`translate(${42 + idx * 34}, 42)`}>
              <rect x="0" y="0" width="24" height="26" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="1.8" />
              <text x="12" y="18" textAnchor="middle" className="font-game" fontSize="14" fill={num === 0 ? '#DC2626' : INK}>
                {num}
              </text>
            </g>
          ))}

          <text x="120" y="88" textAnchor="middle" className="font-game" fontSize="12" fill="#059669">
            가장 큰 수: 큰 것부터 → 9 7 4 2 0
          </text>
          <text x="120" y="108" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            가장 작은 수: <tspan fill="#2563EB">2</tspan> <tspan fill="#DC2626">0</tspan> 4 7 9 (0 맨 앞 ❌!)
          </text>
          <text x="120" y="124" textAnchor="middle" className="font-game" fontSize="10" fill="#64748B">
            (02479는 네 자리 수라 탈락!)
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="panic" armL={[-13, 10]} armR={[14, 10]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#6D28D9">
            “가장 작은 수: 0은 두 번째 자리!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#2563EB">
            0 다음 작은 2가 맨 앞 수문장!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            가장 작은 수 만들 땐 0을 둘째 자리에 쏙 끼우자!
          </text>
        </svg>
      );
    }

    /* 16: [최종 보스] 8자리 암호 숫자 추리 */
    case 'bignum4_boss': {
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
            최종 보스! 8자리 암호 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              4천만~5천만
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              천만자리?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              만=6 십=9
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              만방/일방?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              8자리 암호
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              완성 수는?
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
            “뒤에서 4칸씩 [만]/[일] 끊기!”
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

    case 'bignum4_praise':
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
            4학년 1학기 1단원 완주!!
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
            멋진 도전자, 큰 수 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            4-1 큰 수 개념 포카 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 억·조 큰 수 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
