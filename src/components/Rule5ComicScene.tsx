import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface Rule5ComicSceneProps {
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

type StickPose = 'sunglasses' | 'happy' | 'headband' | 'hero' | 'panic' | 'crying' | 'shock' | 'think';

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
  const shoeColor = isHero ? '#FACC15' : '#EF4444';
  const isShock = pose === 'shock';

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
      {isShock && (
        <path d="M -9 -14 L -5 -21 L 0 -15 L 5 -21 L 9 -14" fill="none" stroke="#F59E0B" strokeWidth="2" />
      )}
      <circle cx="0" cy="0" r={headR} fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
      {!isShock && <LoopHair x={0} y={-headR} />}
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
      ) : pose === 'panic' || pose === 'crying' || isShock ? (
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
      ) : pose === 'think' ? (
        <g>
          <line x1="-7.5" y1="-5" x2="-2.5" y2="-6.5" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="2.5" y1="-4.5" x2="7.5" y2="-3.5" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="-4.5" cy="-1.5" r="1.7" fill={INK} />
          <circle cx="4.5" cy="-1.5" r="1.7" fill={INK} />
          <path d="M -3 5 Q 1 4 4 6" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <circle cx="-4.6" cy="-1.8" r="1.9" fill={INK} />
          <circle cx="4.6" cy="-1.8" r="1.9" fill={INK} />
          <path d="M -4 4.8 Q 0 8.2 4 4.8" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
      <line x1="0" y1={headR} x2="0" y2="36" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
      {isShock && (
        <>
          <line x1="-6" y1="20" x2="6" y2="20" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          <line x1="-5" y1="26" x2="5" y2="26" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          <line x1="-4" y1="32" x2="4" y2="32" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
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

const AngerMark: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <path
    d={`M ${x} ${y} L ${x + 5} ${y} L ${x + 5} ${y - 5} M ${x - 2} ${y + 5} L ${x + 3} ${y + 5} L ${x + 3} ${y + 10}`}
    fill="none"
    stroke="#EF4444"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
);

export const Rule5ComicScene: React.FC<Rule5ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const isBw = inkMode === 'bw_worksheet';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'rule5_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "기초·선수학습 (3장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "+−×÷ 식세우기 (5장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "두양관계·100번째 (3장)"
        },
        {
          color: "#EA580C",
          tag: "함정",
          rank: "★★★ SR",
          desc: "역연산·순서함정 (4장)"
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
            순서: 표세로읽기 → □△식 → 역산·완주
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

    case 'rule5_prereq_pattern': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="204" x2="240" y2="204" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            4학년 ‘한 줄’ ➔ 5학년 ‘두 줄 짝꿍’!
          </text>

          {/* 4th grade one-row strip */}
          <rect x="14" y="34" width="212" height="44" rx="2" fill={INK} />
          <rect x="12" y="32" width="212" height="44" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="20" y="48" className="font-game" fontSize="9.5" fill="#64748B">4학년 한 줄:</text>
          {[2, 4, 6, 8].map((num, idx) => (
            <g key={num} transform={`translate(${94 + idx * 32}, 52)`}>
              <rect x="-11" y="-11" width="22" height="22" rx="3" fill={softBg('#E0F2FE')} stroke={INK} strokeWidth="1.6" />
              <text x="0" y="4.5" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>{num}</text>
              {idx < 3 && (
                <text x="16" y="-8" textAnchor="middle" className="font-game" fontSize="8.5" fill="#EA580C">+2</text>
              )}
            </g>
          ))}

          {/* Jump arrow */}
          <path d="M 75 82 Q 120 96 165 88" fill="none" stroke="#EF4444" strokeWidth="2.4" strokeDasharray="4 2" />
          <polygon points="163,83 171,88 163,93" fill="#EF4444" />

          {/* Jumping J-man */}
          <Stickman x={48} y={136} scale={0.88} pose="happy" armL={[-16, -6]} armR={[16, -8]} />
          <text x="48" y="200" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">점프!</text>

          {/* 5th grade two-row table */}
          <rect x="92" y="102" width="138" height="72" rx="2" fill={INK} />
          <rect x="90" y="100" width="138" height="72" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2.2" />
          <text x="159" y="116" textAnchor="middle" className="font-game" fontSize="10" fill="#B45309">
            5학년 두 줄 (□ ↔ △)
          </text>
          <line x1="90" y1="122" x2="228" y2="122" stroke={INK} strokeWidth="1.5" />
          <line x1="90" y1="147" x2="228" y2="147" stroke={INK} strokeWidth="1.5" />
          {['□', '1', '2', '3'].map((val, idx) => (
            <g key={val}>
              <text x={108 + idx * 33} y="139" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">{val}</text>
              {idx > 0 && (
                <line x1={91 + idx * 33} y1="122" x2={91 + idx * 33} y2="172" stroke={INK} strokeWidth="1.2" />
              )}
            </g>
          ))}
          {['△', '4', '8', '12'].map((val, idx) => (
            <text key={val} x={108 + idx * 33} y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">{val}</text>
          ))}
          <text x="159" y="192" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            위아래 짝끼리 연결!
          </text>
        </svg>
      );
    }

    /* 02: 두 양 사이의 대응 관계 */
    case 'rule5_two_quantities': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#B45309">
            사각형 수(□) ↔ 변의 수(△) 대응!
          </text>

          {/* 3 blocks steps */}
          {[
            { cnt: 1, sides: 4, bx: 18, bw: 56 },
            { cnt: 2, sides: 8, bx: 84, bw: 66 },
            { cnt: 3, sides: 12, bx: 160, bw: 68 },
          ].map((item) => (
            <g key={item.cnt}>
              <rect x={item.bx + 2} y="34" width={item.bw} height="86" rx="2" fill={INK} />
              <rect x={item.bx} y="32" width={item.bw} height="86" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
              <text x={item.bx + item.bw / 2} y="47" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
                □={item.cnt}개
              </text>
              <g transform={`translate(${item.bx + item.bw / 2}, 68)`}>
                {Array.from({ length: item.cnt }, (_, i) => {
                  const ox = (i - (item.cnt - 1) / 2) * 18;
                  return (
                    <rect
                      key={i}
                      x={ox - 7}
                      y="-7"
                      width="14"
                      height="14"
                      fill="#93C5FD"
                      stroke="#DC2626"
                      strokeWidth="2"
                    />
                  );
                })}
              </g>
              <path d={`M ${item.bx + item.bw / 2} 84 L ${item.bx + item.bw / 2} 95`} stroke="#059669" strokeWidth="2" />
              <text x={item.bx + item.bw / 2} y="110" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
                △={item.sides}변
              </text>
            </g>
          ))}

          {/* J-man pointing to formula */}
          <Stickman x={48} y={154} scale={0.85} pose="hero" armL={[-15, 16]} armR={[20, 4]} />

          <rect x="88" y="138" width="138" height="64" rx="2" fill={INK} />
          <rect x="86" y="136" width="138" height="64" rx="2" fill={softBg('#ECFDF5')} stroke={INK} strokeWidth="2.2" />
          <text x="155" y="156" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            함께 변하는 대응 관계!
          </text>
          <text x="155" y="182" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            □ × 4 = △
          </text>
        </svg>
      );
    }

    /* 03: 더하기·빼기 대응 (나이 차이) */
    case 'rule5_add_relation': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="196" x2="240" y2="196" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            세월이 흘러도 차이는 딱 +3살!
          </text>

          {/* Little J-man (10살) */}
          <Stickman x={46} y={138} scale={0.78} pose="happy" armL={[-12, 16]} armR={[14, 12]} />
          <rect x="20" y="84" width="52" height="26" rx="3" fill="#DBEAFE" stroke={INK} strokeWidth="1.8" />
          <text x="46" y="101" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            나 □=10
          </text>

          {/* +3 bridge */}
          <path d="M 74 96 L 106 96" stroke="#EF4444" strokeWidth="2.4" />
          <polygon points="103,91 111,96 103,101" fill="#EF4444" />
          <rect x="76" y="72" width="32" height="18" rx="3" fill="#FEF08A" stroke={INK} strokeWidth="1.6" />
          <text x="92" y="85" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">+3살</text>

          {/* Older brother J-man (13살) */}
          <Stickman x={136} y={124} scale={0.95} pose="sunglasses" armL={[-14, 16]} armR={[14, 14]} />
          <rect x="112" y="70" width="56" height="26" rx="3" fill="#FEE2E2" stroke={INK} strokeWidth="1.8" />
          <text x="140" y="87" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            형 △=13
          </text>

          {/* Future table on right */}
          <rect x="174" y="42" width="56" height="114" rx="2" fill={INK} />
          <rect x="172" y="40" width="56" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="200" y="56" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">시간 흘러도</text>
          <line x1="172" y1="62" x2="228" y2="62" stroke={INK} strokeWidth="1.4" />
          <text x="200" y="79" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>10 → 13</text>
          <text x="200" y="100" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>15 → 18</text>
          <text x="200" y="121" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>20 → 23</text>
          <text x="200" y="143" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">차는 항상 3!</text>

          {/* Bottom formula bar */}
          <rect x="20" y="201" width="200" height="24" rx="3" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="1.8" />
          <text x="120" y="217" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            □ + 3 = △   (거꾸로 △ - 3 = □)
          </text>
        </svg>
      );
    }

    /* 04: [함정] 1→4 보고 +3? 땡! 둘째 칸 확인! */
    case 'rule5_add_vs_mul_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <text x="120" y="20" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            [함정] 1 → 4만 보고 “+3!” 외치면 감전!
          </text>

          {/* Mini table at top */}
          <rect x="34" y="29" width="172" height="44" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <line x1="34" y1="51" x2="206" y2="51" stroke={INK} strokeWidth="1.4" />
          {['□', '1', '2', '3'].map((v, i) => (
            <g key={v}>
              <text x={56 + i * 42} y="44" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">{v}</text>
              {i > 0 && <line x1={35 + i * 42} y1="29" x2={35 + i * 42} y2="73" stroke={INK} strokeWidth="1.2" />}
            </g>
          ))}
          {['△', '4', '8', '12'].map((v, i) => (
            <text key={v} x={56 + i * 42} y="67" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">{v}</text>
          ))}

          {/* Left: shocked J-man */}
          <rect x="14" y="84" width="100" height="128" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2" />
          <text x="64" y="99" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">
            첫 칸만 보고 +3?!
          </text>
          {/* Lightning bolt */}
          <path d="M 92 102 L 78 122 L 88 122 L 75 144" fill="none" stroke="#F59E0B" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <Stickman x={54} y={136} scale={0.78} pose="shock" armL={[-14, 10]} armR={[14, 10]} />
          <text x="64" y="203" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            2+3=5 ≠ 8! ❌
          </text>

          {/* Right: smart J-man */}
          <rect x="128" y="84" width="98" height="128" rx="2" fill={softBg('#ECFDF5')} stroke="#16A34A" strokeWidth="2" />
          <text x="177" y="99" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">
            둘째 칸까지 확인!
          </text>
          <Stickman x={165} y={136} scale={0.78} pose="sunglasses" armL={[-12, 16]} armR={[18, 4]} />
          <rect x="180" y="122" width="38" height="22" rx="3" fill="#FEF08A" stroke={INK} strokeWidth="1.6" />
          <text x="199" y="137" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">×4!</text>
          <text x="177" y="203" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            2×4=8, 3×4=12 ⭕
          </text>
        </svg>
      );
    }

    /* 05: 곱하기·나누기 대응 (자전거와 바퀴) */
    case 'rule5_mul_relation': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="154" x2="240" y2="154" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            자전거(□) 1대마다 바퀴(△) 2개씩!
          </text>

          {/* Hero J-man riding bike */}
          <Stickman x={64} y={84} scale={0.76} pose="hero" armL={[-12, 18]} armR={[18, 18]} />
          {/* Bike frame + 2 glowing wheels */}
          <circle cx="46" cy="142" r="11" fill="#FEF08A" stroke={INK} strokeWidth="2.2" />
          <circle cx="88" cy="142" r="11" fill="#FEF08A" stroke={INK} strokeWidth="2.2" />
          <path d="M 46 142 L 66 124 L 84 124 L 88 142 M 66 124 L 66 142 L 46 142" fill="none" stroke="#EF4444" strokeWidth="2.2" strokeLinejoin="round" />
          <text x="67" y="169" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>
            1대 = 바퀴 2개!
          </text>

          {/* 3 mini bikes count cards */}
          <rect x="118" y="38" width="110" height="106" rx="2" fill={INK} />
          <rect x="116" y="36" width="110" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="171" y="53" textAnchor="middle" className="font-game" fontSize="10" fill="#B45309">
            대수(□) ➔ 바퀴(△)
          </text>
          <line x1="116" y1="60" x2="226" y2="60" stroke={INK} strokeWidth="1.4" />
          {[
            { bikes: 1, wheels: 2, y: 78 },
            { bikes: 2, wheels: 4, y: 102 },
            { bikes: 3, wheels: 6, y: 126 },
          ].map((row) => (
            <g key={row.bikes}>
              <text x="136" y={row.y} textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
                {row.bikes}대
              </text>
              <text x="167" y={row.y} textAnchor="middle" className="font-game" fontSize="10" fill="#EA580C">
                ×2 ➔
              </text>
              <text x="202" y={row.y} textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
                {row.wheels}개
              </text>
            </g>
          ))}

          {/* Bottom twin equations */}
          <rect x="18" y="178" width="204" height="40" rx="3" fill={softBg('#ECFDF5')} stroke={INK} strokeWidth="2" />
          <text x="120" y="195" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            □ × 2 = △   (바퀴로 대수는 △ ÷ 2 = □)
          </text>
          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>
            일정하게 ‘몇 배’가 되면 곱셈·나눗셈 대응!
          </text>
        </svg>
      );
    }

    /* 06: 차 일정(+·-) vs 배 일정(×·÷) 한 방 구별! */
    case 'rule5_constant_diff_vs_ratio': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <text x="120" y="20" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            차(뺄셈) 일정 vs 배(나눗셈) 일정!
          </text>

          {/* Left Card: 차 일정 */}
          <rect x="14" y="34" width="100" height="106" rx="2" fill={INK} />
          <rect x="12" y="32" width="100" height="106" rx="2" fill={softBg('#EFF6FF')} stroke={INK} strokeWidth="2" />
          <text x="62" y="48" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            ① 차가 같으면 +
          </text>
          <text x="62" y="67" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>7 ➔ 10  (차 3)</text>
          <text x="62" y="85" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>8 ➔ 11  (차 3)</text>
          <text x="62" y="103" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>9 ➔ 12  (차 3)</text>
          <rect x="24" y="112" width="76" height="20" rx="3" fill="#DBEAFE" stroke={INK} strokeWidth="1.4" />
          <text x="62" y="126" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">□ + 3 = △</text>

          {/* Right Card: 배 일정 */}
          <rect x="128" y="34" width="100" height="106" rx="2" fill={INK} />
          <rect x="126" y="32" width="100" height="106" rx="2" fill={softBg('#ECFDF5')} stroke={INK} strokeWidth="2" />
          <text x="176" y="48" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            ② 배가 같으면 ×
          </text>
          <text x="176" y="67" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>2 ➔ 8   (4배)</text>
          <text x="176" y="85" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>3 ➔ 12  (4배)</text>
          <text x="176" y="103" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>4 ➔ 16  (4배)</text>
          <rect x="138" y="112" width="76" height="20" rx="3" fill="#D1FAE5" stroke={INK} strokeWidth="1.4" />
          <text x="176" y="126" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">□ × 4 = △</text>

          {/* Center referee J-man */}
          <Stickman x={120} y={162} scale={0.82} pose="sunglasses" armL={[-24, 2]} armR={[24, 2]} />
          <text x="54" y="192" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">뺄셈 체크!</text>
          <text x="186" y="192" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">나눗셈 체크!</text>
        </svg>
      );
    }

    /* 07: 표로 정리해 숨은 규칙 찾기 */
    case 'rule5_make_table': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            긴 문장은 위·아래 ‘표’로 정리하면 끝!
          </text>

          {/* Story speech bubble at top */}
          <rect x="16" y="30" width="208" height="32" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="120" y="44" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>
            “도넛이 1상자에 12개씩 들어 있대! 10상자엔 몇 개?”
          </text>
          <text x="120" y="57" textAnchor="middle" className="font-game" fontSize="9" fill="#64748B">
            글만 보면 헷갈려도 표를 그리면 한눈에 쫙!
          </text>

          {/* Clean table */}
          <rect x="16" y="72" width="208" height="58" rx="2" fill={INK} />
          <rect x="14" y="70" width="208" height="58" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <line x1="14" y1="99" x2="222" y2="99" stroke={INK} strokeWidth="1.6" />
          {[
            { label: '상자 □', val: '도넛 △', x: 44 },
            { label: '1', val: '12', x: 92 },
            { label: '2', val: '24', x: 128 },
            { label: '3', val: '36', x: 164 },
            { label: '10', val: '120!', x: 202 },
          ].map((col, idx) => (
            <g key={col.label}>
              <text x={col.x} y="89" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
                {col.label}
              </text>
              <text
                x={col.x}
                y="118"
                textAnchor="middle"
                className="font-game"
                fontSize="11"
                fill={idx === 4 ? '#DC2626' : INK}
              >
                {col.val}
              </text>
              {idx > 0 && <line x1={col.x - 18} y1="70" x2={col.x - 18} y2="128" stroke={INK} strokeWidth="1.2" />}
            </g>
          ))}

          {/* J-man cheering with donut box */}
          <Stickman x={54} y={160} scale={0.85} pose="happy" armL={[-14, 16]} armR={[20, 4]} />
          <rect x="92" y="146" width="132" height="56" rx="3" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="158" y="167" textAnchor="middle" className="font-game" fontSize="11.5" fill="#B45309">
            규칙 발견: □ × 12 = △
          </text>
          <text x="158" y="188" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            10 × 12 = 120개 쾅!
          </text>
        </svg>
      );
    }

    /* 08: [함정] 띄엄띄엄 표는 가로 ❌ 세로 ⭕ */
    case 'rule5_missing_middle_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <text x="120" y="20" textAnchor="middle" className="font-game" fontSize="11.8" fill="#DC2626">
            [함정] 띄엄띄엄 표는 가로 ❌! 세로 짝 ⭕!
          </text>

          {/* Skipping table 1, 2, 5, 10 */}
          <rect x="20" y="34" width="200" height="58" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <line x1="20" y1="63" x2="220" y2="63" stroke={INK} strokeWidth="1.6" />
          {[
            { top: '□', bot: '△', x: 42 },
            { top: '1', bot: '2', x: 82 },
            { top: '2', bot: '4', x: 118 },
            { top: '5', bot: '10', x: 156 },
            { top: '10', bot: '20', x: 196 },
          ].map((col, idx) => (
            <g key={col.top}>
              <text x={col.x} y="52" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">{col.top}</text>
              <text x={col.x} y="82" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">{col.bot}</text>
              {idx > 0 && <line x1={col.x - 18} y1="34" x2={col.x - 18} y2="92" stroke={INK} strokeWidth="1.2" />}
            </g>
          ))}

          {/* Wrong horizontal arrow */}
          <path d="M 86 28 Q 120 22 152 28" fill="none" stroke="#EF4444" strokeWidth="2" />
          <text x="120" y="110" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            가로로 +2? 4+2=6 ❌ (중간에 3,4가 빠졌잖아!)
          </text>

          {/* Panicking J-man vs Hero J-man */}
          <AngerMark x={24} y={134} />
          <Stickman x={46} y={150} scale={0.78} pose="panic" armL={[-12, 12]} armR={[12, 12]} />
          <text x="46" y="216" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">가로 착각 꽝!</text>

          <rect x="92" y="124" width="134" height="84" rx="3" fill={softBg('#ECFDF5')} stroke="#16A34A" strokeWidth="2" />
          <text x="159" y="144" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            세로(위↓아래)만 보자!
          </text>
          <text x="159" y="166" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            1↓2, 2↓4, 5↓10, 10↓20
          </text>
          <text x="159" y="190" textAnchor="middle" className="font-game" fontSize="13" fill="#1D4ED8">
            □ × 2 = △ ⭕
          </text>
        </svg>
      );
    }

    /* 09: [함정] □×4=△ vs △×4=□ 자리 바꾸기 폭발! */
    case 'rule5_order_swap_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <text x="120" y="20" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            [함정] □와 △ 자리 바꾸면 식 폭발!
          </text>
          <text x="120" y="37" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            (사각형 수 □ = 2,   변의 수 △ = 8 일 때!)
          </text>

          {/* Left: exploding swapped equation */}
          <rect x="12" y="48" width="102" height="106" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2" />
          <text x="63" y="68" textAnchor="middle" className="font-game" fontSize="13" fill="#DC2626">
            △ × 4 = □ ❌
          </text>
          <text x="63" y="88" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            숫자 넣어보면:
          </text>
          <text x="63" y="106" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            8 × 4 = 2 ?!
          </text>
          {/* Explosion burst */}
          <polygon
            points="63,115 70,124 81,120 75,131 85,139 72,140 68,150 61,141 50,147 54,136 43,131 55,127"
            fill="#FDE047"
            stroke="#EF4444"
            strokeWidth="1.8"
          />
          <text x="63" y="137" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">쾅!</text>

          {/* Right: verified equation */}
          <rect x="126" y="48" width="102" height="106" rx="2" fill={softBg('#ECFDF5')} stroke="#16A34A" strokeWidth="2" />
          <text x="177" y="68" textAnchor="middle" className="font-game" fontSize="13" fill="#047857">
            □ × 4 = △ ⭕
          </text>
          <text x="177" y="88" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            숫자 대입 검산:
          </text>
          <text x="177" y="108" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            2 × 4 = 8 !
          </text>
          <text x="177" y="136" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            딱 맞다! 합격!
          </text>

          {/* J-man bottom */}
          <Stickman x={60} y={168} scale={0.72} pose="crying" armL={[-12, 16]} armR={[12, 16]} />
          <Stickman x={176} y={168} scale={0.72} pose="sunglasses" armL={[-12, 16]} armR={[16, 4]} />
        </svg>
      );
    }

    /* 10: 양방향 식 변신 */
    case 'rule5_both_directions': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            주인공 바꾸면 식이 2개로 변신!
          </text>

          {/* Top pair: 덧셈 ↔ 뺄셈 */}
          <rect x="16" y="34" width="208" height="58" rx="2" fill={INK} />
          <rect x="14" y="32" width="208" height="58" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <rect x="24" y="45" width="76" height="32" rx="3" fill="#DBEAFE" stroke={INK} strokeWidth="1.6" />
          <text x="62" y="66" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">□ + 5 = △</text>
          <text x="118" y="65" textAnchor="middle" className="font-game" fontSize="13" fill="#EA580C">↔</text>
          <rect x="136" y="45" width="76" height="32" rx="3" fill="#FEE2E2" stroke={INK} strokeWidth="1.6" />
          <text x="174" y="66" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">△ - 5 = □</text>

          {/* Bottom pair: 곱셈 ↔ 나눗셈 */}
          <rect x="16" y="102" width="208" height="58" rx="2" fill={INK} />
          <rect x="14" y="100" width="208" height="58" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <rect x="24" y="113" width="76" height="32" rx="3" fill="#D1FAE5" stroke={INK} strokeWidth="1.6" />
          <text x="62" y="134" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">□ × 6 = △</text>
          <text x="118" y="133" textAnchor="middle" className="font-game" fontSize="13" fill="#EA580C">↔</text>
          <rect x="136" y="113" width="76" height="32" rx="3" fill="#FEF3C7" stroke={INK} strokeWidth="1.6" />
          <text x="174" y="134" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">△ ÷ 6 = □</text>

          {/* Magician J-man */}
          <Stickman x={54} y={178} scale={0.75} pose="hero" armL={[-14, 10]} armR={[18, 2]} />
          <rect x="86" y="172" width="138" height="44" rx="3" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="1.8" />
          <text x="155" y="191" textAnchor="middle" className="font-game" fontSize="10.5" fill="#B45309">
            둘 다 똑같은 대응 관계!
          </text>
          <text x="155" y="207" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            큰 수 구할 땐 +·×, 작은 수엔 -·÷!
          </text>
        </svg>
      );
    }

    /* 11: 기호(□, △, ☆)는 변하는 수를 담는 마법 상자 */
    case 'rule5_symbol_meaning': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F0FDF4')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            긴 문장 압축! 기호는 만능 마법 상자!
          </text>

          {/* Heavy long word balloon */}
          <rect x="16" y="32" width="208" height="46" rx="4" fill="#E2E8F0" stroke={INK} strokeWidth="1.8" />
          <text x="120" y="50" textAnchor="middle" className="font-game" fontSize="10" fill="#475569">
            “탁자의 수에 4를 곱하면 필요한 의자의 수가 됩니다.”
          </text>
          <text x="120" y="67" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">
            으악! 말로 쓰려니 너무 길고 무거워ㅠ
          </text>

          {/* Squashed vs Hero */}
          <Stickman x={48} y={120} scale={0.82} pose="panic" armL={[-14, -2]} armR={[14, -2]} />
          <text x="48" y="192" textAnchor="middle" className="font-game" fontSize="9.5" fill="#64748B">글씨 지옥</text>

          {/* Magic compress arrow */}
          <path d="M 74 128 L 104 128" stroke="#059669" strokeWidth="2.8" />
          <polygon points="101,123 110,128 101,133" fill="#059669" />

          {/* Clean magic formula box */}
          <rect x="116" y="96" width="112" height="72" rx="2" fill={INK} />
          <rect x="114" y="94" width="112" height="72" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2.2" />
          <text x="170" y="114" textAnchor="middle" className="font-game" fontSize="10" fill="#B45309">
            탁자(□) × 4 = 의자(△)
          </text>
          <text x="170" y="140" textAnchor="middle" className="font-game" fontSize="17" fill="#1D4ED8">
            □ × 4 = △
          </text>
          <text x="170" y="158" textAnchor="middle" className="font-game" fontSize="9" fill="#047857">
            초간단! 어떤 수든 쏙!
          </text>

          <rect x="90" y="180" width="140" height="36" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="160" y="196" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>
            □, △, ☆ 어느 기호를 써도 OK!
          </text>
          <text x="160" y="210" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">
            (중학교 문자 x, y의 씨앗!)
          </text>
        </svg>
      );
    }

    /* 12: 2단계 대응식 (성냥개비 삼각형 □×2+1=△) */
    case 'rule5_two_step_mix': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <text x="120" y="20" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            성냥개비 삼각형: 곱하고 더하기!
          </text>

          {/* Step 1, 2, 3 match triangles */}
          {/* 1 triangle = 3 sticks */}
          <g transform="translate(18, 36)">
            <rect x="0" y="0" width="52" height="68" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
            <text x="26" y="14" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">1개→3개</text>
            <line x1="26" y1="24" x2="14" y2="50" stroke="#DC2626" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="14" y1="50" x2="38" y2="50" stroke="#1D4ED8" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="38" y1="50" x2="26" y2="24" stroke="#1D4ED8" strokeWidth="2.4" strokeLinecap="round" />
            <text x="26" y="63" textAnchor="middle" className="font-game" fontSize="8.5" fill="#DC2626">1+2=3</text>
          </g>

          {/* 2 triangles = 5 sticks */}
          <g transform="translate(76, 36)">
            <rect x="0" y="0" width="66" height="68" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
            <text x="33" y="14" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">2개→5개</text>
            <line x1="12" y1="50" x2="24" y2="24" stroke="#DC2626" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="12" y1="50" x2="36" y2="50" stroke="#1D4ED8" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="24" y1="24" x2="36" y2="50" stroke="#1D4ED8" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="24" y1="24" x2="48" y2="24" stroke="#059669" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="36" y1="50" x2="48" y2="24" stroke="#059669" strokeWidth="2.4" strokeLinecap="round" />
            <text x="33" y="63" textAnchor="middle" className="font-game" fontSize="8.5" fill="#047857">1+2+2=5</text>
          </g>

          {/* 3 triangles = 7 sticks */}
          <g transform="translate(148, 36)">
            <rect x="0" y="0" width="76" height="68" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
            <text x="38" y="14" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">3개→7개</text>
            <line x1="10" y1="50" x2="21" y2="24" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="10" y1="50" x2="32" y2="50" stroke="#1D4ED8" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="21" y1="24" x2="32" y2="50" stroke="#1D4ED8" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="21" y1="24" x2="43" y2="24" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="32" y1="50" x2="43" y2="24" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="32" y1="50" x2="54" y2="50" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="43" y1="24" x2="54" y2="50" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" />
            <text x="38" y="63" textAnchor="middle" className="font-game" fontSize="8.5" fill="#EA580C">1+2×3=7</text>
          </g>

          {/* J-man discovering */}
          <Stickman x={46} y={144} scale={0.82} pose="sunglasses" armL={[-12, 16]} armR={[20, 4]} />

          <rect x="86" y="118" width="138" height="94" rx="2" fill={INK} />
          <rect x="84" y="116" width="138" height="94" rx="2" fill={softBg('#ECFDF5')} stroke={INK} strokeWidth="2" />
          <text x="153" y="136" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            맨 앞 1개 + 삼각형마다 2개!
          </text>
          <text x="153" y="162" textAnchor="middle" className="font-game" fontSize="14.5" fill="#DC2626">
            □ × 2 + 1 = △
          </text>
          <text x="153" y="184" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            10개면 10×2+1 = 21개!
          </text>
          <text x="153" y="201" textAnchor="middle" className="font-game" fontSize="9" fill={INK}>
            (겹치는 변 때문에 +2씩 증가!)
          </text>
        </svg>
      );
    }

    /* 13: 생활 속 대응 찾기 */
    case 'rule5_reallife_pair': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="20" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            생활 속 숨은 대응 짝꿍 찾기!
          </text>

          {/* Top panel: 색종이 장수 vs 풀칠 횟수 */}
          <rect x="14" y="32" width="212" height="72" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="48" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            ① 색종이 4장 이어 붙이면 풀칠은 몇 번?
          </text>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect
                x={30 + i * 44}
                y="58"
                width="40"
                height="26"
                fill={['#93C5FD', '#FDE047', '#86EFAC', '#FDA4AF'][i]}
                stroke={INK}
                strokeWidth="1.6"
              />
              {i < 3 && (
                <circle cx={72 + i * 44} cy="71" r="6" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.4" />
              )}
            </g>
          ))}
          <text x="120" y="98" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            풀칠은 사이사이 3번! ➔ 장수(□) - 1 = 풀칠(△)
          </text>

          {/* Bottom panel: 주 수 vs 일수 + J-man */}
          <Stickman x={44} y={146} scale={0.78} pose="happy" armL={[-12, 16]} armR={[16, 4]} />

          <rect x="80" y="118" width="146" height="92" rx="2" fill={INK} />
          <rect x="78" y="116" width="146" height="92" rx="2" fill={softBg('#FFFBEB')} stroke={INK} strokeWidth="2" />
          <text x="151" y="135" textAnchor="middle" className="font-game" fontSize="10.5" fill="#B45309">
            ② 달력: 주 수(☆) ↔ 날수(○)
          </text>
          <text x="151" y="156" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            1주=7일, 2주=14일, 3주=21일
          </text>
          <rect x="96" y="166" width="110" height="28" rx="3" fill="#FEF08A" stroke={INK} strokeWidth="1.6" />
          <text x="151" y="185" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            ☆ × 7 = ○
          </text>
        </svg>
      );
    }

    /* 14: [함정] 큰 쪽(바퀴)을 나눠야 자동차 수! */
    case 'rule5_divide_direction_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <text x="120" y="20" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            [함정] 바퀴 12개로 자동차 몇 대?
          </text>

          {/* Left: 12 x 4 = 48 panic! */}
          <rect x="12" y="34" width="102" height="174" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2" />
          <text x="63" y="52" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            12 × 4 = 48대?! ❌
          </text>
          <text x="63" y="70" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>
            바퀴가 12개뿐인데
          </text>
          <text x="63" y="84" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>
            차가 48대나 폭주!
          </text>
          <Stickman x={42} y={128} scale={0.76} pose="panic" armL={[-12, 6]} armR={[12, 6]} />
          {/* Tiny speeding cars */}
          <rect x="66" y="114" width="38" height="18" rx="3" fill="#FCA5A5" stroke={INK} strokeWidth="1.5" />
          <text x="85" y="126" textAnchor="middle" className="font-game" fontSize="8.5" fill={INK}>48대?!</text>
          <text x="63" y="196" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            곱하기 남발 사고!
          </text>

          {/* Right: 12 / 4 = 3 cars */}
          <rect x="126" y="34" width="102" height="174" rx="2" fill={softBg('#ECFDF5')} stroke="#16A34A" strokeWidth="2" />
          <text x="177" y="52" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            12 ÷ 4 = 3대! ⭕
          </text>
          <text x="177" y="70" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>
            바퀴(△)가 더 크니까
          </text>
          <text x="177" y="84" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">
            반드시 ÷ 4!
          </text>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(177, ${108 + i * 26})`}>
              <rect x="-26" y="-8" width="52" height="15" rx="3" fill="#93C5FD" stroke={INK} strokeWidth="1.4" />
              <circle cx="-16" cy="8" r="3.5" fill={INK} />
              <circle cx="16" cy="8" r="3.5" fill={INK} />
              <text x="0" y="3" textAnchor="middle" className="font-game" fontSize="8" fill={INK}>자동차 {i + 1}</text>
            </g>
          ))}
          <text x="177" y="196" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            △ ÷ 4 = □ (딱 3대!)
          </text>
        </svg>
      );
    }

    /* 15: 대응식 하나로 100번째 예언하기 */
    case 'rule5_predict_100th': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            100번째까지 다 그릴 필요 없어! 식으로 예언!
          </text>

          {/* Left: exhausted drawing 1..99 */}
          <rect x="14" y="36" width="90" height="170" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="59" y="53" textAnchor="middle" className="font-game" fontSize="9.5" fill="#64748B">손으로 다 그리기</text>
          <text x="59" y="72" textAnchor="middle" className="font-game" fontSize="9" fill={INK}>1번=5, 2번=8…</text>
          <text x="59" y="88" textAnchor="middle" className="font-game" fontSize="9" fill="#DC2626">33번… 78번…</text>
          <Stickman x={59} y={128} scale={0.76} pose="crying" armL={[-12, 18]} armR={[12, 18]} />
          <text x="59" y="196" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">손목 아작ㅠ</text>

          {/* Right: crystal ball J-man */}
          <rect x="116" y="36" width="110" height="170" rx="2" fill={INK} />
          <rect x="114" y="34" width="110" height="170" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="169" y="52" textAnchor="middle" className="font-game" fontSize="10.5" fill="#B45309">
            대응식 예언술!
          </text>
          <rect x="124" y="60" width="90" height="24" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          <text x="169" y="76" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            □ × 3 + 2 = △
          </text>
          {/* Crystal ball */}
          <circle cx="169" cy="116" r="24" fill="#E0F2FE" stroke={INK} strokeWidth="2" />
          <text x="169" y="111" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">□=100 넣으면</text>
          <text x="169" y="128" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">302!</text>

          <Stickman x={169} y={154} scale={0.65} pose="hero" armL={[-16, -2]} armR={[16, -2]} />
          <text x="169" y="199" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">
            100×3+2 = 302 컷!
          </text>
        </svg>
      );
    }

    /* 16: 최종보스: 사탕 공장 빈칸 역산 격파! */
    case 'rule5_boss': {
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
            최종 보스! 규칙과 대응 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              1봉지=8개
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              □△ 식은?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              사탕 48개
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              몇 봉지?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              8봉지면
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              사탕 몇 개?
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
            “표 세로 방향 ×8 · ÷8 역산!”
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

    case 'rule5_praise':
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
            5학년 1학기 3단원 완주!!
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
            멋진 도전자, 규칙과 대응 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            5-1 규칙과 대응 개념 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 규칙 대응 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
