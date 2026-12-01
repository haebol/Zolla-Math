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
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F8FAFC')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            3-1 나눗셈 18장 도감 설명서!
          </text>

          <rect x="16" y="34" width="208" height="72" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="64" y="56" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            12 ÷ 3 = 4
          </text>
          <text x="64" y="74" textAnchor="middle" className="font-game" fontSize="9.8" fill="#475569">
            똑같이 나누기!
          </text>
          <line x1="114" y1="40" x2="114" y2="100" stroke="#E2E8F0" strokeWidth="1.8" />
          <text x="168" y="56" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            3 × 4 = 12
          </text>
          <text x="168" y="74" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
            구구단 역추적!
          </text>
          <text x="120" y="96" textAnchor="middle" className="font-game" fontSize="9.5" fill="#7C3AED">
            0·1 함정 &amp; □ 역산 완벽 대비!
          </text>

          <Stickman x={54} y={156} scale={0.82} pose="sunglasses" armR={[18, 2]} />

          <rect x="92" y="120" width="136" height="82" rx="2" fill={INK} />
          <rect x="89" y="117" width="136" height="82" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="157" y="137" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            ① 나누기 = 똑같이 빼기!
          </text>
          <text x="157" y="155" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            ② 앞·뒤 자리 바꾸기 금지!
          </text>
          <text x="157" y="173" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            ③ 곱셈 1개 = 나눗셈 2개!
          </text>
          <text x="157" y="191" textAnchor="middle" className="font-game" fontSize="9.2" fill="#475569">
            3-2 세로 나눗셈의 핵심 바탕!
          </text>
        </svg>
      );
    }

    /* 01: 선수학습 */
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
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={isInkSaving ? '#FFFFFF' : '#0F172A'} />
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="12" fill={isInkSaving ? INK : '#FACC15'}>
            BOSS! 두 몫을 구하고 합치기!
          </text>

          <rect x="16" y="34" width="124" height="104" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="78" y="56" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            56 ÷ 8 = 7
          </text>
          <text x="78" y="72" textAnchor="middle" className="font-game" fontSize="9.2" fill="#475569">
            (8 × 7 = 56)
          </text>
          <line x1="24" y1="84" x2="132" y2="84" stroke="#E2E8F0" strokeWidth="1.4" />
          <text x="78" y="106" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            63 ÷ 7 = 9
          </text>
          <text x="78" y="122" textAnchor="middle" className="font-game" fontSize="9.2" fill="#475569">
            (7 × 9 = 63)
          </text>

          <Stickman x={184} y={76} scale={0.78} pose="hero" armL={[-18, 4]} />

          <rect x="16" y="152" width="208" height="62" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="176" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            합: 7 + 9 = 16!
          </text>
          <text x="120" y="198" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            차: 9 − 7 = 2! (보스 처치!)
          </text>
        </svg>
      );
    }

    /* 17: 완주 트로피 */
    case 'div3_1_praise':
    default: {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="13" fill="#B45309">
            3-1 나눗셈 18장 완주 성공!
          </text>

          <Stickman x={74} y={108} scale={0.95} pose="hero" armR={[20, -4]} />

          <g transform="translate(170, 108)">
            <path d="M -22 -30 L 22 -30 L 14 4 L -14 4 Z" fill="#FACC15" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M -22 -24 C -34 -24, -34 -6, -18 -4" fill="none" stroke={INK} strokeWidth="2.4" />
            <path d="M 22 -24 C 34 -24, 34 -6, 18 -4" fill="none" stroke={INK} strokeWidth="2.4" />
            <rect x="-5" y="4" width="10" height="16" fill="#FACC15" stroke={INK} strokeWidth="2" />
            <rect x="-18" y="20" width="36" height="10" rx="2" fill="#B45309" stroke={INK} strokeWidth="2" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
              ÷
            </text>
          </g>

          <rect x="16" y="176" width="208" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="199" textAnchor="middle" className="font-game" fontSize="10.5" fill="#B45309">
            똑같이 나누기·구구단 역산 완전 정복!!
          </text>
        </svg>
      );
    }
  }
};
