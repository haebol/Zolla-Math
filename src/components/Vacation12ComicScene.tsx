import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan } from './HeroJManVariants';

interface Vacation12ComicSceneProps {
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

type JollaMood = 'sunglasses' | 'happy' | 'panic' | 'think';

const VacStickman: React.FC<{
  x: number;
  y: number;
  scale?: number;
  mood?: JollaMood;
  armL?: [number, number];
  armR?: [number, number];
  sweat?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  mood = 'sunglasses',
  armL = [-15, 22],
  armR = [16, 10],
  sweat = false,
}) => {
  const headR = 13.5;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <line x1="0" y1={headR} x2="0" y2="35" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
      <path d={`M 0 19 L ${armL[0]} ${armL[1]}`} stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <path d={`M 0 19 L ${armR[0]} ${armR[1]}`} stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <circle cx={armL[0]} cy={armL[1]} r="2.7" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <circle cx={armR[0]} cy={armR[1]} r="2.7" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />

      <line x1="0" y1="35" x2="-9" y2="50" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <line x1="0" y1="35" x2="9" y2="50" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="-10.5" cy="51.5" rx="5" ry="2.7" fill="#7C3AED" stroke={INK} strokeWidth="1.4" />
      <ellipse cx="10.5" cy="51.5" rx="5" ry="2.7" fill="#7C3AED" stroke={INK} strokeWidth="1.4" />

      <circle cx="0" cy="0" r={headR} fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
      <LoopHair x={0} y={-headR} />

      {sweat && (
        <path
          d="M 14 -10 Q 17 -6 15 -2 Q 12 -3 14 -10 Z"
          fill="#38BDF8"
          stroke={INK}
          strokeWidth="1.2"
        />
      )}

      {mood === 'sunglasses' && (
        <g>
          <rect x="-10" y="-4" width="9" height="5.8" rx="1.2" fill={INK} />
          <rect x="1" y="-4" width="9" height="5.8" rx="1.2" fill={INK} />
          <line x1="-1" y1="-1" x2="1" y2="-1" stroke={INK} strokeWidth="2" />
          <path d="M -5 5.5 Q 0 9.5 5 5.5" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {mood === 'happy' && (
        <g>
          <path d="M -7 -2 Q -4.5 -5.5 -2 -2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 2 -2 Q 4.5 -5.5 7 -2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -5 4.5 Q 0 10 5 4.5 Z" fill="#EF4444" stroke={INK} strokeWidth="1.5" />
        </g>
      )}
      {mood === 'panic' && (
        <g>
          <circle cx="-4.8" cy="-2" r="2.6" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          <circle cx="-4.8" cy="-2" r="1" fill={INK} />
          <circle cx="4.8" cy="-2" r="2.6" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          <circle cx="4.8" cy="-2" r="1" fill={INK} />
          <ellipse cx="0" cy="6.2" rx="3.4" ry="4" fill="#EF4444" stroke={INK} strokeWidth="1.4" />
        </g>
      )}
      {mood === 'think' && (
        <g>
          <circle cx="-4.5" cy="-1.5" r="1.7" fill={INK} />
          <circle cx="4.5" cy="-1.5" r="1.7" fill={INK} />
          <path d="M -3 5.5 Q 1 4.5 4 6.5" fill="none" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

const StudioStageBg: React.FC<{
  lightMode: boolean;
}> = () => (
  <rect x="0" y="0" width="240" height="316" fill="#FFFFFF" />
);

export const Vacation12ComicScene: React.FC<Vacation12ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const lightMode = inkMode !== 'full';
  const bwMode = inkMode === 'bw_worksheet';
  void lightMode;

  switch (sceneType) {
    /* ======================================================================
       1단원 100까지의 수 (1/2) : 10개씩 묶음 + 낱개 + 100 탄생
       ====================================================================== */
    case 'vac12_num_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          <text x="16" y="22" className="font-game" fontSize="11.8" fill={INK}>
            1) 10개씩 묶음 + 낱개 = 몇십몇!
          </text>

          {/* 6 bundles of 10 + 4 singles = 64 */}
          <g transform="translate(18, 32)">
            {[0, 1, 2, 3, 4, 5].map((b) => (
              <g key={b} transform={`translate(${b * 20}, 0)`}>
                <rect x="0" y="0" width="14" height="44" rx="2" fill="#FDE047" stroke={INK} strokeWidth="1.6" />
                <text x="7" y="26" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.5" fill={INK}>
                  10
                </text>
              </g>
            ))}
            <text x="57" y="60" textAnchor="middle" className="font-game" fontSize="10.2" fill="#2563EB">
              10묶음 6개 = 60
            </text>

            {/* 4 singles */}
            {[0, 1, 2, 3].map((s) => (
              <rect key={s} x={142 + (s % 2) * 16} y={6 + Math.floor(s / 2) * 18} width="12" height="12" rx="2" fill="#93C5FD" stroke={INK} strokeWidth="1.5" />
            ))}
            <text x="158" y="60" textAnchor="middle" className="font-game" fontSize="10.2" fill="#EA580C">
              낱개 4개
            </text>
          </g>

          {/* Big 64 & two ways to read */}
          <g transform="translate(18, 108)">
            <text x="34" y="34" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill="#2563EB" stroke="#FFFFFF" strokeWidth="3" paintOrder="stroke">
              6
            </text>
            <text x="34" y="48" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              십
            </text>
            <text x="64" y="34" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill="#EA580C" stroke="#FFFFFF" strokeWidth="3" paintOrder="stroke">
              4
            </text>
            <text x="64" y="48" textAnchor="middle" className="font-game" fontSize="9.2" fill="#EA580C">
              일
            </text>
            <text x="95" y="18" className="font-game" fontSize="12" fill={INK}>
              • 육십사
            </text>
            <text x="95" y="38" className="font-game" fontSize="12" fill="#7C3AED">
              • 예순넷
            </text>
          </g>

          {/* 10 bundles = 100 */}
          <text x="16" y="184" className="font-game" fontSize="11.8" fill={INK}>
            2) 10개씩 10묶음 = <tspan fill="#DC2626">100</tspan> (백)!
          </text>
          <g transform="translate(16, 198)">
            <text x="0" y="16" className="font-game" fontSize="11" fill={INK}>
              99보다 1 큰 수 = <tspan className="font-mono-num" fontSize="14.5" fill="#DC2626">100</tspan>
            </text>
            <text x="0" y="38" className="font-game" fontSize="10.2" fill={INK}>
              90보다 10 큰 수도 <tspan className="font-mono-num" fill="#DC2626">100</tspan>!
            </text>
            {/* Visual 100 square plate */}
            <g transform="translate(132, 4)">
              <rect x="0" y="0" width="36" height="36" rx="3" fill="#FEF08A" stroke="#DC2626" strokeWidth="1.8" />
              <text x="18" y="16" textAnchor="middle" className="font-mono-num font-bold" fontSize="11.5" fill="#DC2626">100</text>
              <text x="18" y="29" textAnchor="middle" className="font-game" fontSize="7.8" fill={INK}>10묶음×10</text>
            </g>
          </g>

          <HeroJMan variant="super_stand" x={208} y={194} scale={0.62} flip bwMode={bwMode} />

          <text x="116" y="286" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            앞 숫자는 10묶음 수, 뒤 숫자는 낱개 수!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       1단원 100까지의 수 (2/2) : 수의 순서 · 크기 비교 · 짝수/홀수
       ====================================================================== */
    case 'vac12_num_2': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* 1. 1씩·10씩 뛰어 세기 */}
          <text x="16" y="22" className="font-game" fontSize="11.8" fill={INK}>
            1) 수의 순서 (1 큰 수 · 10씩 점프!)
          </text>
          <g transform="translate(18, 34)">
            <text x="0" y="15" className="font-mono-num font-bold" fontSize="14.5" fill={INK}>
              59 → <tspan fill="#DC2626">60</tspan> → 61 <tspan className="font-game" fontSize="10" fill="#475569">(1씩 커져!)</tspan>
            </text>
            <text x="0" y="40" className="font-mono-num font-bold" fontSize="14.5" fill={INK}>
              35 → 45 → <tspan fill="#2563EB">55</tspan> <tspan className="font-game" fontSize="10" fill="#475569">(10씩 커져!)</tspan>
            </text>
          </g>

          {/* 2. 크기 비교 */}
          <text x="16" y="106" className="font-game" fontSize="11.8" fill={INK}>
            2) 두 수 비교: 십의 자리부터!
          </text>
          <g transform="translate(18, 122)">
            <text x="10" y="20" className="font-mono-num font-bold" fontSize="22" fill={INK}>
              <tspan fill="#DC2626">7</tspan>2  &gt;  <tspan fill="#2563EB">6</tspan>9
            </text>
            <line x1="10" y1="24" x2="23" y2="24" stroke="#DC2626" strokeWidth="2.2" />
            <line x1="76" y1="24" x2="89" y2="24" stroke="#2563EB" strokeWidth="2.2" />
            <text x="116" y="18" className="font-game" fontSize="10" fill="#DC2626">
              십(7 &gt; 6) 먼저 비교!
            </text>
            <text x="10" y="46" className="font-game" fontSize="10" fill={INK}>
              십의 자리 같으면 그때 일의 자리 비교!
            </text>
          </g>

          {/* 3. 짝수 vs 홀수 */}
          <text x="16" y="196" className="font-game" fontSize="11.8" fill={INK}>
            3) 짝수 vs 홀수 (끝자리만 봐!)
          </text>
          <g transform="translate(16, 210)">
            {/* Even dots */}
            <circle cx="4" cy="12" r="3" fill="#2563EB" />
            <circle cx="11" cy="12" r="3" fill="#2563EB" />
            <text x="19" y="16" className="font-game" fontSize="10.8" fill="#2563EB">
              짝수: <tspan className="font-mono-num" fill={INK}>0·2·4·6·8</tspan> <tspan fontSize="9.5" fill="#475569">(딱 짝!)</tspan>
            </text>

            {/* Odd dots */}
            <circle cx="4" cy="36" r="3" fill="#DC2626" />
            <circle cx="11" cy="36" r="3" fill="#DC2626" />
            <circle cx="4" cy="44" r="3" fill="none" stroke="#DC2626" strokeWidth="1.5" />
            <text x="19" y="40" className="font-game" fontSize="10.8" fill="#DC2626">
              홀수: <tspan className="font-mono-num" fill={INK}>1·3·5·7·9</tspan> <tspan fontSize="9.5" fill="#475569">(1 남음!)</tspan>
            </text>
          </g>

          <VacStickman x={212} y={232} scale={0.46} mood="sunglasses" armL={[-14, 10]} armR={[13, 4]} />

          <text x="108" y="290" textAnchor="middle" className="font-game" fontSize="9.6" fill={INK}>
            예) 78은 끝이 8 → <tspan fill="#2563EB">짝수</tspan>! 65는 끝이 5 → <tspan fill="#DC2626">홀수</tspan>!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       3단원 여러 가지 모양 (1/2) : 평면모양 □ · △ · ○ 직관과 특징
       ====================================================================== */
    case 'vac12_shape_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* 1. 네모 모양 □ */}
          <g transform="translate(20, 22)">
            <rect x="9" y="6" width="32" height="32" rx="1.5" fill="#FDE047" stroke={INK} strokeWidth="2.2" />
            <circle cx="9" cy="6" r="2.3" fill="#DC2626" />
            <circle cx="41" cy="6" r="2.3" fill="#DC2626" />
            <circle cx="9" cy="38" r="2.3" fill="#DC2626" />
            <circle cx="41" cy="38" r="2.3" fill="#DC2626" />
            <text x="56" y="18" className="font-game" fontSize="13" fill={INK}>
              1) □ 네모 모양
            </text>
            <text x="56" y="35" className="font-body font-bold" fontSize="9.8" fill={INK}>
              곧은 선 <tspan fill="#2563EB">4개</tspan> · 뾰족한 곳 <tspan fill="#DC2626">4군데</tspan>!
            </text>
          </g>

          {/* 2. 세모 모양 △ */}
          <g transform="translate(20, 96)">
            <polygon points="25,4 6,38 44,38" fill="#93C5FD" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="25" cy="4" r="2.3" fill="#DC2626" />
            <circle cx="6" cy="38" r="2.3" fill="#DC2626" />
            <circle cx="44" cy="38" r="2.3" fill="#DC2626" />
            <text x="56" y="18" className="font-game" fontSize="13" fill={INK}>
              2) △ 세모 모양
            </text>
            <text x="56" y="35" className="font-body font-bold" fontSize="9.8" fill={INK}>
              곧은 선 <tspan fill="#2563EB">3개</tspan> · 뾰족한 곳 <tspan fill="#DC2626">3군데</tspan>!
            </text>
          </g>

          {/* 3. 동그라미 모양 ○ */}
          <g transform="translate(20, 170)">
            <circle cx="25" cy="22" r="17" fill="#FCA5A5" stroke={INK} strokeWidth="2.2" />
            <path d="M 13 13 A 15 15 0 0 1 37 13" fill="none" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="3 2" />
            <text x="56" y="18" className="font-game" fontSize="13" fill={INK}>
              3) ○ 동그라미 모양
            </text>
            <text x="56" y="35" className="font-body font-bold" fontSize="9.8" fill={INK}>
              뾰족한 곳 <tspan fill="#DC2626">0개</tspan>! 둥근 <tspan fill="#059669">굽은 선</tspan>!
            </text>
          </g>

          <VacStickman x={206} y={222} scale={0.52} mood="happy" armL={[-15, 8]} armR={[15, 2]} />

          <text x="108" y="274" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            예) 창문=□ · 삼각김밥=△ · 시계=○
          </text>
          <text x="108" y="292" textAnchor="middle" className="font-game" fontSize="10" fill="#2563EB">
            네모·세모는 곧은 선! 동그라미는 둥근 선!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       3단원 여러 가지 모양 (2/2) : 물건 본뜨기 · 곧은 선 vs 굽은 선
       ====================================================================== */
    case 'vac12_shape_2': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          <text x="16" y="24" className="font-game" fontSize="12.2" fill={INK}>
            1) 물건 대고 본뜨기 &amp; 같은 모양 찾기
          </text>

          {[
            {
              name: '□ 네모 (곧은 선 4개)',
              part: '상자·책·색종이를 대고 따라 그려요!',
              ex: '크기·색·기울기가 달라도 네모!',
              c: '#D97706',
              kind: 'square',
            },
            {
              name: '△ 세모 (곧은 선 3개)',
              part: '삼각자·삼각김밥을 대고 따라 그려요!',
              ex: '뾰족한 꼭짓점 3개만 맞으면 세모!',
              c: '#2563EB',
              kind: 'triangle',
            },
            {
              name: '○ 동그라미 (굽은 선)',
              part: '딱풀·캔 바닥을 대고 따라 그려요!',
              ex: '찌그러진 달걀(타원)은 동그라미 X!',
              c: '#DC2626',
              kind: 'circle',
            },
          ].map((item, idx) => (
            <g key={item.name} transform={`translate(18, ${48 + idx * 54})`}>
              <circle cx="8" cy="0" r="7.5" fill={item.c} />
              <text x="8" y="3.5" textAnchor="middle" className="font-game" fontSize="10" fill="#FFFFFF">
                {idx + 1}
              </text>
              <text x="22" y="4" className="font-game" fontSize="11.5" fill={INK}>
                {item.name}
              </text>
              {item.kind === 'square' && (
                <rect x="160" y="-7" width="13" height="13" fill="#FDE047" stroke={INK} strokeWidth="1.5" />
              )}
              {item.kind === 'triangle' && (
                <polygon points="166.5,-8 159,6 174,6" fill="#93C5FD" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
              )}
              {item.kind === 'circle' && (
                <circle cx="166.5" cy="-1" r="6.8" fill="#FCA5A5" stroke={INK} strokeWidth="1.5" />
              )}
              <text x="22" y="21" className="font-game" fontSize="9.8" fill={INK}>
                {item.part}
              </text>
              <text x="22" y="36" className="font-body font-bold" fontSize="9.5" fill="#475569">
                {item.ex}
              </text>
            </g>
          ))}

          <VacStickman x={208} y={188} scale={0.48} mood="sunglasses" armL={[-14, 10]} armR={[13, 4]} />

          <text x="114" y="256" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
            함정: 세모를 거꾸로 뒤집어도 여전히 세모(△)!
          </text>
          <text x="114" y="282" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            모양 분류 기준: 곧은 선 개수 &amp; 뾰족한 곳!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       2단원 덧셈과 뺄셈(1) (1/2) : 받아올림 없는 두 자리 덧셈
       ====================================================================== */
    case 'vac12_as1_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          <text x="16" y="22" className="font-game" fontSize="11.5" fill={INK}>
            세로셈 규칙: 십은 십끼리, 일은 일끼리!
          </text>

          {/* Place-value columns */}
          {(['십', '일'] as const).map((label, idx) => {
            const x = idx === 0 ? 86 : 134;
            return (
              <g key={label}>
                <line x1={x} y1="36" x2={x} y2="178" stroke={lightMode ? '#CBD5E1' : 'rgba(37,99,235,0.22)'} strokeWidth="1.2" strokeDasharray="3 3" />
                <text x={x} y="34" textAnchor="middle" className="font-game" fontSize="11" fill={idx === 0 ? '#2563EB' : '#EA580C'}>
                  {label}
                </text>
              </g>
            );
          })}

          {/* 32 + 45 = 77 */}
          <text x="86" y="72" textAnchor="middle" className="font-mono-num font-bold" fontSize="30" fill={INK} stroke="#FFFFFF" strokeWidth="3.5" paintOrder="stroke">
            3
          </text>
          <text x="134" y="72" textAnchor="middle" className="font-mono-num font-bold" fontSize="30" fill={INK} stroke="#FFFFFF" strokeWidth="3.5" paintOrder="stroke">
            2
          </text>

          <text x="48" y="112" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK}>
            +
          </text>
          <text x="86" y="114" textAnchor="middle" className="font-mono-num font-bold" fontSize="30" fill={INK} stroke="#FFFFFF" strokeWidth="3.5" paintOrder="stroke">
            4
          </text>
          <text x="134" y="114" textAnchor="middle" className="font-mono-num font-bold" fontSize="30" fill={INK} stroke="#FFFFFF" strokeWidth="3.5" paintOrder="stroke">
            5
          </text>

          <line x1="42" y1="126" x2="162" y2="126" stroke={INK} strokeWidth="3" strokeLinecap="round" />

          <text x="86" y="164" textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill="#2563EB" stroke="#FFFFFF" strokeWidth="3.5" paintOrder="stroke">
            7
          </text>
          <text x="134" y="164" textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill="#EA580C" stroke="#FFFFFF" strokeWidth="3.5" paintOrder="stroke">
            7
          </text>

          {/* Right helper notes */}
          <text x="168" y="96" className="font-game" fontSize="10.2" fill="#EA580C">
            ① 일: 2+5=7
          </text>
          <text x="168" y="118" className="font-game" fontSize="10.2" fill="#2563EB">
            ② 십: 3+4=7
          </text>

          <HeroJMan variant="super_stand" x={204} y={160} scale={0.56} flip bwMode={bwMode} />

          {/* Bottom horizontal tip + mini alignment callout */}
          <text x="16" y="220" className="font-game" fontSize="10.5" fill={INK}>
            가로셈도 똑같아! <tspan className="font-mono-num" fill="#2563EB">30+40=70</tspan>, <tspan className="font-mono-num" fill="#EA580C">2+5=7</tspan> → <tspan className="font-mono-num" fill="#059669">77</tspan>
          </text>
          <text x="16" y="246" className="font-game" fontSize="9.8" fill="#DC2626">
            함정: 32 + 5 는 5를 일(2) 밑에!
          </text>
          <g transform="translate(184, 232)">
            <text x="14" y="10" textAnchor="end" className="font-mono-num font-bold" fontSize="12" fill={INK}>32</text>
            <text x="-2" y="24" textAnchor="middle" className="font-mono-num font-bold" fontSize="11" fill={INK}>+</text>
            <text x="14" y="24" textAnchor="end" className="font-mono-num font-bold" fontSize="12" fill="#DC2626">5</text>
            <line x1="-6" y1="27" x2="18" y2="27" stroke={INK} strokeWidth="1.6" />
            <text x="14" y="39" textAnchor="end" className="font-mono-num font-bold" fontSize="12" fill="#2563EB">37</text>
          </g>
          <text x="104" y="286" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            한 자리 수는 무조건 맨 오른쪽(일) 줄에 맞추기!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       2단원 덧셈과 뺄셈(1) (2/2) : 받아내림 없는 두 자리 뺄셈 + 식 관계
       ====================================================================== */
    case 'vac12_as1_2': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          <text x="16" y="22" className="font-game" fontSize="11.5" fill={INK}>
            뺄셈도 같은 자리끼리 빼기! (<tspan className="font-mono-num" fill="#2563EB">58</tspan> − <tspan className="font-mono-num" fill="#DC2626">23</tspan>)
          </text>

          {(['십', '일'] as const).map((label, idx) => {
            const x = idx === 0 ? 86 : 134;
            return (
              <g key={label}>
                <line x1={x} y1="36" x2={x} y2="178" stroke={lightMode ? '#CBD5E1' : '#A7F3D0'} strokeWidth="1.2" strokeDasharray="3 3" />
                <text x={x} y="34" textAnchor="middle" className="font-game" fontSize="11" fill={idx === 0 ? '#2563EB' : '#EA580C'}>
                  {label}
                </text>
              </g>
            );
          })}

          <text x="86" y="72" textAnchor="middle" className="font-mono-num font-bold" fontSize="30" fill={INK}>
            5
          </text>
          <text x="134" y="72" textAnchor="middle" className="font-mono-num font-bold" fontSize="30" fill={INK}>
            8
          </text>

          <text x="48" y="112" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK}>
            -
          </text>
          <text x="86" y="114" textAnchor="middle" className="font-mono-num font-bold" fontSize="30" fill={INK}>
            2
          </text>
          <text x="134" y="114" textAnchor="middle" className="font-mono-num font-bold" fontSize="30" fill={INK}>
            3
          </text>

          <line x1="42" y1="126" x2="162" y2="126" stroke={INK} strokeWidth="3" strokeLinecap="round" />

          <text x="86" y="164" textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill="#2563EB">
            3
          </text>
          <text x="134" y="164" textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill="#EA580C">
            5
          </text>

          <text x="168" y="96" className="font-game" fontSize="10.2" fill="#EA580C">
            ① 일: 8−3=5
          </text>
          <text x="168" y="118" className="font-game" fontSize="10.2" fill="#2563EB">
            ② 십: 5−2=3
          </text>

          {/* Fact family */}
          <text x="16" y="206" className="font-game" fontSize="11.5" fill={INK}>
            세 수의 덧셈·뺄셈 짝꿍! (20, 30, 50)
          </text>
          <text x="20" y="232" className="font-mono-num font-bold" fontSize="13.5" fill="#2563EB">
            20 + 30 = 50
          </text>
          <text x="20" y="256" className="font-mono-num font-bold" fontSize="13.5" fill="#DC2626">
            50 - 20 = 30  |  50 - 30 = 20
          </text>

          <VacStickman x={208} y={182} scale={0.48} mood="sunglasses" armL={[-14, 10]} armR={[13, 4]} />

          <text x="114" y="288" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            같은 수끼리 빼면 0! (예: 45 − 40 = 5)
          </text>
        </svg>
      );
    }

    /* ======================================================================
       5단원 시계 보기와 규칙 찾기 (1/2) : 시침·분침 구별 & 몇 시(정각)
       ====================================================================== */
    case 'vac12_clock_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* Big clock showing 3시 (shifted slightly left so callouts sit cleanly outside) */}
          <g transform="translate(88, 96)">
            <circle cx="0" cy="0" r="64" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
            {Array.from({ length: 12 }).map((_, idx) => {
              const ang = ((idx + 1) * 30 - 90) * (Math.PI / 180);
              return (
                <text key={idx} x={Math.cos(ang) * 49} y={Math.sin(ang) * 49 + 4} textAnchor="middle" className="font-mono-num font-bold" fontSize="11.8" fill={idx + 1 === 12 || idx + 1 === 3 ? '#DC2626' : INK}>
                  {idx + 1}
                </text>
              );
            })}
            {/* Long minute hand -> 12 */}
            <line x1="0" y1="0" x2="0" y2="-40" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
            {/* Short hour hand -> 3 */}
            <line x1="0" y1="0" x2="30" y2="0" stroke="#DC2626" strokeWidth="4.6" strokeLinecap="round" />
            <circle cx="0" cy="0" r="4.2" fill={INK} />
          </g>

          {/* Clean external callouts with leader arrows */}
          <text x="164" y="42" className="font-game" fontSize="11" fill="#2563EB">긴 바늘 = 12</text>
          <path d="M 160 40 Q 126 32 96 52" fill="none" stroke="#2563EB" strokeWidth="1.8" />
          <polygon points="94,54 101,54 97,48" fill="#2563EB" />

          <text x="162" y="100" className="font-game" fontSize="11" fill="#DC2626">짧은 바늘 = 3</text>
          <line x1="158" y1="96" x2="125" y2="96" stroke="#DC2626" strokeWidth="1.8" />
          <polygon points="122,96 128,92 128,100" fill="#DC2626" />

          <text x="120" y="196" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
            긴 바늘이 12면 딱 <tspan fill="#2563EB">‘3시’</tspan>!
          </text>

          <VacStickman x={30} y={240} scale={0.5} mood="happy" armL={[-14, 8]} armR={[14, 2]} />

          <text x="138" y="236" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            짧은 바늘(시침) = 몇 시!
          </text>
          <text x="138" y="258" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            긴 바늘(분침) = 12면 정각!
          </text>
          <text x="138" y="284" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            함정: 두 바늘이 12에 겹치면 12시!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       5단원 시계 보기와 규칙 찾기 (2/2) : 몇 시 30분 + 물체·무늬·수 규칙
       ====================================================================== */
    case 'vac12_clock_2': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* Clock showing 3시 30분 with highlighted 3~4 wedge & external labels */}
          <g transform="translate(86, 82)">
            <circle cx="0" cy="0" r="58" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
            <path d="M 0 0 L 52 0 A 52 52 0 0 1 45 26 Z" fill="#FEE2E2" />
            {Array.from({ length: 12 }).map((_, idx) => {
              const ang = ((idx + 1) * 30 - 90) * (Math.PI / 180);
              return (
                <text key={idx} x={Math.cos(ang) * 44} y={Math.sin(ang) * 44 + 3.8} textAnchor="middle" className="font-mono-num font-bold" fontSize="11" fill={idx + 1 === 6 ? '#2563EB' : idx + 1 === 3 || idx + 1 === 4 ? '#DC2626' : INK}>
                  {idx + 1}
                </text>
              );
            })}
            <line x1="0" y1="0" x2="0" y2="37" stroke="#2563EB" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="0" y1="0" x2="26" y2="7" stroke="#DC2626" strokeWidth="4.2" strokeLinecap="round" />
            <circle cx="0" cy="0" r="4" fill={INK} />
          </g>

          {/* External callouts outside circle */}
          <text x="158" y="74" className="font-game" fontSize="10" fill="#DC2626">짧은 바늘:</text>
          <text x="158" y="88" className="font-game" fontSize="10.5" fill="#DC2626">3과 4 사이!</text>
          <line x1="154" y1="82" x2="119" y2="90" stroke="#DC2626" strokeWidth="1.8" />
          <polygon points="116,91 123,93 121,86" fill="#DC2626" />

          <text x="158" y="122" className="font-game" fontSize="10.2" fill="#2563EB">긴 바늘 = 6</text>
          <text x="158" y="136" className="font-game" fontSize="10.2" fill="#2563EB">(30분!)</text>
          <path d="M 154 128 Q 120 132 94 121" fill="none" stroke="#2563EB" strokeWidth="1.8" />
          <polygon points="91,120 98,119 96,126" fill="#2563EB" />

          <text x="120" y="166" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            3과 4 사이 → <tspan fill="#DC2626">3시 30분</tspan>!
          </text>
          <text x="120" y="187" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
            함정: 12와 1 사이는 12시 30분! (앞 숫자 읽기!)
          </text>

          <line x1="16" y1="202" x2="224" y2="202" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3 3" />

          <VacStickman x={208} y={240} scale={0.48} mood="happy" armL={[-14, 10]} armR={[14, 4]} />

          <text x="16" y="224" className="font-game" fontSize="11.2" fill="#7C3AED">
            규칙 찾기: 무늬 · 수 배열 규칙!
          </text>
          <text x="16" y="248" className="font-game" fontSize="10.2" fill={INK}>
            • 무늬: <tspan fill="#2563EB">□ △ ○</tspan> □ △ ○ (되풀이!)
          </text>
          <text x="16" y="272" className="font-game" fontSize="10.2" fill={INK}>
            • 수 규칙: <tspan className="font-mono-num" fill="#DC2626">2 → 4 → 6 → 8</tspan> (+2씩!)
          </text>
          <text x="104" y="294" textAnchor="middle" className="font-game" fontSize="9.5" fill="#475569">
            달력·수 배열표에서도 규칙을 찾아요!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       4단원 덧셈과 뺄셈(2) (1/2) : 10의 보수 & 세 수의 덧셈·뺄셈
       ====================================================================== */
    case 'vac12_as2_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* 1. 10이 되는 짝꿍 */}
          <text x="16" y="22" className="font-game" fontSize="12" fill={INK}>
            1) 10을 만드는 짝꿍 5세트!
          </text>
          <g transform="translate(20, 38)">
            {[
              ['1 + 9', '#DC2626'],
              ['2 + 8', '#EA580C'],
              ['3 + 7', '#2563EB'],
              ['4 + 6', '#059669'],
              ['5 + 5', '#7C3AED'],
            ].map(([pair, color], idx) => {
              const col = idx % 3;
              const row = Math.floor(idx / 3);
              return (
                <g key={pair} transform={`translate(${col * 68}, ${row * 28})`}>
                  <rect x="0" y="0" width="60" height="22" rx="4" fill="#FFFFFF" stroke={color} strokeWidth="1.8" />
                  <text x="30" y="15" textAnchor="middle" className="font-mono-num font-bold" fontSize="12" fill={color}>
                    {pair}
                  </text>
                </g>
              );
            })}
          </g>

          {/* 2. 세 수의 덧셈: 10 먼저! */}
          <text x="16" y="120" className="font-game" fontSize="12" fill={INK}>
            2) 세 수의 덧셈: 10 짝꿍부터 묶기!
          </text>
          <g transform="translate(22, 146)">
            <text x="24" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="21" fill="#DC2626">4</text>
            <text x="46" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="20" fill={INK}>+</text>
            <text x="68" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="21" fill={INK}>7</text>
            <text x="90" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="20" fill={INK}>+</text>
            <text x="112" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="21" fill="#DC2626">6</text>
            <text x="136" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="20" fill={INK}>=</text>
            <text x="164" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill="#2563EB">17</text>

            <path d="M 24 6 Q 68 30 112 6" fill="none" stroke="#DC2626" strokeWidth="2.2" />
            <text x="68" y="34" textAnchor="middle" className="font-game" fontSize="10.8" fill="#DC2626">
              10 먼저! (+7 = 17)
            </text>
          </g>

          {/* 3. 세 수의 뺄셈: 앞에서부터 순서대로! */}
          <text x="16" y="210" className="font-game" fontSize="12" fill={INK}>
            3) 세 수의 뺄셈: 앞에서부터 차례대로!
          </text>
          <g transform="translate(22, 232)">
            <text x="0" y="6" className="font-mono-num font-bold" fontSize="17.5" fill={INK}>
              9 - 3 - 2 = <tspan fill="#059669">4</tspan>
            </text>
            <text x="0" y="28" className="font-game" fontSize="10.2" fill="#475569">
              ① 9 − 3 = 6  →  ② 6 − 2 = 4!
            </text>
          </g>

          <VacStickman x={208} y={230} scale={0.5} mood="sunglasses" armL={[-14, 10]} armR={[14, 4]} />

          <text x="108" y="288" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            덧셈은 순서 바꿔 10 먼저! 뺄셈은 꼭 앞부터!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       4단원 덧셈과 뺄셈(2) (2/2) : 모으기·가르기 & □ 빈칸 식 완성
       ====================================================================== */
    case 'vac12_as2_2': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* 1. 수 가르기 · 모으기 */}
          <text x="16" y="22" className="font-game" fontSize="12" fill={INK}>
            1) 수 가르기 ↔ 모으기 (덧셈·뺄셈 짝!)
          </text>
          <g transform="translate(74, 32)">
            <circle cx="46" cy="14" r="13.5" fill="#FEF08A" stroke={INK} strokeWidth="2" />
            <text x="46" y="19" textAnchor="middle" className="font-mono-num font-bold" fontSize="15" fill={INK}>
              9
            </text>
            <line x1="37" y1="25" x2="22" y2="41" stroke={INK} strokeWidth="2.2" />
            <line x1="55" y1="25" x2="70" y2="41" stroke={INK} strokeWidth="2.2" />
            <circle cx="16" cy="52" r="12.5" fill="#BFDBFE" stroke={INK} strokeWidth="2" />
            <text x="16" y="57" textAnchor="middle" className="font-mono-num font-bold" fontSize="14" fill="#1D4ED8">
              4
            </text>
            <circle cx="76" cy="52" r="12.5" fill="#BBF7D0" stroke={INK} strokeWidth="2" />
            <text x="76" y="57" textAnchor="middle" className="font-mono-num font-bold" fontSize="14" fill="#059669">
              5
            </text>
          </g>
          <text x="120" y="114" textAnchor="middle" className="font-mono-num font-bold" fontSize="12.5" fill="#1D4ED8">
            4 + 5 = 9  |  5 + 4 = 9
          </text>
          <text x="120" y="132" textAnchor="middle" className="font-mono-num font-bold" fontSize="12.5" fill="#DC2626">
            9 - 4 = 5  |  9 - 5 = 4
          </text>

          {/* 2. 빈칸 □ 구하기 */}
          <text x="16" y="162" className="font-game" fontSize="12" fill={INK}>
            2) 빈칸(□) 구하기 치트키!
          </text>
          <g transform="translate(16, 180)">
            <text x="0" y="16" className="font-mono-num font-bold" fontSize="14.5" fill={INK}>
              □ + 3 = 8
            </text>
            <text x="88" y="16" className="font-game" fontSize="11" fill={INK}>
              → 8 − 3 = <tspan fontSize="13.5" fill="#DC2626">5</tspan>!
            </text>

            <text x="0" y="46" className="font-mono-num font-bold" fontSize="14.5" fill={INK}>
              □ - 4 = 5
            </text>
            <text x="88" y="46" className="font-game" fontSize="11" fill={INK}>
              → 5 + 4 = <tspan fontSize="13.5" fill="#DC2626">9</tspan>!
            </text>

            <text x="0" y="76" className="font-mono-num font-bold" fontSize="14.5" fill={INK}>
              9 - □ = 6
            </text>
            <text x="88" y="76" className="font-game" fontSize="11" fill={INK}>
              → 9 − 6 = <tspan fontSize="13.5" fill="#DC2626">3</tspan>!
            </text>
          </g>

          <VacStickman x={210} y={222} scale={0.5} mood="think" armL={[-10, 12]} armR={[13, 12]} />

          <text x="114" y="290" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            전체를 모를 때(□−4=5)만 두 수를 더하기!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       6단원 덧셈과 뺄셈(3) (1/2) : 10 만들어 받아올림 덧셈 (8 + 5)
       ====================================================================== */
    case 'vac12_as3_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          <text x="16" y="22" className="font-game" fontSize="12" fill={INK}>
            받아올림 덧셈: <tspan fill="#DC2626">10</tspan> 만들어 더하기!
          </text>

          {/* 8 + 5 split diagram */}
          <g transform="translate(26, 48)">
            <text x="34" y="26" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill="#2563EB" stroke="#FFFFFF" strokeWidth="3" paintOrder="stroke">
              8
            </text>
            <text x="68" y="24" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={INK}>
              +
            </text>
            <text x="104" y="26" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill="#EA580C" stroke="#FFFFFF" strokeWidth="3" paintOrder="stroke">
              5
            </text>
            <text x="136" y="24" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={INK}>
              =
            </text>
            <text x="168" y="26" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill="#DC2626" stroke="#FFFFFF" strokeWidth="3" paintOrder="stroke">
              13
            </text>

            {/* Split 5 -> 2 and 3 */}
            <line x1="100" y1="34" x2="84" y2="58" stroke={INK} strokeWidth="2.4" />
            <line x1="110" y1="34" x2="126" y2="58" stroke={INK} strokeWidth="2.4" />
            <circle cx="80" cy="72" r="13" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
            <text x="80" y="77" textAnchor="middle" className="font-mono-num font-bold" fontSize="15" fill="#2563EB">
              2
            </text>
            <circle cx="128" cy="72" r="13" fill="#FEF08A" stroke="#D97706" strokeWidth="2" />
            <text x="128" y="77" textAnchor="middle" className="font-mono-num font-bold" fontSize="15" fill="#B45309">
              3
            </text>

            {/* Combine 8 + 2 = 10 */}
            <path d="M 34 34 Q 34 86 67 74" fill="none" stroke="#DC2626" strokeWidth="2.4" />
            <text x="48" y="114" textAnchor="middle" className="font-game" fontSize="13.5" fill="#DC2626">
              ① 8 + 2 = 10!
            </text>
            <text x="128" y="114" textAnchor="middle" className="font-game" fontSize="13.5" fill="#059669">
              ② 10 + 3 = 13!
            </text>
          </g>

          {/* 10-frame dots visual */}
          <g transform="translate(18, 196)">
            <rect x="0" y="0" width="102" height="44" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            {Array.from({ length: 10 }).map((_, idx) => {
              const cx = 11 + (idx % 5) * 20;
              const cy = 11 + Math.floor(idx / 5) * 22;
              return <circle key={idx} cx={cx} cy={cy} r="6.2" fill={idx < 8 ? '#60A5FA' : '#FCA5A5'} stroke={INK} strokeWidth="1.4" />;
            })}
            {[0, 1, 2].map((k) => (
              <circle key={k} cx={118 + k * 17} cy="22" r="6.2" fill="#FCA5A5" stroke={INK} strokeWidth="1.4" />
            ))}
          </g>

          <HeroJMan variant="super_stand" x={206} y={206} scale={0.6} flip bwMode={bwMode} />

          <text x="108" y="286" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            앞 수에 모자란 만큼만 뒷 수에서 떼어 10 채우기!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       6단원 덧셈과 뺄셈(3) (2/2) : 10에서 빼서 받아내림 뺄셈 (13 - 5)
       ====================================================================== */
    case 'vac12_as3_2':
    default: {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          <text x="16" y="22" className="font-game" fontSize="12" fill={INK}>
            받아내림 뺄셈: <tspan fill="#DC2626">10</tspan>에서 빼고 남는 수 +!
          </text>

          {/* 13 - 5 split diagram */}
          <g transform="translate(24, 46)">
            <text x="42" y="24" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill="#2563EB">
              13
            </text>
            <text x="80" y="22" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={INK}>
              -
            </text>
            <text x="110" y="24" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill="#DC2626">
              5
            </text>
            <text x="140" y="22" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={INK}>
              =
            </text>
            <text x="168" y="24" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill="#059669">
              8
            </text>

            {/* Split 13 -> 10 and 3 */}
            <line x1="34" y1="32" x2="20" y2="54" stroke={INK} strokeWidth="2.4" />
            <line x1="50" y1="32" x2="64" y2="54" stroke={INK} strokeWidth="2.4" />
            <circle cx="18" cy="68" r="13.5" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
            <text x="18" y="73" textAnchor="middle" className="font-mono-num font-bold" fontSize="14" fill="#DC2626">
              10
            </text>
            <circle cx="66" cy="68" r="12.5" fill="#FEF08A" stroke="#D97706" strokeWidth="2" />
            <text x="66" y="73" textAnchor="middle" className="font-mono-num font-bold" fontSize="15" fill="#B45309">
              3
            </text>

            {/* 10 - 5 = 5 routed cleanly underneath circle 3 */}
            <path d="M 18 84 Q 66 108 110 34" fill="none" stroke="#DC2626" strokeWidth="2.2" />
            <text x="92" y="114" textAnchor="middle" className="font-game" fontSize="13" fill="#DC2626">
              ① 10 − 5 = 5!
            </text>
            <text x="92" y="136" textAnchor="middle" className="font-game" fontSize="13" fill="#059669">
              ② 5 + 3 = 8! (남은 3 더하기!)
            </text>
          </g>

          {/* Visual 10-frame strikeout (10-5) + 3 = 8 */}
          <g transform="translate(18, 198)">
            <rect x="0" y="0" width="102" height="42" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
            {Array.from({ length: 10 }).map((_, idx) => {
              const cx = 11 + (idx % 5) * 20;
              const cy = 11 + Math.floor(idx / 5) * 20;
              const crossed = idx < 5;
              return (
                <g key={idx}>
                  <circle cx={cx} cy={cy} r="6" fill={crossed ? '#E2E8F0' : '#93C5FD'} stroke={INK} strokeWidth="1.3" />
                  {crossed && (
                    <line x1={cx - 4.5} y1={cy + 4.5} x2={cx + 4.5} y2={cy - 4.5} stroke="#DC2626" strokeWidth="1.8" />
                  )}
                </g>
              );
            })}
            {[0, 1, 2].map((k) => (
              <circle key={k} cx={118 + k * 17} cy="21" r="6" fill="#FDE047" stroke={INK} strokeWidth="1.4" />
            ))}
          </g>

          <text x="18" y="264" className="font-game" fontSize="10.2" fill={INK}>
            예) 14 − 8 → 10−8=2 → 2+4 = <tspan fill="#059669">6</tspan>!
          </text>

          <VacStickman x={208} y={224} scale={0.5} mood="panic" armL={[-14, 10]} armR={[14, 10]} sweat />

          <text x="108" y="288" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            10에서 뺀 수랑 남은 일의 자리 꼭 더하기!
          </text>
        </svg>
      );
    }
  }
};
