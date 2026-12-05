import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface Quad4ComicSceneProps {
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

export const Quad4ComicScene: React.FC<Quad4ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'quad4_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "수선·평행·도형 (4장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "포함족보·대각선 (2장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "사다리·평행·마름 (4장)"
        },
        {
          color: "#EA580C",
          tag: "함정·도전",
          rank: "★★★ SR",
          desc: "OX함정·성질추리 (5장)"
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
            순서: 수직·평행 → 사각형족보 → 대각선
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

    case 'quad4_prereq_right_angle': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            직각(90°)이 모든 사각형의 열쇠!
          </text>

          {/* Rect */}
          <rect x="18" y="48" width="96" height="60" fill={softBg('#DBEAFE')} stroke="#1D4ED8" strokeWidth="2.4" />
          <polyline points="18,60 30,60 30,48" fill="none" stroke="#DC2626" strokeWidth="2" />
          <polyline points="102,48 102,60 114,60" fill="none" stroke="#DC2626" strokeWidth="2" />
          <text x="66" y="82" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            직사각형
          </text>
          <text x="66" y="126" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            네 각 모두 90°!
          </text>

          {/* Square */}
          <rect x="144" y="46" width="66" height="66" fill={softBg('#D1FAE5')} stroke="#047857" strokeWidth="2.4" />
          <polyline points="144,58 156,58 156,46" fill="none" stroke="#DC2626" strokeWidth="2" />
          <text x="177" y="84" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            정사각형
          </text>
          <text x="177" y="128" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            네 각 90° + 네 변 같음!
          </text>

          <Stickman x={52} y={145} scale={0.88} pose="sunglasses" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="90" y="142" width="138" height="42" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="159" y="160" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            ㄱ 표시 = 직각(90°)!
          </text>
          <text x="159" y="176" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            4학년에선 대각선·평행까지 배워!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            3학년 직각 기억이 4학년 사각형으로 이어진다!
          </text>
        </svg>
      );
    }

    /* 02: 수직과 수선 */
    case 'quad4_perp_meaning': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            수직 &amp; 수선 — 90°로 딱 만날 때!
          </text>

          <rect x="16" y="44" width="208" height="94" rx="2" fill={INK} />
          <rect x="13" y="41" width="208" height="94" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          <line x1="35" y1="98" x2="205" y2="98" stroke="#1D4ED8" strokeWidth="3.2" />
          <line x1="115" y1="50" x2="115" y2="128" stroke="#EA580C" strokeWidth="3.2" />
          <polyline points="115,83 130,83 130,98" fill="none" stroke="#DC2626" strokeWidth="2.4" />
          <text x="145" y="79" className="font-game" fontSize="12" fill="#DC2626">
            90°!
          </text>
          <text x="48" y="90" className="font-game" fontSize="11.5" fill="#1D4ED8">
            직선 가
          </text>
          <text x="132" y="62" className="font-game" fontSize="11.5" fill="#EA580C">
            직선 나 (수선!)
          </text>

          <Stickman x={50} y={145} scale={0.86} pose="happy" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="88" y="144" width="140" height="40" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="158" y="161" textAnchor="middle" className="font-game" fontSize="11" fill="#B45309">
            둘이 만나 이루는 각 = 90°!
          </text>
          <text x="158" y="177" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            가와 나는 서로 ‘수직’!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            90°만 되면 삐뚤게 돌아가 있어도 서로 수직이야!
          </text>
        </svg>
      );
    }

    /* 03: 삼각자로 수선 긋기 */
    case 'quad4_draw_perp_point': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#D1FAE5')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#065F46">
            점 ㄱ 지나는 수선 긋기 2스텝!
          </text>

          <rect x="15" y="45" width="210" height="94" rx="2" fill={INK} />
          <rect x="12" y="42" width="210" height="94" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          {/* Base line */}
          <line x1="25" y1="118" x2="205" y2="118" stroke={INK} strokeWidth="2.8" />
          {/* Set square */}
          <polygon points="118,118 118,56 178,118" fill={softBg('#FEF3C7')} stroke="#D97706" strokeWidth="2.2" opacity="0.9" />
          <polyline points="118,106 130,106 130,118" fill="none" stroke="#DC2626" strokeWidth="2" />
          {/* Drawn perpendicular */}
          <line x1="118" y1="48" x2="118" y2="132" stroke="#1D4ED8" strokeWidth="2.6" strokeDasharray="4 2" />
          <circle cx="118" cy="70" r="3.8" fill="#DC2626" />
          <text x="103" y="73" className="font-game" fontSize="11.5" fill="#DC2626">
            점 ㄱ
          </text>
          <text x="58" y="86" className="font-game" fontSize="10.5" fill="#047857">
            ① 밑변 딱!
          </text>
          <text x="180" y="86" className="font-game" fontSize="10.5" fill="#1D4ED8">
            ② 점까지 밀어!
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="hero" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="146" width="142" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="162" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            직각 변 하나를 선에 붙이고
          </text>
          <text x="157" y="177" textAnchor="middle" className="font-game" fontSize="10.8" fill="#1D4ED8">
            점 ㄱ에 맞춰 쭉 그으면 끝!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            점이 선 위에 있든 밖에 있든 방법은 똑같아!
          </text>
        </svg>
      );
    }

    /* 04: 평행과 평행선 */
    case 'quad4_parallel_meaning': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            한 직선에 수직인 두 직선 = 평행선!
          </text>

          <rect x="16" y="45" width="208" height="90" rx="2" fill={INK} />
          <rect x="13" y="42" width="208" height="90" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          {/* Transversal vertical */}
          <line x1="56" y1="48" x2="56" y2="126" stroke="#64748B" strokeWidth="2.4" />
          {/* Two parallel horizontal lines */}
          <line x1="25" y1="68" x2="205" y2="68" stroke="#1D4ED8" strokeWidth="3.2" />
          <line x1="25" y1="108" x2="205" y2="108" stroke="#1D4ED8" strokeWidth="3.2" />
          <polyline points="56,57 67,57 67,68" fill="none" stroke="#DC2626" strokeWidth="2" />
          <polyline points="56,97 67,97 67,108" fill="none" stroke="#DC2626" strokeWidth="2" />
          <text x="145" y="62" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            서로 평행! (영원히 안 만남)
          </text>
          <text x="145" y="92" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            🚂 기찻길처럼 나란히~
          </text>

          <Stickman x={50} y={145} scale={0.86} pose="sunglasses" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="88" y="143" width="140" height="40" rx="2" fill={softBg('#ECFDF5')} stroke="#059669" strokeWidth="2" />
          <text x="158" y="160" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            같은 기준선에 둘 다 90°면
          </text>
          <text x="158" y="176" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            둘은 무조건 평행선!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            끝까지 늘려도 절대 만나지 않는 두 직선이 평행선!
          </text>
        </svg>
      );
    }

    /* 05: 평행선 사이의 거리 */
    case 'quad4_parallel_distance': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            평행선 사이의 거리 = 어디서 재도 같다!
          </text>

          <rect x="16" y="44" width="208" height="90" rx="2" fill={INK} />
          <rect x="13" y="41" width="208" height="90" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          <line x1="26" y1="62" x2="208" y2="62" stroke="#1D4ED8" strokeWidth="3" />
          <line x1="26" y1="112" x2="208" y2="112" stroke="#1D4ED8" strokeWidth="3" />

          {/* 3 perpendicular segments */}
          {[58, 118, 178].map((px) => (
            <g key={px}>
              <line x1={px} y1="62" x2={px} y2="112" stroke="#DC2626" strokeWidth="2.6" />
              <polyline points={`${px},102 ${px + 9},102 ${px + 9},112`} fill="none" stroke="#DC2626" strokeWidth="1.8" />
              <text x={px + 18} y="91" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
                5cm
              </text>
            </g>
          ))}

          <Stickman x={50} y={145} scale={0.86} pose="happy" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="88" y="143" width="140" height="40" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="158" y="160" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            수선의 길이를 재면
          </text>
          <text x="158" y="176" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            왼쪽도 5cm! 오른쪽도 5cm!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            직각(90°)으로 똑바로 내린 수선만 거리로 인정!
          </text>
        </svg>
      );
    }

    /* 06: 빗금 거리 함정 */
    case 'quad4_parallel_slant_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEE2E2')} stroke="#DC2626" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            [함정] 빗금 4cm 재면 대참사!!
          </text>

          <rect x="16" y="44" width="208" height="92" rx="2" fill={INK} />
          <rect x="13" y="41" width="208" height="92" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          <line x1="25" y1="62" x2="208" y2="62" stroke={INK} strokeWidth="2.8" />
          <line x1="25" y1="112" x2="208" y2="112" stroke={INK} strokeWidth="2.8" />

          {/* Slanted wrong line */}
          <line x1="50" y1="62" x2="96" y2="112" stroke="#EF4444" strokeWidth="2.8" />
          <text x="58" y="96" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            4cm ❌
          </text>

          {/* True perpendicular line */}
          <line x1="154" y1="62" x2="154" y2="112" stroke="#047857" strokeWidth="3" />
          <polyline points="154,100 166,100 166,112" fill="none" stroke="#047857" strokeWidth="2.2" />
          <text x="182" y="92" textAnchor="middle" className="font-game" fontSize="13" fill="#047857">
            3cm ⭕
          </text>

          <Stickman x={50} y={145} scale={0.86} pose="crying" armL={[-13, 18]} armR={[14, 14]} />
          <rect x="88" y="143" width="140" height="40" rx="2" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2" />
          <text x="158" y="160" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            비스듬히 가면 더 길어져!
          </text>
          <text x="158" y="176" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            제일 짧은 90° 수선만 정답!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            90° 직각 표시 없는 선분은 절대 거리로 고르지 마!
          </text>
        </svg>
      );
    }

    /* 07: 사다리꼴 */
    case 'quad4_trapezoid': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            사다리꼴 — 평행한 변이 1쌍이라도 ⭕!
          </text>

          {/* Left: classic trapezoid */}
          <rect x="13" y="44" width="102" height="88" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <polygon points="38,60 88,60 104,106 24,106" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="2" />
          <line x1="38" y1="60" x2="88" y2="60" stroke="#DC2626" strokeWidth="3.2" />
          <line x1="24" y1="106" x2="104" y2="106" stroke="#DC2626" strokeWidth="3.2" />
          <text x="64" y="124" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            위아래 1쌍 평행 ⭕
          </text>

          {/* Right: tilted trapezoid */}
          <rect x="125" y="44" width="102" height="88" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <polygon points="145,56 145,112 204,96 190,62" fill={softBg('#D1FAE5')} stroke={INK} strokeWidth="2" />
          <line x1="145" y1="56" x2="145" y2="112" stroke="#1D4ED8" strokeWidth="3.2" />
          <text x="176" y="124" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            세워져도 평행 ⭕!
          </text>

          <Stickman x={50} y={145} scale={0.86} pose="sunglasses" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="88" y="143" width="140" height="40" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="158" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#B45309">
            2쌍 평행한 평행사변형도
          </text>
          <text x="158" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            ‘1쌍 이상’ 조건 통과 → 사다리꼴!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            모양이 삐뚤어져도 평행 1쌍만 찾으면 사다리꼴!
          </text>
        </svg>
      );
    }

    /* 08: 평행사변형 */
    case 'quad4_parallelogram': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            평행사변형 — 2쌍 평행 + 대변·대각!
          </text>

          <rect x="16" y="44" width="208" height="92" rx="2" fill={INK} />
          <rect x="13" y="41" width="208" height="92" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          <polygon points="74,56 178,56 154,112 50,112" fill={softBg('#ECFDF5')} stroke={INK} strokeWidth="2.2" />
          <line x1="74" y1="56" x2="178" y2="56" stroke="#1D4ED8" strokeWidth="3" />
          <line x1="50" y1="112" x2="154" y2="112" stroke="#1D4ED8" strokeWidth="3" />
          <line x1="74" y1="56" x2="50" y2="112" stroke="#EA580C" strokeWidth="3" />
          <line x1="178" y1="56" x2="154" y2="112" stroke="#EA580C" strokeWidth="3" />
          <text x="126" y="52" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            6cm
          </text>
          <text x="102" y="126" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            6cm
          </text>
          <text x="77" y="92" className="font-game" fontSize="10.5" fill="#DC2626">
            70°
          </text>
          <text x="148" y="74" className="font-game" fontSize="10.5" fill="#DC2626">
            70°
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="happy" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="143" width="142" height="40" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            ① 대변 같음 ② 대각 같음
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            ③ 이웃한 두 각 합 = 180°!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            70° 옆 각은 180°-70° = 110°! 바로 구해진다!
          </text>
        </svg>
      );
    }

    /* 09: 마름모 */
    case 'quad4_rhombus': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            마름모 — 네 변 길이 같고 대각선 90°!
          </text>

          <rect x="16" y="44" width="208" height="94" rx="2" fill={INK} />
          <rect x="13" y="41" width="208" height="94" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          {/* Rhombus with perpendicular diagonals */}
          <polygon points="117,48 182,88 117,128 52,88" fill={softBg('#FEF3C7')} stroke={INK} strokeWidth="2.4" />
          <line x1="117" y1="48" x2="117" y2="128" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="3 2" />
          <line x1="52" y1="88" x2="182" y2="88" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="3 2" />
          <polyline points="117,78 127,78 127,88" fill="none" stroke="#DC2626" strokeWidth="2" />
          <text x="72" y="64" className="font-game" fontSize="10.5" fill="#047857">
            5cm
          </text>
          <text x="150" y="64" className="font-game" fontSize="10.5" fill="#047857">
            5cm
          </text>
          <text x="148" y="118" className="font-game" fontSize="10.5" fill="#047857">
            5cm
          </text>
          <text x="72" y="118" className="font-game" fontSize="10.5" fill="#047857">
            5cm
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="hero" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="145" width="142" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="161" textAnchor="middle" className="font-game" fontSize="10.8" fill="#B45309">
            네 변 길이 모두 같음!
          </text>
          <text x="157" y="177" textAnchor="middle" className="font-game" fontSize="10.8" fill="#DC2626">
            대각선이 서로 수직(90°) 이등분!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            한 변만 알면 네 변의 길이가 전부 똑같다!
          </text>
        </svg>
      );
    }

    /* 10: 직사각형 vs 정사각형 */
    case 'quad4_rect_square_revisit': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#D1FAE5')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#065F46">
            직사각형 + 마름모 합체 = 정사각형!
          </text>

          <rect x="12" y="45" width="98" height="84" rx="2" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.2" />
          <rect x="24" y="54" width="74" height="44" fill={softBg('#DBEAFE')} stroke="#1D4ED8" strokeWidth="2" />
          <line x1="24" y1="54" x2="98" y2="98" stroke="#EA580C" strokeWidth="1.6" />
          <line x1="98" y1="54" x2="24" y2="98" stroke="#EA580C" strokeWidth="1.6" />
          <text x="61" y="118" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            직사: 대각선 길이 =!
          </text>

          <rect x="130" y="45" width="98" height="84" rx="2" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
          <rect x="157" y="52" width="44" height="44" fill={softBg('#D1FAE5')} stroke="#047857" strokeWidth="2.2" />
          <line x1="157" y1="52" x2="201" y2="96" stroke="#DC2626" strokeWidth="1.8" />
          <line x1="201" y1="52" x2="157" y2="96" stroke="#DC2626" strokeWidth="1.8" />
          <text x="179" y="118" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            정사: 길이= &amp; 수직 90°!
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="sunglasses" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="142" width="142" height="40" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="157" y="159" textAnchor="middle" className="font-game" fontSize="10.8" fill="#B45309">
            정사각형은 5대 사각형 성질을
          </text>
          <text x="157" y="175" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            모두 다 가진 완벽 끝판왕!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            네 각 90°(직사) + 네 변 같음(마름모) = 정사각형!
          </text>
        </svg>
      );
    }

    /* 11: 마름모 vs 정사각형 회전 낚시 */
    case 'quad4_rhombus_vs_square_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEE2E2')} stroke="#DC2626" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            [함정] 뾰족 마름모 ≠ 45° 돌린 정사각형!
          </text>

          {/* Left: sharp rhombus */}
          <rect x="12" y="45" width="102" height="90" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <polygon points="63,53 88,83 63,113 38,83" fill={softBg('#FEE2E2')} stroke={INK} strokeWidth="2" />
          <text x="63" y="87" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            60°·120°
          </text>
          <text x="63" y="128" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            정사각형 ❌ 마름모 ⭕
          </text>

          {/* Right: rotated square */}
          <rect x="128" y="45" width="102" height="90" rx="2" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
          <polygon points="179,53 207,81 179,109 151,81" fill={softBg('#D1FAE5')} stroke={INK} strokeWidth="2" />
          <polyline points="173,59 179,65 185,59" fill="none" stroke="#047857" strokeWidth="1.8" />
          <text x="179" y="86" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            네 각 90°!
          </text>
          <text x="179" y="128" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            돌려도 정사각형 ⭕!
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="panic" armL={[-13, 18]} armR={[14, 14]} />
          <rect x="86" y="143" width="142" height="40" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#DC2626">
            생김새(모양)로 찍지 마!
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            무조건 각 90° 표시부터 확인!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            네 변 같아도 직각 90° 없으면 정사각형 탈락!
          </text>
        </svg>
      );
    }

    /* 12: 사각형 족보 포함관계 */
    case 'quad4_hierarchy_tree': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            사각형 가족 족보 한눈에 보기!
          </text>

          {/* Hierarchy boxes */}
          <rect x="74" y="42" width="92" height="24" rx="2" fill={softBg('#DBEAFE')} stroke="#1D4ED8" strokeWidth="2" />
          <text x="120" y="58" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            사다리꼴 (1쌍 평행)
          </text>
          <line x1="120" y1="66" x2="120" y2="76" stroke={INK} strokeWidth="2" />

          <rect x="64" y="76" width="112" height="24" rx="2" fill={softBg('#D1FAE5')} stroke="#047857" strokeWidth="2" />
          <text x="120" y="92" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            평행사변형 (2쌍 평행)
          </text>
          <line x1="90" y1="100" x2="65" y2="112" stroke={INK} strokeWidth="2" />
          <line x1="150" y1="100" x2="175" y2="112" stroke={INK} strokeWidth="2" />

          <rect x="22" y="112" width="84" height="24" rx="2" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2" />
          <text x="64" y="128" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            직사각형(90°)
          </text>
          <rect x="134" y="112" width="84" height="24" rx="2" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
          <text x="176" y="128" textAnchor="middle" className="font-game" fontSize="11" fill="#B45309">
            마름모(변=)
          </text>

          <line x1="65" y1="136" x2="105" y2="152" stroke={INK} strokeWidth="2" />
          <line x1="175" y1="136" x2="135" y2="152" stroke={INK} strokeWidth="2" />

          <rect x="74" y="152" width="92" height="26" rx="2" fill={softBg('#FEF3C7')} stroke="#DC2626" strokeWidth="2.4" />
          <text x="120" y="170" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            정사각형 (합체!)
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            아래로 내려갈수록 조건 추가! 위로 가면 다 포함 ⭕!
          </text>
        </svg>
      );
    }

    /* 13: 포함 관계 OX 함정 */
    case 'quad4_hierarchy_ox_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEE2E2')} stroke="#DC2626" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="11.8" fill="#DC2626">
            [OX 함정] 큰 집 → 작은 집 말하면 땡!!
          </text>

          {/* O examples */}
          <rect x="14" y="44" width="212" height="44" rx="2" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
          <text x="120" y="62" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            ⭕ 정사각형은 마름모·직사각형·평사다!
          </text>
          <text x="120" y="79" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            (작은 집이 큰 집에 쏙 들어가므로 항상 ⭕!)
          </text>

          {/* X examples */}
          <rect x="14" y="95" width="212" height="44" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <text x="120" y="113" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            ❌ 평행사변형은 직사각형이다 (땡!)
          </text>
          <text x="120" y="130" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            (각 90° 아닌 삐뚤 평행사변형 때문에 ❌!)
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="crying" armL={[-13, 18]} armR={[14, 14]} />
          <rect x="86" y="146" width="142" height="36" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="157" y="162" textAnchor="middle" className="font-game" fontSize="10.5" fill="#B45309">
            ‘서울 사람은 한국인이다 ⭕’
          </text>
          <text x="157" y="177" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            ‘한국인은 서울 사람이다 ❌’!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            작은 범위 → 큰 범위 방향만 무조건 참(⭕)!
          </text>
        </svg>
      );
    }

    /* 14: 대각선 성질 비교표 */
    case 'quad4_diagonals_compare': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#EDE9FE')} stroke="#7C3AED" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#5B21B6">
            사각형 4대장 대각선 성질 비교표!
          </text>

          {/* Table */}
          <rect x="12" y="44" width="216" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <line x1="12" y1="68" x2="228" y2="68" stroke={INK} strokeWidth="1.8" />
          <line x1="12" y1="95" x2="228" y2="95" stroke={INK} strokeWidth="1.2" />
          <line x1="12" y1="122" x2="228" y2="122" stroke={INK} strokeWidth="1.2" />
          <line x1="88" y1="44" x2="88" y2="150" stroke={INK} strokeWidth="1.6" />
          <line x1="123" y1="44" x2="123" y2="150" stroke={INK} strokeWidth="1.2" />
          <line x1="158" y1="44" x2="158" y2="150" stroke={INK} strokeWidth="1.2" />
          <line x1="193" y1="44" x2="193" y2="150" stroke={INK} strokeWidth="1.2" />

          <text x="50" y="60" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            대각선 성질
          </text>
          <text x="105" y="60" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">
            평사
          </text>
          <text x="140" y="60" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">
            직사
          </text>
          <text x="175" y="60" textAnchor="middle" className="font-game" fontSize="9.5" fill="#D97706">
            마름
          </text>
          <text x="210" y="60" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">
            정사
          </text>

          <text x="50" y="85" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            서로 이등분
          </text>
          {[105, 140, 175, 210].map((cx) => (
            <text key={cx} x={cx} y="86" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
              ⭕
            </text>
          ))}

          <text x="50" y="112" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            길이가 같음
          </text>
          <text x="105" y="113" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            ❌
          </text>
          <text x="140" y="113" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            ⭕
          </text>
          <text x="175" y="113" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            ❌
          </text>
          <text x="210" y="113" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            ⭕
          </text>

          <text x="50" y="139" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            수직(90°)
          </text>
          <text x="105" y="140" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            ❌
          </text>
          <text x="140" y="140" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            ❌
          </text>
          <text x="175" y="140" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            ⭕
          </text>
          <text x="210" y="140" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            ⭕
          </text>

          <Stickman x={48} y={148} scale={0.82} pose="sunglasses" armL={[-12, 16]} armR={[14, 10]} />
          <rect x="86" y="156" width="142" height="28" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="174" textAnchor="middle" className="font-game" fontSize="10.8" fill="#5B21B6">
            정사각형은 3줄 전부 올⭕!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            대각선 힌트 2개만 알면 어떤 사각형인지 바로!
          </text>
        </svg>
      );
    }

    /* 15: 숨은 각도 & 둘레 도전 */
    case 'quad4_angle_perimeter_puzzle': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#EDE9FE')} stroke="#7C3AED" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#5B21B6">
            [도전] 숨은 각도 &amp; 마름모 한 변 찾기!
          </text>

          {/* Left: parallelogram angles */}
          <rect x="12" y="45" width="104" height="92" rx="2" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.2" />
          <polygon points="36,64 102,64 88,104 22,104" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="2" />
          <text x="41" y="96" className="font-game" fontSize="10.5" fill="#DC2626">
            65°
          </text>
          <text x="80" y="96" className="font-game" fontSize="11" fill="#1D4ED8">
            □°
          </text>
          <text x="64" y="125" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            180°-65° = 115°!
          </text>

          {/* Right: rhombus perimeter */}
          <rect x="126" y="45" width="104" height="92" rx="2" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.2" />
          <polygon points="178,54 206,80 178,106 150,80" fill={softBg('#FEF3C7')} stroke={INK} strokeWidth="2" />
          <text x="178" y="84" textAnchor="middle" className="font-game" fontSize="10" fill="#B45309">
            둘레36cm
          </text>
          <text x="178" y="125" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            한 변: 36÷4 = 9cm!
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="hero" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#5B21B6">
            평사 이웃각 합은 180°!
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            마름모는 네 변 같으니 ÷4!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            성질을 식에 바로 대입하면 어떤 빈칸도 1초 컷!
          </text>
        </svg>
      );
    }

    /* 16: 최종 보스 */
    case 'quad4_boss': {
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
            최종 보스! 사각형 추리 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              수직+길이다름
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              도형 이름?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              대각선 교점
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              몇 도일까?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="8.6" fill={INK}>
              90° − 35°
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              나머지 각?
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
            “수직 대각선 &amp; 직각삼각 90°!”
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

    case 'quad4_praise':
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
            4학년 2학기 4단원 완주!!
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
            멋진 도전자, 사각형 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            4-2 사각형 개념 포카 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 사각형 족보 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
