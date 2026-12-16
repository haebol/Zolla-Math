import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan } from './HeroJManVariants';

interface Vacation42ComicSceneProps {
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
        <path d="M 14 -10 Q 17 -6 15 -2 Q 12 -3 14 -10 Z" fill="#38BDF8" stroke={INK} strokeWidth="1.2" />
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

const VacFrac: React.FC<{
  x: number;
  y: number;
  num: number | string;
  den: number | string;
  whole?: number | string;
  scale?: number;
  barWidth?: number;
}> = ({ x, y, num, den, whole, scale = 1, barWidth = 20 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {whole !== undefined && whole !== 0 && whole !== '' && (
      <text x={-barWidth / 2 - 9} y="7" textAnchor="middle" className="font-game" fontSize="22" fill="#047857">
        {whole}
      </text>
    )}
    <text x="0" y="-5" textAnchor="middle" className="font-game" fontSize="16" fill="#DC2626">
      {num}
    </text>
    <line x1={-barWidth / 2} y1="0" x2={barWidth / 2} y2="0" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
    <text x="0" y="16" textAnchor="middle" className="font-game" fontSize="16" fill="#1D4ED8">
      {den}
    </text>
  </g>
);

const StudioStageBg: React.FC<{ lightMode: boolean }> = ({ lightMode }) => {
  void lightMode;
  return <rect x="0" y="0" width="240" height="316" fill="#FFFFFF" />;
};

export const Vacation42ComicScene: React.FC<Vacation42ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const lightMode = inkMode !== 'full';
  const bwMode = inkMode === 'bw_worksheet';

  switch (sceneType) {
    /* ======================================================================
       1단원 분수의 덧셈과 뺄셈 (1/2) : 분모 같은 분수 덧셈
       ====================================================================== */
    case 'vac42_frac_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          <text x="16" y="24" className="font-game" fontSize="12" fill={INK}>
            1) 분모 그대로! 분자만 더하기!
          </text>
          <g transform="translate(18, 60)">
            <VacFrac x={18} y={0} num={3} den={5} scale={1.04} />
            <text x="43" y="5" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>+</text>
            <VacFrac x={68} y={0} num={4} den={5} scale={1.04} />
            <text x="93" y="5" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>=</text>
            <VacFrac x={120} y={0} num={7} den={5} scale={1.04} />
            <text x="146" y="5" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>=</text>
            <VacFrac x={184} y={0} whole={1} num={2} den={5} scale={1.04} />
          </g>
          <text x="120" y="98" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            함정: 분모끼리 더해 7/10 쓰면 땡!
          </text>

          <text x="16" y="136" className="font-game" fontSize="12" fill={INK}>
            2) 대분수 + 대분수 (받아올림!)
          </text>
          <g transform="translate(14, 174)">
            <VacFrac x={24} y={0} whole={1} num={3} den={5} scale={0.9} />
            <text x="45" y="5" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>+</text>
            <VacFrac x={70} y={0} whole={2} num={4} den={5} scale={0.9} />
            <text x="92" y="5" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>=</text>
            <VacFrac x={120} y={0} whole={3} num={7} den={5} scale={0.9} />
            <text x="142" y="5" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>=</text>
            <VacFrac x={174} y={0} whole={4} num={2} den={5} scale={0.96} />
          </g>
          <text x="18" y="218" className="font-game" fontSize="10.2" fill={INK}>
            자연수(1+2) + 분수(7/5) → <tspan fill="#DC2626">7/5=1과2/5</tspan> 올림!
          </text>

          <VacStickman x={208} y={240} scale={0.48} mood="sunglasses" armL={[-14, 10]} armR={[13, 4]} />

