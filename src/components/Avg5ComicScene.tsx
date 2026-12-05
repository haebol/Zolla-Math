import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface Avg5ComicSceneProps {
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

export const Avg5ComicScene: React.FC<Avg5ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'avg5_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "평균뜻·고르게 (3장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "총합÷·평균×수 (5장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "0포함·가능성수 (2장)"
        },
        {
          color: "#EA580C",
          tag: "함정·도전",
          rank: "★★★ SR",
          desc: "인원착각·주사위 (5장)"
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
            순서: 고르게평균 → 총합역산 → 가능성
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

    case 'avg5_prereq_add_div': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            [선수학습] 다 모아서 똑같이 나누기!
          </text>

          <rect x="16" y="34" width="208" height="70" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <circle cx="42" cy="56" r="14" fill="#FDE68A" stroke={INK} strokeWidth="1.8" />
          <text x="42" y="61" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>3개</text>
          <text x="68" y="61" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>+</text>
          <circle cx="94" cy="56" r="14" fill="#BFDBFE" stroke={INK} strokeWidth="1.8" />
          <text x="94" y="61" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>5개</text>
          <text x="120" y="61" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>+</text>
          <circle cx="146" cy="56" r="14" fill="#A7F3D0" stroke={INK} strokeWidth="1.8" />
          <text x="146" y="61" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>7개</text>
          <text x="172" y="61" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>=</text>
          <rect x="184" y="42" width="32" height="28" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="2" />
          <text x="200" y="61" textAnchor="middle" className="font-game" fontSize="13" fill="#B45309">15</text>
          <text x="120" y="92" textAnchor="middle" className="font-game" fontSize="10" fill="#475569">
            1단계: 모두 한 바구니에 모으면 15개!
          </text>

          <rect x="16" y="116" width="208" height="92" rx="2" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="120" y="138" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            2단계: 3명에게 똑같이 ÷ 3 하면?
          </text>
          <rect x="34" y="148" width="48" height="32" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="58" y="169" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>5개</text>
          <rect x="96" y="148" width="48" height="32" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="120" y="169" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>5개</text>
          <rect x="158" y="148" width="48" height="32" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="182" y="169" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>5개</text>
          <text x="120" y="198" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            모두 똑같이 5개씩! → 이게 바로 평균 준비!
          </text>
        </svg>
      );
    }

    /* 02: 평균의 뜻 (블록 고르게 하기) */
    case 'avg5_mean_equalize': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            평균 = 높은 건 깎고, 낮은 건 채워 고르게!
          </text>

          {/* 왼쪽: 원래 블록 6, 4, 2, 4 */}
          <rect x="14" y="34" width="96" height="120" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="62" y="50" textAnchor="middle" className="font-game" fontSize="9.8" fill="#475569">원래 (6, 4, 2, 4)</text>
          {[6, 4, 2, 4].map((h, idx) => (
            <g key={idx}>
              {Array.from({ length: h }).map((_, b) => (
                <rect
                  key={b}
                  x={22 + idx * 21}
                  y={128 - b * 12}
                  width="16"
                  height="11"
                  fill={idx === 0 && b >= 4 ? '#EF4444' : '#60A5FA'}
                  stroke={INK}
                  strokeWidth="1.3"
                />
              ))}
            </g>
          ))}
          <path d="M 38 66 Q 58 48 72 96" fill="none" stroke="#EF4444" strokeWidth="2" strokeDasharray="3 2" />

          <text x="120" y="98" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>→</text>

          {/* 오른쪽: 고른 블록 4, 4, 4, 4 */}
          <rect x="130" y="34" width="96" height="120" rx="2" fill="#ECFDF5" stroke="#047857" strokeWidth="2.2" />
          <text x="178" y="50" textAnchor="middle" className="font-game" fontSize="9.8" fill="#047857">고르게! (평균 4)</text>
          {[4, 4, 4, 4].map((h, idx) => (
            <g key={idx}>
              {Array.from({ length: h }).map((_, b) => (
                <rect
                  key={b}
                  x={138 + idx * 21}
                  y={128 - b * 12}
                  width="16"
                  height="11"
                  fill={idx === 2 && b >= 2 ? '#FACC15' : '#34D399'}
                  stroke={INK}
                  strokeWidth="1.3"
                />
              ))}
            </g>
          ))}
          <line x1="134" y1="91" x2="222" y2="91" stroke="#DC2626" strokeWidth="2" strokeDasharray="3 2" />

          <rect x="16" y="166" width="208" height="46" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="186" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            6에서 2개를 떼어 2에 주면 모두 똑같이 4개!
          </text>
          <text x="120" y="203" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">
            평균 = 자료를 평평하게 고른 대표값!
          </text>
        </svg>
      );
    }

    /* 03: 핵심 평균 공식 */
    case 'avg5_mean_formula': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF3C7')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            ★핵심★ 평균 = (총합) ÷ (자료 수)!
          </text>

          <rect x="14" y="34" width="212" height="46" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="54" textAnchor="middle" className="font-game" fontSize="13" fill="#1D4ED8">
            평균 = (자료 값의 총합) ÷ (자료 수)
          </text>
          <text x="120" y="71" textAnchor="middle" className="font-game" fontSize="9.5" fill="#475569">
            무조건 다 더한 뒤 개수만큼 나누기!
          </text>

          <rect x="14" y="90" width="212" height="122" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="110" textAnchor="middle" className="font-game" fontSize="10.8" fill={INK}>
            예: 80점, 90점, 85점, 105점의 평균?
          </text>
          <rect x="26" y="120" width="188" height="26" rx="2" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.6" />
          <text x="120" y="137" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">
            ① 총합 = 80 + 90 + 85 + 105 = 360
          </text>
          <rect x="26" y="152" width="188" height="26" rx="2" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.6" />
          <text x="120" y="169" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">
            ② 자료 수 = 4개 → 360 ÷ 4 = 90점!
          </text>
          <text x="120" y="200" textAnchor="middle" className="font-game" fontSize="10" fill="#B45309">
            ★ 어떤 자료든 이 공식 1줄이면 100% 해결!
          </text>
        </svg>
      );
    }

    /* 04: 가평균 치트키 */
    case 'avg5_assumed_mean': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            치트키! 기준값(가평균)으로 3초 암산!
          </text>

          <rect x="14" y="34" width="212" height="72" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="52" textAnchor="middle" className="font-game" fontSize="10.8" fill={INK}>
            82, 85, 79, 86 → 기준 80 깔기!
          </text>
          {[
            { v: 82, d: '+2', c: '#047857' },
            { v: 85, d: '+5', c: '#047857' },
            { v: 79, d: '-1', c: '#DC2626' },
            { v: 86, d: '+6', c: '#047857' },
          ].map((item, i) => (
            <g key={i} transform={`translate(${38 + i * 48}, 74)`}>
              <rect x="-18" y="-12" width="36" height="18" rx="2" fill="#F1F5F9" stroke={INK} strokeWidth="1.4" />
              <text x="0" y="1" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>{item.v}</text>
              <text x="0" y="20" textAnchor="middle" className="font-game" fontSize="11" fill={item.c}>{item.d}</text>
            </g>
          ))}

          <rect x="14" y="116" width="212" height="96" rx="2" fill="#FFFFFF" stroke="#047857" strokeWidth="2.2" />
          <text x="120" y="138" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            ① 차이 합 = (+2) + (+5) + (−1) + (+6) = +12
          </text>
          <text x="120" y="159" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            ② 차이 평균 = 12 ÷ 4 = +3
          </text>
          <rect x="34" y="170" width="172" height="28" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="1.8" />
          <text x="120" y="189" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            진짜 평균 = 80 + 3 = 83!
          </text>
        </svg>
      );
    }

    /* 05: 0 포함 함정 */
    case 'avg5_zero_count_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#C2410C">
            주의! 자료 값에 ‘0’이 있으면 개수도 포함!
          </text>

          <rect x="16" y="34" width="208" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="51" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            4일 독서량: 4권, 0권, 5권, 3권 (총 12권)
          </text>
          <text x="120" y="65" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
            화요일에 0권 읽었다고 날짜에서 빼면 안 돼!
          </text>

          <rect x="14" y="82" width="100" height="128" rx="2" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="64" y="102" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">함정 (✕)</text>
          <text x="64" y="128" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>“0은 빼고 3개!”</text>
          <text x="64" y="152" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">12 ÷ 3 = 4권</text>
          <Stickman x={64} y={178} scale={0.55} pose="panic" />

          <rect x="126" y="82" width="100" height="128" rx="2" fill="#DCFCE7" stroke="#047857" strokeWidth="2.2" />
          <text x="176" y="102" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">정답 (○)</text>
          <text x="176" y="128" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>“0도 하루 자료!”</text>
          <text x="176" y="152" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">12 ÷ 4 = 3권</text>
          <Stickman x={176} y={178} scale={0.55} pose="hero" />
        </svg>
      );
    }

    /* 06: 평균의 평균 함정 */
    case 'avg5_mean_avg_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.2" fill="#C2410C">
            주의! 인원이 다를 때 평균끼리 평균 ✕!
          </text>

          <rect x="14" y="34" width="212" height="34" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="55" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            남 3명(평균 80점) + 여 2명(평균 90점) → 전체?
          </text>

          <rect x="14" y="76" width="96" height="134" rx="2" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="62" y="96" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">실수 (✕)</text>
          <text x="62" y="124" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>(80 + 90) ÷ 2</text>
          <text x="62" y="148" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">= 85점 (✕)</text>
          <text x="62" y="182" textAnchor="middle" className="font-game" fontSize="8.8" fill="#DC2626">인원 3명 ≠ 2명!</text>

          <rect x="118" y="76" width="108" height="134" rx="2" fill="#DCFCE7" stroke="#047857" strokeWidth="2.2" />
          <text x="172" y="96" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">정답 (○)</text>
          <text x="172" y="118" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>남 합: 80×3 = 240</text>
          <text x="172" y="136" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>여 합: 90×2 = 180</text>
          <text x="172" y="156" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">전체 합 = 420점</text>
          <rect x="128" y="168" width="88" height="28" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="1.6" />
          <text x="172" y="186" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            420 ÷ 5 = 84점!
          </text>
        </svg>
      );
    }

    /* 07: 전체 총합 구하기 */
    case 'avg5_find_total': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF3C7')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            ★핵심★ 전체 총합 = 평균 × 자료 수!
          </text>

          <rect x="14" y="34" width="212" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="56" textAnchor="middle" className="font-game" fontSize="14" fill="#B45309">
            총합 = 평균 × 자료 수
          </text>
          <text x="120" y="75" textAnchor="middle" className="font-game" fontSize="9.5" fill="#475569">
            모든 사람에게 평균만큼 똑같이 있다고 생각하자!
          </text>

          <rect x="14" y="96" width="212" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="116" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            5명 몸무게 평균이 42kg이면 전체 합은?
          </text>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(${38 + i * 41}, 148)`}>
              <rect x="-16" y="-14" width="32" height="24" rx="2" fill="#DBEAFE" stroke={INK} strokeWidth="1.5" />
              <text x="0" y="2" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">42kg</text>
            </g>
          ))}
          <rect x="34" y="172" width="172" height="28" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="1.8" />
          <text x="120" y="191" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            42 × 5 = 210 kg!
          </text>
        </svg>
      );
    }

    /* 08: 빠진 자료 구하기 */
    case 'avg5_find_missing_value': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            빈칸 점수 하나 역추리: 총합 − 나머지!
          </text>

          <rect x="14" y="34" width="212" height="58" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="52" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">
            4과목 평균 85점! (80, 92, 78, □)
          </text>
          {[80, 92, 78, '□'].map((v, i) => (
            <g key={i} transform={`translate(${42 + i * 52}, 72)`}>
              <rect x="-20" y="-11" width="40" height="22" rx="2" fill={v === '□' ? '#FEF08A' : '#EFF6FF'} stroke={INK} strokeWidth="1.6" />
              <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="11.5" fill={v === '□' ? '#DC2626' : INK}>{v}</text>
            </g>
          ))}

          <rect x="14" y="102" width="212" height="110" rx="2" fill="#FFFFFF" stroke="#047857" strokeWidth="2.2" />
          <text x="120" y="124" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            ① 4과목 전체 총합 = 85 × 4 = 340점
          </text>
          <text x="120" y="146" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            ② 세 과목 합 = 80 + 92 + 78 = 250점
          </text>
          <rect x="30" y="162" width="180" height="34" rx="2" fill="#DCFCE7" stroke="#047857" strokeWidth="1.8" />
          <text x="120" y="184" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            ③ □ = 340 − 250 = 90점!
          </text>
        </svg>
      );
    }

    /* 09: 새 점수 추가 평균 */
    case 'avg5_add_new_score': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.2" fill="#6D28D9">
            평균 점프! 5번째에 몇 점 받아야 할까?
          </text>

          <rect x="14" y="34" width="100" height="72" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="64" y="54" textAnchor="middle" className="font-game" fontSize="10" fill="#475569">4회까지 (현재)</text>
          <text x="64" y="74" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">평균 80점</text>
          <text x="64" y="94" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>합 = 80×4 = 320</text>

          <text x="120" y="76" textAnchor="middle" className="font-game" fontSize="14" fill="#6D28D9">→</text>

          <rect x="126" y="34" width="100" height="72" rx="2" fill="#EDE9FE" stroke="#6D28D9" strokeWidth="2.2" />
          <text x="176" y="54" textAnchor="middle" className="font-game" fontSize="10" fill="#6D28D9">5회까지 (목표)</text>
          <text x="176" y="74" textAnchor="middle" className="font-game" fontSize="10.5" fill="#6D28D9">평균 82점</text>
          <text x="176" y="94" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>합 = 82×5 = 410</text>

          <rect x="14" y="118" width="212" height="92" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="142" textAnchor="middle" className="font-game" fontSize="10.8" fill={INK}>
            필요한 5번째 점수 = (바뀐 총합) − (원래 총합)
          </text>
          <rect x="34" y="158" width="172" height="36" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="2" />
          <text x="120" y="181" textAnchor="middle" className="font-game" fontSize="12.5" fill="#6D28D9">
            410 − 320 = 90점 필요!
          </text>
        </svg>
      );
    }

    /* 10: 모둠 비교 */
    case 'avg5_compare_teams': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            인원수가 다르면 총합 말고 ‘평균’ 승부!
          </text>

          <rect x="14" y="36" width="100" height="114" rx="2" fill="#DCFCE7" stroke="#047857" strokeWidth="2.2" />
          <text x="64" y="56" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">가 모둠 (4명)</text>
          <text x="64" y="80" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>총합: 320회</text>
          <text x="64" y="102" textAnchor="middle" className="font-game" fontSize="9.8" fill="#475569">320 ÷ 4 =</text>
          <text x="64" y="126" textAnchor="middle" className="font-game" fontSize="13.5" fill="#047857">평균 80회 WIN!</text>

          <rect x="126" y="36" width="100" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="176" y="56" textAnchor="middle" className="font-game" fontSize="11.5" fill="#475569">나 모둠 (5명)</text>
          <text x="176" y="80" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>총합: 350회</text>
          <text x="176" y="102" textAnchor="middle" className="font-game" fontSize="9.8" fill="#475569">350 ÷ 5 =</text>
          <text x="176" y="126" textAnchor="middle" className="font-game" fontSize="12.5" fill="#DC2626">평균 70회</text>

          <rect x="16" y="162" width="208" height="48" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="182" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            나 모둠이 총합(350)은 더 크지만 인원이 많아!
          </text>
          <text x="120" y="200" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">
            1명당 평균은 80 &gt; 70 → 가 모둠 승!
          </text>
        </svg>
      );
    }

    /* 11: 가능성 말로 표현 */
    case 'avg5_prob_words': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            일이 일어날 가능성 5단계 표현!
          </text>

          {[
            { label: '불가능하다', ex: '해가 서쪽에서 뜬다', bg: '#FEE2E2', col: '#DC2626' },
            { label: '~아닐 것 같다', ex: '파랑1·빨강9 중 파랑', bg: '#FFEDD5', col: '#EA580C' },
            { label: '반반이다', ex: '동전 앞면이 나온다', bg: '#FEF9C3', col: '#B45309' },
            { label: '~일 것 같다', ex: '파랑9·빨강1 중 파랑', bg: '#DBEAFE', col: '#1D4ED8' },
            { label: '확실하다', ex: '해가 동쪽에서 뜬다', bg: '#DCFCE7', col: '#047857' },
          ].map((row, idx) => (
            <g key={idx} transform={`translate(14, ${34 + idx * 36})`}>
              <rect x="0" y="0" width="212" height="30" rx="2" fill={row.bg} stroke={INK} strokeWidth="1.8" />
              <text x="54" y="19" textAnchor="middle" className="font-game" fontSize="10.2" fill={row.col}>
                {row.label}
              </text>
              <line x1="106" y1="5" x2="106" y2="25" stroke={INK} strokeWidth="1.2" opacity="0.4" />
              <text x="159" y="19" textAnchor="middle" className="font-game" fontSize="9.4" fill={INK}>
                {row.ex}
              </text>
            </g>
          ))}
        </svg>
      );
    }

    /* 12: 가능성 수직선 */
    case 'avg5_prob_numberline': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            가능성을 수로: 0 · 1/2 · 1 수직선!
          </text>

          <rect x="14" y="38" width="212" height="102" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <line x1="36" y1="88" x2="204" y2="88" stroke={INK} strokeWidth="3" />
          {[
            { x: 36, val: '0', word: '불가능', col: '#DC2626' },
            { x: 120, val: '1/2 (0.5)', word: '반반', col: '#D97706' },
            { x: 204, val: '1', word: '확실', col: '#047857' },
          ].map((pt, i) => (
            <g key={i}>
              <line x1={pt.x} y1="78" x2={pt.x} y2="98" stroke={INK} strokeWidth="2.4" />
              <circle cx={pt.x} cy="88" r="5.5" fill={pt.col} stroke={INK} strokeWidth="1.6" />
              <text x={pt.x} y="66" textAnchor="middle" className="font-game" fontSize="12" fill={pt.col}>{pt.val}</text>
              <text x={pt.x} y="118" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>{pt.word}</text>
            </g>
          ))}

          <rect x="14" y="152" width="212" height="60" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="174" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            ~아닐 것 같다 → 0과 1/2 사이!
          </text>
          <text x="120" y="196" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            ~일 것 같다 → 1/2과 1 사이! (최대 1!)
          </text>
        </svg>
      );
    }

    /* 13: 회전판 & 주사위 가능성 비교 */
    case 'avg5_prob_spinner_dice': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            회전판·주사위 가능성 비교하기!
          </text>

          {/* 회전판 가: 4등분 중 1칸 파랑 */}
          <rect x="14" y="34" width="100" height="110" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="64" y="50" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>회전판 가</text>
          <g transform="translate(64, 90)">
            <circle cx="0" cy="0" r="28" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <path d="M 0 0 L 0 -28 A 28 28 0 0 1 28 0 Z" fill="#60A5FA" stroke={INK} strokeWidth="1.6" />
            <line x1="-28" y1="0" x2="28" y2="0" stroke={INK} strokeWidth="1.5" />
            <line x1="0" y1="-28" x2="0" y2="28" stroke={INK} strokeWidth="1.5" />
          </g>
          <text x="64" y="135" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">파랑 = 1/4</text>

          {/* 회전판 나: 4등분 중 3칸 파랑 */}
          <rect x="126" y="34" width="100" height="110" rx="2" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="176" y="50" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">회전판 나 (유리!)</text>
          <g transform="translate(176, 90)">
            <circle cx="0" cy="0" r="28" fill="#60A5FA" stroke={INK} strokeWidth="2" />
            <path d="M 0 0 L -28 0 A 28 28 0 0 1 0 -28 Z" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
            <line x1="-28" y1="0" x2="28" y2="0" stroke={INK} strokeWidth="1.5" />
            <line x1="0" y1="-28" x2="0" y2="28" stroke={INK} strokeWidth="1.5" />
          </g>
          <text x="176" y="135" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">파랑 = 3/4</text>

          <rect x="14" y="156" width="212" height="56" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="177" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            주사위에서 3의 배수(3, 6)가 나올 가능성?
          </text>
          <text x="120" y="198" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            6개 중 2개 = 2/6 = 1/3 (~아닐 것 같다!)
          </text>
        </svg>
      );
    }

    /* 14: 1/2 반반 착각 함정 */
    case 'avg5_prob_half_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.2" fill="#C2410C">
            주의! 색이 2종류라고 무조건 ‘반반(1/2)’ ✕!
          </text>

          {/* 주머니 구슬 빨1 파3 */}
          <rect x="16" y="34" width="208" height="54" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <circle cx="52" cy="61" r="13" fill="#EF4444" stroke={INK} strokeWidth="1.8" />
          <circle cx="102" cy="61" r="13" fill="#3B82F6" stroke={INK} strokeWidth="1.8" />
          <circle cx="144" cy="61" r="13" fill="#3B82F6" stroke={INK} strokeWidth="1.8" />
          <circle cx="186" cy="61" r="13" fill="#3B82F6" stroke={INK} strokeWidth="1.8" />

          <rect x="14" y="98" width="100" height="114" rx="2" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="64" y="118" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">착각 (✕)</text>
          <text x="64" y="142" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>“빨강·파랑 2가지니</text>
          <text x="64" y="158" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">반반(1/2)이겠지?”</text>
          <Stickman x={64} y={182} scale={0.5} pose="panic" />

          <rect x="126" y="98" width="100" height="114" rx="2" fill="#DCFCE7" stroke="#047857" strokeWidth="2.2" />
          <text x="176" y="118" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">진짜 (○)</text>
          <text x="176" y="142" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>빨강 1/4 vs 파랑 3/4!</text>
          <text x="176" y="162" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">개수가 같아야 반반!</text>
          <Stickman x={176} y={182} scale={0.5} pose="hero" />
        </svg>
      );
    }

    /* 15: 구슬 색칠 설계 퍼즐 */
    case 'avg5_prob_design_box': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#6D28D9">
            공 8개 주머니: 가능성에 맞게 빨강 칠하기!
          </text>

          {[
            { label: '빨강 = 0 (불가능)', red: 0, bg: '#FEE2E2', col: '#DC2626' },
            { label: '빨강 = 1/2 (반반)', red: 4, bg: '#FEF9C3', col: '#B45309' },
            { label: '빨강 = 1 (확실!)', red: 8, bg: '#DCFCE7', col: '#047857' },
          ].map((row, rIdx) => (
            <g key={rIdx} transform={`translate(14, ${36 + rIdx * 58})`}>
              <rect x="0" y="0" width="212" height="48" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
              <rect x="6" y="6" width="84" height="36" rx="2" fill={row.bg} stroke={INK} strokeWidth="1.4" />
              <text x="48" y="28" textAnchor="middle" className="font-game" fontSize="9.2" fill={row.col}>{row.label}</text>
              {Array.from({ length: 8 }).map((_, i) => (
                <circle
                  key={i}
                  cx={104 + i * 14}
                  cy="24"
                  r="5.5"
                  fill={i < row.red ? '#EF4444' : '#93C5FD'}
                  stroke={INK}
                  strokeWidth="1.2"
                />
              ))}
            </g>
          ))}
        </svg>
      );
    }

    /* 16: 보스전 */
    case 'avg5_boss': {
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
            최종 보스! 평균·가능성 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              4회 평균88
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              4회 총합?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              5회 평균90
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              5번째 점수?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              주사위 짝수
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              가능성 분수?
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
            “목표 총합 − 현재 총합 = 정답!”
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

    case 'avg5_praise': {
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
            5학년 2학기 6단원 완주!!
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
            멋진 도전자, 평균과 가능성 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            5-2 평균과 가능성 개념 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 데이터 탐정 챔피언 등극!!
          </text>
        </svg>
      );
    }
    default:
      return null;
  }
};
