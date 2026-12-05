import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface Sym5ComicSceneProps {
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

export const Sym5ComicScene: React.FC<Sym5ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'sym5_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "합동·대응점변각 (4장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "선대칭·점대칭 (3장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "대칭축·180°회전 (1장)"
        },
        {
          color: "#EA580C",
          tag: "함정·도전",
          rank: "★★★ SR",
          desc: "직사각축✕·모눈 (7장)"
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
            순서: 도형합동 → 선대칭 → 점대칭·완주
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

    case 'sym5_prereq_circle_tri': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            [선수학습] 삼각형 180° &amp; 컴퍼스 길이!
          </text>

          <rect x="14" y="34" width="100" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <polygon points="64,46 30,104 98,104" fill="#DBEAFE" stroke={INK} strokeWidth="2" />
          <text x="64" y="68" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">
            60°
          </text>
          <text x="46" y="99" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">
            50°
          </text>
          <text x="82" y="99" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">
            70°
          </text>
          <text x="64" y="126" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            세 각 합 = 180°!
          </text>

          <rect x="126" y="34" width="100" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <line x1="176" y1="48" x2="156" y2="98" stroke={INK} strokeWidth="2.4" />
          <line x1="176" y1="48" x2="196" y2="98" stroke={INK} strokeWidth="2.4" />
          <circle cx="176" cy="46" r="4" fill="#FACC15" stroke={INK} strokeWidth="1.6" />
          <path d="M 156 98 A 24 24 0 0 0 196 98" fill="none" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="3 2" />
          <text x="176" y="126" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            컴퍼스로 길이 복사!
          </text>

          <Stickman x={52} y={176} scale={0.72} pose="happy" />
          <rect x="86" y="156" width="140" height="54" rx="2" fill="#FEFCE8" stroke={INK} strokeWidth="2.2" />
          <text x="156" y="179" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            각도 계산 + 길이 옮기기로
          </text>
          <text x="156" y="197" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">
            합동·대칭 도형을 똑같이 그려!
          </text>
        </svg>
      );
    }

    /* 02: 합동의 뜻 */
    case 'sym5_congruence_def': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            합동 = 모양·크기 같아서 100% 포개짐!
          </text>

          <rect x="16" y="34" width="208" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          {/* 왼쪽 삼각형 */}
          <polygon points="44,116 68,52 96,116" fill="#93C5FD" stroke={INK} strokeWidth="2.2" />
          <text x="70" y="131" textAnchor="middle" className="font-game" fontSize="9.8" fill="#1D4ED8">
            도형 가
          </text>

          <text x="118" y="90" textAnchor="middle" className="font-game" fontSize="16" fill="#DC2626">
            ≡
          </text>
          <text x="118" y="108" textAnchor="middle" className="font-game" fontSize="9" fill="#DC2626">
            합동!
          </text>

          {/* 오른쪽 삼각형 */}
          <polygon points="140,116 164,52 192,116" fill="#93C5FD" stroke={INK} strokeWidth="2.2" />
          <text x="166" y="131" textAnchor="middle" className="font-game" fontSize="9.8" fill="#1D4ED8">
            도형 나
          </text>

          <Stickman x={52} y={176} scale={0.74} pose="sunglasses" armR={[18, 2]} />
          <rect x="86" y="154" width="140" height="58" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="156" y="177" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            겹쳐 봤을 때 삐져나온 곳 0!
          </text>
          <text x="156" y="197" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            변 길이·각도·넓이 모두 같아!
          </text>
        </svg>
      );
    }

    /* 03: 대응점·대응변·대응각 */
    case 'sym5_congruence_parts': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#B45309">
            ★핵심★ 겹치는 짝꿍: 대응점·대응변·대응각!
          </text>

          <rect x="14" y="32" width="212" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          {/* 왼쪽 삼각형 ㄱㄴㄷ */}
          <polygon points="40,114 58,54 96,114" fill="#FEF08A" stroke={INK} strokeWidth="2.2" />
          <circle cx="58" cy="54" r="3.5" fill="#DC2626" />
          <text x="58" y="47" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            ㄱ
          </text>
          <text x="32" y="122" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            ㄴ
          </text>
          <text x="102" y="122" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            ㄷ
          </text>
          <text x="42" y="84" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
            6cm
          </text>

          {/* 오른쪽 삼각형 ㄹㅁㅂ */}
          <polygon points="140,114 158,54 196,114" fill="#FEF08A" stroke={INK} strokeWidth="2.2" />
          <circle cx="158" cy="54" r="3.5" fill="#DC2626" />
          <text x="158" y="47" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            ㄹ
          </text>
          <text x="132" y="122" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            ㅁ
          </text>
          <text x="202" y="122" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            ㅂ
          </text>
          <text x="142" y="84" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
            6cm
          </text>

          <rect x="16" y="154" width="208" height="62" rx="2" fill="#FEF3C7" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="174" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            대응점: (ㄱ↔ㄹ) (ㄴ↔ㅁ) (ㄷ↔ㅂ)
          </text>
          <text x="120" y="191" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            대응변 길이 = | 대응각 크기 = !
          </text>
          <text x="120" y="207" textAnchor="middle" className="font-game" fontSize="9.2" fill="#475569">
            겹치는 순서대로 이름 짝지어 쓰기!
          </text>
        </svg>
      );
    }

    /* 04: 돌리거나 뒤집어도 합동 함정 */
    case 'sym5_congruence_turn_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            주의! 방향이 뒤집혀도 크기·모양 같으면 합동!
          </text>

          <rect x="16" y="34" width="208" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          {/* 왼쪽 직각삼각형 */}
          <polygon points="36,118 36,54 88,118" fill="#93C5FD" stroke={INK} strokeWidth="2" />
          <polyline points="36,110 44,110 44,118" fill="none" stroke={INK} strokeWidth="1.6" />

          <text x="116" y="88" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            뒤집고 돌림!
          </text>
          <path d="M 98 96 L 132 96" stroke="#047857" strokeWidth="2" />
          <polygon points="129,92 136,96 129,100" fill="#047857" />

          {/* 오른쪽 거꾸로 뒤집힌 직각삼각형 */}
          <polygon points="204,54 204,118 152,54" fill="#93C5FD" stroke={INK} strokeWidth="2" />
          <polyline points="204,62 196,62 196,54" fill="none" stroke={INK} strokeWidth="1.6" />

          <Stickman x={48} y={176} scale={0.72} pose="panic" />
          <rect x="80" y="152" width="146" height="60" rx="2" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" />
          <text x="153" y="175" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            밀기·뒤집기·돌리기 OK!
          </text>
          <text x="153" y="195" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            오려서 포개질 수 있으면 무조건 합동!
          </text>
        </svg>
      );
    }

    /* 05: 삼각형 합동 결정 조건 3가지 */
    case 'sym5_triangle_3_conditions': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            똑같은 삼각형이 그려지는 3가지 조건!
          </text>

          {/* 1. 세 변 */}
          <rect x="14" y="34" width="66" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <polygon points="47,50 24,96 70,96" fill="#A7F3D0" stroke="#DC2626" strokeWidth="2.2" />
          <text x="47" y="118" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            ① 세 변 길이
          </text>
          <text x="47" y="135" textAnchor="middle" className="font-game" fontSize="8.8" fill="#475569">
            (변·변·변)
          </text>

          {/* 2. 두 변과 끼인각 */}
          <rect x="87" y="34" width="66" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <polygon points="120,50 97,96 143,96" fill="#A7F3D0" stroke={INK} strokeWidth="1.6" />
          <polyline points="120,50 97,96 143,96" fill="none" stroke="#1D4ED8" strokeWidth="2.4" />
          <circle cx="97" cy="96" r="4" fill="#FACC15" stroke={INK} strokeWidth="1.4" />
          <text x="120" y="118" textAnchor="middle" className="font-game" fontSize="9.8" fill="#1D4ED8">
            ② 두 변+끼인각
          </text>
          <text x="120" y="135" textAnchor="middle" className="font-game" fontSize="8.8" fill="#475569">
            (사이각 필수!)
          </text>

          {/* 3. 한 변과 양 끝 각 */}
          <rect x="160" y="34" width="66" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <polygon points="193,50 170,96 216,96" fill="#A7F3D0" stroke={INK} strokeWidth="1.6" />
          <line x1="170" y1="96" x2="216" y2="96" stroke="#047857" strokeWidth="2.8" />
          <circle cx="170" cy="96" r="4" fill="#FACC15" stroke={INK} strokeWidth="1.4" />
          <circle cx="216" cy="96" r="4" fill="#FACC15" stroke={INK} strokeWidth="1.4" />
          <text x="193" y="118" textAnchor="middle" className="font-game" fontSize="9.8" fill="#047857">
            ③ 한 변+양끝각
          </text>
          <text x="193" y="135" textAnchor="middle" className="font-game" fontSize="8.8" fill="#475569">
            (변 양옆 각!)
          </text>

          <rect x="16" y="160" width="208" height="54" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="182" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">
            3가지 조건 중 하나만 딱 주어지면
          </text>
          <text x="120" y="200" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            누가 그려도 전부 100% 합동 삼각형 완성!
          </text>
        </svg>
      );
    }

    /* 06: 세 각만 같으면 합동 아님 함정 */
    case 'sym5_three_angles_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            주의! 세 각이 모두 같아도 합동이 아니다!!
          </text>

          <rect x="16" y="34" width="208" height="106" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          {/* 작은 정삼각형 */}
          <polygon points="56,64 34,104 78,104" fill="#FECACA" stroke={INK} strokeWidth="2" />
          <text x="56" y="122" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>
            60°, 60°, 60° (3cm)
          </text>

          <text x="108" y="88" textAnchor="middle" className="font-game" fontSize="18" fill="#DC2626">
            ≠
          </text>

          {/* 큰 정삼각형 */}
          <polygon points="168,42 128,112 208,112" fill="#FCA5A5" stroke={INK} strokeWidth="2" />
          <text x="168" y="128" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">
            60°, 60°, 60° (8cm)
          </text>

          <Stickman x={46} y={176} scale={0.72} pose="crying" />
          <rect x="78" y="152" width="148" height="60" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="152" y="175" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            모양은 같아도 크기가 다름!
          </text>
          <text x="152" y="195" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            합동이 되려면 변 길이 최소 1개 필수!
          </text>
        </svg>
      );
    }

    /* 07: 선대칭도형과 대칭축 */
    case 'sym5_line_sym_def': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            선대칭도형 — 대칭축 따라 반으로 딱 접기!
          </text>

          <rect x="20" y="34" width="200" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          {/* 나비/데칼코마니 도형 */}
          <path
            d="M 120 56 C 95 40, 56 54, 66 86 C 72 104, 80 128, 120 120 C 160 128, 168 104, 174 86 C 184 54, 145 40, 120 56 Z"
            fill="#BFDBFE"
            stroke={INK}
            strokeWidth="2.2"
          />
          <line x1="120" y1="38" x2="120" y2="140" stroke="#DC2626" strokeWidth="2.6" strokeDasharray="5 3" />
          <text x="166" y="49" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            ← 대칭축!
          </text>

          <Stickman x={54} y={180} scale={0.72} pose="happy" />
          <rect x="90" y="160" width="136" height="52" rx="2" fill="#FEFCE8" stroke={INK} strokeWidth="2" />
          <text x="158" y="182" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            반으로 접었을 때 100% 겹침!
          </text>
          <text x="158" y="200" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            접는 직선 = 대칭축!
          </text>
        </svg>
      );
    }

    /* 08: 선대칭 성질 수직 & 같은 거리 */
    case 'sym5_line_sym_prop': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            선대칭 성질: 수직(⊥) + 대칭축까지 거리 같음!
          </text>

          <rect x="20" y="34" width="200" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <polygon points="120,46 58,92 84,132 156,132 182,92" fill="#D1FAE5" stroke={INK} strokeWidth="2" />
          <line x1="120" y1="38" x2="120" y2="142" stroke="#DC2626" strokeWidth="2.4" strokeDasharray="4 3" />

          {/* 대응점 이은 선분 + 수직 표시 */}
          <line x1="58" y1="92" x2="182" y2="92" stroke="#1D4ED8" strokeWidth="2.2" />
          <polyline points="120,84 128,84 128,92" fill="none" stroke="#DC2626" strokeWidth="1.8" />
          <circle cx="58" cy="92" r="4" fill="#1D4ED8" />
          <circle cx="182" cy="92" r="4" fill="#1D4ED8" />
          <text x="88" y="86" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">
            3칸
          </text>
          <text x="152" y="86" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">
            3칸
          </text>

          <rect x="16" y="160" width="208" height="54" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="182" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">
            ① 대응점 이은 선분 ⊥ 대칭축 (90° 직각!)
          </text>
          <text x="120" y="201" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">
            ② 대칭축에서 양쪽 대응점 거리 똑같아!
          </text>
        </svg>
      );
    }

    /* 09: 대칭축 개수 & 직사각형 대각선 함정 */
    case 'sym5_line_sym_count_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            주의! 직사각형 대각선은 대칭축이 아님!!
          </text>

          {/* 직사각형 대각선 함정 */}
          <rect x="14" y="34" width="102" height="108" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <text x="65" y="51" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
            직사각형 (2개뿐!)
          </text>
          <rect x="28" y="64" width="74" height="44" fill="#FEE2E2" stroke={INK} strokeWidth="2" />
          <line x1="65" y1="58" x2="65" y2="114" stroke="#059669" strokeWidth="1.8" />
          <line x1="22" y1="86" x2="108" y2="86" stroke="#059669" strokeWidth="1.8" />
          <line x1="28" y1="64" x2="102" y2="108" stroke="#EF4444" strokeWidth="2" strokeDasharray="3 2" />
          <text x="65" y="132" textAnchor="middle" className="font-game" fontSize="9" fill="#DC2626">
            대각선 접으면 어긋남 ✕
          </text>

          {/* 정다각형 대칭축 */}
          <rect x="124" y="34" width="102" height="108" rx="2" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" />
          <text x="175" y="51" textAnchor="middle" className="font-game" fontSize="9.8" fill="#047857">
            도형별 대칭축 수
          </text>
          <text x="175" y="72" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            정삼각형 = 3개
          </text>
          <text x="175" y="90" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            정사각형 = 4개
          </text>
          <text x="175" y="108" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            마름모 = 2개
          </text>
          <text x="175" y="128" textAnchor="middle" className="font-game" fontSize="9.8" fill="#1D4ED8">
            원 = 무수히 많음!
          </text>

          <Stickman x={46} y={176} scale={0.7} pose="panic" />
          <rect x="78" y="156" width="148" height="56" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            정사각형(4개) ≠ 직사각형(2개)!
          </text>
          <text x="152" y="198" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            직사각형은 가로·세로 딱 2개만!
          </text>
        </svg>
      );
    }

    /* 10: 점대칭도형 */
    case 'sym5_point_sym_def': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            점대칭도형 — 중심 기준 180° 회전!
          </text>

          <rect x="18" y="34" width="204" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          {/* 평행사변형 + 대칭의 중심 */}
          <polygon points="74,122 98,58 166,58 142,122" fill="#DBEAFE" stroke={INK} strokeWidth="2.2" />
          <circle cx="120" cy="90" r="4.5" fill="#DC2626" stroke={INK} strokeWidth="1.4" />
          {/* 회전 화살표 */}
          <path d="M 152 44 C 176 52, 186 78, 174 102" fill="none" stroke="#DC2626" strokeWidth="2.2" />
          <polygon points="170,99 178,105 178,96" fill="#DC2626" />
          <text x="192" y="68" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            180°
          </text>
          <text x="120" y="139" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
            빨간 점 = 대칭의 중심!
          </text>

          <Stickman x={54} y={180} scale={0.72} pose="sunglasses" />
          <rect x="90" y="160" width="136" height="52" rx="2" fill="#FEFCE8" stroke={INK} strokeWidth="2" />
          <text x="158" y="182" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">
            거꾸로(180°) 뒤집어도 똑같아!
          </text>
          <text x="158" y="200" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            바람개비·알파벳 S·Z·N·평행사변형!
          </text>
        </svg>
      );
    }

    /* 11: 점대칭 성질 */
    case 'sym5_point_sym_prop': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            점대칭 성질: 대칭의 중심이 선분을 이등분!
          </text>

          <rect x="20" y="34" width="200" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <polygon points="62,126 94,54 178,54 146,126" fill="#D1FAE5" stroke={INK} strokeWidth="2" />
          <line x1="62" y1="126" x2="178" y2="54" stroke="#1D4ED8" strokeWidth="2" />
          <line x1="94" y1="54" x2="146" y2="126" stroke="#047857" strokeWidth="2" />
          <circle cx="120" cy="90" r="4.8" fill="#DC2626" stroke={INK} strokeWidth="1.5" />
          <text x="86" y="102" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">
            4cm
          </text>
          <text x="154" y="79" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">
            4cm
          </text>

          <rect x="16" y="160" width="208" height="54" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="182" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">
            대응점 이은 선분은 대칭의 중심을 지나며
          </text>
          <text x="120" y="201" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">
            중심에서 양쪽 끝까지 길이가 똑같이 반띵!
          </text>
        </svg>
      );
    }

    /* 12: 선대칭 vs 점대칭 도형 표 */
    case 'sym5_line_vs_point_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="20" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            ★시험 1순위★ 선대칭 vs 점대칭 구분 표!
          </text>

          <rect x="14" y="30" width="212" height="148" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <line x1="14" y1="54" x2="226" y2="54" stroke={INK} strokeWidth="1.8" />
          <line x1="112" y1="30" x2="112" y2="178" stroke={INK} strokeWidth="1.6" />
          <line x1="168" y1="30" x2="168" y2="178" stroke={INK} strokeWidth="1.6" />

          <text x="63" y="46" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            도형 이름
          </text>
          <text x="140" y="46" textAnchor="middle" className="font-game" fontSize="9.8" fill="#1D4ED8">
            선대칭
          </text>
          <text x="197" y="46" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
            점대칭
          </text>

          {/* 정삼각형 */}
          <text x="63" y="75" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>
            정삼각·이등변
          </text>
          <text x="140" y="75" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            ⭕
          </text>
          <text x="197" y="75" textAnchor="middle" className="font-game" fontSize="11" fill="#EF4444">
            ✕
          </text>
          <line x1="14" y1="86" x2="226" y2="86" stroke="#E2E8F0" strokeWidth="1.4" />

          {/* 평행사변형 */}
          <text x="63" y="108" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">
            평행사변형·S·Z
          </text>
          <text x="140" y="108" textAnchor="middle" className="font-game" fontSize="11" fill="#EF4444">
            ✕
          </text>
          <text x="197" y="108" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            ⭕
          </text>
          <line x1="14" y1="120" x2="226" y2="120" stroke="#E2E8F0" strokeWidth="1.4" />

          {/* 직사각형/마름모/원 */}
          <text x="63" y="146" textAnchor="middle" className="font-game" fontSize="9.2" fill="#6D28D9">
            직사각·마름모·정사각
          </text>
          <text x="63" y="162" textAnchor="middle" className="font-game" fontSize="9.2" fill="#6D28D9">
            정육각형·원
          </text>
          <text x="140" y="154" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            ⭕
          </text>
          <text x="197" y="154" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            ⭕
          </text>

          <rect x="16" y="186" width="208" height="30" rx="2" fill="#FEF3C7" stroke={INK} strokeWidth="2" />
          <text x="120" y="205" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
            평행사변형은 대칭축이 0개! 오직 점대칭만 ⭕!
          </text>
        </svg>
      );
    }

    /* 13: 모눈 선대칭 그리기 */
    case 'sym5_draw_line_sym': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#6D28D9">
            모눈종이 선대칭 그리기: 같은 칸 점프!
          </text>

          <rect x="30" y="34" width="180" height="120" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          {/* 격자선 */}
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <line key={`v${i}`} x1={30 + i * 20} y1="34" x2={30 + i * 20} y2="154" stroke="#E2E8F0" strokeWidth="1" />
          ))}
          {[1, 2, 3, 4, 5].map((i) => (
            <line key={`h${i}`} x1="30" y1={34 + i * 20} x2="210" y2={34 + i * 20} stroke="#E2E8F0" strokeWidth="1" />
          ))}
          {/* 대칭축 */}
          <line x1="120" y1="34" x2="120" y2="154" stroke="#DC2626" strokeWidth="2.4" />
          {/* 왼쪽 도형 */}
          <polyline points="120,54 70,74 90,134 120,134" fill="none" stroke="#1D4ED8" strokeWidth="2.6" />
          {/* 오른쪽 완성 */}
          <polyline points="120,54 170,74 150,134 120,134" fill="none" stroke="#059669" strokeWidth="2.6" strokeDasharray="4 2" />
          <circle cx="70" cy="74" r="3.5" fill="#1D4ED8" />
          <circle cx="170" cy="74" r="3.5" fill="#059669" />

          <rect x="16" y="166" width="208" height="48" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="186" textAnchor="middle" className="font-game" fontSize="10" fill="#6D28D9">
            ① 꼭짓점→축 칸 수 세기 ② 반대쪽 같은 칸 점 찍기
          </text>
          <text x="120" y="203" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            ③ 점끼리 차례로 이으면 완성!
          </text>
        </svg>
      );
    }

    /* 14: 모눈 점대칭 그리기 */
    case 'sym5_draw_point_sym': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#6D28D9">
            모눈종이 점대칭: 상하·좌우 둘 다 반대 점프!
          </text>

          <rect x="30" y="34" width="180" height="120" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <line key={`v${i}`} x1={30 + i * 20} y1="34" x2={30 + i * 20} y2="154" stroke="#E2E8F0" strokeWidth="1" />
          ))}
          {[1, 2, 3, 4, 5].map((i) => (
            <line key={`h${i}`} x1="30" y1={34 + i * 20} x2="210" y2={34 + i * 20} stroke="#E2E8F0" strokeWidth="1" />
          ))}

          {/* 대칭의 중심 */}
          <circle cx="120" cy="94" r="4.5" fill="#DC2626" />
          {/* 왼쪽 위 점 -> 오른쪽 아래 점 */}
          <circle cx="70" cy="54" r="4" fill="#1D4ED8" />
          <circle cx="170" cy="134" r="4" fill="#059669" />
          <line x1="70" y1="54" x2="170" y2="134" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="3 2" />

          <text x="70" y="48" textAnchor="middle" className="font-game" fontSize="8.8" fill="#1D4ED8">
            (←2.5, ↑2)
          </text>
          <text x="170" y="148" textAnchor="middle" className="font-game" fontSize="8.8" fill="#047857">
            (→2.5, ↓2)
          </text>

          <rect x="16" y="166" width="208" height="48" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="186" textAnchor="middle" className="font-game" fontSize="10" fill="#6D28D9">
            대칭의 중심에서 ‘왼쪽·위’로 갔으면
          </text>
          <text x="120" y="203" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            정반대 ‘오른쪽·아래’로 똑같이 점프!
          </text>
        </svg>
      );
    }

    /* 15: 대칭 도형 둘레·각도 구하기 */
    case 'sym5_angle_perimeter_find': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#6D28D9">
            반쪽 길이만 알면 전체 둘레 계산 1초 컷!
          </text>

          <rect x="18" y="34" width="204" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <polygon points="120,46 66,76 82,126 158,126 174,76" fill="#EDE9FE" stroke={INK} strokeWidth="2" />
          <line x1="120" y1="38" x2="120" y2="134" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 3" />
          <text x="84" y="57" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            5cm
          </text>
          <text x="62" y="106" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            7cm
          </text>
          <text x="100" y="122" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">
            3cm
          </text>
          <text x="140" y="122" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">
            3cm
          </text>

          <rect x="16" y="152" width="208" height="62" rx="2" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.2" />
          <text x="120" y="174" textAnchor="middle" className="font-game" fontSize="10.5" fill="#6D28D9">
            반쪽 변: 5 + 7 + 3 = 15cm!
          </text>
          <text x="120" y="198" textAnchor="middle" className="font-game" fontSize="12.5" fill="#DC2626">
            전체 둘레 = 15 × 2 = 30cm!
          </text>
        </svg>
      );
    }

    /* 16: 보스전 */
    case 'sym5_boss': {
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
            최종 보스! 합동과 대칭 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              한변 6cm
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              마름모 둘레?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              한각 70°
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              마주보는 각?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              180°−70°
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              이웃한 각?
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
            “대칭축 2개 &amp; 180° 점대칭 마름모!”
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

    case 'sym5_praise':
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
            5학년 2학기 3단원 완주!!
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
            멋진 도전자, 합동과 대칭 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            5-2 합동과 대칭 개념 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 대칭 마스터 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
