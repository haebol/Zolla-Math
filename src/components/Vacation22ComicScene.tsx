import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan } from './HeroJManVariants';

interface Vacation22ComicSceneProps {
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

type JollaMood = 'sunglasses' | 'happy' | 'panic' | 'crying' | 'smug' | 'think' | 'strain' | 'shock';

const VacStickman: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  mood?: JollaMood;
  armL?: [number, number];
  armR?: [number, number];
  legL?: [number, number];
  legR?: [number, number];
  sweat?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  rotate = 0,
  mood = 'sunglasses',
  armL = [-15, 22],
  armR = [16, 10],
  legL = [-9, 50],
  legR = [9, 50],
  sweat = false,
}) => {
  const headR = 13.5;
  const isShock = mood === 'shock';
  const limbStroke = isShock ? '#334155' : INK;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      {isShock && (
        <path d="M -9 -14 L -5 -21 L 0 -15 L 5 -21 L 9 -14" fill="none" stroke="#F59E0B" strokeWidth="2.2" />
      )}
      <line x1="0" y1={headR} x2="0" y2="35" stroke={limbStroke} strokeWidth="3.4" strokeLinecap="round" />
      <path d={`M 0 19 L ${armL[0]} ${armL[1]}`} stroke={limbStroke} strokeWidth="2.8" strokeLinecap="round" />
      <path d={`M 0 19 L ${armR[0]} ${armR[1]}`} stroke={limbStroke} strokeWidth="2.8" strokeLinecap="round" />
      <circle cx={armL[0]} cy={armL[1]} r="2.7" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <circle cx={armR[0]} cy={armR[1]} r="2.7" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />

      <line x1="0" y1="35" x2={legL[0]} y2={legL[1]} stroke={limbStroke} strokeWidth="3" strokeLinecap="round" />
      <line x1="0" y1="35" x2={legR[0]} y2={legR[1]} stroke={limbStroke} strokeWidth="3" strokeLinecap="round" />
      <ellipse cx={legL[0] - 1.5} cy={legL[1] + 1.5} rx="5" ry="2.7" fill="#7C3AED" stroke={INK} strokeWidth="1.4" />
      <ellipse cx={legR[0] + 1.5} cy={legR[1] + 1.5} rx="5" ry="2.7" fill="#7C3AED" stroke={INK} strokeWidth="1.4" />

      <circle cx="0" cy="0" r={headR} fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
      {!isShock && <LoopHair x={0} y={-headR} />}

      {sweat && (
        <path
          d="M 14 -10 Q 17 -6 15 -2 Q 12 -3 14 -10 Z"
          fill="#38BDF8"
          stroke={INK}
          strokeWidth="1.2"
        />
      )}

      {(mood === 'sunglasses' || mood === 'smug') && (
        <g>
          <rect x="-10" y="-4" width="9" height="5.8" rx="1.2" fill={INK} />
          <rect x="1" y="-4" width="9" height="5.8" rx="1.2" fill={INK} />
          <line x1="-1" y1="-1" x2="1" y2="-1" stroke={INK} strokeWidth="2" />
          <path
            d={mood === 'smug' ? 'M -4 6.5 Q 2 8 7 3.5' : 'M -5 5.5 Q 0 9.5 5 5.5'}
            fill="none"
            stroke={INK}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      )}
      {mood === 'happy' && (
        <g>
          <path d="M -7 -2 Q -4.5 -5.5 -2 -2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 2 -2 Q 4.5 -5.5 7 -2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -5 4.5 Q 0 10 5 4.5 Z" fill="#EF4444" stroke={INK} strokeWidth="1.5" />
        </g>
      )}
      {(mood === 'panic' || isShock) && (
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
          <line x1="-8" y1="-5.5" x2="-3" y2="-7" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
          <line x1="3" y1="-4.5" x2="8" y2="-3.5" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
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

export const Vacation22ComicScene: React.FC<Vacation22ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const lightMode = inkMode !== 'full';
  const bwMode = inkMode === 'bw_worksheet';
  void lightMode;

  switch (sceneType) {
    /* ======================================================================
       1단원 네 자리 수 (1/2) : 1000 탄생 + 자리 분해 + 0 읽기·쓰기 함정
       ====================================================================== */
    case 'vac22_num_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* 1. 100이 10개 = 1000 */}
          <text x="16" y="22" className="font-game" fontSize="11.8" fill={INK}>
            1) 100이 10개 모이면 <tspan fill={bwMode ? INK : '#1D4ED8'}>1000</tspan> (천)!
          </text>
          <g transform="translate(18, 32)">
            <circle cx="18" cy="18" r="15" fill={bwMode ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2" />
            <text x="18" y="22" textAnchor="middle" className="font-mono-num font-bold" fontSize="11.5" fill={INK}>
              100
            </text>
            <text x="48" y="22" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
              × 10 =
            </text>
            <rect x="74" y="4" width="66" height="28" rx="4" fill={bwMode ? '#FFFFFF' : '#DBEAFE'} stroke={INK} strokeWidth="2" />
            <text x="107" y="23" textAnchor="middle" className="font-mono-num font-bold" fontSize="16" fill={bwMode ? INK : '#1D4ED8'}>
              1000
            </text>
            <text x="150" y="22" className="font-game" fontSize="10" fill={bwMode ? INK : '#DC2626'}>
              (999+1)
            </text>
          </g>

          {/* 2. 네 자리 수 분해: 2537 */}
          <text x="16" y="88" className="font-game" fontSize="11.8" fill={INK}>
            2) 천 · 백 · 십 · 일 자리 분해
          </text>
          <g transform="translate(18, 96)">
            {[
              { col: '천', digit: '2', val: '2000', c: '#DC2626' },
              { col: '백', digit: '5', val: '500', c: '#2563EB' },
              { col: '십', digit: '3', val: '30', c: '#059669' },
              { col: '일', digit: '7', val: '7', c: '#D97706' },
            ].map((item, idx) => {
              const x = idx * 42 + 20;
              return (
                <g key={item.col}>
                  <text x={x} y="10" textAnchor="middle" className="font-game" fontSize="9.5" fill={bwMode ? INK : item.c}>
                    {item.col}
                  </text>
                  <text x={x} y="34" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={bwMode ? INK : item.c} stroke="#FFFFFF" strokeWidth="3" paintOrder="stroke">
                    {item.digit}
                  </text>
                  <text x={x} y="49" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.5" fill={INK}>
                    {item.val}
                  </text>
                </g>
              );
            })}
            <text x="84" y="67" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
              이천오백삼십칠 (일천 X · 일백 X)
            </text>
          </g>

          {/* 3. 가운데 0 읽기/쓰기 함정 */}
          <text x="16" y="192" className="font-game" fontSize="11.8" fill={INK}>
            3) <tspan fill={bwMode ? INK : '#DC2626'}>0</tspan>은 안 읽고, 빈 자리는 <tspan fill={bwMode ? INK : '#DC2626'}>0</tspan> 채우기!
          </text>
          <g transform="translate(16, 210)">
            <text x="0" y="6" className="font-mono-num font-bold" fontSize="15" fill={INK}>
              1<tspan fill={bwMode ? INK : '#DC2626'}>0</tspan>25
            </text>
            <text x="48" y="6" className="font-game" fontSize="12" fill={INK}>
              = 천이십오
            </text>
            <text x="112" y="6" className="font-body font-bold" fontSize="9.5" fill={bwMode ? INK : '#475569'}>
              (영백 X!)
            </text>

            <text x="0" y="34" className="font-game" fontSize="12.5" fill={INK}>
              삼천사십 =
            </text>
            <text x="64" y="34" className="font-mono-num font-bold" fontSize="16" fill={bwMode ? INK : '#2563EB'}>
              3<tspan fill={bwMode ? INK : '#DC2626'}>0</tspan>4<tspan fill={bwMode ? INK : '#DC2626'}>0</tspan>
            </text>
          </g>

          <HeroJMan variant="super_stand" x={206} y={208} scale={0.72} flip bwMode={bwMode} />

          <text x="120" y="284" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            읽을 땐 ‘1천·0’ 빼고, 쓸 땐 네 칸 꼭 채우기!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       1단원 네 자리 수 (2/2) : 자릿값 · 100이 몇 개 · 뛰어 세기 · 크기 비교
       ====================================================================== */
    case 'vac22_num_2': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* 1. 자릿값 차이 + 100이 몇 개 */}
          <text x="16" y="22" className="font-game" fontSize="11.8" fill={INK}>
            1) 자리 다르면 값도 달라!
          </text>
          <g transform="translate(18, 34)">
            <text x="10" y="24" className="font-mono-num font-bold" fontSize="22" fill={INK}>
              3<tspan fill="#DC2626">5</tspan>2<tspan fill="#2563EB">5</tspan>
            </text>
            <text x="86" y="13" className="font-game" fontSize="10.2" fill="#DC2626">
              백의 5 → 500
            </text>
            <text x="86" y="30" className="font-game" fontSize="10.2" fill="#2563EB">
              일의 5 → 5
            </text>
          </g>
          <text x="20" y="84" className="font-game" fontSize="10.8" fill={INK}>
            치트키: 24<tspan fill="#94A3B8">00</tspan> 은 100이 <tspan fill="#DC2626">24개</tspan>! (뒤 00 가려!)
          </text>

          {/* 2. 뛰어 세기 */}
          <text x="16" y="118" className="font-game" fontSize="11.8" fill={INK}>
            2) 뛰어 세기 (받아올림 조심!)
          </text>
          <g transform="translate(16, 132)">
            <text x="0" y="14" className="font-game" fontSize="10.2" fill="#EA580C">
              +100씩:
            </text>
            <text x="44" y="15" className="font-mono-num font-bold" fontSize="13.5" fill={INK}>
              2950 → <tspan fill="#DC2626">3050</tspan> → 3150
            </text>
            <text x="0" y="38" className="font-game" fontSize="10.2" fill="#2563EB">
              +1000씩:
            </text>
            <text x="48" y="39" className="font-mono-num font-bold" fontSize="13.5" fill={INK}>
              4300 → 5300 → 6300
            </text>
          </g>

          {/* 3. 크기 비교 */}
          <text x="16" y="202" className="font-game" fontSize="11.8" fill={INK}>
            3) 수의 크기 비교 (2초 컷!)
          </text>
          <g transform="translate(18, 214)">
            <circle cx="8" cy="10" r="7.5" fill="#DC2626" />
            <text x="8" y="13.5" textAnchor="middle" className="font-game" fontSize="9.5" fill="#FFFFFF">①</text>
            <text x="22" y="14" className="font-game" fontSize="11.2" fill={INK}>
              자릿수 많으면 무조건 승! <tspan className="font-mono-num" fill="#DC2626">999 &lt; 1001</tspan>
            </text>

            <circle cx="8" cy="36" r="7.5" fill="#2563EB" />
            <text x="8" y="39.5" textAnchor="middle" className="font-game" fontSize="9.5" fill="#FFFFFF">②</text>
            <text x="22" y="40" className="font-game" fontSize="11" fill={INK}>
              같으면 천→백→십→일! <tspan className="font-mono-num" fill="#2563EB">4520 &gt; 4399</tspan>
            </text>
          </g>

          <VacStickman x={208} y={248} scale={0.54} mood="sunglasses" armL={[-15, 10]} armR={[14, 4]} />

          <text x="108" y="290" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            만들 수 있는 가장 큰 수 = 큰 숫자부터 내림차순!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       2단원 곱셈구구 (1/2) : 2단 ~ 5단 총정리
       ====================================================================== */
    case 'vac22_mul_1': {
      const cols = [
        { dan: 2, color: '#2563EB', x: 35 },
        { dan: 3, color: '#059669', x: 89 },
        { dan: 4, color: '#D97706', x: 143 },
        { dan: 5, color: '#7C3AED', x: 197 },
      ] as const;
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* 4-column table for 2단, 3단, 4단, 5단 */}
          {cols.map((col, ci) => (
            <g key={col.dan}>
              {ci > 0 && (
                <line
                  x1={col.x - 27}
                  y1="14"
                  x2={col.x - 27}
                  y2="230"
                  stroke={lightMode ? '#CBD5E1' : '#BFDBFE'}
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
              )}
              <rect x={col.x - 19} y="12" width="38" height="20" rx="4" fill={col.color} />
              <text x={col.x} y="26" textAnchor="middle" className="font-game" fontSize="11.5" fill="#FFFFFF">
                {col.dan}단
              </text>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n, ri) => (
                <text
                  key={n}
                  x={col.x}
                  y={51 + ri * 21}
                  textAnchor="middle"
                  className="font-mono-num font-bold"
                  fontSize="11.2"
                  fill={n === 5 ? col.color : INK}
                >
                  {col.dan}×{n}={col.dan * n}
                </text>
              ))}
            </g>
          ))}

          {/* Bottom key patterns */}
          <text x="12" y="254" className="font-game" fontSize="9.4" fill={INK}>
            • <tspan fill="#2563EB">2단</tspan>: 짝수(+2)  • <tspan fill="#059669">3단</tspan>: 3·6·9(+3)
          </text>
          <text x="12" y="274" className="font-game" fontSize="9.4" fill={INK}>
            • <tspan fill="#D97706">4단</tspan>: 2단의 두 배!  • <tspan fill="#7C3AED">5단</tspan>: 끝자리 5·0!
          </text>
          <text x="12" y="293" className="font-game" fontSize="9.4" fill="#DC2626">
            ★ 어떤 수×1=그대로, ×0=무조건 0!
          </text>

          <VacStickman x={214} y={248} scale={0.46} mood="happy" armL={[-13, 8]} armR={[13, 2]} />
        </svg>
      );
    }

    /* ======================================================================
       2단원 곱셈구구 (2/2) : 6단 ~ 9단 총정리
       ====================================================================== */
    case 'vac22_mul_2': {
      const cols = [
        { dan: 6, color: '#DC2626', x: 35 },
        { dan: 7, color: '#2563EB', x: 89 },
        { dan: 8, color: '#059669', x: 143 },
        { dan: 9, color: '#7C3AED', x: 197 },
      ] as const;
      const highlightSet = new Set(['6x7', '7x8', '8x8', '9x9']);
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* 4-column table for 6단, 7단, 8단, 9단 */}
          {cols.map((col, ci) => (
            <g key={col.dan}>
              {ci > 0 && (
                <line
                  x1={col.x - 27}
                  y1="14"
                  x2={col.x - 27}
                  y2="230"
                  stroke={lightMode ? '#CBD5E1' : '#FECACA'}
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
              )}
              <rect x={col.x - 19} y="12" width="38" height="20" rx="4" fill={col.color} />
              <text x={col.x} y="26" textAnchor="middle" className="font-game" fontSize="11.5" fill="#FFFFFF">
                {col.dan}단
              </text>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n, ri) => {
                const isHot = highlightSet.has(`${col.dan}x${n}`);
                return (
                  <g key={n}>
                    {isHot && (
                      <rect
                        x={col.x - 24}
                        y={39 + ri * 21}
                        width="48"
                        height="16"
                        rx="3"
                        fill={lightMode ? '#F1F5F9' : '#FEF08A'}
                        stroke="#DC2626"
                        strokeWidth="1.2"
                      />
                    )}
                    <text
                      x={col.x}
                      y={51 + ri * 21}
                      textAnchor="middle"
                      className="font-mono-num font-bold"
                      fontSize="11.2"
                      fill={isHot ? '#DC2626' : INK}
                    >
                      {col.dan}×{n}={col.dan * n}
                    </text>
                  </g>
                );
              })}
            </g>
          ))}

          {/* Bottom key patterns */}
          <text x="12" y="254" className="font-game" fontSize="9" fill="#DC2626">
            ★ 마의4대장: 6×7=42·7×8=56·8×8=64·9×9=81
          </text>
          <text x="12" y="274" className="font-game" fontSize="9.2" fill={INK}>
            • <tspan fill="#7C3AED">9단</tspan> 마법: 십(+1), 일(-1)! (09·18·27·36)
          </text>
          <text x="12" y="293" className="font-game" fontSize="9.2" fill={INK}>
            • 순서 바꿔도 같아! (<tspan fill="#2563EB">6×7 = 7×6</tspan>)
          </text>

          <HeroJMan variant="super_stand" x={214} y={266} scale={0.52} flip bwMode={bwMode} />
        </svg>
      );
    }

    /* ======================================================================
       3단원 길이 재기 (1/2) : 1 m = 100 cm · 어림 · 부러진 자
       ====================================================================== */
    case 'vac22_len_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* 1. 1 m = 100 cm (3-2 meas_1 style) */}
          <g transform="translate(18, 20)">
            <rect x="0" y="14" width="38" height="20" rx="2" fill="#FDE047" stroke={INK} strokeWidth="2" />
            <line x1="8" y1="14" x2="8" y2="21" stroke={INK} strokeWidth="1.4" />
            <line x1="16" y1="14" x2="16" y2="21" stroke={INK} strokeWidth="1.4" />
            <line x1="24" y1="14" x2="24" y2="21" stroke={INK} strokeWidth="1.4" />
            <line x1="32" y1="14" x2="32" y2="21" stroke={INK} strokeWidth="1.4" />
            <text x="19" y="30" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
              1m
            </text>
            <text x="52" y="30" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
              =
            </text>
            <text x="115" y="31" textAnchor="middle" className="font-game" fontSize="19" fill="#059669">
              100 cm
            </text>
            <text x="102" y="52" textAnchor="middle" className="font-body font-bold" fontSize="10" fill="#475569">
              예) 2 m 30 cm = 230 cm (공 2개!)
            </text>
          </g>

          {/* 2. 어림하기 */}
          <text x="16" y="102" className="font-game" fontSize="11.8" fill={INK}>
            2) 단위 고르기 (어림 기준)
          </text>
          <g transform="translate(18, 114)">
            <text x="0" y="13" className="font-game" fontSize="10.8" fill={INK}>
              • 긴 것 (교실 문·키·버스) → <tspan fill="#059669">m</tspan>
            </text>
            <text x="0" y="34" className="font-game" fontSize="10.8" fill={INK}>
              • 짧은 것 (연필·지우개·공책) → <tspan fill="#2563EB">cm</tspan>
            </text>
          </g>

          {/* 3. 부러진 자 함정 */}
          <text x="16" y="176" className="font-game" fontSize="11.8" fill={INK}>
            3) 부러진 자는 <tspan fill="#DC2626">(끝 − 시작)</tspan>!
          </text>
          <g transform="translate(18, 192)">
            {/* Pencil from 2 to 7 */}
            <rect x="34" y="4" width="84" height="12" fill="#FCA5A5" stroke={INK} strokeWidth="1.6" />
            <polygon points="118,4 130,10 118,16" fill="#FDE68A" stroke={INK} strokeWidth="1.6" />
            {/* Broken ruler */}
            <path d="M 10 22 L 160 22 L 160 44 L 8 44 L 13 33 Z" fill="#DBEAFE" stroke={INK} strokeWidth="1.8" />
            {[
              { n: '2', x: 34 },
              { n: '3', x: 58 },
              { n: '4', x: 82 },
              { n: '5', x: 106 },
              { n: '6', x: 130 },
              { n: '7', x: 150 },
            ].map((tick) => (
              <g key={tick.n}>
                <line x1={tick.x} y1="22" x2={tick.x} y2="30" stroke={INK} strokeWidth="1.4" />
                <text x={tick.x} y="40" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.5" fill={INK}>
                  {tick.n}
                </text>
              </g>
            ))}
            <text x="82" y="64" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
              7 − 2 = 5 cm! (7 cm 아님!)
            </text>
          </g>

          <VacStickman x={208} y={208} scale={0.58} mood="sunglasses" armL={[-15, 10]} armR={[14, 4]} />

          <text x="120" y="288" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            m ↔ cm 변신은 공 2개(00) 붙이거나 떼기!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       3단원 길이 재기 (2/2) : ① 100 받아올림 덧셈 + ② 100 받아내림 뺄셈
       ====================================================================== */
    case 'vac22_len_2': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* ① 받아올림: 2 m 70 cm + 1 m 50 cm = 4 m 20 cm */}
          <text x="16" y="24" className="font-game" fontSize="12" fill={INK}>
            ① 받아올릴 땐 <tspan fill="#2563EB">100 cm</tspan> 모이면 +1 m!
          </text>
          <g transform="translate(22, 40)">
            <text x="26" y="12" textAnchor="middle" className="font-game" fontSize="12.5" fill="#DC2626">
              +1
            </text>
            <text x="112" y="12" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
              120 → 1m 20cm
            </text>
            <path d="M 74 7 Q 55 -4 38 7" fill="none" stroke="#DC2626" strokeWidth="1.9" />
            <path d="M 43 3 L 37 7 L 42 11" fill="none" stroke="#DC2626" strokeWidth="1.9" />

            <text x="26" y="34" textAnchor="middle" className="font-mono-num font-bold" fontSize="19.5" fill={INK}>
              2 m
            </text>
            <text x="112" y="34" textAnchor="middle" className="font-mono-num font-bold" fontSize="19.5" fill={INK}>
              70 cm
            </text>

            <text x="-4" y="60" className="font-mono-num font-bold" fontSize="18" fill={INK}>
              +
            </text>
            <text x="26" y="61" textAnchor="middle" className="font-mono-num font-bold" fontSize="19.5" fill={INK}>
              1 m
            </text>
            <text x="112" y="61" textAnchor="middle" className="font-mono-num font-bold" fontSize="19.5" fill={INK}>
              50 cm
            </text>

            <line x1="-6" y1="70" x2="156" y2="70" stroke={INK} strokeWidth="2.4" />
            <text x="26" y="92" textAnchor="middle" className="font-mono-num font-bold" fontSize="20.5" fill="#2563EB">
              4 m
            </text>
            <text x="112" y="92" textAnchor="middle" className="font-mono-num font-bold" fontSize="20.5" fill="#2563EB">
              20 cm
            </text>
          </g>
          <VacStickman x={208} y={72} scale={0.58} mood="sunglasses" armL={[-15, 10]} armR={[15, 4]} />

          {/* ② 받아내림: 3 m 20 cm − 1 m 50 cm = 1 m 70 cm */}
          <text x="16" y="160" className="font-game" fontSize="12" fill={INK}>
            ② 받아내릴 땐 10 아님! <tspan fill="#DC2626">+100 cm!</tspan>
          </text>
          <g transform="translate(22, 176)">
            <text x="26" y="12" textAnchor="middle" className="font-game" fontSize="13" fill="#DC2626">
              2
            </text>
            <text x="112" y="12" textAnchor="middle" className="font-game" fontSize="13" fill="#DC2626">
              +100
            </text>
            <path d="M 38 8 Q 66 -4 92 6" fill="none" stroke="#DC2626" strokeWidth="2" />
            <path d="M 86 2 L 93 6 L 87 10" fill="none" stroke="#DC2626" strokeWidth="2" />

            <text x="26" y="34" textAnchor="middle" className="font-mono-num font-bold" fontSize="19.5" fill={INK}>
              3 m
            </text>
            <line x1="16" y1="34" x2="34" y2="20" stroke="#DC2626" strokeWidth="2.4" />
            <text x="112" y="34" textAnchor="middle" className="font-mono-num font-bold" fontSize="19.5" fill={INK}>
              20 cm
            </text>

            <text x="-4" y="60" className="font-mono-num font-bold" fontSize="18" fill={INK}>
              -
            </text>
            <text x="26" y="61" textAnchor="middle" className="font-mono-num font-bold" fontSize="19.5" fill={INK}>
              1 m
            </text>
            <text x="112" y="61" textAnchor="middle" className="font-mono-num font-bold" fontSize="19.5" fill={INK}>
              50 cm
            </text>

            <line x1="-6" y1="70" x2="156" y2="70" stroke={INK} strokeWidth="2.4" />
            <text x="26" y="92" textAnchor="middle" className="font-mono-num font-bold" fontSize="20.5" fill="#059669">
              1 m
            </text>
            <text x="112" y="92" textAnchor="middle" className="font-mono-num font-bold" fontSize="20.5" fill="#059669">
              70 cm
            </text>
          </g>
          <VacStickman x={208} y={208} scale={0.58} mood="panic" armL={[-15, 10]} armR={[15, 10]} sweat />

          <text x="120" y="292" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            같은 단위끼리 계산! 100 cm 모이면 +1 m, 빌리면 +100!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       4단원 시각과 시간 (1/2) : 시계 읽기 (5단+1분) & ~분 전 함정
       ====================================================================== */
    case 'vac22_time_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* 1. 시계 읽기: 2시 17분 */}
          <text x="16" y="22" className="font-game" fontSize="11.8" fill={INK}>
            1) 시침(짧은) · 분침(긴: ×5 + 1분 눈금)
          </text>
          <g transform="translate(72, 92)">
            <circle cx="0" cy="0" r="54" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
            {Array.from({ length: 12 }).map((_, idx) => {
              const ang = ((idx + 1) * 30 - 90) * (Math.PI / 180);
              const tx = Math.cos(ang) * 41;
              const ty = Math.sin(ang) * 41 + 3.5;
              return (
                <text key={idx} x={tx} y={ty} textAnchor="middle" className="font-mono-num font-bold" fontSize="9.5" fill={INK}>
                  {idx + 1}
                </text>
              );
            })}
            {/* Small minute ticks near 3~4 (15~20분) */}
            {[16, 17, 18, 19].map((m) => {
              const ang = (m * 6 - 90) * (Math.PI / 180);
              return (
                <line
                  key={m}
                  x1={Math.cos(ang) * 49}
                  y1={Math.sin(ang) * 49}
                  x2={Math.cos(ang) * 53}
                  y2={Math.sin(ang) * 53}
                  stroke="#DC2626"
                  strokeWidth="1.5"
                />
              );
            })}
            {/* Hour hand (2:17 -> ~68.5 deg from 12) */}
            <line x1="0" y1="0" x2="26" y2="-10" stroke="#DC2626" strokeWidth="4.2" strokeLinecap="round" />
            {/* Minute hand (17 min -> 102 deg from 12) */}
            <line x1="0" y1="0" x2="43" y2="9" stroke="#2563EB" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="0" cy="0" r="3.5" fill={INK} />
          </g>
          <g transform="translate(136, 62)">
            <text x="0" y="14" className="font-game" fontSize="11" fill="#DC2626">
              시침: 2와 3 사이 → 2시!
            </text>
            <text x="0" y="34" className="font-game" fontSize="11" fill="#2563EB">
              분침: 3(15분)+2칸 = 17분
            </text>
            <text x="0" y="58" className="font-game" fontSize="14.5" fill={INK}>
              = <tspan fill="#2563EB">2시 17분</tspan>
            </text>
          </g>

          {/* 2. ~분 전 함정: 3시 50분 = 4시 10분 전 */}
          <text x="16" y="176" className="font-game" fontSize="11.8" fill={INK}>
            2) 함정! <tspan fill="#DC2626">‘~분 전’</tspan>은 다음 시각 기준!
          </text>
          <g transform="translate(72, 232)">
            <circle cx="0" cy="0" r="42" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
            {[12, 3, 6, 9, 4, 10].map((num) => {
              const ang = (num * 30 - 90) * (Math.PI / 180);
              return (
                <text key={num} x={Math.cos(ang) * 32} y={Math.sin(ang) * 32 + 3} textAnchor="middle" className="font-mono-num font-bold" fontSize="8.8" fill={num === 4 ? '#DC2626' : INK}>
                  {num}
                </text>
              );
            })}
            {/* Hour hand almost on 4 (3:50) */}
            <line x1="0" y1="0" x2="21" y2="9" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
            {/* Minute hand on 10 */}
            <line x1="0" y1="0" x2="-30" y2="-17" stroke="#2563EB" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="0" cy="0" r="3.2" fill={INK} />
          </g>
          <g transform="translate(124, 212)">
            <text x="0" y="8" className="font-game" fontSize="11.5" fill={INK}>
              아직 4시 전! → <tspan fill="#DC2626">3시 50분</tspan>
            </text>
            <text x="0" y="30" className="font-game" fontSize="12" fill="#059669">
              = <tspan fill="#7C3AED">4시</tspan> 10분 전!
            </text>
            <text x="0" y="50" className="font-body font-bold" fontSize="9.6" fill="#475569">
              (3시 10분 전 쓰면 땡!)
            </text>
          </g>

          <VacStickman x={212} y={248} scale={0.5} mood="panic" armL={[-13, 10]} armR={[13, 10]} sweat />

          <text x="108" y="294" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            긴 바늘 10·11일 땐 시침이 다음 숫자 코앞!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       4단원 시각과 시간 (2/2) : 1시간 = 60분 · 60분 받아내림 · 달력
       ====================================================================== */
    case 'vac22_time_2': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* 1. 단위 총정리 */}
          <text x="16" y="24" className="font-game" fontSize="12" fill={INK}>
            1) 시간 · 하루 · 달력 총정리!
          </text>
          <g transform="translate(18, 38)">
            <text x="0" y="13" className="font-game" fontSize="12.5" fill={INK}>
              • 1시간 = <tspan fill="#DC2626">60분</tspan>  (예: 1시간 20분 = 80분)
            </text>
            <text x="0" y="36" className="font-game" fontSize="11" fill={INK}>
              • 하루 = <tspan fill="#2563EB">24시간</tspan> (오전 12시간 + 오후 12시간)
            </text>
            <text x="0" y="58" className="font-game" fontSize="11" fill={INK}>
              • 1주일 = <tspan fill="#059669">7일</tspan>  |  1년 = <tspan fill="#EA580C">12개월</tspan>
            </text>
          </g>

          {/* 2. 60 받아내림 시간 계산 */}
          <text x="16" y="134" className="font-game" fontSize="12" fill={INK}>
            2) 시간 뺄셈: 빌릴 땐 <tspan fill="#DC2626">+60분</tspan>!
          </text>
          <g transform="translate(22, 154)">
            <text x="26" y="12" textAnchor="middle" className="font-game" fontSize="13" fill="#DC2626">
              2
            </text>
            <text x="108" y="12" textAnchor="middle" className="font-game" fontSize="13" fill="#DC2626">
              +60
            </text>
            <path d="M 38 8 Q 62 -4 88 6" fill="none" stroke="#DC2626" strokeWidth="2" />
            <path d="M 82 2 L 89 6 L 83 10" fill="none" stroke="#DC2626" strokeWidth="2" />

            <text x="26" y="34" textAnchor="middle" className="font-mono-num font-bold" fontSize="19" fill={INK}>
              3시
            </text>
            <line x1="16" y1="34" x2="34" y2="20" stroke="#DC2626" strokeWidth="2.4" />
            <text x="108" y="34" textAnchor="middle" className="font-mono-num font-bold" fontSize="19" fill={INK}>
              10분
            </text>

            <text x="-4" y="60" className="font-mono-num font-bold" fontSize="18" fill={INK}>
              -
            </text>
            <text x="26" y="61" textAnchor="middle" className="font-mono-num font-bold" fontSize="19" fill={INK}>
              2시
            </text>
            <text x="108" y="61" textAnchor="middle" className="font-mono-num font-bold" fontSize="19" fill={INK}>
              40분
            </text>

            <line x1="-6" y1="70" x2="150" y2="70" stroke={INK} strokeWidth="2.4" />
            <text x="108" y="92" textAnchor="middle" className="font-mono-num font-bold" fontSize="20.5" fill="#059669">
              30분
            </text>
          </g>
          <VacStickman x={208} y={194} scale={0.58} mood="panic" armL={[-15, 10]} armR={[15, 10]} sweat />

          <text x="120" y="276" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            시각(한 지점: 3시 10분) vs 시간(길이: 30분)!
          </text>
          <text x="120" y="294" textAnchor="middle" className="font-game" fontSize="9.6" fill={INK}>
            더할 땐 60분 모이면 +1시간, 뺄 땐 +60분!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       5단원 표와 그래프 (1/2) : 1) 표  2) 그래프 (제목 · 가로 · 세로)
       ====================================================================== */
    case 'vac22_graph_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* 1) 표 */}
          <text x="14" y="20" className="font-game" fontSize="12" fill={INK}>
            1) 표
          </text>
          <text x="132" y="20" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            좋아하는 간식별 학생 수
          </text>

          <rect x="14" y="28" width="212" height="52" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <line x1="14" y1="53" x2="226" y2="53" stroke={INK} strokeWidth="1.6" />
          <line x1="74" y1="28" x2="74" y2="80" stroke={INK} strokeWidth="1.6" />
          <line x1="114" y1="28" x2="114" y2="80" stroke="#CBD5E1" strokeWidth="1.4" />
          <line x1="154" y1="28" x2="154" y2="80" stroke="#CBD5E1" strokeWidth="1.4" />
          <line x1="190" y1="28" x2="190" y2="80" stroke={INK} strokeWidth="1.6" />

          <text x="44" y="44" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>간식</text>
          <text x="94" y="44" textAnchor="middle" className="font-game" fontSize="9.8" fill="#1D4ED8">피자</text>
          <text x="134" y="44" textAnchor="middle" className="font-game" fontSize="9.8" fill="#059669">치킨</text>
          <text x="172" y="44" textAnchor="middle" className="font-game" fontSize="9.8" fill="#7C3AED">김밥</text>
          <text x="208" y="44" textAnchor="middle" className="font-game" fontSize="9.8" fill="#EA580C">합계</text>

          <text x="44" y="70" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>학생 수(명)</text>
          <text x="94" y="71" textAnchor="middle" className="font-mono-num font-bold" fontSize="12" fill="#1D4ED8">4</text>
          <text x="134" y="71" textAnchor="middle" className="font-mono-num font-bold" fontSize="12" fill="#059669">5</text>
          <text x="172" y="71" textAnchor="middle" className="font-mono-num font-bold" fontSize="12" fill="#7C3AED">2</text>
          <text x="208" y="71" textAnchor="middle" className="font-mono-num font-bold" fontSize="12" fill="#EA580C">11</text>

          {/* Transition arrow */}
          <path d="M 120 85 L 120 99" stroke="#2563EB" strokeWidth="2.6" strokeLinecap="round" />
          <polygon points="114,97 120,106 126,97" fill="#2563EB" />

          {/* 2) 그래프 */}
          <text x="14" y="118" className="font-game" fontSize="12" fill={INK}>
            2) 그래프 (○로 쌓아 나타내기)
          </text>

          {/* 제목 arrow */}
          <text x="28" y="138" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            제목
          </text>
          <line x1="44" y1="134" x2="64" y2="134" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" />
          <polygon points="62,130 70,134 62,138" fill="#DC2626" />
          <text x="146" y="138" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            좋아하는 간식별 학생 수
          </text>

          {/* Graph grid */}
          <rect x="44" y="148" width="168" height="100" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          {[168, 188, 208, 228].map((gy) => (
            <line key={gy} x1="44" y1={gy} x2="212" y2={gy} stroke="#CBD5E1" strokeWidth="1.2" />
          ))}
          {[100, 156].map((gx) => (
            <line key={gx} x1={gx} y1="148" x2={gx} y2="248" stroke="#CBD5E1" strokeWidth="1.2" />
          ))}
          {[5, 4, 3, 2, 1].map((n, i) => (
            <text key={n} x="36" y={161 + i * 20} textAnchor="end" className="font-mono-num font-bold" fontSize="9.5" fill={INK}>
              {n}
            </text>
          ))}

          {/* 피자 4, 치킨 5, 김밥 2 circles */}
          {[0, 1, 2, 3].map((k) => (
            <circle key={`p-${k}`} cx="72" cy={238 - k * 20} r="6.5" fill="#93C5FD" stroke={INK} strokeWidth="1.4" />
          ))}
          {[0, 1, 2, 3, 4].map((k) => (
            <circle key={`c-${k}`} cx="128" cy={238 - k * 20} r="6.5" fill="#6EE7B7" stroke={INK} strokeWidth="1.4" />
          ))}
          {[0, 1].map((k) => (
            <circle key={`k-${k}`} cx="184" cy={238 - k * 20} r="6.5" fill="#DDD6FE" stroke={INK} strokeWidth="1.4" />
          ))}

          {/* X-axis labels */}
          <text x="72" y="262" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">피자</text>
          <text x="128" y="262" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">치킨</text>
          <text x="184" y="262" textAnchor="middle" className="font-game" fontSize="10.5" fill="#7C3AED">김밥</text>

          {/* 가로/세로 축 labels */}
          <text x="18" y="200" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK} transform="rotate(-90 18 200)">
            학생 수(명) ↑
          </text>
          <text x="128" y="284" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            가로(종류) · 세로(수) — ○ 1개 = 1명!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       5단원 표와 그래프 (2/2) : 표 vs 그래프의 좋은 점
       ====================================================================== */
    case 'vac22_graph_2': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* 1. 표의 좋은 점 */}
          <text x="16" y="26" className="font-game" fontSize="13" fill={INK}>
            1. 표로 나타내면 좋은 점!
          </text>
          <g transform="translate(18, 42)">
            {[
              { n: '1', main: '각 항목의 정확한 수를 바로 알아요!', c: '#2563EB' },
              { n: '2', main: '전체 합계가 몇 명인지 한눈에 딱!', c: '#059669' },
            ].map((item, idx) => (
              <g key={item.n} transform={`translate(0, ${idx * 28})`}>
                <circle cx="8" cy="0" r="8" fill={item.c} />
                <text x="8" y="4" textAnchor="middle" className="font-game" fontSize="10.5" fill="#FFFFFF">
                  {item.n}
                </text>
                <text x="22" y="4" className="font-game" fontSize="10.8" fill={INK}>
                  {item.main}
                </text>
              </g>
            ))}
          </g>

          {/* Mini icon comparison */}
          <g transform="translate(22, 102)">
            <rect x="0" y="0" width="76" height="44" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
            <line x1="0" y1="22" x2="76" y2="22" stroke={INK} strokeWidth="1.4" />
            <line x1="38" y1="0" x2="38" y2="44" stroke={INK} strokeWidth="1.4" />
            <text x="19" y="15" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>치킨</text>
            <text x="57" y="15" textAnchor="middle" className="font-game" fontSize="9.5" fill="#EA580C">합계</text>
            <text x="19" y="37" textAnchor="middle" className="font-mono-num font-bold" fontSize="11" fill="#059669">5</text>
            <text x="57" y="37" textAnchor="middle" className="font-mono-num font-bold" fontSize="11" fill="#EA580C">11</text>

            <text x="90" y="26" className="font-game" fontSize="12" fill="#64748B">vs</text>

            <rect x="114" y="0" width="70" height="44" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
            <circle cx="130" cy="34" r="4" fill="#93C5FD" stroke={INK} strokeWidth="1.2" />
            <circle cx="130" cy="24" r="4" fill="#93C5FD" stroke={INK} strokeWidth="1.2" />
            <circle cx="149" cy="34" r="4" fill="#6EE7B7" stroke={INK} strokeWidth="1.2" />
            <circle cx="149" cy="24" r="4" fill="#6EE7B7" stroke={INK} strokeWidth="1.2" />
            <circle cx="149" cy="14" r="4" fill="#6EE7B7" stroke={INK} strokeWidth="1.2" />
            <circle cx="168" cy="34" r="4" fill="#DDD6FE" stroke={INK} strokeWidth="1.2" />
          </g>

          {/* 2. 그래프의 좋은 점 */}
          <text x="16" y="176" className="font-game" fontSize="13" fill={INK}>
            2. 그래프로 나타내면 좋은 점!
          </text>
          <g transform="translate(18, 196)">
            {[
              {
                n: '1',
                main: '어느 것이 가장 많고 적은지',
                sub: '높낮이로 한눈에 바로 비교할 수 있어요!',
                c: '#059669',
              },
              {
                n: '2',
                main: '얼마나 더 많고 적은지',
                sub: '칸 수 차이만 세면 쉽게 알 수 있어요!',
                c: '#EA580C',
              },
            ].map((item, idx) => (
              <g key={item.n} transform={`translate(0, ${idx * 44})`}>
                <circle cx="8" cy="0" r="8" fill={item.c} />
                <text x="8" y="4" textAnchor="middle" className="font-game" fontSize="10.5" fill="#FFFFFF">
                  {item.n}
                </text>
                <text x="22" y="-1" className="font-game" fontSize="10.8" fill={INK}>
                  {item.main}
                </text>
                <text x="22" y="15" className="font-body font-bold" fontSize="9.6" fill="#475569">
                  {item.sub}
                </text>
              </g>
            ))}
          </g>

          <VacStickman x={208} y={248} scale={0.56} mood="sunglasses" armL={[-15, 10]} armR={[14, 4]} />

          <text x="108" y="294" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            정확한 수·합계는 표! 한눈에 크기 비교는 그래프!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       6단원 규칙 찾기 (1/2) : 덧셈표 · 곱셈표 규칙 찾기
       ====================================================================== */
    case 'vac22_rule_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* 1. 덧셈표 규칙 */}
          <text x="16" y="22" className="font-game" fontSize="12" fill={INK}>
            1) 덧셈표 규칙 (가로·세로 +1, 대각선 +2!)
          </text>
          <g transform="translate(22, 32)">
            <rect x="0" y="0" width="116" height="92" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            {[23, 46, 69].map((y) => (
              <line key={y} x1="0" y1={y} x2="116" y2={y} stroke="#CBD5E1" strokeWidth="1.2" />
            ))}
            {[29, 58, 87].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="92" stroke="#CBD5E1" strokeWidth="1.2" />
            ))}
            {[
              ['+', '1', '2', '3'],
              ['1', '2', '3', '4'],
              ['2', '3', '4', '5'],
              ['3', '4', '5', '6'],
            ].map((row, r) =>
              row.map((val, c) => (
                <text
                  key={`${r}-${c}`}
                  x={14.5 + c * 29}
                  y={16 + r * 23}
                  textAnchor="middle"
                  className="font-mono-num font-bold"
                  fontSize="11.5"
                  fill={r === 0 || c === 0 ? '#1D4ED8' : r === c ? '#DC2626' : INK}
                >
                  {val}
                </text>
              ))
            )}
            {/* Diagonal arrow showing +2 */}
            <line x1="40" y1="35" x2="105" y2="83" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="3 2" />
            <text x="128" y="24" className="font-game" fontSize="10" fill="#2563EB">
              → 가로 +1씩
            </text>
            <text x="128" y="46" className="font-game" fontSize="10" fill="#059669">
              ↓ 세로 +1씩
            </text>
            <text x="128" y="68" className="font-game" fontSize="10" fill="#DC2626">
              ↘ 대각선 +2씩!
            </text>
          </g>

          {/* 2. 곱셈표 규칙 */}
          <text x="16" y="150" className="font-game" fontSize="12" fill={INK}>
            2) 곱셈표 규칙 (단별 뛰어 세기 · 대칭!)
          </text>
          <g transform="translate(22, 160)">
            <rect x="0" y="0" width="116" height="92" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            {[23, 46, 69].map((y) => (
              <line key={y} x1="0" y1={y} x2="116" y2={y} stroke="#CBD5E1" strokeWidth="1.2" />
            ))}
            {[29, 58, 87].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="92" stroke="#CBD5E1" strokeWidth="1.2" />
            ))}
            {[
              ['×', '2', '3', '4'],
              ['2', '4', '6', '8'],
              ['3', '6', '9', '12'],
              ['4', '8', '12', '?'],
            ].map((row, r) =>
              row.map((val, c) => (
                <text
                  key={`m-${r}-${c}`}
                  x={14.5 + c * 29}
                  y={16 + r * 23}
                  textAnchor="middle"
                  className="font-mono-num font-bold"
                  fontSize="11.5"
                  fill={val === '?' ? '#DC2626' : r === 0 || c === 0 ? '#7C3AED' : INK}
                >
                  {val}
                </text>
              ))
            )}
            <text x="128" y="24" className="font-game" fontSize="10" fill={INK}>
              3줄: +3씩 점프
            </text>
            <text x="128" y="46" className="font-game" fontSize="10" fill="#059669">
              2×3 = 3×2 (대칭!)
            </text>
            <text x="128" y="70" className="font-game" fontSize="11.5" fill="#DC2626">
              ? = 4×4 = 16!
            </text>
          </g>

          <VacStickman x={208} y={248} scale={0.54} mood="sunglasses" armL={[-15, 10]} armR={[14, 4]} />

          <text x="108" y="290" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            빈칸 문제는 가로·세로 줄의 뛰어 세기만 찾으면 끝!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       6단원 규칙 찾기 (2/2) : 무늬 반복 · 수 배열 · 쌓기나무 규칙
       ====================================================================== */
    case 'vac22_rule_2':
    default: {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* 1. 무늬 반복: 마디 묶기 */}
          <text x="16" y="24" className="font-game" fontSize="12" fill={INK}>
            1) 무늬 규칙: 반복되는 ‘마디’부터 묶기!
          </text>
          <g transform="translate(18, 36)">
            {/* [▲ ● ■] [▲ ● ■] */}
            <path d="M 2 30 L 2 35 L 72 35 L 72 30" fill="none" stroke="#DC2626" strokeWidth="2" />
            <polygon points="14,6 6,22 22,22" fill="#FDE047" stroke={INK} strokeWidth="1.6" />
            <circle cx="38" cy="14" r="8" fill="#60A5FA" stroke={INK} strokeWidth="1.6" />
            <rect x="54" y="6" width="15" height="15" fill="#F87171" stroke={INK} strokeWidth="1.6" />

            <polygon points="94,6 86,22 102,22" fill="#FDE047" stroke={INK} strokeWidth="1.6" />
            <circle cx="118" cy="14" r="8" fill="#60A5FA" stroke={INK} strokeWidth="1.6" />
            <text x="142" y="19" textAnchor="middle" className="font-game" fontSize="15" fill="#DC2626">
              ( ■ )
            </text>
            <text x="37" y="48" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">
              한 마디(3개)!
            </text>
          </g>

          {/* 2. 수 배열 규칙 */}
          <text x="16" y="114" className="font-game" fontSize="12" fill={INK}>
            2) 수 배열: 옆 수와 차이(+) 적기!
          </text>
          <g transform="translate(18, 128)">
            <text x="0" y="22" className="font-mono-num font-bold" fontSize="13.5" fill={INK}>
              1010 → 1020 → 1030 → <tspan fill="#2563EB">1040</tspan>
            </text>
            <text x="35" y="7" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">+10</text>
            <text x="86" y="7" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">+10</text>
            <text x="138" y="7" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">+10</text>
          </g>

          {/* 3. 쌓기나무 규칙 */}
          <text x="16" y="182" className="font-game" fontSize="12" fill={INK}>
            3) 쌓기나무 개수 규칙
          </text>
          <g transform="translate(22, 198)">
            {/* Step 1: 1 block */}
            <rect x="6" y="34" width="16" height="16" fill="#C4B5FD" stroke={INK} strokeWidth="1.6" />
            <text x="14" y="64" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>1개</text>

            {/* Step 2: 3 blocks */}
            <rect x="52" y="34" width="16" height="16" fill="#C4B5FD" stroke={INK} strokeWidth="1.6" />
            <rect x="68" y="34" width="16" height="16" fill="#C4B5FD" stroke={INK} strokeWidth="1.6" />
            <rect x="60" y="18" width="16" height="16" fill="#A78BFA" stroke={INK} strokeWidth="1.6" />
            <text x="68" y="64" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>3개(+2)</text>

            {/* Step 3: 6 blocks */}
            <rect x="112" y="34" width="16" height="16" fill="#C4B5FD" stroke={INK} strokeWidth="1.6" />
            <rect x="128" y="34" width="16" height="16" fill="#C4B5FD" stroke={INK} strokeWidth="1.6" />
            <rect x="144" y="34" width="16" height="16" fill="#C4B5FD" stroke={INK} strokeWidth="1.6" />
            <rect x="120" y="18" width="16" height="16" fill="#A78BFA" stroke={INK} strokeWidth="1.6" />
            <rect x="136" y="18" width="16" height="16" fill="#A78BFA" stroke={INK} strokeWidth="1.6" />
            <rect x="128" y="2" width="16" height="16" fill="#7C3AED" stroke={INK} strokeWidth="1.6" />
            <text x="136" y="64" textAnchor="middle" className="font-game" fontSize="10.5" fill="#7C3AED">6개(+3)</text>
          </g>

          <VacStickman x={208} y={222} scale={0.56} mood="happy" armL={[-15, 8]} armR={[15, 2]} />

          <text x="114" y="290" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            다음 모양은 1층(+4)이 늘어나 총 10개!
          </text>
        </svg>
      );
    }
  }
};