          <text x="102" y="286" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            전부 가분수로 바꿔 더해도 똑같아!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       1단원 분수의 덧셈과 뺄셈 (2/2) : 자연수 − 분수 & 받아내림
       ====================================================================== */
    case 'vac42_frac_2': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          <text x="16" y="24" className="font-game" fontSize="12" fill={INK}>
            1) 자연수 1 빌려 변신! (<tspan fill="#DC2626">1 = 5/5</tspan>)
          </text>
          <g transform="translate(12, 60)">
            <text x="12" y="6" textAnchor="middle" className="font-game" fontSize="22" fill="#047857">4</text>
            <text x="28" y="5" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>-</text>
            <VacFrac x={54} y={0} whole={1} num={2} den={5} scale={0.86} />
            <text x="74" y="5" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>=</text>
            <VacFrac x={102} y={0} whole={3} num={5} den={5} scale={0.86} />
            <text x="122" y="5" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>-</text>
            <VacFrac x={148} y={0} whole={1} num={2} den={5} scale={0.86} />
            <text x="168" y="5" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>
            <VacFrac x={198} y={0} whole={2} num={3} den={5} scale={0.9} />
          </g>
          <text x="120" y="96" textAnchor="middle" className="font-game" fontSize="10" fill="#475569">
            4 = 3과 5/5 (분모와 같은 수!)
          </text>

          <text x="16" y="132" className="font-game" fontSize="12" fill={INK}>
            2) 못 빼면 자연수에서 1 빌리기!
          </text>
          <g transform="translate(14, 168)">
            <VacFrac x={26} y={0} whole={3} num={1} den={5} scale={0.88} />
            <text x="48" y="5" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>-</text>
            <VacFrac x={74} y={0} whole={1} num={3} den={5} scale={0.88} />
            <text x="96" y="5" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>=</text>
            <VacFrac x={126} y={0} whole={2} num={6} den={5} scale={0.88} />
            <text x="148" y="5" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>-</text>
            <VacFrac x={174} y={0} whole={1} num={3} den={5} scale={0.88} />
          </g>
          <g transform="translate(96, 214)">
            <text x="-28" y="6" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>=</text>
            <VacFrac x={8} y={0} whole={1} num={3} den={5} scale={1.06} />
          </g>
          <text x="16" y="254" className="font-game" fontSize="9.8" fill={INK}>
            3과 1/5 → 2와 <tspan fill="#DC2626">6/5</tspan> (10 빌리기 X!)
          </text>

          <VacStickman x={208} y={226} scale={0.5} mood="panic" armL={[-14, 10]} armR={[14, 10]} sweat />

          <text x="102" y="288" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            1 빌릴 땐 분자에 <tspan fill="#2563EB">분모만큼</tspan> 더하기!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       2단원 삼각형 (1/2) : 이등변삼각형 · 정삼각형
       ====================================================================== */
    case 'vac42_tri_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          <text x="16" y="24" className="font-game" fontSize="12.5" fill={INK}>
            1) 이등변삼각형
          </text>
          <g transform="translate(22, 36)">
            <polygon points="40,4 8,72 72,72" fill="#DBEAFE" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <line x1="19" y1="36" x2="29" y2="40" stroke="#DC2626" strokeWidth="2.2" />
            <line x1="61" y1="36" x2="51" y2="40" stroke="#DC2626" strokeWidth="2.2" />
            <path d="M 8 72 L 19 72 A 11 11 0 0 0 13 61 Z" fill="rgba(220,38,38,0.22)" stroke="#DC2626" strokeWidth="1.6" />
            <path d="M 72 72 L 61 72 A 11 11 0 0 1 67 61 Z" fill="rgba(220,38,38,0.22)" stroke="#DC2626" strokeWidth="1.6" />

            <text x="90" y="28" className="font-game" fontSize="11" fill={INK}>
              • <tspan fill="#2563EB">두 변</tspan> 길이 같다
            </text>
            <text x="90" y="50" className="font-game" fontSize="11" fill={INK}>
              • <tspan fill="#DC2626">두 밑각</tspan> 크기 같다!
            </text>
          </g>

          <text x="16" y="138" className="font-game" fontSize="12.5" fill={INK}>
            2) 정삼각형
          </text>
          <g transform="translate(22, 150)">
            <polygon points="40,4 4,66 76,66" fill="#D1FAE5" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <line x1="17" y1="33" x2="26" y2="38" stroke="#059669" strokeWidth="2" />
            <line x1="63" y1="33" x2="54" y2="38" stroke="#059669" strokeWidth="2" />
            <line x1="40" y1="61" x2="40" y2="71" stroke="#059669" strokeWidth="2" />
            <text x="40" y="28" textAnchor="middle" className="font-mono-num font-bold" fontSize="10" fill="#059669">60°</text>
            <text x="20" y="59" textAnchor="middle" className="font-mono-num font-bold" fontSize="10" fill="#059669">60°</text>
            <text x="60" y="59" textAnchor="middle" className="font-mono-num font-bold" fontSize="10" fill="#059669">60°</text>

            <text x="90" y="22" className="font-game" fontSize="11" fill={INK}>
              • <tspan fill="#059669">세 변</tspan> 길이 같다
            </text>
            <text x="90" y="42" className="font-game" fontSize="11" fill={INK}>
              • 세 각 모두 <tspan fill="#059669">60°</tspan>!
            </text>
            <text x="90" y="60" className="font-game" fontSize="9.8" fill="#475569">
              (180° ÷ 3 = 60°)
            </text>
          </g>

          <VacStickman x={210} y={196} scale={0.46} mood="sunglasses" armL={[-13, 10]} armR={[13, 4]} />

          <text x="106" y="256" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            정삼각형은 이등변삼각형이다 (<tspan fill="#059669">O</tspan>)
          </text>
          <text x="106" y="282" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            이등변삼각형은 정삼각형이다 (<tspan fill="#DC2626">X</tspan>)
          </text>
        </svg>
      );
    }

    /* ======================================================================
       2단원 삼각형 (2/2) : 예각 · 직각 · 둔각삼각형
       ====================================================================== */
    case 'vac42_tri_2': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          <g transform="translate(20, 24)">
            <polygon points="32,4 6,54 58,54" fill="#FEF08A" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
            <path d="M 27 13 A 10 10 0 0 0 37 13" fill="none" stroke="#EA580C" strokeWidth="1.7" />
            <path d="M 15 54 A 9 9 0 0 0 11 45" fill="none" stroke="#EA580C" strokeWidth="1.7" />
            <path d="M 49 54 A 9 9 0 0 1 53 45" fill="none" stroke="#EA580C" strokeWidth="1.7" />
            <text x="72" y="20" className="font-game" fontSize="12.5" fill={INK}>
              1) 예각삼각형
            </text>
            <text x="72" y="40" className="font-game" fontSize="10.8" fill={INK}>
              <tspan fill="#DC2626">세 각 모두</tspan> 예각 (&lt; 90°)
            </text>
          </g>

          <g transform="translate(20, 98)">
            <polygon points="10,4 10,54 60,54" fill="#DBEAFE" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
            <polyline points="10,44 20,44 20,54" fill="none" stroke="#2563EB" strokeWidth="1.8" />
            <text x="72" y="20" className="font-game" fontSize="12.5" fill={INK}>
              2) 직각삼각형
            </text>
            <text x="72" y="40" className="font-game" fontSize="10.8" fill={INK}>
              <tspan fill="#2563EB">직각(90°)</tspan> 1개 + 예각 2개
            </text>
          </g>

          <g transform="translate(20, 172)">
            <polygon points="4,10 26,54 68,54" fill="#FEE2E2" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
            <path d="M 21 44 A 11 11 0 0 1 37 54" fill="rgba(220,38,38,0.2)" stroke="#DC2626" strokeWidth="1.8" />
            <text x="72" y="20" className="font-game" fontSize="12.5" fill={INK}>
              3) 둔각삼각형
            </text>
            <text x="72" y="40" className="font-game" fontSize="10.8" fill={INK}>
              <tspan fill="#DC2626">둔각(&gt; 90°)</tspan> 1개 + 예각 2개
            </text>
          </g>

          <VacStickman x={210} y={198} scale={0.48} mood="happy" armL={[-14, 8]} armR={[14, 2]} />

          <text x="106" y="258" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            세 각의 합 = <tspan fill="#2563EB">180°</tspan> (예각 최소 2개!)
          </text>
          <text x="106" y="284" textAnchor="middle" className="font-game" fontSize="10" fill="#475569">
            직각·둔각은 1개만 있어도 결정!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       3단원 소수의 덧셈과 뺄셈 (1/2) : 소수 두·세 자리 & 크기 비교
       ====================================================================== */
    case 'vac42_dec_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          <text x="14" y="24" className="font-game" fontSize="12" fill={INK}>
            1) 소수 자리와 <tspan fill={bwMode ? INK : '#DC2626'}>점</tspan> 이동!
          </text>

          {/* Big 1.234 place chart */}
          <g transform="translate(20, 42)">
            <text x="16" y="20" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK}>1</text>
            <text x="32" y="20" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={bwMode ? INK : '#DC2626'}>.</text>
            <text x="48" y="20" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={bwMode ? INK : '#2563EB'}>2</text>
            <text x="76" y="20" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={bwMode ? INK : '#059669'}>3</text>
            <text x="104" y="20" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={bwMode ? INK : '#7C3AED'}>4</text>

            <text x="16" y="34" textAnchor="middle" className="font-game" fontSize="8.5" fill={INK}>일</text>
            <text x="48" y="34" textAnchor="middle" className="font-game" fontSize="8.5" fill={bwMode ? INK : '#2563EB'}>첫째</text>
            <text x="76" y="34" textAnchor="middle" className="font-game" fontSize="8.5" fill={bwMode ? INK : '#059669'}>둘째</text>
            <text x="104" y="34" textAnchor="middle" className="font-game" fontSize="8.5" fill={bwMode ? INK : '#7C3AED'}>셋째</text>

            <text x="128" y="13" className="font-mono-num font-bold" fontSize="11.5" fill={INK}>1/100 = 0.01</text>
            <text x="128" y="31" className="font-mono-num font-bold" fontSize="11.5" fill={INK}>1/1000 = 0.001</text>
          </g>

          {/* Visual jump pills */}
          <g transform="translate(18, 96)">
            <text x="0" y="12" className="font-game" fontSize="10.8" fill={INK}>
              <tspan fill={bwMode ? INK : '#DC2626'}>×10</tspan> → 오른쪽 1칸
            </text>
            <text x="116" y="12" className="font-mono-num font-bold" fontSize="12" fill={bwMode ? INK : '#DC2626'}>
              0.05 → 0.5
            </text>

            <text x="0" y="34" className="font-game" fontSize="10.8" fill={INK}>
              <tspan fill={bwMode ? INK : '#059669'}>×1/10</tspan> ← 왼쪽 1칸
            </text>
            <text x="116" y="34" className="font-mono-num font-bold" fontSize="12" fill={bwMode ? INK : '#059669'}>
              2.4 → 0.24
            </text>
          </g>

          <line x1="14" y1="146" x2="226" y2="146" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="4 3" />

          <text x="14" y="168" className="font-game" fontSize="12" fill={INK}>
            2) 크기 비교: 자리수 함정!
          </text>

          <g transform="translate(20, 188)">
            <text x="0" y="18" className="font-mono-num font-bold" fontSize="21" fill={INK}>
              0.<tspan fill={bwMode ? INK : '#DC2626'}>4</tspan> &gt; 0.<tspan fill={bwMode ? INK : '#2563EB'}>3</tspan>99
            </text>
            <text x="0" y="38" className="font-game" fontSize="10.5" fill="#475569">
              (뒤에 0 맞춰 <tspan className="font-mono-num" fill={bwMode ? INK : '#DC2626'}>0.400</tspan> &gt; 0.399)
            </text>

            <text x="0" y="66" className="font-mono-num font-bold" fontSize="18" fill={bwMode ? INK : '#059669'}>
              1.5 = 1.50 = 1.500
            </text>
          </g>

          <HeroJMan variant="super_stand" x={206} y={220} scale={0.58} flip bwMode={bwMode} />

          <text x="104" y="284" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            끝 0만 생략! <tspan fill={bwMode ? INK : '#DC2626'}>0.05</tspan>의 가운데 0은 생략 X!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       3단원 소수의 덧셈과 뺄셈 (2/2) : 소수점 세로줄 맞추기 (큼직한 세로셈)
       ====================================================================== */
    case 'vac42_dec_2': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          <text x="16" y="22" className="font-game" fontSize="12" fill={INK}>
            ① 소수점(<tspan fill="#DC2626">.</tspan>) 세로줄 맞춤! (빈칸 0)
          </text>
          <g transform="translate(34, 34)">
            <line x1="42" y1="2" x2="42" y2="92" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="3 3" />
            <text x="26" y="26" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK}>3</text>
            <text x="42" y="26" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill="#DC2626">.</text>
            <text x="58" y="26" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK}>6</text>
            <text x="78" y="26" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill="#DC2626">0</text>

            <text x="0" y="56" className="font-mono-num font-bold" fontSize="20" fill={INK}>+</text>
            <text x="26" y="57" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK}>1</text>
            <text x="42" y="57" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill="#DC2626">.</text>
            <text x="58" y="57" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK}>4</text>
            <text x="78" y="57" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK}>8</text>

            <line x1="-2" y1="67" x2="94" y2="67" stroke={INK} strokeWidth="2.6" />
            <text x="26" y="92" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill="#2563EB">5</text>
            <text x="42" y="92" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill="#DC2626">.</text>
            <text x="58" y="92" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill="#2563EB">0</text>
            <text x="78" y="92" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill="#2563EB">8</text>

            <text x="106" y="26" className="font-game" fontSize="10.2" fill="#DC2626">← 빈칸 0!</text>
            <text x="106" y="56" className="font-game" fontSize="10" fill={INK}>오른쪽 끝 X</text>
          </g>

          <text x="16" y="156" className="font-game" fontSize="12" fill={INK}>
            ② 자연수 뒤 ‘<tspan fill="#DC2626">.00</tspan>’ 붙이고 빼기!
          </text>
          <g transform="translate(34, 168)">
            <line x1="42" y1="2" x2="42" y2="92" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="3 3" />
            <text x="26" y="26" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK}>5</text>
            <text x="42" y="26" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill="#DC2626">.</text>
            <text x="58" y="26" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill="#DC2626">0</text>
            <text x="78" y="26" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill="#DC2626">0</text>

            <text x="0" y="56" className="font-mono-num font-bold" fontSize="20" fill={INK}>-</text>
            <text x="26" y="57" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK}>1</text>
            <text x="42" y="57" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill="#DC2626">.</text>
            <text x="58" y="57" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK}>3</text>
            <text x="78" y="57" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK}>7</text>

            <line x1="-2" y1="67" x2="94" y2="67" stroke={INK} strokeWidth="2.6" />
            <text x="26" y="92" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill="#059669">3</text>
            <text x="42" y="92" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill="#DC2626">.</text>
            <text x="58" y="92" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill="#059669">6</text>
            <text x="78" y="92" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill="#059669">3</text>
          </g>

          <VacStickman x={208} y={208} scale={0.56} mood="panic" armL={[-15, 10]} armR={[15, 10]} sweat />

          <text x="104" y="290" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            끝자리 0 생략! (2.50 → <tspan fill="#2563EB">2.5</tspan>)
          </text>
        </svg>
      );
    }

    /* ======================================================================
       4단원 사각형 (1/2) : 수직·평행 & 사다리꼴·평행사변형
       ====================================================================== */
    case 'vac42_quad_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          <text x="16" y="24" className="font-game" fontSize="12" fill={INK}>
            1) 수직(90°) &amp; 평행(안 만남!)
          </text>
          <g transform="translate(22, 36)">
            <line x1="24" y1="6" x2="24" y2="54" stroke="#DC2626" strokeWidth="2.4" />
            <line x1="4" y1="42" x2="54" y2="42" stroke={INK} strokeWidth="2.4" />
            <polyline points="24,33 33,33 33,42" fill="none" stroke="#DC2626" strokeWidth="1.6" />
            <text x="29" y="68" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">수직·수선</text>

            <line x1="94" y1="14" x2="188" y2="14" stroke="#2563EB" strokeWidth="2.4" />
            <line x1="94" y1="48" x2="188" y2="48" stroke="#2563EB" strokeWidth="2.4" />
            <line x1="141" y1="14" x2="141" y2="48" stroke="#059669" strokeWidth="2" strokeDasharray="3 2" />
            <polyline points="141,40 149,40 149,48" fill="none" stroke="#059669" strokeWidth="1.5" />
            <text x="141" y="68" textAnchor="middle" className="font-game" fontSize="10" fill="#059669">
              평행선 사이 거리
            </text>
          </g>

          <text x="16" y="134" className="font-game" fontSize="12" fill={INK}>
            2) 평행한 변의 쌍으로 분류!
          </text>
          <g transform="translate(16, 148)">
            <polygon points="14,6 50,6 64,46 2,46" fill="#FEF08A" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
            <path d="M 30 3 L 35 6 L 30 9" fill="none" stroke="#DC2626" strokeWidth="1.6" />
            <path d="M 30 43 L 35 46 L 30 49" fill="none" stroke="#DC2626" strokeWidth="1.6" />
            <text x="74" y="20" className="font-game" fontSize="12" fill={INK}>
              사다리꼴
            </text>
            <text x="74" y="38" className="font-game" fontSize="10" fill={INK}>
              평행한 변 <tspan fill="#DC2626">한 쌍 이상</tspan>
            </text>

            <polygon points="14,68 58,68 46,110 2,110" fill="#DBEAFE" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
            <path d="M 34 65 L 39 68 L 34 71" fill="none" stroke="#2563EB" strokeWidth="1.6" />
            <path d="M 22 107 L 27 110 L 22 113" fill="none" stroke="#2563EB" strokeWidth="1.6" />
            <text x="74" y="82" className="font-game" fontSize="12" fill={INK}>
              평행사변형
            </text>
            <text x="74" y="99" className="font-game" fontSize="10" fill={INK}>
              마주 보는 <tspan fill="#2563EB">두 쌍</tspan> 평행
            </text>
            <text x="74" y="114" className="font-body font-bold" fontSize="9.2" fill="#475569">
              (마주 보는 변·각 같음)
            </text>
          </g>

          <VacStickman x={210} y={232} scale={0.45} mood="sunglasses" armL={[-13, 10]} armR={[13, 4]} />

          <text x="104" y="290" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            평행사변형은 모두 사다리꼴이다 (<tspan fill="#059669">O</tspan>)
          </text>
        </svg>
      );
    }

    /* ======================================================================
       4단원 사각형 (2/2) : 마름모 · 직사각형 · 정사각형
       ====================================================================== */
    case 'vac42_quad_2': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {[
            {
              title: '마름모',
              desc: '네 변 길이 모두 같음!',
              sub: '대각선 서로 수직(90°)',
              shape: (
                <g>
                  <polygon points="30,4 52,24 30,44 8,24" fill="#D1FAE5" stroke={INK} strokeWidth="2" />
                  <line x1="30" y1="6" x2="30" y2="42" stroke="#DC2626" strokeWidth="1.3" strokeDasharray="2 2" />
                  <line x1="10" y1="24" x2="50" y2="24" stroke="#DC2626" strokeWidth="1.3" strokeDasharray="2 2" />
                  <polyline points="30,18 36,18 36,24" fill="none" stroke="#DC2626" strokeWidth="1.3" />
                </g>
              ),
            },
            {
              title: '직사각형',
              desc: '네 각 모두 직각(90°)!',
              sub: '두 대각선 길이 같음',
              shape: (
                <g>
                  <rect x="8" y="10" width="44" height="28" fill="#DBEAFE" stroke={INK} strokeWidth="2" />
                  <polyline points="8,18 16,18 16,10" fill="none" stroke="#2563EB" strokeWidth="1.5" />
                  <polyline points="44,38 44,30 52,30" fill="none" stroke="#2563EB" strokeWidth="1.5" />
                </g>
              ),
            },
            {
              title: '정사각형 (끝판왕!)',
              desc: '네 변 같고 + 네 각 직각!',
              sub: '마름모·직사각형 다 됨',
              shape: (
                <g>
                  <rect x="14" y="8" width="32" height="32" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.2" />
                  <polyline points="14,16 22,16 22,8" fill="none" stroke="#DC2626" strokeWidth="1.5" />
                  <line x1="28" y1="5" x2="28" y2="11" stroke="#DC2626" strokeWidth="1.6" />
                  <line x1="28" y1="37" x2="28" y2="43" stroke="#DC2626" strokeWidth="1.6" />
                </g>
              ),
            },
          ].map((item, idx) => (
            <g key={item.title} transform={`translate(16, ${26 + idx * 78})`}>
              {item.shape}
              <text x="64" y="16" className="font-game" fontSize="12" fill={INK}>
                {item.title}
              </text>
              <text x="64" y="34" className="font-game" fontSize="10.2" fill={INK}>
                {item.desc}
              </text>
              <text x="64" y="50" className="font-body font-bold" fontSize="9.2" fill="#475569">
                {item.sub}
              </text>
            </g>
          ))}

          <HeroJMan variant="super_stand" x={212} y={248} scale={0.54} flip bwMode={bwMode} />

          <text x="102" y="286" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            정사각형 = <tspan fill="#059669">마름모</tspan> + <tspan fill="#2563EB">직사각형</tspan> 합체!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       5단원 자료와 꺾은선그래프 (1/2) : 읽기 · 물결선 · 그리기
       ====================================================================== */
    case 'vac42_line_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          <text x="16" y="22" className="font-game" fontSize="12" fill={INK}>
            꺾은선그래프: 시간별 변화를 선으로!
          </text>

          <text x="28" y="44" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">제목</text>
          <line x1="44" y1="40" x2="62" y2="40" stroke="#DC2626" strokeWidth="2" />
          <polygon points="60,36 68,40 60,44" fill="#DC2626" />
          <text x="142" y="44" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            요일별 기온 변화
          </text>

          <g transform="translate(46, 56)">
            <rect x="0" y="0" width="166" height="128" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
            {[24, 48, 72, 96].map((y) => (
              <line key={y} x1="0" y1={y} x2="166" y2={y} stroke="#CBD5E1" strokeWidth="1.2" />
            ))}
            {[42, 84, 126].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="128" stroke="#CBD5E1" strokeWidth="1.2" />
            ))}
            <path d="M 0 106 Q 10 100 20 106 T 40 106 T 60 106 T 80 106 T 100 106 T 120 106 T 140 106 T 166 106 L 166 114 Q 150 120 140 114 T 120 114 T 100 114 T 80 114 T 60 114 T 40 114 T 20 114 T 0 114 Z" fill="#FEE2E2" />
            <path d="M 0 106 Q 10 100 20 106 T 40 106 T 60 106 T 80 106 T 100 106 T 120 106 T 140 106 T 166 106" fill="none" stroke="#DC2626" strokeWidth="1.8" />
            <path d="M 0 114 Q 10 108 20 114 T 40 114 T 60 114 T 80 114 T 100 114 T 120 114 T 140 114 T 166 114" fill="none" stroke="#DC2626" strokeWidth="1.8" />

            <text x="-8" y="128" textAnchor="end" className="font-mono-num font-bold" fontSize="9.5" fill={INK}>0</text>
            <text x="-8" y="100" textAnchor="end" className="font-mono-num font-bold" fontSize="9.5" fill={INK}>20</text>
            <text x="-8" y="76" textAnchor="end" className="font-mono-num font-bold" fontSize="9.5" fill={INK}>22</text>
            <text x="-8" y="52" textAnchor="end" className="font-mono-num font-bold" fontSize="9.5" fill={INK}>24</text>
            <text x="-8" y="28" textAnchor="end" className="font-mono-num font-bold" fontSize="9.5" fill={INK}>26</text>

            <polyline points="22,86 64,62 106,62 148,26" fill="none" stroke="#2563EB" strokeWidth="2.6" />
            {[
              [22, 86],
              [64, 62],
              [106, 62],
              [148, 26],
            ].map(([px, py], i) => (
              <circle key={i} cx={px} cy={py} r="4" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />
            ))}
          </g>

          <text x="120" y="206" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            <tspan fill="#DC2626">물결선(~)</tspan>: 빈 구간 줄여 변화를 크게!
          </text>

          <VacStickman x={30} y={240} scale={0.5} mood="sunglasses" armL={[-13, 10]} armR={[13, 4]} />

          <text x="134" y="242" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            눈금 1칸 = <tspan fill="#059669">1°C</tspan> (2°C ÷ 2칸)
          </text>
          <text x="134" y="268" textAnchor="middle" className="font-game" fontSize="10" fill="#475569">
            가로·세로 점 찍고 선으로 잇기!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       5단원 자료와 꺾은선그래프 (2/2) : 기울기 해석 & 막대 vs 꺾은선
       ====================================================================== */
    case 'vac42_line_2': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          <text x="14" y="24" className="font-game" fontSize="12" fill={INK}>
            1) 기울기로 변화 한눈에 읽기!
          </text>

          {/* Clean mini slope chart */}
          <g transform="translate(24, 38)">
            <rect x="0" y="0" width="90" height="72" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
            <line x1="0" y1="24" x2="90" y2="24" stroke="#E2E8F0" strokeWidth="1.2" />
            <line x1="0" y1="48" x2="90" y2="48" stroke="#E2E8F0" strokeWidth="1.2" />
            <polyline points="10,60 36,52 62,52 82,12" fill="none" stroke={bwMode ? INK : '#DC2626'} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="10" cy="60" r="3" fill={bwMode ? INK : '#2563EB'} />
            <circle cx="36" cy="52" r="3" fill={bwMode ? INK : '#2563EB'} />
            <circle cx="62" cy="52" r="3" fill={bwMode ? INK : '#2563EB'} />
            <circle cx="82" cy="12" r="3" fill={bwMode ? INK : '#DC2626'} />
          </g>

          <g transform="translate(124, 52)">
            <text x="0" y="10" className="font-game" fontSize="10.8" fill={INK}>
              • <tspan fill={bwMode ? INK : '#DC2626'}>가파름</tspan> → 변화 큼!
            </text>
            <text x="0" y="34" className="font-game" fontSize="10.8" fill={INK}>
              • <tspan fill={bwMode ? INK : '#2563EB'}>수평선</tspan> → 변화 없음!
            </text>
            <text x="0" y="58" className="font-game" fontSize="10" fill="#475569">
              • 완만함 → 변화 작음
            </text>
          </g>

          <line x1="14" y1="128" x2="226" y2="128" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="4 3" />

          <text x="14" y="150" className="font-game" fontSize="12" fill={INK}>
            2) 막대 vs 꺾은선그래프!
          </text>

          {/* Bar chart card */}
          <g transform="translate(22, 166)">
            <rect x="0" y="0" width="76" height="58" rx="4" fill="#EFF6FF" stroke={bwMode ? INK : '#2563EB'} strokeWidth="1.7" />
            <rect x="14" y="28" width="11" height="22" fill={bwMode ? '#94A3B8' : '#2563EB'} />
            <rect x="32" y="12" width="11" height="38" fill={bwMode ? '#64748B' : '#3B82F6'} />
            <rect x="50" y="22" width="11" height="28" fill={bwMode ? '#94A3B8' : '#60A5FA'} />
            <text x="38" y="74" textAnchor="middle" className="font-game" fontSize="10.8" fill={bwMode ? INK : '#2563EB'}>
              막대: 크기 비교
            </text>
            <text x="38" y="88" textAnchor="middle" className="font-body font-bold" fontSize="9" fill="#475569">
              (과일·혈액형)
            </text>
          </g>

          {/* Line chart card */}
          <g transform="translate(114, 166)">
            <rect x="0" y="0" width="76" height="58" rx="4" fill="#FEF2F2" stroke={bwMode ? INK : '#DC2626'} strokeWidth="1.7" />
            <polyline points="12,44 30,24 48,32 64,14" fill="none" stroke={bwMode ? INK : '#DC2626'} strokeWidth="2.4" />
            <circle cx="12" cy="44" r="2.6" fill={bwMode ? INK : '#DC2626'} />
            <circle cx="30" cy="24" r="2.6" fill={bwMode ? INK : '#DC2626'} />
            <circle cx="48" cy="32" r="2.6" fill={bwMode ? INK : '#DC2626'} />
            <circle cx="64" cy="14" r="2.6" fill={bwMode ? INK : '#DC2626'} />
            <text x="38" y="74" textAnchor="middle" className="font-game" fontSize="10.8" fill={bwMode ? INK : '#DC2626'}>
              꺾은선: 시간 변화
            </text>
            <text x="38" y="88" textAnchor="middle" className="font-body font-bold" fontSize="9" fill="#475569">
              (기온·키 변화)
            </text>
          </g>

          <VacStickman x={210} y={200} scale={0.48} mood="happy" armL={[-13, 8]} armR={[13, 2]} />

          <text x="104" y="284" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            꺾은선그래프는 점 사이 값도 어림 가능!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       6단원 다각형 (1/2) : 다각형 · 정다각형 · 대각선
       ====================================================================== */
    case 'vac42_poly_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          <text x="14" y="24" className="font-game" fontSize="12" fill={INK}>
            1) 다각형 &amp; 정다각형 (변·각 모두 같음!)
          </text>

          {/* Left: Polygon O vs Not Polygon X */}
          <g transform="translate(22, 42)">
            <polygon points="30,4 58,22 48,54 12,54 2,22" fill={bwMode ? '#F1F5F9' : '#DBEAFE'} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <text x="30" y="34" textAnchor="middle" className="font-game" fontSize="10" fill={bwMode ? INK : '#1D4ED8'}>
              정오각형
            </text>

            {/* Tick marks showing equal sides */}
            <line x1="12" y1="10" x2="18" y2="16" stroke={bwMode ? INK : '#2563EB'} strokeWidth="1.8" />
            <line x1="48" y1="10" x2="42" y2="16" stroke={bwMode ? INK : '#2563EB'} strokeWidth="1.8" />
          </g>

          <g transform="translate(96, 46)">
            <text x="0" y="10" className="font-game" fontSize="10.8" fill={INK}>
              • <tspan fill={bwMode ? INK : '#2563EB'}>선분</tspan>으로 둘러싸인 도형
            </text>
            <text x="0" y="30" className="font-game" fontSize="10.8" fill={INK}>
              • 정다각형 = <tspan fill={bwMode ? INK : '#059669'}>변=변, 각=각</tspan>!
            </text>
            <text x="0" y="50" className="font-game" fontSize="9.8" fill={bwMode ? INK : '#DC2626'}>
              ⚠ 원·뚫린 도형·마름모는 X!
            </text>
          </g>

          <line x1="14" y1="124" x2="226" y2="124" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="4 3" />

          <text x="14" y="148" className="font-game" fontSize="12" fill={INK}>
            2) 대각선: 이웃 안 한 꼭짓점 잇기!
          </text>

          <g transform="translate(24, 168)">
            <rect x="0" y="0" width="54" height="54" fill={bwMode ? '#F8FAFC' : '#FEF08A'} stroke={INK} strokeWidth="2" />
            <line x1="0" y1="0" x2="54" y2="54" stroke={bwMode ? INK : '#DC2626'} strokeWidth="2.4" />
            <line x1="54" y1="0" x2="0" y2="54" stroke={bwMode ? INK : '#DC2626'} strokeWidth="2.4" />
            <circle cx="0" cy="0" r="3" fill={INK} />
            <circle cx="54" cy="0" r="3" fill={INK} />
            <circle cx="0" cy="54" r="3" fill={INK} />
            <circle cx="54" cy="54" r="3" fill={INK} />
          </g>

          <g transform="translate(94, 182)">
            <text x="0" y="8" className="font-game" fontSize="11" fill={INK}>
              • 바로 옆 꼭짓점 빼고 잇기!
            </text>
            <text x="0" y="32" className="font-game" fontSize="11" fill={bwMode ? INK : '#DC2626'}>
              • 삼각형 대각선 = 0개!
            </text>
          </g>

          <VacStickman x={208} y={222} scale={0.52} mood="sunglasses" armL={[-13, 10]} armR={[13, 4]} />

          <text x="104" y="284" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            사각형 <tspan fill={bwMode ? INK : '#2563EB'}>2개</tspan> · 오각형 <tspan fill={bwMode ? INK : '#059669'}>5개</tspan> · 육각형 <tspan fill={bwMode ? INK : '#DC2626'}>9개</tspan>!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       6단원 다각형 (2/2) : 사각형 대각선 성질 & 모양 채우기
       ====================================================================== */
    case 'vac42_poly_2':
    default: {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          <text x="16" y="22" className="font-game" fontSize="12" fill={INK}>
            1) 사각형별 대각선 성질!
          </text>

          <g transform="translate(14, 34)">
            <rect x="0" y="0" width="212" height="128" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
            {[28, 53, 78, 103].map((y) => (
              <line key={y} x1="0" y1={y} x2="212" y2={y} stroke="#CBD5E1" strokeWidth="1.2" />
            ))}
            {[74, 120, 166].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="128" stroke="#CBD5E1" strokeWidth="1.2" />
            ))}
            <text x="37" y="18" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>사각형</text>
            <text x="97" y="18" textAnchor="middle" className="font-game" fontSize="9" fill="#2563EB">길이 같음</text>
            <text x="143" y="18" textAnchor="middle" className="font-game" fontSize="9" fill="#DC2626">수직(90°)</text>
            <text x="189" y="18" textAnchor="middle" className="font-game" fontSize="9" fill="#059669">반 나눔</text>

            {[
              ['평행사변형', '×', '×', '○'],
              ['직사각형', '○', '×', '○'],
              ['마름모', '×', '○', '○'],
              ['정사각형', '○', '○', '○'],
            ].map(([name, eq, perp, half], i) => {
              const y = 45 + i * 25;
              return (
                <g key={name}>
                  <text x="37" y={y} textAnchor="middle" className="font-game" fontSize="9.8" fill={name === '정사각형' ? '#DC2626' : INK}>{name}</text>
                  <text x="97" y={y} textAnchor="middle" className="font-game" fontSize="11" fill={eq === '○' ? '#2563EB' : '#94A3B8'}>{eq}</text>
                  <text x="143" y={y} textAnchor="middle" className="font-game" fontSize="11" fill={perp === '○' ? '#DC2626' : '#94A3B8'}>{perp}</text>
                  <text x="189" y={y} textAnchor="middle" className="font-game" fontSize="11" fill="#059669">{half}</text>
                </g>
              );
            })}
          </g>

          <text x="16" y="186" className="font-game" fontSize="12" fill={INK}>
            2) 모양 만들기 · 채우기
          </text>
          <text x="16" y="206" className="font-game" fontSize="10" fill={INK}>
            • 밀기·뒤집기·돌리기로 빈칸 채우기!
          </text>

          <g transform="translate(18, 222)">
            <polygon points="0,0 24,0 0,24" fill="#DBEAFE" stroke={INK} strokeWidth="1.5" />
            <polygon points="24,0 24,24 0,24" fill="#FEF08A" stroke={INK} strokeWidth="1.5" />
            <line x1="24" y1="0" x2="0" y2="24" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="3 2" />
            <text x="32" y="16" className="font-game" fontSize="10" fill={INK}>
              대각선 1개 → 삼각형 2개!
            </text>
          </g>

          <VacStickman x={210} y={244} scale={0.46} mood="sunglasses" armL={[-13, 10]} armR={[13, 4]} />

          <text x="102" y="288" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            대각선 수직 = <tspan fill="#DC2626">마름모·정사각형</tspan>!
          </text>
        </svg>
      );
    }
  }
};
