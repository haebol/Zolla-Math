import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface Graph3ComicSceneProps {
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

/** Pictograph J-man icon (supports big=10 / small=1 / king=100) */
const JmanGraphIcon: React.FC<{
  x: number;
  y: number;
  scale?: number;
  fill?: string;
  crown?: boolean;
  sunglasses?: boolean;
}> = ({ x, y, scale = 1, fill = '#FDE047', crown = false, sunglasses = false }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {crown && (
      <polygon
        points="-7,-11 -5,-17 0,-13 5,-17 7,-11"
        fill="#FACC15"
        stroke={INK}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    )}
    {!crown && <LoopHair x={0} y={-11.5} color={INK} />}
    <circle cx="0" cy="-4.5" r="7" fill={fill} stroke={INK} strokeWidth="1.7" />
    {sunglasses ? (
      <>
        <rect x="-5.4" y="-6.6" width="4.5" height="2.6" rx="0.6" fill={INK} />
        <rect x="0.9" y="-6.6" width="4.5" height="2.6" rx="0.6" fill={INK} />
        <line x1="-0.9" y1="-5.3" x2="0.9" y2="-5.3" stroke={INK} strokeWidth="1.1" />
      </>
    ) : (
      <>
        <circle cx="-2.3" cy="-5.3" r="1" fill={INK} />
        <circle cx="2.3" cy="-5.3" r="1" fill={INK} />
      </>
    )}
    <path d="M -2.2 -1.8 Q 0 0 2.2 -1.8" fill="none" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
    <line x1="0" y1="2.5" x2="0" y2="11" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
    <line x1="-5.5" y1="6.2" x2="5.5" y2="6.2" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
    <line x1="0" y1="11" x2="-4" y2="16.5" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
    <line x1="0" y1="11" x2="4" y2="16.5" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
  </g>
);

export const Graph3ComicScene: React.FC<Graph3ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const isBw = inkMode === 'bw_worksheet';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'graph3_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "표정리·그래프뜻 (4장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "그리기·자료해석 (4장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "범례·합계검산 (3장)"
        },
        {
          color: "#EA580C",
          tag: "함정·도전",
          rank: "★★★ SR",
          desc: "큰·작은그림함정 (4장)"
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
            순서: 표정리 → 그림그래프 → 비교·완주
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

    case 'graph3_prereq_table': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.5" />

          <rect x="12" y="10" width="216" height="28" rx="7" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="29" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#B45309'}>
            2학년 복습: 正(바를 정) = 5명!
          </text>

          {/* Table with tally marks */}
          <rect x="14" y="46" width="142" height="122" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <line x1="14" y1="74" x2="156" y2="74" stroke={INK} strokeWidth="1.8" />
          <line x1="58" y1="46" x2="58" y2="168" stroke={INK} strokeWidth="1.8" />
          <line x1="118" y1="46" x2="118" y2="168" stroke={INK} strokeWidth="1.8" />
          <line x1="14" y1="120" x2="156" y2="120" stroke={INK} strokeWidth="1.8" />

          <text x="36" y="64" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>과일</text>
          <text x="88" y="64" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>세기(正)</text>
          <text x="137" y="64" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>수</text>

          <text x="36" y="102" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">딸기</text>
          <text x="88" y="104" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>正 正 下</text>
          <text x="137" y="102" textAnchor="middle" className="font-game" fontSize="14" fill="#1D4ED8">13</text>

          <text x="36" y="148" textAnchor="middle" className="font-game" fontSize="12" fill="#D97706">귤</text>
          <text x="88" y="150" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>正 二</text>
          <text x="137" y="148" textAnchor="middle" className="font-game" fontSize="14" fill="#1D4ED8">7</text>

          {/* Formula pill */}
          <rect x="14" y="172" width="142" height="18" rx="5" fill={softBg('#FEF3C7')} stroke={INK} strokeWidth="1.4" />
          <text x="85" y="185" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            正(5)+正(5)+下(3) = 13명!
          </text>

          {/* J-man counting on fingers */}
          <Stickman x={198} y={126} scale={0.95} pose="happy" armL={[-16, 8]} armR={[14, 18]} />
          <rect x="160" y="48" width="72" height="44" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="196" y="66" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>5개마다</text>
          <text x="196" y="82" textAnchor="middle" className="font-game" fontSize="12.5" fill="#DC2626">正 1글자!</text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            하나씩 세지 말고 5개씩 묶으면 안 틀려!
          </text>
        </svg>
      );
    }

    /* 02: 자료 모으기 & 조사 3원칙 */
    case 'graph3_survey_rules': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.5" />

          {/* Reporter J-man */}
          <Stickman x={52} y={124} scale={0.96} pose="sunglasses" armL={[-12, 22]} armR={[20, 6]} />
          {/* Microphone */}
          <line x1="72" y1="130" x2="86" y2="112" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <circle cx="88" cy="109" r="5.5" fill={softBg('#FACC15')} stroke={INK} strokeWidth="1.8" />

          {/* Speech bubble */}
          <rect x="14" y="14" width="112" height="40" rx="9" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="70" y="31" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            무슨 동물 좋아해?
          </text>
          <text x="70" y="46" textAnchor="middle" className="font-body" fontSize="10" fill={INK}>
            (스티커·손들기·쪽지!)
          </text>

          {/* 3 Rules Clipboard */}
          <rect x="114" y="54" width="114" height="126" rx="9" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <rect x="146" y="46" width="50" height="14" rx="4" fill={softBg('#93C5FD')} stroke={INK} strokeWidth="1.8" />
          <text x="171" y="74" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            조사 3원칙
          </text>
          <line x1="124" y1="81" x2="218" y2="81" stroke="#CBD5E1" strokeWidth="1.5" />

          <rect x="122" y="90" width="98" height="24" rx="5" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="1.3" />
          <text x="171" y="106" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            ① 1명 = 1표만!
          </text>

          <rect x="122" y="120" width="98" height="24" rx="5" fill={softBg('#DCFCE7')} stroke={INK} strokeWidth="1.3" />
          <text x="171" y="136" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            ② 빠짐없이 다!
          </text>

          <rect x="122" y="150" width="98" height="24" rx="5" fill={softBg('#FEF3C7')} stroke={INK} strokeWidth="1.3" />
          <text x="171" y="166" textAnchor="middle" className="font-game" fontSize="11" fill="#B45309">
            ③ 중복은 절대 NO!
          </text>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            한 사람당 딱 한 번만 정확하게!
          </text>
        </svg>
      );
    }

    /* 03: 합계 불일치 함정! */
    case 'graph3_tally_sum_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.5" />

          <rect x="12" y="10" width="216" height="28" rx="7" fill={softBg('#FEE2E2')} stroke="#DC2626" strokeWidth="2.2" />
          <text x="120" y="29" textAnchor="middle" className="font-game" fontSize="13.5" fill="#DC2626">
            경고! 전체 24명 ≠ 합계 22명?!
          </text>

          {/* Table showing sum error */}
          <rect x="14" y="48" width="136" height="122" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <line x1="14" y1="74" x2="150" y2="74" stroke={INK} strokeWidth="1.8" />
          <line x1="84" y1="48" x2="84" y2="170" stroke={INK} strokeWidth="1.8" />
          <line x1="14" y1="100" x2="150" y2="100" stroke="#CBD5E1" strokeWidth="1.4" />
          <line x1="14" y1="126" x2="150" y2="126" stroke="#CBD5E1" strokeWidth="1.4" />
          <line x1="14" y1="146" x2="150" y2="146" stroke={INK} strokeWidth="2" />

          <text x="49" y="65" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>간식</text>
          <text x="117" y="65" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>학생 수</text>

          <text x="49" y="92" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>떡볶이</text>
          <text x="117" y="92" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>10</text>
          <text x="49" y="117" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>치킨</text>
          <text x="117" y="117" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>7</text>
          <text x="49" y="140" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>피자</text>
          <text x="117" y="140" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>5</text>

          <rect x="16" y="147" width="132" height="21" fill={softBg('#FEE2E2')} />
          <text x="49" y="162" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">합계</text>
          <text x="117" y="162" textAnchor="middle" className="font-game" fontSize="12.5" fill="#DC2626">22 (땡!)</text>

          {/* Panic J-man */}
          <Stickman x={196} y={124} scale={0.95} pose="panic" armL={[-15, -4]} armR={[15, -4]} />
          <AngerMark x={212} y={96} />
          <rect x="156" y="48" width="76" height="44" rx="8" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.8" />
          <text x="194" y="66" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            앗! 2명이
          </text>
          <text x="194" y="82" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            증발했어!!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            표 완성 후엔 꼭 합계 = 전체 인원 확인!
          </text>
        </svg>
      );
    }

    /* 04: 표 vs 그림그래프 탄생! */
    case 'graph3_table_vs_pictograph': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.5" />

          {/* Left: Number Table */}
          <rect x="12" y="18" width="84" height="104" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="54" y="36" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>숫자 표</text>
          <line x1="12" y1="44" x2="96" y2="44" stroke={INK} strokeWidth="1.6" />
          <text x="54" y="64" textAnchor="middle" className="font-body" fontSize="11" fill={INK}>봄: 12명</text>
          <text x="54" y="84" textAnchor="middle" className="font-body" fontSize="11" fill={INK}>여름: 21명</text>
          <text x="54" y="104" textAnchor="middle" className="font-body" fontSize="11" fill={INK}>가을: 10명</text>

          {/* Arrow */}
          <path d="M 101 70 L 118 70" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
          <polygon points="116,64 125,70 116,76" fill="#F59E0B" />
          <text x="113" y="56" textAnchor="middle" className="font-game" fontSize="10" fill="#B45309">변신!</text>

          {/* Right: Pictograph */}
          <rect x="127" y="18" width="101" height="104" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="177" y="36" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">그림그래프</text>
          <line x1="127" y1="44" x2="228" y2="44" stroke={INK} strokeWidth="1.6" />

          <text x="140" y="64" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>봄</text>
          <JmanGraphIcon x={162} y={59} scale={0.72} fill={softBg('#FDE047')} />
          <JmanGraphIcon x={180} y={62} scale={0.44} fill={softBg('#BAE6FD')} />
          <JmanGraphIcon x={192} y={62} scale={0.44} fill={softBg('#BAE6FD')} />

          <text x="140" y="86" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">여름</text>
          <JmanGraphIcon x={162} y={81} scale={0.72} fill={softBg('#FDE047')} />
          <JmanGraphIcon x={180} y={81} scale={0.72} fill={softBg('#FDE047')} />
          <JmanGraphIcon x={198} y={84} scale={0.44} fill={softBg('#BAE6FD')} />

          <text x="140" y="108" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>가을</text>
          <JmanGraphIcon x={162} y={103} scale={0.72} fill={softBg('#FDE047')} />

          {/* Hero J-man pointing */}
          <Stickman x={54} y={150} scale={0.82} pose="sunglasses" armL={[-12, 18]} armR={[18, 4]} />
          <rect x="86" y="134" width="142" height="44" rx="9" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="153" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            와! 여름이 압도적 1등!
          </text>
          <text x="157" y="170" textAnchor="middle" className="font-body" fontSize="10.5" fill={INK}>
            그림만 봐도 크기 차이가 한눈에 쏙!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            수를 그림으로 그린 = 그림그래프!
          </text>
        </svg>
      );
    }

    /* 05: 그림그래프 읽기 ① 큰 그림 10 · 작은 그림 1 */
    case 'graph3_read_two_sizes': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.5" />

          {/* Big pictograph box */}
          <rect x="12" y="12" width="216" height="96" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <line x1="12" y1="40" x2="228" y2="40" stroke={INK} strokeWidth="1.8" />
          <line x1="68" y1="12" x2="68" y2="108" stroke={INK} strokeWidth="1.8" />
          <text x="40" y="31" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>운동</text>
          <text x="148" y="31" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>좋아하는 학생 수</text>

          <text x="40" y="78" textAnchor="middle" className="font-game" fontSize="14" fill="#1D4ED8">줄넘기</text>
          <JmanGraphIcon x={92} y={71} scale={1.15} fill={softBg('#FDE047')} sunglasses />
          <JmanGraphIcon x={120} y={71} scale={1.15} fill={softBg('#FDE047')} sunglasses />
          <JmanGraphIcon x={150} y={78} scale={0.62} fill={softBg('#BAE6FD')} />
          <JmanGraphIcon x={168} y={78} scale={0.62} fill={softBg('#BAE6FD')} />
          <JmanGraphIcon x={186} y={78} scale={0.62} fill={softBg('#BAE6FD')} />

          {/* Count labels */}
          <text x="106" y="102" textAnchor="middle" className="font-game" fontSize="11" fill="#B45309">10 × 2 = 20</text>
          <text x="168" y="102" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">1 × 3 = 3</text>

          {/* Legend Box */}
          <rect x="132" y="116" width="96" height="58" rx="8" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="1.8" />
          <JmanGraphIcon x={152} y={134} scale={0.78} fill={softBg('#FDE047')} sunglasses />
          <text x="193" y="139" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>= 10명</text>
          <JmanGraphIcon x={152} y={159} scale={0.48} fill={softBg('#BAE6FD')} />
          <text x="193" y="163" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>= 1명</text>

          {/* Answer Box + Stickman */}
          <Stickman x={40} y={142} scale={0.82} pose="happy" armL={[-12, 16]} armR={[16, 6]} />
          <rect x="64" y="122" width="60" height="46" rx="8" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2" />
          <text x="94" y="142" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>합치면</text>
          <text x="94" y="160" textAnchor="middle" className="font-game" fontSize="15" fill="#1D4ED8">23명!</text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            큰 그림(10명) 2개 + 작은 그림(1명) 3개 = 23명!
          </text>
        </svg>
      );
    }

    /* 06: 함정! 큰 그림을 1로 세는 대참사! */
    case 'graph3_big_icon_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.5" />

          {/* Pictograph row */}
          <rect x="12" y="12" width="216" height="66" rx="9" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <JmanGraphIcon x={38} y={43} scale={1.15} fill={softBg('#FDE047')} sunglasses />
          <JmanGraphIcon x={68} y={43} scale={1.15} fill={softBg('#FDE047')} sunglasses />
          <JmanGraphIcon x={98} y={43} scale={1.15} fill={softBg('#FDE047')} sunglasses />
          <JmanGraphIcon x={130} y={50} scale={0.6} fill={softBg('#BAE6FD')} />
          <JmanGraphIcon x={148} y={50} scale={0.6} fill={softBg('#BAE6FD')} />

          <rect x="166" y="20" width="54" height="48" rx="6" fill={softBg('#FEF3C7')} stroke={INK} strokeWidth="1.5" />
          <text x="193" y="38" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>큰=10명</text>
          <text x="193" y="56" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>작=1명</text>

          {/* Left: Wrong Kid */}
          <rect x="12" y="88" width="102" height="90" rx="8" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2" />
          <text x="63" y="106" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            3 + 2 = 5명!!
          </text>
          <Stickman x={63} y={136} scale={0.7} pose="shock" armL={[-14, 0]} armR={[14, 0]} />
          <line x1="34" y1="92" x2="92" y2="112" stroke="#DC2626" strokeWidth="2.8" />
          <line x1="92" y1="92" x2="34" y2="112" stroke="#DC2626" strokeWidth="2.8" />

          {/* Right: Correct */}
          <rect x="126" y="88" width="102" height="90" rx="8" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="2" />
          <text x="177" y="107" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            30 + 2 = 32명!
          </text>
          <Stickman x={177} y={136} scale={0.7} pose="hero" armL={[-12, 14]} armR={[14, 2]} />

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            개수만 세면 땡! 큰 그림은 무조건 10씩 세자!
          </text>
        </svg>
      );
    }

    /* 07: 범례 변신! 100·10·1명 & 5·1명 */
    case 'graph3_legend_variants': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.5" />

          <rect x="12" y="10" width="216" height="28" rx="7" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="29" textAnchor="middle" className="font-game" fontSize="13" fill="#1D4ED8">
            그림 값은 항상 오른쪽 아래 범례에!
          </text>

          {/* Left: 100 · 10 · 1 */}
          <rect x="12" y="46" width="112" height="122" rx="9" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="68" y="65" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>패턴 A (세 자리)</text>
          <JmanGraphIcon x={34} y={92} scale={1.08} fill={softBg('#FACC15')} crown sunglasses />
          <text x="84" y="96" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">= 100명</text>
          <JmanGraphIcon x={34} y={126} scale={0.82} fill={softBg('#FDE047')} sunglasses />
          <text x="84" y="130" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">= 10명</text>
          <JmanGraphIcon x={34} y={152} scale={0.5} fill={softBg('#BAE6FD')} />
          <text x="84" y="156" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>= 1명</text>

          {/* Right: 5 · 1 */}
          <rect x="132" y="46" width="96" height="72" rx="9" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="180" y="65" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">패턴 B (주의!)</text>
          <JmanGraphIcon x={152} y={88} scale={0.82} fill={softBg('#A7F3D0')} />
          <text x="195" y="92" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">= 5명</text>
          <JmanGraphIcon x={152} y={108} scale={0.48} fill={softBg('#BAE6FD')} />
          <text x="195" y="112" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>= 1명</text>

          {/* Red highlight ring */}
          <ellipse cx="180" cy="88" rx="44" ry="20" fill="none" stroke="#EF4444" strokeWidth="2.2" strokeDasharray="4 2" />

          {/* J-man pointing */}
          <Stickman x={180} y={146} scale={0.74} pose="sunglasses" armL={[-16, 4]} armR={[14, 16]} />

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            문제 풀기 전 무조건 범례부터 동그라미!
          </text>
        </svg>
      );
    }

    /* 08: 필살! 그림 → 숫자 1초 변환 */
    case 'graph3_icon_to_number': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.5" />

          {/* Icons grouped */}
          <rect x="12" y="14" width="216" height="72" rx="9" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <rect x="18" y="20" width="110" height="60" rx="6" fill={softBg('#FEF9C3')} stroke="#D97706" strokeWidth="1.6" />
          <JmanGraphIcon x={38} y={48} scale={0.95} fill={softBg('#FDE047')} sunglasses />
          <JmanGraphIcon x={72} y={48} scale={0.95} fill={softBg('#FDE047')} sunglasses />
          <JmanGraphIcon x={106} y={48} scale={0.95} fill={softBg('#FDE047')} sunglasses />

          <rect x="134" y="20" width="88" height="60" rx="6" fill={softBg('#DBEAFE')} stroke="#2563EB" strokeWidth="1.6" />
          <JmanGraphIcon x={148} y={53} scale={0.54} fill={softBg('#BAE6FD')} />
          <JmanGraphIcon x={168} y={53} scale={0.54} fill={softBg('#BAE6FD')} />
          <JmanGraphIcon x={188} y={53} scale={0.54} fill={softBg('#BAE6FD')} />
          <JmanGraphIcon x={208} y={53} scale={0.54} fill={softBg('#BAE6FD')} />

          {/* Place-value arrows */}
          <path d="M 73 88 L 73 108" stroke="#D97706" strokeWidth="2.6" />
          <polygon points="68,106 73,114 78,106" fill="#D97706" />
          <path d="M 178 88 L 178 108" stroke="#2563EB" strokeWidth="2.6" />
          <polygon points="173,106 178,114 183,106" fill="#2563EB" />

          {/* Digit cards */}
          <rect x="44" y="116" width="58" height="58" rx="8" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.2" />
          <text x="73" y="132" textAnchor="middle" className="font-game" fontSize="10" fill="#B45309">십의 자리</text>
          <text x="73" y="164" textAnchor="middle" className="font-game" fontSize="28" fill="#B45309">3</text>

          <rect x="148" y="116" width="58" height="58" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.2" />
          <text x="177" y="132" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">일의 자리</text>
          <text x="177" y="164" textAnchor="middle" className="font-game" fontSize="28" fill="#1D4ED8">4</text>

          <text x="125" y="156" textAnchor="middle" className="font-game" fontSize="22" fill="#047857">→</text>

          <Stickman x={24} y={142} scale={0.68} pose="headband" armL={[-10, 14]} armR={[14, 6]} />

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            큰 3개·작은 4개 = 그대로 ‘34’ 1초 변환!
          </text>
        </svg>
      );
    }

    /* 09: 그림그래프 그리기 3단계 */
    case 'graph3_draw_steps': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.5" />

          {/* Step 1 */}
          <rect x="12" y="14" width="216" height="46" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <rect x="18" y="20" width="44" height="34" rx="6" fill={softBg('#DBEAFE')} stroke="#2563EB" strokeWidth="1.5" />
          <text x="40" y="42" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">1단계</text>
          <text x="140" y="34" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            그림 크기 정하기 (큰 10 · 작은 1)
          </text>
          <text x="140" y="51" textAnchor="middle" className="font-body" fontSize="10.5" fill="#475569">
            24명 → 큰 그림 2개 + 작은 그림 4개!
          </text>

          {/* Step 2 */}
          <rect x="12" y="68" width="216" height="52" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <rect x="18" y="75" width="44" height="38" rx="6" fill={softBg('#FEF3C7')} stroke="#D97706" strokeWidth="1.5" />
          <text x="40" y="99" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">2단계</text>
          <JmanGraphIcon x={84} y={91} scale={0.78} fill={softBg('#FDE047')} sunglasses />
          <JmanGraphIcon x={108} y={91} scale={0.78} fill={softBg('#FDE047')} sunglasses />
          <JmanGraphIcon x={132} y={96} scale={0.48} fill={softBg('#BAE6FD')} />
          <JmanGraphIcon x={148} y={96} scale={0.48} fill={softBg('#BAE6FD')} />
          <JmanGraphIcon x={164} y={96} scale={0.48} fill={softBg('#BAE6FD')} />
          <JmanGraphIcon x={180} y={96} scale={0.48} fill={softBg('#BAE6FD')} />
          <text x="208" y="99" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">나란히!</text>

          {/* Step 3 */}
          <rect x="12" y="128" width="146" height="52" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <rect x="18" y="135" width="44" height="38" rx="6" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="1.5" />
          <text x="40" y="159" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">3단계</text>
          <text x="108" y="151" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>제목 + 범례</text>
          <text x="108" y="168" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">꼭 적어 넣기!</text>

          <Stickman x={196} y={142} scale={0.82} pose="happy" armL={[-16, 12]} armR={[14, 18]} />

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            그림 크기 정하고 → 나란히 그리고 → 제목·범례!
          </text>
        </svg>
      );
    }

    /* 10: 30명 · 5명 그릴 때 0 함정! */
    case 'graph3_zero_remainder_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.5" />

          {/* Row 1: 30명 */}
          <rect x="12" y="16" width="216" height="70" rx="9" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <rect x="18" y="24" width="46" height="54" rx="6" fill={softBg('#FEF3C7')} stroke="#D97706" strokeWidth="1.6" />
          <text x="41" y="57" textAnchor="middle" className="font-game" fontSize="15" fill="#B45309">30명</text>

          <JmanGraphIcon x={90} y={49} scale={1.05} fill={softBg('#FDE047')} sunglasses />
          <JmanGraphIcon x={120} y={49} scale={1.05} fill={softBg('#FDE047')} sunglasses />
          <JmanGraphIcon x={150} y={49} scale={1.05} fill={softBg('#FDE047')} sunglasses />
          <rect x="172" y="28" width="48" height="46" rx="6" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3 2" />
          <text x="196" y="49" textAnchor="middle" className="font-game" fontSize="10" fill="#64748B">작은 0개</text>
          <text x="196" y="64" textAnchor="middle" className="font-game" fontSize="10" fill="#64748B">(빈칸!)</text>

          {/* Row 2: 5명 */}
          <rect x="12" y="96" width="216" height="72" rx="9" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <rect x="18" y="104" width="46" height="56" rx="6" fill={softBg('#DBEAFE')} stroke="#2563EB" strokeWidth="1.6" />
          <text x="41" y="138" textAnchor="middle" className="font-game" fontSize="15" fill="#1D4ED8">5명</text>

          <rect x="72" y="108" width="44" height="48" rx="6" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3 2" />
          <text x="94" y="130" textAnchor="middle" className="font-game" fontSize="9.5" fill="#64748B">큰 0개</text>
          <text x="94" y="144" textAnchor="middle" className="font-game" fontSize="9.5" fill="#64748B">(안그림)</text>

          <JmanGraphIcon x={132} y={134} scale={0.56} fill={softBg('#BAE6FD')} />
          <JmanGraphIcon x={151} y={134} scale={0.56} fill={softBg('#BAE6FD')} />
          <JmanGraphIcon x={170} y={134} scale={0.56} fill={softBg('#BAE6FD')} />
          <JmanGraphIcon x={189} y={134} scale={0.56} fill={softBg('#BAE6FD')} />
          <JmanGraphIcon x={208} y={134} scale={0.56} fill={softBg('#BAE6FD')} />

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            자리가 0이면? 그 크기 그림은 0개(안 그려)!
          </text>
        </svg>
      );
    }

    /* 11: 그림 크기 뒤죽박죽 금지! */
    case 'graph3_icon_size_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.5" />

          {/* Bad example */}
          <rect x="12" y="14" width="216" height="78" rx="9" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.2" />
          <text x="44" y="42" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">장난 그만!</text>
          <JmanGraphIcon x={96} y={50} scale={0.65} fill={softBg('#FDE047')} />
          <JmanGraphIcon x={130} y={44} scale={1.45} fill={softBg('#FCA5A5')} sunglasses />
          <JmanGraphIcon x={172} y={52} scale={0.45} fill={softBg('#FDE047')} />
          <text x="206" y="54" textAnchor="middle" className="font-game" fontSize="18" fill="#DC2626">X</text>

          {/* Good example */}
          <rect x="12" y="100" width="144" height="78" rx="9" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="2.2" />
          <text x="84" y="120" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            같은 값 = 같은 크기!
          </text>
          <JmanGraphIcon x={44} y={148} scale={0.95} fill={softBg('#FDE047')} sunglasses />
          <JmanGraphIcon x={76} y={148} scale={0.95} fill={softBg('#FDE047')} sunglasses />
          <JmanGraphIcon x={108} y={148} scale={0.95} fill={softBg('#FDE047')} sunglasses />
          <text x="136" y="154" textAnchor="middle" className="font-game" fontSize="16" fill="#059669">O</text>

          <Stickman x={196} y={136} scale={0.82} pose="panic" armL={[-14, 0]} armR={[14, 0]} />
          <AngerMark x={212} y={108} />

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            같은 단위 그림은 크기·모양을 똑같이 그려야 해!
          </text>
        </svg>
      );
    }

    /* 12: 몇 명 더 많을까? 차이 1초 구하기 */
    case 'graph3_compare_diff': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.5" />

          <rect x="12" y="12" width="216" height="96" rx="9" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <line x1="12" y1="60" x2="228" y2="60" stroke="#CBD5E1" strokeWidth="1.6" />

          {/* Apple: 34 */}
          <text x="34" y="40" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">사과</text>
          <JmanGraphIcon x={68} y={35} scale={0.8} fill={softBg('#FDE047')} sunglasses />
          <JmanGraphIcon x={94} y={35} scale={0.8} fill={softBg('#FDE047')} sunglasses />
          <JmanGraphIcon x={120} y={35} scale={0.8} fill={softBg('#FDE047')} sunglasses />
          <JmanGraphIcon x={144} y={40} scale={0.48} fill={softBg('#BAE6FD')} />
          <JmanGraphIcon x={158} y={40} scale={0.48} fill={softBg('#BAE6FD')} />
          <JmanGraphIcon x={172} y={40} scale={0.48} fill={softBg('#BAE6FD')} />
          <JmanGraphIcon x={186} y={40} scale={0.48} fill={softBg('#BAE6FD')} />
          <text x="210" y="41" textAnchor="middle" className="font-game" fontSize="13" fill="#DC2626">34</text>

          {/* Strawberry: 18 */}
          <text x="34" y="88" textAnchor="middle" className="font-game" fontSize="12" fill="#2563EB">딸기</text>
          <JmanGraphIcon x={68} y={83} scale={0.8} fill={softBg('#FDE047')} sunglasses />
          <text x="128" y="87" textAnchor="middle" className="font-game" fontSize="11" fill="#2563EB">
            + 작은 8개
          </text>
          <text x="210" y="89" textAnchor="middle" className="font-game" fontSize="13" fill="#2563EB">18</text>

          {/* Pair cancel line */}
          <line x1="58" y1="22" x2="78" y2="96" stroke="#94A3B8" strokeWidth="2.2" strokeDasharray="3 2" />

          {/* Subtraction Equation Card */}
          <rect x="12" y="118" width="154" height="60" rx="9" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
          <text x="89" y="140" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            사과 − 딸기 = 차이!
          </text>
          <text x="89" y="164" textAnchor="middle" className="font-game" fontSize="16" fill="#047857">
            34 − 18 = 16명!
          </text>

          <Stickman x={198} y={136} scale={0.82} pose="headband" armL={[-16, 10]} armR={[14, 16]} />

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            둘 다 숫자로 먼저 바꾸고 빼면 실수 제로!
          </text>
        </svg>
      );
    }

    /* 13: 빈칸 추론! 합계에서 빼서 채우기 */
    case 'graph3_missing_row_puzzle': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.5" />

          <rect x="12" y="12" width="216" height="108" rx="9" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <line x1="12" y1="38" x2="228" y2="38" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="12" y1="64" x2="228" y2="64" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="12" y1="92" x2="228" y2="92" stroke={INK} strokeWidth="2" />

          <text x="48" y="30" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>1반: 21명</text>
          <JmanGraphIcon x={112} y={24} scale={0.62} fill={softBg('#FDE047')} />
          <JmanGraphIcon x={132} y={24} scale={0.62} fill={softBg('#FDE047')} />
          <JmanGraphIcon x={150} y={27} scale={0.4} fill={softBg('#BAE6FD')} />

          <text x="48" y="56" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>2반: 14명</text>
          <JmanGraphIcon x={112} y={50} scale={0.62} fill={softBg('#FDE047')} />
          <text x="150" y="56" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>+ 작은4</text>

          <rect x="14" y="65" width="212" height="26" fill={softBg('#FEF9C3')} />
          <text x="48" y="83" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">3반: ? 명</text>
          <text x="154" y="83" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            [ 큰 1개 + 작은 5개 = 15명! ]
          </text>

          <text x="120" y="111" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            전체 합계: 50명 (고정!)
          </text>

          <rect x="12" y="128" width="150" height="50" rx="8" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
          <text x="87" y="148" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            50 − (21 + 14) = 15명!
          </text>
          <text x="87" y="167" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            그 다음 15명 그림을 그려!
          </text>

          <Stickman x={198} y={136} scale={0.82} pose="think" armL={[-12, 16]} armR={[10, 8]} />

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            빈칸은 전체 합계에서 나머지 칸을 다 빼!
          </text>
        </svg>
      );
    }

    /* 14: 쪽지 → 표(正) → 그림그래프 3단 변신 */
    case 'graph3_data_to_table_to_graph': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.5" />

          {/* Step 1: Messy notes */}
          <rect x="10" y="20" width="62" height="96" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="41" y="38" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">① 쪽지</text>
          <text x="41" y="58" textAnchor="middle" className="font-body" fontSize="10" fill={INK}>토끼 개</text>
          <text x="41" y="75" textAnchor="middle" className="font-body" fontSize="10" fill={INK}>고양이 개</text>
          <text x="41" y="92" textAnchor="middle" className="font-body" fontSize="10" fill={INK}>개 토끼...</text>

          <text x="80" y="72" textAnchor="middle" className="font-game" fontSize="15" fill="#7C3AED">→</text>

          {/* Step 2: Table with 正 */}
          <rect x="88" y="20" width="66" height="96" rx="8" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2" />
          <text x="121" y="38" textAnchor="middle" className="font-game" fontSize="11" fill="#7C3AED">② 표(正)</text>
          <text x="121" y="60" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>개: 正正二</text>
          <text x="121" y="80" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">= 12명</text>
          <text x="121" y="102" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>고양이: 8명</text>

          <text x="162" y="72" textAnchor="middle" className="font-game" fontSize="15" fill="#7C3AED">→</text>

          {/* Step 3: Pictograph */}
          <rect x="170" y="20" width="60" height="96" rx="8" fill={softBg('#EDE9FE')} stroke={INK} strokeWidth="2" />
          <text x="200" y="38" textAnchor="middle" className="font-game" fontSize="10.5" fill="#5B21B6">③ 그래프</text>
          <JmanGraphIcon x={186} y={64} scale={0.72} fill={softBg('#FDE047')} />
          <JmanGraphIcon x={204} y={67} scale={0.44} fill={softBg('#BAE6FD')} />
          <JmanGraphIcon x={216} y={67} scale={0.44} fill={softBg('#BAE6FD')} />
          <text x="200" y="102" textAnchor="middle" className="font-game" fontSize="10.5" fill="#5B21B6">한눈에!</text>

          <Stickman x={52} y={146} scale={0.78} pose="sunglasses" armL={[-12, 16]} armR={[16, 4]} />
          <rect x="82" y="130" width="146" height="44" rx="8" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2" />
          <text x="155" y="149" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            지저분한 쪽지 지워가며
          </text>
          <text x="155" y="166" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            꼭 표(正) 먼저 거쳐 가자!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12.5" fill="#5B21B6">
            자료 → 표(正) → 그림그래프 3단 변신!
          </text>
        </svg>
      );
    }

    /* 15: 표 vs 그림그래프 언제 쓸까? */
    case 'graph3_choose_best_form': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.5" />

          {/* Left: 표 */}
          <rect x="12" y="16" width="102" height="106" rx="9" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.2" />
          <rect x="12" y="16" width="102" height="28" rx="7" fill={softBg('#DBEAFE')} stroke="#2563EB" strokeWidth="2" />
          <text x="63" y="35" textAnchor="middle" className="font-game" fontSize="13" fill="#1D4ED8">표가 최고!</text>
          <text x="63" y="64" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>① 정확한 숫자!</text>
          <text x="63" y="84" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>② 합계 알기!</text>
          <text x="63" y="106" textAnchor="middle" className="font-body" fontSize="10" fill="#475569">(영수증·성적표)</text>

          {/* Right: 그림그래프 */}
          <rect x="126" y="16" width="102" height="106" rx="9" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.2" />
          <rect x="126" y="16" width="102" height="28" rx="7" fill={softBg('#FEF3C7')} stroke="#D97706" strokeWidth="2" />
          <text x="177" y="35" textAnchor="middle" className="font-game" fontSize="12.5" fill="#B45309">그림그래프!</text>
          <text x="177" y="64" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>① 한눈에 비교!</text>
          <text x="177" y="84" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>② 누가 1등인지!</text>
          <text x="177" y="106" textAnchor="middle" className="font-body" fontSize="10" fill="#475569">(안내판·포스터)</text>

          <Stickman x={120} y={144} scale={0.78} pose="happy" armL={[-18, 6]} armR={[18, 6]} />

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            정확한 합계는 표 · 한눈에 비교는 그림그래프!
          </text>
        </svg>
      );
    }

    /* 16: 최종 보스! 100·10·1 두 마을 비교 */
    case 'graph3_boss': {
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
            최종 보스! 그림그래프 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              푸른마을
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="8.6" fill="#2563EB">
              왕2 대3 소4?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              노란마을
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="8.6" fill="#2563EB">
              왕1 대8 소5?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              두 마을 차
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              몇 명 차이?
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
            “왕100 · 대10 · 소1 자리 맞추기!”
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

    case 'graph3_praise':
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
            3학년 2학기 6단원 완주!!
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
            멋진 도전자, 그림그래프 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            3-2 자료와 그림그래프 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 자료 탐정 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
