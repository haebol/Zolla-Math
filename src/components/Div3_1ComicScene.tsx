import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface Div3_1ComicSceneProps {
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

export const Div3_1ComicScene: React.FC<Div3_1ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'div3_1_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "나눗셈뜻·기초 (4장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "구구단 역추적 (3장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "곱·나눗셈짝 (1장)"
        },
        {
          color: "#EA580C",
          tag: "함정·도전",
          rank: "★★★ SR",
          desc: "0·1함정·□역산 (7장)"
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
            순서: 똑같이배분 → 곱셈역산 → 완주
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

    case 'div3_1_prereq_gugu_sub': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            [선수학습] 여러 번 빼기(−) → 나눗셈(÷)!
          </text>

          <rect x="16" y="34" width="208" height="86" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="57" textAnchor="middle" className="font-game" fontSize="12.5" fill="#DC2626">
            12 − 4 − 4 − 4 = 0
          </text>
          <text x="120" y="77" textAnchor="middle" className="font-game" fontSize="10.2" fill="#475569">
            (4를 똑같이 3번 뺐더니 0이 됐다!)
          </text>
          <path d="M 120 84 L 120 98" stroke={INK} strokeWidth="2" />
          <text x="120" y="113" textAnchor="middle" className="font-game" fontSize="13.5" fill="#1D4ED8">
            12 ÷ 4 = 3! (구구단: 4×3=12)
          </text>

          <Stickman x={52} y={168} scale={0.78} pose="happy" armR={[18, 4]} />
          <rect x="86" y="138" width="140" height="68" rx="2" fill="#FEFCE8" stroke={INK} strokeWidth="2.2" />
          <text x="156" y="160" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            더하기 여러 번 = 곱하기(×)
          </text>
          <text x="156" y="180" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            빼기 여러 번 = 나누기(÷)!
          </text>
          <text x="156" y="197" textAnchor="middle" className="font-game" fontSize="9.2" fill="#475569">
            둘은 정반대 단짝 친구!
          </text>
        </svg>
      );
    }

    /* 02: 똑같이 나누기 (등분제) */
    case 'div3_1_equal_share': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            사탕 12개를 접시 3개에 똑같이 나누면?
          </text>

          {/* 접시 3개 각 4개씩 */}
          {[0, 1, 2].map((p) => (
            <g key={p} transform={`translate(${44 + p * 76}, 82)`}>
              <ellipse cx="0" cy="18" rx="28" ry="12" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
              {[
                [-10, 12],
                [10, 12],
                [-10, 22],
                [10, 22],
              ].map(([cx, cy], idx) => (
                <circle key={idx} cx={cx} cy={cy} r="5.5" fill="#F472B6" stroke={INK} strokeWidth="1.4" />
              ))}
              <text x="0" y="46" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
                4개
              </text>
            </g>
          ))}

          <rect x="16" y="146" width="208" height="70" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="172" textAnchor="middle" className="font-game" fontSize="16" fill="#1D4ED8">
            12 ÷ 3 = 4 (개)
          </text>
          <text x="120" y="197" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            한 접시에 똑같이 4개씩 들어가!
          </text>
        </svg>
      );
    }

    /* 03: 같은 양씩 덜어내기 (포함제) */
    case 'div3_1_group_contain': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            사탕 12개를 3개씩 묶으면 몇 봉지?
          </text>

          {/* 3개씩 4묶음 */}
          {[0, 1, 2, 3].map((b) => (
            <g key={b} transform={`translate(${20 + b * 52}, 44)`}>
              <rect x="0" y="0" width="44" height="78" rx="6" fill="#FFFFFF" stroke="#059669" strokeWidth="2" strokeDasharray="3 2" />
              {[18, 39, 60].map((cy, idx) => (
                <circle key={idx} cx="22" cy={cy} r="7" fill="#FACC15" stroke={INK} strokeWidth="1.5" />
              ))}
              <text x="22" y="94" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">
                {b + 1}봉지
              </text>
            </g>
          ))}

          <rect x="16" y="152" width="208" height="64" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="176" textAnchor="middle" className="font-game" fontSize="16" fill="#047857">
            12 ÷ 3 = 4 (봉지)
          </text>
          <text x="120" y="199" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            3개씩 덜어내면 4번 덜어낼 수 있어!
          </text>
        </svg>
      );
    }

    /* 04: 등분제 vs 포함제 그림 함정 */
    case 'div3_1_share_vs_contain_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            주의! 같은 그림인데 식이 2가지?!
          </text>

          {/* 점 4개씩 3묶음 그림 */}
          <rect x="16" y="32" width="208" height="58" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          {[0, 1, 2].map((g) => (
            <g key={g} transform={`translate(${32 + g * 66}, 44)`}>
              <rect x="0" y="0" width="46" height="34" rx="4" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.6" />
              <circle cx="14" cy="11" r="4" fill={INK} />
              <circle cx="32" cy="11" r="4" fill={INK} />
              <circle cx="14" cy="23" r="4" fill={INK} />
              <circle cx="32" cy="23" r="4" fill={INK} />
            </g>
          ))}

          <rect x="14" y="100" width="100" height="62" rx="2" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" />
          <text x="64" y="120" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">
            “3묶음으로 나누면?”
          </text>
          <text x="64" y="144" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>
            12 ÷ 3 = 4개
          </text>

          <rect x="126" y="100" width="100" height="62" rx="2" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <text x="176" y="120" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">
            “4개씩 묶으면?”
          </text>
          <text x="176" y="144" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>
            12 ÷ 4 = 3묶음
          </text>

          <Stickman x={44} y={184} scale={0.65} pose="panic" />
          <rect x="76" y="172" width="150" height="44" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="151" y="198" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            질문 끝의 단위(개 vs 묶음) 꼭 확인!
          </text>
        </svg>
      );
    }

    /* 05: 나눗셈 용어 */
    case 'div3_1_terms': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            나눗셈 식의 이름표!
          </text>

          <rect x="16" y="42" width="208" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="52" y="90" textAnchor="middle" className="font-game" fontSize="28" fill="#1D4ED8">
            15
          </text>
          <text x="90" y="90" textAnchor="middle" className="font-game" fontSize="24" fill={INK}>
            ÷
          </text>
          <text x="122" y="90" textAnchor="middle" className="font-game" fontSize="28" fill="#047857">
            3
          </text>
          <text x="156" y="90" textAnchor="middle" className="font-game" fontSize="24" fill={INK}>
            =
          </text>
          <text x="190" y="90" textAnchor="middle" className="font-game" fontSize="28" fill="#DC2626">
            5
          </text>

          <text x="52" y="122" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">
            나누어지는 수
          </text>
          <text x="122" y="122" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">
            나누는 수
          </text>
          <text x="190" y="122" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            몫!
          </text>

          <Stickman x={54} y={178} scale={0.72} pose="sunglasses" />
          <rect x="90" y="162" width="136" height="50" rx="2" fill="#FEFCE8" stroke={INK} strokeWidth="2" />
          <text x="158" y="184" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            “15 나누기 3은 5와 같습니다”
          </text>
          <text x="158" y="202" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
            나눗셈의 답 = 몫!
          </text>
        </svg>
      );
    }

    /* 06: 앞뒤 바꾸기 금지 함정 */
    case 'div3_1_swap_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            주의! 12 ÷ 3 과 3 ÷ 12 는 완전 다름!
          </text>

          <rect x="14" y="34" width="100" height="106" rx="2" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" />
          <text x="64" y="54" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            곱셈은 OK ⭕
          </text>
          <text x="64" y="84" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
            3 × 4 = 4 × 3
          </text>
          <text x="64" y="114" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            둘 다 12!
          </text>

          <rect x="126" y="34" width="100" height="106" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <text x="176" y="54" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            나눗셈은 NO ✕
          </text>
          <text x="176" y="84" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">
            12 ÷ 3 ≠ 3 ÷ 12
          </text>
          <text x="176" y="114" textAnchor="middle" className="font-game" fontSize="10" fill="#475569">
            전체가 무조건 앞!
          </text>

          <Stickman x={46} y={174} scale={0.72} pose="panic" />
          <rect x="78" y="154" width="148" height="58" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="152" y="177" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            작은 수 ÷ 큰 수 쓰면 대참사!
          </text>
          <text x="152" y="196" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            항상 (나눌 전체 수)가 ÷ 왼쪽!
          </text>
        </svg>
      );
    }

    /* 07: 계속 0까지 빼기 -> 나눗셈 */
    case 'div3_1_sub_to_div': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            0이 될 때까지 몇 번 뺐는지 세어 보자!
          </text>

          <rect x="14" y="34" width="212" height="94" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="60" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
            24 − <tspan fill="#DC2626">6</tspan> − <tspan fill="#DC2626">6</tspan> − <tspan fill="#DC2626">6</tspan> −{' '}
            <tspan fill="#DC2626">6</tspan> = 0
          </text>
          <text x="66" y="82" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            ①
          </text>
          <text x="98" y="82" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            ②
          </text>
          <text x="130" y="82" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            ③
          </text>
          <text x="162" y="82" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            ④번 뺐다!
          </text>
          <text x="120" y="110" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            (24 → 18 → 12 → 6 → 0)
          </text>

          <rect x="18" y="142" width="204" height="68" rx="2" fill={INK} />
          <rect x="15" y="139" width="204" height="68" rx="2" fill="#D1FAE5" stroke={INK} strokeWidth="2.2" />
          <text x="117" y="169" textAnchor="middle" className="font-game" fontSize="17" fill="#047857">
            24 ÷ 6 = 4
          </text>
          <text x="117" y="192" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            뺀 횟수(4번)가 바로 나눗셈의 몫!
          </text>
        </svg>
      );
    }

    /* 08: 곱셈과 나눗셈 4형제 */
    case 'div3_1_mul_div_family': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#B45309">
            ★핵심★ 세 숫자 [4, 6, 24] 4형제 패밀리!
          </text>

          {/* 지붕 삼각형 */}
          <polygon points="120,30 50,82 190,82" fill="#FEF08A" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <text x="120" y="54" textAnchor="middle" className="font-game" fontSize="16" fill="#DC2626">
            24
          </text>
          <text x="80" y="76" textAnchor="middle" className="font-game" fontSize="14" fill="#1D4ED8">
            4
          </text>
          <text x="160" y="76" textAnchor="middle" className="font-game" fontSize="14" fill="#047857">
            6
          </text>

          {/* 4개 식 박스 */}
          <rect x="16" y="92" width="100" height="52" rx="2" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" />
          <text x="66" y="113" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            4 × 6 = 24
          </text>
          <text x="66" y="133" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            6 × 4 = 24
          </text>

          <rect x="124" y="92" width="100" height="52" rx="2" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <text x="174" y="113" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            24 ÷ 4 = 6
          </text>
          <text x="174" y="133" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            24 ÷ 6 = 4
          </text>

          <Stickman x={50} y={176} scale={0.72} pose="sunglasses" />
          <rect x="84" y="156" width="142" height="56" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="155" y="179" textAnchor="middle" className="font-game" fontSize="10.2" fill="#B45309">
            곱셈식 1개만 알면
          </text>
          <text x="155" y="198" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            나눗셈 2개는 보너스로 해결!
          </text>
        </svg>
      );
    }

    /* 09: 구구단 거꾸로 찾기 */
    case 'div3_1_gugu_quotient': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            구구단 치트키: 42 ÷ 6 = ?
          </text>

          <rect x="18" y="36" width="204" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="68" textAnchor="middle" className="font-game" fontSize="22" fill={INK}>
            42 ÷ <tspan fill="#DC2626">6</tspan> = <tspan fill="#047857">□</tspan>
          </text>
          <path d="M 120 76 L 120 94" stroke="#DC2626" strokeWidth="2.4" />
          <polygon points="115,91 125,91 120,99" fill="#DC2626" />
          <text x="120" y="124" textAnchor="middle" className="font-game" fontSize="16" fill="#1D4ED8">
            <tspan fill="#DC2626">6</tspan> × <tspan fill="#047857">7</tspan> = 42!
          </text>

          <Stickman x={54} y={176} scale={0.74} pose="happy" armR={[18, 2]} />
          <rect x="90" y="156" width="136" height="54" rx="2" fill="#FEFCE8" stroke={INK} strokeWidth="2" />
          <text x="158" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            나누는 수 ‘6단’ 소환!
          </text>
          <text x="158" y="198" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            “6 칠에 42!” → 몫은 7!
          </text>
        </svg>
      );
    }

    /* 10: 1과 0 함정 */
    case 'div3_1_zero_and_one': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            주의! 1과 0 나눗셈 3대장 규칙!
          </text>

          <rect x="14" y="34" width="212" height="122" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="58" textAnchor="middle" className="font-game" fontSize="13.5" fill="#1D4ED8">
            ① 7 ÷ 7 = 1 <tspan fontSize="10" fill="#475569">(같은 수끼리 나누면 1!)</tspan>
          </text>
          <line x1="24" y1="70" x2="216" y2="70" stroke="#E2E8F0" strokeWidth="1.5" />
          <text x="120" y="96" textAnchor="middle" className="font-game" fontSize="13.5" fill="#047857">
            ② 7 ÷ 1 = 7 <tspan fontSize="10" fill="#475569">(1로 나누면 그대로!)</tspan>
          </text>
          <line x1="24" y1="108" x2="216" y2="108" stroke="#E2E8F0" strokeWidth="1.5" />
          <text x="120" y="135" textAnchor="middle" className="font-game" fontSize="13.5" fill="#B45309">
            ③ 0 ÷ 7 = 0 <tspan fontSize="10" fill="#475569">(0을 나누면 무조건 0!)</tspan>
          </text>

          <Stickman x={44} y={180} scale={0.7} pose="panic" />
          <rect x="76" y="166" width="150" height="48" rx="2" fill="#FEE2E2" stroke="#EF4444" strokeWidth="2" />
          <text x="151" y="187" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            경고! 7 ÷ 0 은 불가능!
          </text>
          <text x="151" y="204" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>
            0명에게 나눌 수는 없어!
          </text>
        </svg>
      );
    }

    /* 11: 구구단 헷갈려 검산 */
    case 'div3_1_wrong_gugu_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            주의! 36 ÷ 4 = 8? 1초 검산으로 잡기!
          </text>

          <rect x="14" y="34" width="100" height="114" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <text x="64" y="54" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            착각 오답 ✕
          </text>
          <text x="64" y="84" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            36 ÷ 4 = <tspan fill="#EF4444">8?</tspan>
          </text>
          <text x="64" y="114" textAnchor="middle" className="font-game" fontSize="11" fill="#EF4444">
            4×8 = 32 ≠ 36!
          </text>
          <text x="64" y="136" textAnchor="middle" className="font-game" fontSize="9" fill="#475569">
            검산했더니 들킴!
          </text>

          <rect x="126" y="34" width="100" height="114" rx="2" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" />
          <text x="176" y="54" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            검산 통과 ⭕
          </text>
          <text x="176" y="84" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            36 ÷ 4 = <tspan fill="#047857">9!</tspan>
          </text>
          <text x="176" y="114" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            4×9 = 36 딱!
          </text>
          <text x="176" y="136" textAnchor="middle" className="font-game" fontSize="9" fill="#047857">
            100% 완벽 정답!
          </text>

          <Stickman x={46} y={176} scale={0.72} pose="sunglasses" />
          <rect x="78" y="160" width="148" height="54" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="152" y="182" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            답 쓰고 바로 곱하기 1초 검산!
          </text>
          <text x="152" y="200" textAnchor="middle" className="font-game" fontSize="9.8" fill="#047857">
            4×9=36 맞으면 다음 문제로!
          </text>
        </svg>
      );
    }

    /* 12: 앞 □ 역산 */
    case 'div3_1_missing_dividend': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            맨 앞 □ ÷ 5 = 7 일 때 □ 구하기!
          </text>

          <rect x="18" y="38" width="204" height="96" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <rect x="38" y="54" width="32" height="32" rx="3" fill="#FEF08A" stroke="#DC2626" strokeWidth="2.2" />
          <text x="54" y="77" textAnchor="middle" className="font-game" fontSize="20" fill="#DC2626">
            ?
          </text>
          <text x="134" y="78" textAnchor="middle" className="font-game" fontSize="22" fill={INK}>
            ÷ 5 = 7
          </text>
          <text x="120" y="116" textAnchor="middle" className="font-game" fontSize="13.5" fill="#047857">
            □ = 5 × 7 = 35!
          </text>

          <Stickman x={54} y={172} scale={0.74} pose="happy" armR={[18, 2]} />
          <rect x="90" y="148" width="136" height="62" rx="2" fill="#FEFCE8" stroke={INK} strokeWidth="2.2" />
          <text x="158" y="170" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">
            5개씩 7묶음이니까
          </text>
          <text x="158" y="190" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            앞이 비어 있으면 곱셈(×)!
          </text>
        </svg>
      );
    }

    /* 13: 뒤 □ 함정 역산 */
    case 'div3_1_missing_divisor': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#6D28D9">
            주의! 가운데 48 ÷ □ = 6 은 곱하기 아님!
          </text>

          <rect x="14" y="34" width="100" height="114" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <text x="64" y="54" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            함정 오답 ✕
          </text>
          <text x="64" y="84" textAnchor="middle" className="font-game" fontSize="14" fill="#EF4444">
            48 × 6 = 288?!
          </text>
          <text x="64" y="114" textAnchor="middle" className="font-game" fontSize="9.5" fill="#475569">
            48÷288은 말도 안 됨!
          </text>

          <rect x="126" y="34" width="100" height="114" rx="2" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2.2" />
          <text x="176" y="54" textAnchor="middle" className="font-game" fontSize="10.5" fill="#6D28D9">
            정답 공식 ⭕
          </text>
          <text x="176" y="84" textAnchor="middle" className="font-game" fontSize="14" fill="#6D28D9">
            48 ÷ 6 = 8!
          </text>
          <text x="176" y="114" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">
            검산: 48 ÷ 8 = 6!
          </text>

          <Stickman x={46} y={176} scale={0.72} pose="headband" />
          <rect x="78" y="160" width="148" height="54" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="152" y="182" textAnchor="middle" className="font-game" fontSize="10.2" fill="#6D28D9">
            앞 □는 곱하기(×)!
          </text>
          <text x="152" y="200" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            가운데 □는 나누기(÷)!
          </text>
        </svg>
      );
    }

    /* 14: 문장제 판별 */
    case 'div3_1_diff_situations_word': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#6D28D9">
            문장제 비교: 전체 32쪽 책 읽기!
          </text>

          <rect x="14" y="34" width="212" height="72" rx="2" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2" />
          <text x="120" y="54" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">
            ① 하루에 4쪽씩 읽으면 며칠 걸릴까?
          </text>
          <text x="120" y="84" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            32 ÷ 4 = <tspan fill="#1D4ED8">8일!</tspan>
          </text>

          <rect x="14" y="114" width="212" height="72" rx="2" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
          <text x="120" y="134" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">
            ② 8일 동안 똑같이 읽으면 하루 몇 쪽?
          </text>
          <text x="120" y="164" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            32 ÷ 8 = <tspan fill="#047857">4쪽!</tspan>
          </text>

          <text x="120" y="210" textAnchor="middle" className="font-game" fontSize="10" fill="#6D28D9">
            둘 다 전체 쪽수(32)가 ÷ 맨 앞자리에 와!
          </text>
        </svg>
      );
    }

    /* 15: 가장 큰 몫 만들기 */
    case 'div3_1_make_expr_cards': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#6D28D9">
            몫이 가장 큰 나눗셈 식 만들기!
          </text>

          {/* 카드 3장 */}
          <g transform="translate(52, 42)">
            <rect x="0" y="0" width="38" height="44" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <text x="19" y="29" textAnchor="middle" className="font-game" fontSize="18" fill="#1D4ED8">
              3
            </text>
          </g>
          <g transform="translate(101, 42)">
            <rect x="0" y="0" width="38" height="44" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <text x="19" y="29" textAnchor="middle" className="font-game" fontSize="18" fill="#475569">
              9
            </text>
          </g>
          <g transform="translate(150, 42)">
            <rect x="0" y="0" width="38" height="44" rx="4" fill="#FEF08A" stroke="#DC2626" strokeWidth="2.2" />
            <text x="19" y="29" textAnchor="middle" className="font-game" fontSize="17" fill="#DC2626">
              27
            </text>
          </g>

          <rect x="18" y="100" width="204" height="62" rx="2" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.2" />
          <text x="120" y="124" textAnchor="middle" className="font-game" fontSize="11" fill="#6D28D9">
            (가장 큰 수) ÷ (가장 작은 수)!
          </text>
          <text x="120" y="148" textAnchor="middle" className="font-game" fontSize="17" fill="#DC2626">
            27 ÷ 3 = 9 (최대 몫!)
          </text>

          <text x="120" y="192" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            반대로 몫이 가장 작으려면 나누는 수가 커야 해!
          </text>
        </svg>
      );
    }

    /* 16: 보스전 */
    case 'div3_1_boss': {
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
            최종 보스! 나눗셈 기초 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              56 ÷ 8
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              몫은?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              63 ÷ 7
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              몫은?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              두 몫의 합
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="8.6" fill="#2563EB">
              7 + 9 = ?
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

          <text x="144" y="120" textAnchor="middle" className="font-game" fontSize="11.2" fill={bossTextColor}>
            “나눗셈은 거꾸로 구구단!”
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

    case 'div3_1_praise':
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
            3학년 1학기 3단원 완주!!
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
            멋진 도전자, 나눗셈 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            3-1 나눗셈 개념 포카 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 구구단 나눗셈 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
