import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface Tri4ComicSceneProps {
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

export const Tri4ComicScene: React.FC<Tri4ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'tri4_guide': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="30" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="30" rx="2" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2.4" />
          <text x="119" y="28" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
            4-2 삼각형 도감 · 18장!!
          </text>

          {/* Left: by sides */}
          <rect x="12" y="48" width="102" height="58" rx="2" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.2" />
          <polygon points="63,54 44,90 82,90" fill={softBg('#DBEAFE')} stroke="#1D4ED8" strokeWidth="2" />
          <text x="63" y="102" textAnchor="middle" className="font-game" fontSize="9.8" fill="#1D4ED8">
            변 기준: 이등변·정
          </text>

          {/* Right: by angles */}
          <rect x="126" y="48" width="102" height="58" rx="2" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.2" />
          <polygon points="150,88 150,56 198,88" fill={softBg('#FFEDD5')} stroke="#EA580C" strokeWidth="2" />
          <text x="177" y="102" textAnchor="middle" className="font-game" fontSize="9.8" fill="#EA580C">
            각 기준: 예·직·둔
          </text>

          <Stickman x={50} y={142} scale={0.92} pose="hero" armL={[-15, 12]} armR={[16, 8]} />
          <rect x="88" y="118" width="140" height="64" rx="2" fill={INK} />
          <rect x="85" y="115" width="140" height="64" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="155" y="135" textAnchor="middle" className="font-game" fontSize="11.5" fill="#B45309">
            변과 각 2가지 기준 마스터!
          </text>
          <text x="155" y="153" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            ① 이등변 두 각 = / 정삼 60°
          </text>
          <text x="155" y="169" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            ② 세 각 합 180° · 둔각 최대 1!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#B45309">
            삼각형 5종 분류부터 막대 조건·보스까지 18장 완주!
          </text>
        </svg>
      );
    }

    /* 01: 선수학습 */
    case 'tri4_prereq_angle_180': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            세 각 합 = 180° &amp; 예·직·둔각!
          </text>

          <rect x="14" y="45" width="212" height="86" rx="2" fill={INK} />
          <rect x="11" y="42" width="212" height="86" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <polygon points="117,52 58,108 176,108" fill={softBg('#DBEAFE')} stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="117" y="75" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            ○°
          </text>
          <text x="82" y="102" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            △°
          </text>
          <text x="152" y="102" textAnchor="middle" className="font-game" fontSize="11" fill="#EA580C">
            □°
          </text>
          <text x="117" y="124" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            ○ + △ + □ = <tspan fill="#1D4ED8">180°</tspan> !!
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="sunglasses" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="142" width="142" height="40" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="157" y="159" textAnchor="middle" className="font-game" fontSize="10.8" fill="#B45309">
            예각(&lt;90°) · 직각(=90°)
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#DC2626">
            둔각(90° 초과 ~ 180° 미만)!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            4-1 각도 실력이 그대로 삼각형 무기가 돼!
          </text>
        </svg>
      );
    }

    /* 02: 이등변삼각형 정의 */
    case 'tri4_isosceles_def': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            이등변삼각형 — 두 변 길이가 같다!
          </text>

          <rect x="15" y="45" width="210" height="90" rx="2" fill={INK} />
          <rect x="12" y="42" width="210" height="90" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          <polygon points="117,52 72,118 162,118" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="2" />
          <line x1="117" y1="52" x2="72" y2="118" stroke="#DC2626" strokeWidth="3.2" />
          <line x1="117" y1="52" x2="162" y2="118" stroke="#DC2626" strokeWidth="3.2" />
          <text x="80" y="84" className="font-game" fontSize="11.5" fill="#DC2626">
            5cm
          </text>
          <text x="145" y="84" className="font-game" fontSize="11.5" fill="#DC2626">
            5cm
          </text>
          <text x="117" y="130" textAnchor="middle" className="font-game" fontSize="11" fill="#475569">
            4cm
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="happy" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            이(2) + 등(같을) + 변!
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            눕혀 있어도 두 변 같으면 ⭕!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            모양이 돌아가 있어도 두 변 길이가 같으면 이등변!
          </text>
        </svg>
      );
    }

    /* 03: 이등변삼각형 두 밑각 같음 */
    case 'tri4_isosceles_angles': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            같은 두 변 아래 두 각 크기가 같다!!
          </text>

          <rect x="15" y="45" width="210" height="90" rx="2" fill={INK} />
          <rect x="12" y="42" width="210" height="90" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          <polygon points="117,50 66,118 168,118" fill={softBg('#FEF3C7')} stroke={INK} strokeWidth="2.2" />
          <line x1="117" y1="50" x2="117" y2="118" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="3 2" />
          {/* Equal base angle arcs */}
          <path d="M 80 118 A 14 14 0 0 0 75 106" fill="none" stroke="#1D4ED8" strokeWidth="2.5" />
          <path d="M 154 118 A 14 14 0 0 1 159 106" fill="none" stroke="#1D4ED8" strokeWidth="2.5" />
          <text x="90" y="113" className="font-game" fontSize="12" fill="#1D4ED8">
            70°
          </text>
          <text x="128" y="113" className="font-game" fontSize="12" fill="#1D4ED8">
            70°
          </text>
          <text x="117" y="72" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            반 접으면 딱!
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="hero" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#B45309">
            같은 변 두 개 맞은편 각은
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#1D4ED8">
            데칼코마니처럼 똑같아!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            두 변이 같으면 마주 보는 두 각도 자동으로 같아!
          </text>
        </svg>
      );
    }

    /* 04: 이등변삼각형 각도 구하기 */
    case 'tri4_isosceles_find_angle': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#D1FAE5')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#065F46">
            [필살] 꼭지각 ↔ 밑각 1초 계산!
          </text>

          <rect x="12" y="45" width="102" height="90" rx="2" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="63" y="61" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            ① 꼭지각 40°일 때
          </text>
          <polygon points="63,68 41,106 85,106" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="1.8" />
          <text x="63" y="84" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">
            40°
          </text>
          <text x="63" y="123" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            (180-40)÷2 = 70°
          </text>

          <rect x="126" y="45" width="102" height="90" rx="2" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
          <text x="177" y="61" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            ② 밑각 70°일 때
          </text>
          <polygon points="177,68 155,106 199,106" fill={softBg('#D1FAE5')} stroke={INK} strokeWidth="1.8" />
          <text x="165" y="102" className="font-game" fontSize="9" fill="#1D4ED8">
            70°
          </text>
          <text x="177" y="123" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            180-(70×2) = 40°
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="sunglasses" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#B45309">
            같은 각이 어딘지부터 찾고
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            180° 에서 빼고 나누면 끝!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            한 각만 주어져도 세 각을 전부 알 수 있다!
          </text>
        </svg>
      );
    }

    /* 05: 정삼각형 */
    case 'tri4_equilateral': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            정삼각형 = 세 변 같음 + 무조건 60°!
          </text>

          <rect x="15" y="45" width="210" height="90" rx="2" fill={INK} />
          <rect x="12" y="42" width="210" height="90" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          <polygon points="117,50 76,120 158,120" fill={softBg('#FEF3C7')} stroke="#D97706" strokeWidth="2.6" />
          <text x="117" y="75" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            60°
          </text>
          <text x="92" y="113" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            60°
          </text>
          <text x="142" y="113" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            60°
          </text>
          <text x="86" y="84" className="font-game" fontSize="10.5" fill="#047857">
            6cm
          </text>
          <text x="140" y="84" className="font-game" fontSize="10.5" fill="#047857">
            6cm
          </text>
          <text x="117" y="131" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            6cm
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="happy" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#DC2626">
            180° ÷ 3 = 무조건 60°!
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            커져도 작아져도 한 각 60°!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            세 변이 같으면 각도도 자동으로 60°-60°-60°!
          </text>
        </svg>
      );
    }

    /* 06: 정삼각형은 이등변삼각형 포함 함정 */
    case 'tri4_equi_is_isosceles_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEE2E2')} stroke="#DC2626" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            [OX 함정] 정삼각형은 이등변삼각형 ⭕!
          </text>

          <rect x="14" y="44" width="212" height="44" rx="2" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
          <text x="120" y="62" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            ⭕ 정삼각형 → 이등변삼각형 (참!)
          </text>
          <text x="120" y="79" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            (세 변이 같으면 그중 두 변도 같으니까 ⭕!)
          </text>

          <rect x="14" y="95" width="212" height="44" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <text x="120" y="113" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            ❌ 이등변삼각형 → 정삼각형 (거짓!)
          </text>
          <text x="120" y="130" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            (5cm, 5cm, 4cm 처럼 세 변 다 같진 않아!)
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="panic" armL={[-13, 18]} armR={[14, 14]} />
          <rect x="86" y="146" width="142" height="36" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="157" y="162" textAnchor="middle" className="font-game" fontSize="10.8" fill="#B45309">
            이등변삼각형 큰 집 안에
          </text>
          <text x="157" y="177" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            정삼각형 작은 방이 쏙!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            정삼각형이 이등변삼각형의 특별한 대장이야!
          </text>
        </svg>
      );
    }

    /* 07: 예각삼각형 */
    case 'tri4_acute_triangle': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            예각삼각형 — 세 각이 ‘모두’ 90° 미만!
          </text>

          <rect x="15" y="45" width="210" height="90" rx="2" fill={INK} />
          <rect x="12" y="42" width="210" height="90" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <polygon points="105,52 56,118 178,118" fill={softBg('#DBEAFE')} stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="108" y="76" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            65°
          </text>
          <text x="79" y="112" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            55°
          </text>
          <text x="148" y="112" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            60°
          </text>
          <text x="117" y="130" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            모두 90°보다 작다! 합격 ⭕!
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="sunglasses" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#1D4ED8">
            가장 큰 각(65°)만 확인해도
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            90°보다 작으면 예각삼각형!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            세 각이 전부 뾰족한 예각이어야 예각삼각형!
          </text>
        </svg>
      );
    }

    /* 08: 직각삼각형 & 둔각삼각형 */
    case 'tri4_right_obtuse_triangle': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            직각△ &amp; 둔각△ — 대장 각 1개만 찾아!
          </text>

          <rect x="12" y="45" width="102" height="90" rx="2" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
          <polygon points="34,58 34,110 92,110" fill={softBg('#D1FAE5')} stroke="#047857" strokeWidth="2" />
          <polyline points="34,98 46,98 46,110" fill="none" stroke="#DC2626" strokeWidth="2" />
          <text x="63" y="128" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            직각 1개 → 직각△
          </text>

          <rect x="126" y="45" width="102" height="90" rx="2" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.2" />
          <polygon points="142,60 166,110 214,110" fill={softBg('#FFEDD5')} stroke="#EA580C" strokeWidth="2" />
          <text x="172" y="102" className="font-game" fontSize="10" fill="#DC2626">
            120°
          </text>
          <text x="177" y="128" textAnchor="middle" className="font-game" fontSize="10.5" fill="#EA580C">
            둔각 1개 → 둔각△
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="happy" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            나머지 2각이 예각이어도
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#EA580C">
            직각·둔각 1개면 이름 확정!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            가장 큰 각 하나만 보면 삼각형 종류가 1초 컷!
          </text>
        </svg>
      );
    }

    /* 09: 예각 2개 함정 */
    case 'tri4_one_acute_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEE2E2')} stroke="#DC2626" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            [대참사 함정] 예각 2개 있다고 예각△ ❌!
          </text>

          <rect x="14" y="45" width="212" height="88" rx="2" fill={INK} />
          <rect x="11" y="42" width="212" height="88" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <polygon points="38,112 108,82 204,112" fill={softBg('#FEE2E2')} stroke={INK} strokeWidth="2" />
          <text x="64" y="109" className="font-game" fontSize="10" fill="#1D4ED8">
            30°
          </text>
          <text x="166" y="109" className="font-game" fontSize="10" fill="#1D4ED8">
            40°
          </text>
          <text x="108" y="96" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            110°(둔각!)
          </text>
          <text x="117" y="126" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            예각 2개지만 마지막 각 110° → 둔각삼각형!
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="crying" armL={[-13, 18]} armR={[14, 14]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#DC2626">
            직각△·둔각△에도 예각은
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            언제나 2개씩 들어 있어!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            나머지 한 각까지 180°에서 꼭 계산해 보고 고르자!
          </text>
        </svg>
      );
    }

    /* 10: 둔각 2개 불가능 함정 */
    case 'tri4_two_obtuse_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEE2E2')} stroke="#DC2626" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            [함정] 둔각 2개·직각 2개 삼각형은 ❌!
          </text>

          <rect x="14" y="45" width="212" height="88" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          {/* Open non-closing shape */}
          <polyline points="56,56 76,112 158,112 182,56" fill="none" stroke="#DC2626" strokeWidth="2.8" />
          <text x="86" y="106" className="font-game" fontSize="10.5" fill="#DC2626">
            100°
          </text>
          <text x="130" y="106" className="font-game" fontSize="10.5" fill="#DC2626">
            100°
          </text>
          <text x="119" y="74" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            위에서 절대 안 만남 ❌!
          </text>
          <text x="119" y="126" textAnchor="middle" className="font-game" fontSize="11" fill="#475569">
            100° + 100° = 200° &gt; 180° (폭발!)
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="panic" armL={[-13, 18]} armR={[14, 14]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#B45309">
            90°+90° = 180° (세번째 각 0°!)
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            직각·둔각은 최대 1개뿐!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            삼각형 세 각 합 180° 때문에 둔각은 1개만 가능!
          </text>
        </svg>
      );
    }

    /* 11: 3x3 교집합 분류표 */
    case 'tri4_classify_matrix': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#D1FAE5')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#065F46">
            변 기준 × 각 기준 합체 분류표!!
          </text>

          <rect x="12" y="43" width="216" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <line x1="12" y1="67" x2="228" y2="67" stroke={INK} strokeWidth="1.8" />
          <line x1="12" y1="95" x2="228" y2="95" stroke={INK} strokeWidth="1.2" />
          <line x1="12" y1="122" x2="228" y2="122" stroke={INK} strokeWidth="1.2" />
          <line x1="82" y1="43" x2="82" y2="149" stroke={INK} strokeWidth="1.6" />
          <line x1="130" y1="43" x2="130" y2="149" stroke={INK} strokeWidth="1.2" />
          <line x1="179" y1="43" x2="179" y2="149" stroke={INK} strokeWidth="1.2" />

          <text x="47" y="59" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            변 \ 각
          </text>
          <text x="106" y="59" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            예각△
          </text>
          <text x="154" y="59" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            직각△
          </text>
          <text x="203" y="59" textAnchor="middle" className="font-game" fontSize="10" fill="#EA580C">
            둔각△
          </text>

          <text x="47" y="85" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            세 변 다름
          </text>
          <text x="106" y="86" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            ⭕
          </text>
          <text x="154" y="86" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            ⭕
          </text>
          <text x="203" y="86" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            ⭕
          </text>

          <text x="47" y="112" textAnchor="middle" className="font-game" fontSize="9.8" fill="#1D4ED8">
            이등변△
          </text>
          <text x="106" y="113" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            ⭕
          </text>
          <text x="154" y="113" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            ⭕(45°)
          </text>
          <text x="203" y="113" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            ⭕(120°)
          </text>

          <text x="47" y="139" textAnchor="middle" className="font-game" fontSize="9.8" fill="#D97706">
            정삼각형
          </text>
          <text x="106" y="140" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            ⭕(60°)
          </text>
          <text x="154" y="140" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            ❌
          </text>
          <text x="203" y="140" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            ❌
          </text>

          <Stickman x={48} y={148} scale={0.82} pose="hero" armL={[-12, 16]} armR={[14, 10]} />
          <rect x="86" y="156" width="142" height="28" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="174" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            이등변은 셋 다 됨! 정삼만 예각 전용!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            직각이등변삼각형(45°-45°-90°)은 단골 출제!
          </text>
        </svg>
      );
    }

    /* 12: 둔각/직각 정삼각형 불가 함정 */
    case 'tri4_impossible_combo_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEE2E2')} stroke="#DC2626" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            [함정] 직각 정삼각형·둔각 정삼각형 ❌!
          </text>

          <rect x="14" y="45" width="212" height="88" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <text x="120" y="68" textAnchor="middle" className="font-game" fontSize="13.5" fill="#DC2626">
            정삼각형 = 무조건 60°·60°·60°!
          </text>
          <text x="120" y="94" textAnchor="middle" className="font-game" fontSize="12.5" fill="#475569">
            90° 들어갈 자리 ❌ · 90° 초과 자리 ❌
          </text>
          <text x="120" y="118" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            오직 ‘예각삼각형’ 딱 1개만 가능 ⭕!
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="crying" armL={[-13, 18]} armR={[14, 14]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#DC2626">
            “정삼각형 그리려는데 90°”
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            문제 나오면 무조건 ‘불가능’!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            정삼각형은 세 각이 모두 60°로 고정되어 있다!
          </text>
        </svg>
      );
    }

    /* 13: 종이 접기 이등변삼각형 */
    case 'tri4_fold_ribbon_isosceles': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#D1FAE5')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#065F46">
            종이 띠 접으면 숨은 이등변삼각형 등장!
          </text>

          <rect x="14" y="45" width="212" height="88" rx="2" fill={INK} />
          <rect x="11" y="42" width="212" height="88" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          {/* Ribbon strip */}
          <rect x="24" y="64" width="186" height="44" fill={softBg('#DBEAFE')} stroke="#1D4ED8" strokeWidth="1.8" />
          {/* Folded isosceles triangle */}
          <polygon points="84,64 148,64 116,108" fill={softBg('#FEF3C7')} stroke="#DC2626" strokeWidth="2.4" />
          <text x="101" y="77" className="font-game" fontSize="10" fill="#DC2626">
            65°
          </text>
          <text x="122" y="77" className="font-game" fontSize="10" fill="#DC2626">
            65°
          </text>
          <text x="116" y="102" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            50°
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="sunglasses" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#B45309">
            접은 각 = 겹친 각 (같음!)
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#DC2626">
            두 각 같아져 이등변삼각형!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            접힌 선에서 같은 각 2개를 먼저 표시해 보자!
          </text>
        </svg>
      );
    }

    /* 14: 둘레와 한 변 역산 도전 */
    case 'tri4_perimeter_diff': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#EDE9FE')} stroke="#7C3AED" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#5B21B6">
            [도전] 둘레 24cm 로 한 변 길이 찾기!
          </text>

          <rect x="12" y="45" width="102" height="88" rx="2" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="63" y="62" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            이등변 (밑변 6cm)
          </text>
          <text x="63" y="85" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            (24 − 6) ÷ 2
          </text>
          <text x="63" y="112" textAnchor="middle" className="font-game" fontSize="16" fill="#047857">
            = 9 cm
          </text>

          <rect x="126" y="45" width="102" height="88" rx="2" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.2" />
          <text x="177" y="62" textAnchor="middle" className="font-game" fontSize="10.5" fill="#B45309">
            정삼각형 (세변 =)
          </text>
          <text x="177" y="85" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            24 ÷ 3
          </text>
          <text x="177" y="112" textAnchor="middle" className="font-game" fontSize="16" fill="#D97706">
            = 8 cm
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="happy" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#5B21B6">
            이등변은 같은 2변 ÷2,
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            정삼각형은 세 변 같으니 ÷3!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            같은 변이 몇 개인지 먼저 세면 둘레 역산 끝!
          </text>
        </svg>
      );
    }

    /* 15: 삼각형 세 변 조건 도전 */
    case 'tri4_triangle_cond_exist': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#EDE9FE')} stroke="#7C3AED" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="11.8" fill="#5B21B6">
            [도전] 막대 3개로 삼각형 만들기 조건!
          </text>

          <rect x="14" y="45" width="212" height="88" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          {/* Failed short sticks */}
          <line x1="35" y1="90" x2="205" y2="90" stroke={INK} strokeWidth="3.5" />
          <text x="120" y="106" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            가장 긴 변 9cm
          </text>
          <line x1="35" y1="86" x2="88" y2="70" stroke="#1D4ED8" strokeWidth="3" />
          <line x1="205" y1="86" x2="128" y2="66" stroke="#047857" strokeWidth="3" />
          <text x="62" y="64" className="font-game" fontSize="10" fill="#1D4ED8">
            3cm
          </text>
          <text x="172" y="64" className="font-game" fontSize="10" fill="#047857">
            5cm
          </text>
          <text x="120" y="124" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            3 + 5 = 8 ≤ 9 → 지붕 안 만나 ❌!
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="panic" armL={[-13, 18]} armR={[14, 14]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill={softBg('#ECFDF5')} stroke="#059669" strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            필수 조건!!
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            가장 긴 변 &lt; 나머지 두 변 합!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            짧은 둘 합이 제일 긴 변보다 꼭 길어야 ⭕!
          </text>
        </svg>
      );
    }

    /* 16: 최종 보스 */
    case 'tri4_boss': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={isInkSaving ? '#FFFFFF' : '#1E1B4B'} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={isInkSaving ? INK : '#A78BFA'} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={isInkSaving ? '#E2E8F0' : '#FACC15'} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="11.5" fill="#B91C1C">
            [최종 보스] 합체 이등변△ 연쇄 각도!
          </text>

          <rect x="14" y="44" width="138" height="136" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <polygon points="22,110 74,78 90,110" fill={softBg('#DBEAFE')} stroke="#1D4ED8" strokeWidth="1.8" />
          <polygon points="90,110 120,62 144,110" fill={softBg('#FEF3C7')} stroke="#D97706" strokeWidth="1.8" />
          <text x="38" y="106" className="font-game" fontSize="9.5" fill="#1D4ED8">
            25°
          </text>
          <text x="97" y="106" className="font-game" fontSize="9.5" fill="#DC2626">
            50°
          </text>
          <text x="118" y="79" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            ?
          </text>
          <text x="83" y="132" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            ① 180-50 = 130° → 옆 50°
          </text>
          <text x="83" y="150" textAnchor="middle" className="font-game" fontSize="10.5" fill="#EA580C">
            ② 오른쪽 밑각 둘 50°!
          </text>
          <text x="83" y="169" textAnchor="middle" className="font-game" fontSize="13.5" fill="#047857">
            ? = 180-100 = 80° 🏆
          </text>

          <Stickman x={192} y={138} scale={0.92} pose="hero" armL={[-16, 12]} armR={[15, 16]} />

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill={isInkSaving ? INK : '#FDE047'}>
            일직선 180° + 이등변 밑각 = 보스 격파!!
          </text>
        </svg>
      );
    }

    /* 17: 칭찬 */
    case 'tri4_praise':
    default: {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="28" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="28" rx="2" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="27" textAnchor="middle" className="font-game" fontSize="13.5" fill="#5B21B6">
            4-2 삼각형 18장 완주 인증!!
          </text>

          <g transform="translate(120, 92)">
            <rect x="-46" y="-38" width="92" height="58" rx="3" fill={INK} />
            <rect x="-49" y="-41" width="92" height="58" rx="3" fill={softBg('#FACC15')} stroke={INK} strokeWidth="2.4" />
            <text x="-3" y="-13" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
              18 / 18
            </text>
            <text x="-3" y="7" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
              삼각형 마스터!
            </text>
          </g>

          <Stickman x={54} y={143} scale={0.92} pose="happy" armL={[-16, 10]} armR={[16, 6]} />
          <Stickman x={186} y={143} scale={0.92} pose="sunglasses" armL={[-16, 6]} armR={[16, 10]} />

          <text x="120" y="176" textAnchor="middle" className="font-game" fontSize="13" fill="#047857">
            변·각 분류 &amp; 각도 완승!
          </text>
          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12" fill="#5B21B6">
            짝짝짝! 이등변·정삼·예직둔 삼각형 완전 정복!
          </text>
        </svg>
      );
    }
  }
};
