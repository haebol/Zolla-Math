import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan } from './HeroJManVariants';

interface Vacation52ComicSceneProps {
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

export const Vacation52ComicScene: React.FC<Vacation52ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const lightMode = inkMode !== 'full';
  const bwMode = inkMode === 'bw_worksheet';

  switch (sceneType) {
    /* ======================================================================
       1단원 수의 범위와 어림하기 (1/2) : 이상 · 이하 · 초과 · 미만
       ====================================================================== */
    case 'vac52_range_1': {
      const rows = [
        { title: '이상 (같거나 큼)', dir: 'right', filled: true, color: '#2563EB', ex: '5 포함!' },
        { title: '이하 (같거나 작음)', dir: 'left', filled: true, color: '#059669', ex: '5 포함!' },
        { title: '초과 (보다 큼)', dir: 'right', filled: false, color: '#DC2626', ex: '5 제외!' },
        { title: '미만 (보다 작음)', dir: 'left', filled: false, color: '#7C3AED', ex: '5 제외!' },
      ];
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          <text x="16" y="22" className="font-game" fontSize="11.8" fill={INK}>
            경계수 5 <tspan fill="#2563EB">포함(●)</tspan> vs <tspan fill="#DC2626">제외(○)</tspan>
          </text>

          {rows.map((r, i) => {
            const y = 44 + i * 52;
            return (
              <g key={r.title} transform={`translate(18, ${y})`}>
                <text x="0" y="0" className="font-game" fontSize="10.8" fill={INK}>
                  {r.title}
                </text>
                <text x="196" y="0" textAnchor="end" className="font-game" fontSize="9.4" fill={r.color}>
                  {r.ex}
                </text>
                <line x1="8" y1="20" x2="188" y2="20" stroke="#94A3B8" strokeWidth="1.6" />
                {[36, 96, 156].map((tx, ti) => (
                  <g key={tx}>
                    <line x1={tx} y1="16" x2={tx} y2="24" stroke={INK} strokeWidth="1.2" />
                    <text x={tx} y="34" textAnchor="middle" className="font-mono-num font-bold" fontSize="8.8" fill="#475569">
                      {ti + 4}
                    </text>
                  </g>
                ))}
                {r.dir === 'right' ? (
                  <g>
                    <line x1="96" y1="12" x2="184" y2="12" stroke={r.color} strokeWidth="3.2" strokeLinecap="round" />
                    <polygon points="184,8 192,12 184,16" fill={r.color} />
                  </g>
                ) : (
                  <g>
                    <line x1="96" y1="12" x2="12" y2="12" stroke={r.color} strokeWidth="3.2" strokeLinecap="round" />
                    <polygon points="12,8 4,12 12,16" fill={r.color} />
                  </g>
                )}
                <circle
                  cx="96"
                  cy="12"
                  r="4.5"
                  fill={r.filled ? r.color : '#FFFFFF'}
                  stroke={r.color}
                  strokeWidth="2.2"
                />
              </g>
            );
          })}

          <VacStickman x={208} y={244} scale={0.46} mood="sunglasses" armL={[-13, 10]} armR={[13, 4]} />

          <text x="102" y="264" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            <tspan fill="#DC2626">함정</tspan>: 5 미만 자연수 = 1, 2, 3, 4
          </text>
          <text x="102" y="286" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            이상·이하=● 포함 | 초과·미만=○ 제외!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       1단원 수의 범위와 어림하기 (2/2) : 올림 · 버림 · 반올림
       ====================================================================== */
    case 'vac52_range_2': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          <text x="14" y="24" className="font-game" fontSize="12" fill={INK}>
            1) <tspan fill={bwMode ? INK : '#2563EB'}>2438</tspan>을 백의 자리까지!
          </text>

          {/* Big split showcase 2 4 | 3 8 */}
          <g transform="translate(30, 36)">
            <text x="20" y="26" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={INK}>2</text>
            <text x="48" y="26" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={bwMode ? INK : '#2563EB'}>4</text>
            <line x1="64" y1="4" x2="64" y2="34" stroke={bwMode ? INK : '#DC2626'} strokeWidth="2.2" strokeDasharray="3 2" />
            <text x="80" y="26" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={bwMode ? INK : '#DC2626'}>3</text>
            <text x="108" y="26" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill="#64748B">8</text>
            <text x="150" y="22" textAnchor="middle" className="font-game" fontSize="9.8" fill={bwMode ? INK : '#DC2626'}>
              ← 바로 아래!
            </text>
          </g>

          {/* 3 clean result rows */}
          <g transform="translate(22, 84)">
            <rect x="0" y="0" width="44" height="20" rx="4" fill="#DBEAFE" stroke={bwMode ? INK : '#2563EB'} strokeWidth="1.5" />
            <text x="22" y="14" textAnchor="middle" className="font-game" fontSize="10.2" fill={bwMode ? INK : '#1D4ED8'}>올림</text>
            <text x="54" y="14" className="font-mono-num font-bold" fontSize="15" fill={bwMode ? INK : '#2563EB'}>2500</text>
            <text x="102" y="14" className="font-body font-bold" fontSize="9.2" fill="#475569">(0 아니면 +100)</text>

            <rect x="0" y="27" width="44" height="20" rx="4" fill="#D1FAE5" stroke={bwMode ? INK : '#059669'} strokeWidth="1.5" />
            <text x="22" y="41" textAnchor="middle" className="font-game" fontSize="10.2" fill={bwMode ? INK : '#047857'}>버림</text>
            <text x="54" y="41" className="font-mono-num font-bold" fontSize="15" fill={bwMode ? INK : '#059669'}>2400</text>
            <text x="102" y="41" className="font-body font-bold" fontSize="9.2" fill="#475569">(아래 자리 0)</text>

            <rect x="0" y="54" width="44" height="20" rx="4" fill="#FEE2E2" stroke={bwMode ? INK : '#DC2626'} strokeWidth="1.5" />
            <text x="22" y="68" textAnchor="middle" className="font-game" fontSize="10.2" fill={bwMode ? INK : '#DC2626'}>반올림</text>
            <text x="54" y="68" className="font-mono-num font-bold" fontSize="15" fill={bwMode ? INK : '#DC2626'}>2400</text>
            <text x="102" y="68" className="font-game" fontSize="9.2" fill={INK}>
              (0~4↓ / 5~9↑)
            </text>
          </g>

          <line x1="14" y1="172" x2="226" y2="172" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="4 3" />

          <text x="14" y="194" className="font-game" fontSize="12" fill={INK}>
            2) <tspan fill={bwMode ? INK : '#DC2626'}>⚠</tspan> ‘~까지’ 올림 연쇄 함정!
          </text>

          <text x="20" y="228" className="font-mono-num font-bold" fontSize="19" fill={INK}>
            9.9<tspan fill={bwMode ? INK : '#DC2626'}>7</tspan> → <tspan fill={bwMode ? INK : '#059669'}>10.0</tspan>
          </text>
          <text x="20" y="250" className="font-game" fontSize="10" fill="#475569">
            소수 첫째 자리까지 구할 땐 끝 0도 남기기!
          </text>

          <VacStickman x={208} y={214} scale={0.5} mood="panic" armL={[-13, 10]} armR={[13, 10]} sweat />

          <text x="104" y="284" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            돈 계산 = 올림 · 묶음 포장 = 버림!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       2단원 분수의 곱셈 (1/2) : 분수×자연수 · 분수×분수 · 대분수
       ====================================================================== */
    case 'vac52_fmul_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          <text x="14" y="24" className="font-game" fontSize="12" fill={INK}>
            1) 분수 × 자연수 (약분 먼저!)
          </text>
          <g transform="translate(18, 58)">
            <VacFrac x={24} y={0} num={5} den={6} scale={0.92} />
            <text x="45" y="5" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>×</text>
            <text x="65" y="6" textAnchor="middle" className="font-mono-num font-bold" fontSize="20" fill="#DC2626">4</text>
            <text x="85" y="5" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>=</text>
            <VacFrac x={114} y={0} num="5×2" den={3} barWidth={34} scale={0.92} />
            <text x="145" y="5" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>=</text>
            <VacFrac x={178} y={0} whole={3} num={1} den={3} scale={0.92} />
            <line x1="17" y1="16" x2="31" y2="4" stroke="#DC2626" strokeWidth="1.8" />
            <line x1="57" y1="8" x2="72" y2="-8" stroke="#DC2626" strokeWidth="1.8" />
            <text x="24" y="27" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.5" fill="#DC2626">3</text>
            <text x="65" y="-12" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.5" fill="#DC2626">2</text>
          </g>

          <text x="14" y="114" className="font-game" fontSize="12" fill={INK}>
            2) 분수 × 분수 (대각선 약분!)
          </text>
          <g transform="translate(20, 148)">
            <VacFrac x={22} y={0} num={3} den={4} scale={0.92} />
            <text x="44" y="5" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>×</text>
            <VacFrac x={66} y={0} num={8} den={9} scale={0.92} />
            <text x="90" y="5" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>=</text>
            <VacFrac x={118} y={0} num={2} den={3} scale={0.98} />
            <line x1="15" y1="-4" x2="29" y2="-16" stroke="#DC2626" strokeWidth="1.7" />
            <line x1="59" y1="16" x2="73" y2="4" stroke="#DC2626" strokeWidth="1.7" />
            <line x1="15" y1="16" x2="29" y2="4" stroke="#2563EB" strokeWidth="1.7" />
            <line x1="59" y1="-4" x2="73" y2="-16" stroke="#2563EB" strokeWidth="1.7" />
          </g>

          <line x1="14" y1="180" x2="226" y2="180" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="4 3" />

          <text x="14" y="202" className="font-game" fontSize="12" fill={INK}>
            3) 대분수는 가분수로!
          </text>
          <g transform="translate(10, 236)">
            <VacFrac x={26} y={0} whole={1} num={1} den={2} scale={0.84} />
            <text x="45" y="5" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>×</text>
            <VacFrac x={72} y={0} whole={2} num={1} den={3} scale={0.84} />
            <text x="92" y="5" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>
            <VacFrac x={112} y={0} num={3} den={2} scale={0.86} />
            <text x="130" y="5" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>×</text>
            <VacFrac x={148} y={0} num={7} den={3} scale={0.86} />
            <line x1="106" y1="-4" x2="118" y2="-15" stroke="#DC2626" strokeWidth="1.7" />
            <line x1="142" y1="15" x2="154" y2="4" stroke="#DC2626" strokeWidth="1.7" />
            <text x="166" y="5" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>
            <VacFrac x={190} y={0} whole={3} num={1} den={2} scale={0.86} />
          </g>

          <HeroJMan variant="super_stand" x={204} y={142} scale={0.56} flip bwMode={bwMode} />

          <text x="104" y="284" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            자연수는 <tspan fill="#DC2626">분자</tspan>에만 곱해요! (분모 X)
          </text>
        </svg>
      );
    }

    /* ======================================================================
       2단원 분수의 곱셈 (2/2) : 곱의 크기 비교 & 세 분수 연속 약분
       ====================================================================== */
    case 'vac52_fmul_2': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          <text x="14" y="24" className="font-game" fontSize="12" fill={INK}>
            1) 곱의 크기 비교 (기준 = <tspan fill="#DC2626">1</tspan>)
          </text>

          {/* 3 crisp visual magnitude rows */}
          <g transform="translate(18, 52)">
            <VacFrac x={14} y={0} num={4} den={5} scale={0.78} />
            <text x="34" y="4" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>×</text>
            <VacFrac x={54} y={0} num={2} den={3} scale={0.78} />
            <text x="80" y="5" textAnchor="middle" className="font-game" fontSize="15" fill={bwMode ? INK : '#2563EB'}>&lt;</text>
            <VacFrac x={104} y={0} num={4} den={5} scale={0.78} />
            <text x="130" y="4" className="font-game" fontSize="10.2" fill={bwMode ? INK : '#2563EB'}>
              (&lt;1) 작아짐 ↓
            </text>
          </g>

          <g transform="translate(18, 92)">
            <VacFrac x={14} y={0} num={4} den={5} scale={0.78} />
            <text x="34" y="4" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>×</text>
            <text x="54" y="6" textAnchor="middle" className="font-game" fontSize="18" fill="#059669">1</text>
            <text x="80" y="5" textAnchor="middle" className="font-game" fontSize="15" fill="#059669">=</text>
            <VacFrac x={104} y={0} num={4} den={5} scale={0.78} />
            <text x="130" y="4" className="font-game" fontSize="10.2" fill="#059669">
              (=1) 똑같음!
            </text>
          </g>

          <g transform="translate(18, 132)">
            <VacFrac x={14} y={0} num={4} den={5} scale={0.78} />
            <text x="34" y="4" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>×</text>
            <VacFrac x={60} y={0} whole={1} num={1} den={2} scale={0.72} />
            <text x="82" y="5" textAnchor="middle" className="font-game" fontSize="15" fill="#DC2626">&gt;</text>
            <VacFrac x={104} y={0} num={4} den={5} scale={0.78} />
            <text x="130" y="4" className="font-game" fontSize="10.2" fill="#DC2626">
              (&gt;1) 커짐 ↑
            </text>
          </g>

          <line x1="14" y1="164" x2="226" y2="164" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="4 3" />

          <text x="14" y="186" className="font-game" fontSize="12" fill={INK}>
            2) 세 분수: 한 번에 약분!
          </text>
          <g transform="translate(20, 222)">
            <VacFrac x={20} y={0} num={2} den={3} scale={0.92} />
            <text x="40" y="5" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>×</text>
            <VacFrac x={60} y={0} num={3} den={5} scale={0.92} />
            <text x="80" y="5" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>×</text>
            <VacFrac x={100} y={0} num={5} den={8} scale={0.92} />
            <text x="122" y="5" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>
            <VacFrac x={148} y={0} num={1} den={4} scale={1.0} />
            <line x1="14" y1="15" x2="26" y2="3" stroke="#DC2626" strokeWidth="1.7" />
            <line x1="54" y1="-5" x2="66" y2="-16" stroke="#DC2626" strokeWidth="1.7" />
            <line x1="54" y1="15" x2="66" y2="3" stroke="#2563EB" strokeWidth="1.7" />
            <line x1="94" y1="-5" x2="106" y2="-16" stroke="#2563EB" strokeWidth="1.7" />
          </g>

          <VacStickman x={208} y={214} scale={0.5} mood="sunglasses" armL={[-13, 10]} armR={[13, 4]} />

          <text x="104" y="284" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            분모는 아무 분자와도 약분 OK! 대분수는 가분수로!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       3단원 합동과 대칭 (1/2) : 도형의 합동 & 삼각형 합동 3조건
       ====================================================================== */
    case 'vac52_sym_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          <text x="14" y="24" className="font-game" fontSize="12" fill={INK}>
            1) 합동: 모양·크기 같아 포개어짐!
          </text>

          <g transform="translate(22, 36)">
            <polygon points="32,6 6,62 66,62" fill="#FEF08A" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
            <text x="32" y="2" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">ㄱ</text>
            <text x="2" y="72" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>ㄴ</text>
            <text x="68" y="72" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>ㄷ</text>

            <text x="90" y="38" textAnchor="middle" className="font-game" fontSize="12" fill="#2563EB">≡ 합동</text>

            <polygon points="154,6 180,62 120,62" fill="#DBEAFE" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
            <text x="154" y="2" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">ㄹ</text>
            <text x="184" y="72" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>ㅁ</text>
            <text x="116" y="72" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>ㅂ</text>
          </g>
          <text x="120" y="122" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            대응점(ㄱ↔ㄹ) · 대응변 · 대응각 같음!
          </text>

          <line x1="14" y1="134" x2="226" y2="134" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="4 3" />

          <text x="14" y="156" className="font-game" fontSize="12" fill={INK}>
            2) 삼각형 합동 3조건!
          </text>

          {/* 3 mini triangle conditions */}
          <g transform="translate(18, 170)">
            {/* ① 세 변 */}
            <polygon points="14,0 0,20 28,20" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
            <text x="38" y="14" className="font-game" fontSize="10.8" fill={INK}>
              ① <tspan fill="#2563EB">세 변</tspan> 길이 알 때
            </text>

            {/* ② 두 변 + 낀각 */}
            <g transform="translate(0, 32)">
              <polygon points="14,0 0,20 28,20" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.2" />
              <polyline points="14,0 0,20 28,20" fill="none" stroke="#DC2626" strokeWidth="2.2" />
              <circle cx="5" cy="17" r="3" fill="#DC2626" />
              <text x="38" y="14" className="font-game" fontSize="10.8" fill={INK}>
                ② 두 변 + 그 <tspan fill="#DC2626">낀각</tspan> 알 때
              </text>
            </g>

            {/* ③ 한 변 + 양 끝각 */}
            <g transform="translate(0, 64)">
              <polygon points="14,0 0,20 28,20" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.2" />
              <line x1="0" y1="20" x2="28" y2="20" stroke="#059669" strokeWidth="2.4" />
              <circle cx="4" cy="18" r="2.6" fill="#059669" />
              <circle cx="24" cy="18" r="2.6" fill="#059669" />
              <text x="38" y="14" className="font-game" fontSize="10.8" fill={INK}>
                ③ 한 변 + 양 <tspan fill="#059669">끝각</tspan> 알 때
              </text>
            </g>
          </g>

          <VacStickman x={208} y={208} scale={0.5} mood="think" armL={[-12, 10]} armR={[13, 8]} />

          <text x="104" y="284" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            <tspan fill="#DC2626">세 각</tspan>만 같으면 합동 X! 대응점 순서 맞추기!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       3단원 합동과 대칭 (2/2) : 선대칭도형 vs 점대칭도형
       ====================================================================== */
    case 'vac52_sym_2': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          <text x="16" y="24" className="font-game" fontSize="12" fill={INK}>
            1) 선대칭도형 (반 접기!)
          </text>
          <g transform="translate(20, 34)">
            <polygon points="30,4 6,46 54,46" fill="#DBEAFE" stroke={INK} strokeWidth="2" />
            <line x1="30" y1="0" x2="30" y2="52" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="3 2" />
            <text x="30" y="62" textAnchor="middle" className="font-game" fontSize="8.8" fill="#DC2626">대칭축</text>

            <text x="72" y="18" className="font-game" fontSize="10" fill={INK}>
              • 접으면 완전히 겹침!
            </text>
            <text x="72" y="36" className="font-game" fontSize="10" fill={INK}>
              • 대칭축과 <tspan fill="#2563EB">수직·이등분</tspan>!
            </text>
            <text x="72" y="54" className="font-game" fontSize="9.2" fill="#475569">
              (원은 대칭축 무수히 많음)
            </text>
          </g>

          <text x="16" y="128" className="font-game" fontSize="12" fill={INK}>
            2) 점대칭도형 (180° 돌리기!)
          </text>
          <g transform="translate(20, 140)">
            <polygon points="14,6 54,6 42,46 2,46" fill="#EDE9FE" stroke={INK} strokeWidth="2" />
            <line x1="14" y1="6" x2="42" y2="46" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="2 2" />
            <line x1="54" y1="6" x2="2" y2="46" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="2 2" />
            <circle cx="28" cy="26" r="3.8" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.2" />
            <text x="28" y="60" textAnchor="middle" className="font-game" fontSize="8.8" fill="#DC2626">대칭의 중심(1개)</text>

            <text x="68" y="18" className="font-game" fontSize="10" fill={INK}>
              • 180° 돌리면 처음과 같음
            </text>
            <text x="68" y="36" className="font-game" fontSize="10" fill={INK}>
              • 대칭 중심이 길이를 반 나눔
            </text>
          </g>

          <VacStickman x={208} y={214} scale={0.48} mood="sunglasses" armL={[-13, 10]} armR={[13, 4]} />

          <text x="102" y="256" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
            평행사변형 = 점대칭 O / 선대칭 X!
          </text>
          <text x="102" y="282" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            직사각·마름모·정사각·원 = 둘 다 O!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       4단원 소수의 곱셈 (1/2) : 3-2 스타일 큼직한 세로셈 (2.4 × 1.3 = 3.12)
       ====================================================================== */
    case 'vac52_dmul_1': {
      const colX = [88, 124, 160] as const;
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* Subtle vertical rails like 3-2 */}
          {colX.map((x) => (
            <line
              key={x}
              x1={x}
              y1="14"
              x2={x}
              y2="206"
              stroke="#CBD5E1"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
          ))}

          {/* Top: 2.4 */}
          <text x={colX[1]} y="46" textAnchor="middle" className="font-mono-num font-bold" fontSize="29" fill={INK}>2</text>
          <text x="142" y="46" textAnchor="middle" className="font-mono-num font-bold" fontSize="29" fill="#DC2626">.</text>
          <text x={colX[2]} y="46" textAnchor="middle" className="font-mono-num font-bold" fontSize="29" fill="#2563EB">4</text>
          <text x="184" y="42" className="font-game" fontSize="10" fill="#2563EB">1자리</text>

          {/* × 1.3 */}
          <text x="52" y="80" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill={INK}>×</text>
          <text x={colX[1]} y="82" textAnchor="middle" className="font-mono-num font-bold" fontSize="29" fill={INK}>1</text>
          <text x="142" y="82" textAnchor="middle" className="font-mono-num font-bold" fontSize="29" fill="#DC2626">.</text>
          <text x={colX[2]} y="82" textAnchor="middle" className="font-mono-num font-bold" fontSize="29" fill="#DC2626">3</text>
          <text x="184" y="78" className="font-game" fontSize="10" fill="#DC2626">+1자리</text>

          <line x1="36" y1="94" x2="178" y2="94" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />

          {/* Floor 1: 72 (24 × 3) */}
          <text x={colX[1]} y="124" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill="#2563EB">7</text>
          <text x={colX[2]} y="124" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill="#2563EB">2</text>

          {/* Floor 2: 240 */}
          <text x="52" y="155" textAnchor="middle" className="font-mono-num font-bold" fontSize="19" fill={INK}>+</text>
          <text x={colX[0]} y="156" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill="#DC2626">2</text>
          <text x={colX[1]} y="156" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill="#DC2626">4</text>
          <rect x={colX[2] - 12} y="135" width="24" height="25" rx="4" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.6" strokeDasharray="3 2" />
          <text x={colX[2]} y="155" textAnchor="middle" className="font-mono-num font-bold" fontSize="23" fill="#DC2626">0</text>

          <line x1="36" y1="168" x2="178" y2="168" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />

          {/* Answer: 3.12 */}
          <text x={colX[0]} y="201" textAnchor="middle" className="font-mono-num font-bold" fontSize="31" fill={INK}>3</text>
          <circle cx="106" cy="199" r="5" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.5" />
          <text x="106" y="201" textAnchor="middle" className="font-mono-num font-bold" fontSize="31" fill="#DC2626">.</text>
          <text x={colX[1]} y="201" textAnchor="middle" className="font-mono-num font-bold" fontSize="31" fill="#059669">1</text>
          <text x={colX[2]} y="201" textAnchor="middle" className="font-mono-num font-bold" fontSize="31" fill="#059669">2</text>

          {/* Decimal jump arrow beneath 3.12 */}
          <path d="M 164 210 Q 136 222 108 210" fill="none" stroke="#DC2626" strokeWidth="2" />
          <path d="M 113 206 L 106 210 L 112 214" fill="none" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
          <text x="136" y="229" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
            총 2칸 ←
          </text>

          <HeroJMan variant="super_stand" x={208} y={196} scale={0.62} flip bwMode={bwMode} />

          {/* Clean short rules at bottom */}
          <text x="18" y="252" className="font-game" fontSize="10.4" fill={INK}>
            • 앞 0 채움: <tspan className="font-mono-num">0.4×0.2</tspan> = <tspan className="font-mono-num" fill="#DC2626">0.08</tspan>
          </text>
          <text x="18" y="272" className="font-game" fontSize="10.4" fill={INK}>
            • 점 뒤 끝 0 삭제: <tspan className="font-mono-num">2.5×0.4</tspan> = <tspan className="font-mono-num" fill="#059669">1</tspan>
          </text>
          <text x="102" y="294" textAnchor="middle" className="font-game" fontSize="9.6" fill="#475569">
            점 찍고 난 뒤 끝 0 지우기!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       4단원 소수의 곱셈 (2/2) : 10·0.1 소수점 이동 & 곱의 크기 비교
       ====================================================================== */
    case 'vac52_dmul_2': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          <text x="14" y="24" className="font-game" fontSize="12" fill={INK}>
            1) ×10 · ×0.1 소수점 이동!
          </text>

          {/* Big central 3.5 with left/right arrows */}
          <text x="120" y="64" textAnchor="middle" className="font-mono-num font-bold" fontSize="28" fill={INK}>
            3<tspan fill="#DC2626">.</tspan>5
          </text>

          {/* Right (×10, ×100) */}
          <path d="M 150 56 L 204 56" stroke={bwMode ? INK : '#DC2626'} strokeWidth="2.4" strokeLinecap="round" />
          <polygon points="202,51 210,56 202,61" fill={bwMode ? INK : '#DC2626'} />
          <text x="178" y="48" textAnchor="middle" className="font-game" fontSize="9.5" fill={bwMode ? INK : '#DC2626'}>
            ×10 · ×100
          </text>
          <text x="178" y="82" textAnchor="middle" className="font-mono-num font-bold" fontSize="14.5" fill={bwMode ? INK : '#DC2626'}>
            35 · 350
          </text>

          {/* Left (×0.1, ×0.01) */}
          <path d="M 90 56 L 36 56" stroke={bwMode ? INK : '#2563EB'} strokeWidth="2.4" strokeLinecap="round" />
          <polygon points="38,51 30,56 38,61" fill={bwMode ? INK : '#2563EB'} />
          <text x="62" y="48" textAnchor="middle" className="font-game" fontSize="9.5" fill={bwMode ? INK : '#2563EB'}>
            ×0.1 · ×0.01
          </text>
          <text x="60" y="82" textAnchor="middle" className="font-mono-num font-bold" fontSize="14.5" fill={bwMode ? INK : '#2563EB'}>
            0.35 · 0.035
          </text>

          <text x="120" y="106" textAnchor="middle" className="font-game" fontSize="10" fill="#475569">
            왼쪽(←) 작아짐 | 오른쪽(→) 커짐
          </text>

          <line x1="14" y1="122" x2="226" y2="122" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="4 3" />

          <text x="14" y="146" className="font-game" fontSize="12" fill={INK}>
            2) 곱의 크기 비교 (기준 = <tspan fill="#DC2626">1</tspan>)
          </text>

          <g transform="translate(18, 174)">
            <text x="0" y="12" className="font-mono-num font-bold" fontSize="17" fill={INK}>
              6 × <tspan fill={bwMode ? INK : '#2563EB'}>0.8</tspan> = <tspan fill={bwMode ? INK : '#2563EB'}>4.8 &lt; 6</tspan>
            </text>
            <text x="4" y="30" className="font-game" fontSize="10" fill={bwMode ? INK : '#2563EB'}>
              • 1보다 작은 수(0.□) 곱 → 작아짐 ↓
            </text>

            <text x="0" y="64" className="font-mono-num font-bold" fontSize="17" fill={INK}>
              6 × <tspan fill={bwMode ? INK : '#DC2626'}>1.2</tspan> = <tspan fill={bwMode ? INK : '#DC2626'}>7.2 &gt; 6</tspan>
            </text>
            <text x="4" y="82" className="font-game" fontSize="10" fill={bwMode ? INK : '#DC2626'}>
              • 1보다 큰 수(1.□) 곱 → 커짐 ↑
            </text>
          </g>

          <VacStickman x={208} y={208} scale={0.5} mood="happy" armL={[-14, 8]} armR={[14, 2]} />

          <text x="104" y="284" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            세로셈은 <tspan fill="#2563EB">오른쪽 끝</tspan> 맞춰 계산해요!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       5단원 직육면체 (1/2) : 직육면체·정육면체 성질 & 겨냥도
       ====================================================================== */
    case 'vac52_cuboid_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          <text x="16" y="24" className="font-game" fontSize="12" fill={INK}>
            1) 겨냥도: 실선(보임) · 점선(숨음)
          </text>

          <g transform="translate(18, 36)">
            <line x1="20" y1="8" x2="20" y2="54" stroke="#DC2626" strokeWidth="1.6" strokeDasharray="3 2" />
            <line x1="20" y1="54" x2="80" y2="54" stroke="#DC2626" strokeWidth="1.6" strokeDasharray="3 2" />
            <line x1="20" y1="54" x2="4" y2="68" stroke="#DC2626" strokeWidth="1.6" strokeDasharray="3 2" />

            <polygon points="4,22 20,8 80,8 64,22" fill="rgba(59,130,246,0.18)" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
            <rect x="4" y="22" width="60" height="46" fill="rgba(16,185,129,0.12)" stroke={INK} strokeWidth="2" />
            <polygon points="64,22 80,8 80,54 64,68" fill="rgba(59,130,246,0.1)" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

            <circle cx="4" cy="22" r="3" fill="#DC2626" />

            <text x="92" y="18" className="font-game" fontSize="11" fill={INK}>
              • 면: <tspan fill="#2563EB">6개</tspan> (직사각형)
            </text>
            <text x="92" y="37" className="font-game" fontSize="11" fill={INK}>
              • 모서리: <tspan fill="#059669">12개</tspan>
            </text>
            <text x="100" y="51" className="font-game" fontSize="9.4" fill="#475569">
              (실선 9 + 점선 3)
            </text>
            <text x="92" y="69" className="font-game" fontSize="11" fill={INK}>
              • 꼭짓점: <tspan fill="#DC2626">8개</tspan>
            </text>
          </g>

          <text x="16" y="140" className="font-game" fontSize="12" fill={INK}>
            2) 한 면 기준 평행 vs 수직
          </text>
          <g transform="translate(18, 160)">
            <text x="0" y="6" className="font-game" fontSize="10.8" fill={INK}>
              • <tspan fill="#DC2626">평행한 면 = 1개</tspan> (마주 보는 면)
            </text>
            <text x="0" y="28" className="font-game" fontSize="10.8" fill={INK}>
              • <tspan fill="#059669">수직인 면 = 4개</tspan> (만나는 옆면)
            </text>
          </g>

          <text x="16" y="224" className="font-game" fontSize="12" fill={INK}>
            3) 정육면체 = 정사각형 6면!
          </text>
          <text x="18" y="246" className="font-game" fontSize="10.4" fill={INK}>
            • <tspan fill="#2563EB">12개 모서리</tspan> 길이 모두 같음!
          </text>

          <VacStickman x={210} y={240} scale={0.44} mood="sunglasses" armL={[-13, 10]} armR={[13, 4]} />

          <text x="102" y="286" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            같은 길이 모서리는 4개씩!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       5단원 직육면체 (2/2) : 전개도 마주 보는 면 · 안 되는 전개도 함정
       ====================================================================== */
    case 'vac52_cuboid_2': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          <text x="16" y="24" className="font-game" fontSize="12" fill={INK}>
            1) 전개도 마주 보는 면 찾기!
          </text>

          <g transform="translate(18, 38)">
            <rect x="30" y="0" width="28" height="24" fill="#FEE2E2" stroke={INK} strokeWidth="1.8" />
            <text x="44" y="16" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">가</text>

            <rect x="2" y="24" width="28" height="24" fill="#DBEAFE" stroke={INK} strokeWidth="1.8" />
            <text x="16" y="40" textAnchor="middle" className="font-game" fontSize="11" fill="#2563EB">나</text>

            <rect x="30" y="24" width="28" height="24" fill="#FEF08A" stroke={INK} strokeWidth="1.8" />
            <text x="44" y="40" textAnchor="middle" className="font-game" fontSize="11" fill="#B45309">다</text>

            <rect x="58" y="24" width="28" height="24" fill="#DBEAFE" stroke={INK} strokeWidth="1.8" />
            <text x="72" y="40" textAnchor="middle" className="font-game" fontSize="11" fill="#2563EB">라</text>

            <rect x="86" y="24" width="28" height="24" fill="#FEF08A" stroke={INK} strokeWidth="1.8" />
            <text x="100" y="40" textAnchor="middle" className="font-game" fontSize="11" fill="#B45309">마</text>

            <rect x="30" y="48" width="28" height="24" fill="#FEE2E2" stroke={INK} strokeWidth="1.8" />
            <text x="44" y="64" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">바</text>

            <text x="128" y="20" className="font-game" fontSize="10" fill="#DC2626">1칸 건너뜀!</text>
            <text x="128" y="38" className="font-game" fontSize="10" fill={INK}>• 가 ↔ 바</text>
            <text x="128" y="54" className="font-game" fontSize="10" fill="#2563EB">• 나 ↔ 라</text>
            <text x="128" y="70" className="font-game" fontSize="10" fill="#B45309">• 다 ↔ 마</text>
          </g>

          <text x="16" y="140" className="font-game" fontSize="12" fill={INK}>
            2) 안 되는 전개도 (접으면 겹침!)
          </text>
          <g transform="translate(18, 156)">
            <rect x="0" y="6" width="55" height="12" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.4" />
            {[11, 22, 33, 44].map((lx) => (
              <line key={lx} x1={lx} y1="6" x2={lx} y2="18" stroke="#DC2626" strokeWidth="1.2" />
            ))}
            <text x="64" y="16" className="font-game" fontSize="10" fill="#DC2626">
              X: 한 줄 5칸 (최대 4칸!)
            </text>

            <rect x="4" y="34" width="46" height="12" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.4" />
            <rect x="4" y="24" width="12" height="10" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.4" />
            <rect x="38" y="24" width="12" height="10" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.4" />
            <text x="64" y="40" className="font-game" fontSize="10" fill="#DC2626">
              X: 한쪽에 몰림 (ㄷ·ㅁ 모양)
            </text>
          </g>

          <text x="18" y="236" className="font-game" fontSize="10.2" fill={INK}>
            • 만나는 모서리는 길이 같음!
          </text>
          <text x="18" y="256" className="font-game" fontSize="10.2" fill={INK}>
            • 마주 보는 면 크기도 같음!
          </text>

          <VacStickman x={208} y={226} scale={0.48} mood="panic" armL={[-13, 10]} armR={[13, 10]} sweat />

          <text x="102" y="288" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            자른 선=<tspan fill="#2563EB">실선</tspan> · 접는 선=<tspan fill="#DC2626">점선</tspan>!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       6단원 평균과 가능성 (1/2) : 평균 구하기 · 총합 역산 · 0 함정
       ====================================================================== */
    case 'vac52_avg_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          <text x="16" y="24" className="font-game" fontSize="12" fill={INK}>
            1) 평균 = 고르게 하기! (총합 ÷ 개수)
          </text>

          <g transform="translate(24, 38)">
            <rect x="8" y="40" width="20" height="20" fill="#93C5FD" stroke={INK} strokeWidth="1.6" />
            <rect x="34" y="0" width="20" height="60" fill="#FCA5A5" stroke={INK} strokeWidth="1.6" />
            <rect x="60" y="20" width="20" height="40" fill="#93C5FD" stroke={INK} strokeWidth="1.6" />
            <text x="18" y="74" textAnchor="middle" className="font-mono-num font-bold" fontSize="10" fill={INK}>2</text>
            <text x="44" y="74" textAnchor="middle" className="font-mono-num font-bold" fontSize="10" fill="#DC2626">6</text>
            <text x="70" y="74" textAnchor="middle" className="font-mono-num font-bold" fontSize="10" fill={INK}>4</text>

            <text x="98" y="38" textAnchor="middle" className="font-game" fontSize="16" fill="#059669">→</text>

            {[114, 140, 166].map((bx) => (
              <g key={bx}>
                <rect x={bx} y="20" width="20" height="40" fill="#A7F3D0" stroke={INK} strokeWidth="1.6" />
                <text x={bx + 10} y="74" textAnchor="middle" className="font-mono-num font-bold" fontSize="10" fill="#059669">4</text>
              </g>
            ))}
            <line x1="110" y1="20" x2="190" y2="20" stroke="#059669" strokeWidth="1.8" strokeDasharray="3 2" />
          </g>

          <text x="120" y="136" textAnchor="middle" className="font-mono-num font-bold" fontSize="13.5" fill="#2563EB">
            (2 + 6 + 4) ÷ 3 = 4!
          </text>

          <text x="16" y="172" className="font-game" fontSize="12" fill={INK}>
            2) 거꾸로 공식: 총합 = 평균 × 개수
          </text>
          <text x="18" y="194" className="font-game" fontSize="10.2" fill="#475569">
            예) 4과목 평균 85점 → 총합 = 340점!
          </text>

          <text x="16" y="226" className="font-game" fontSize="12" fill={INK}>
            3) <tspan fill="#DC2626">0</tspan>도 개수에 꼭 포함!
          </text>
          <text x="18" y="248" className="font-mono-num font-bold" fontSize="11.2" fill={INK}>
            (4 + 0 + 5) ÷ <tspan fill="#DC2626">3</tspan> = 3! (÷2 X)
          </text>

          <HeroJMan variant="super_stand" x={208} y={244} scale={0.56} flip bwMode={bwMode} />

          <text x="102" y="286" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            평균을 평균 내지 말기! 총합 ÷ 전체 개수!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       6단원 평균과 가능성 (2/2) : 가능성 수직선 (0 ~ 1/2 ~ 1)
       ====================================================================== */
    case 'vac52_avg_2':
    default: {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          <text x="16" y="24" className="font-game" fontSize="12" fill={INK}>
            1) 가능성을 수직선 (0 ~ 1)으로!
          </text>

          <g transform="translate(24, 56)">
            <line x1="8" y1="16" x2="184" y2="16" stroke={INK} strokeWidth="2.6" />
            {[
              { x: 8, num: '0', label: '불가능', color: '#DC2626' },
              { x: 52, num: '1/4', label: '~일듯아님', color: '#EA580C' },
              { x: 96, num: '1/2', label: '반반', color: '#2563EB' },
              { x: 140, num: '3/4', label: '~일듯함', color: '#059669' },
              { x: 184, num: '1', label: '확실함', color: '#7C3AED' },
            ].map((pt) => (
              <g key={pt.num}>
                <circle cx={pt.x} cy="16" r="4.8" fill={pt.color} stroke="#FFFFFF" strokeWidth="1.4" />
                <text x={pt.x} y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.5" fill={pt.color}>
                  {pt.num}
                </text>
                <text x={pt.x} y="34" textAnchor="middle" className="font-game" fontSize="8.8" fill={INK}>
                  {pt.label}
                </text>
              </g>
            ))}
          </g>

          <text x="16" y="132" className="font-game" fontSize="12" fill={INK}>
            2) 사건별 가능성 비교!
          </text>
          <g transform="translate(18, 152)">
            <text x="0" y="8" className="font-game" fontSize="10.5" fill={INK}>
              • <tspan fill="#DC2626">불가능 (0)</tspan>: 주사위 7 나오기
            </text>
            <text x="0" y="34" className="font-game" fontSize="10.5" fill={INK}>
              • <tspan fill="#2563EB">반반 (1/2)</tspan>: 동전 앞면 · 짝수
            </text>
            <text x="0" y="60" className="font-game" fontSize="10.5" fill={INK}>
              • <tspan fill="#059669">확실함 (1)</tspan>: 파란 공만 든 주머니
            </text>
          </g>

          <g transform="translate(22, 232)">
            <circle cx="16" cy="14" r="14" fill="#FEF08A" stroke={INK} strokeWidth="1.8" />
            <path d="M 16 14 L 16 0 A 14 14 0 1 1 2 14 Z" fill="#93C5FD" stroke={INK} strokeWidth="1.4" />
            <text x="38" y="12" className="font-game" fontSize="10" fill={INK}>
              넓이·개수가 클수록
            </text>
            <text x="38" y="27" className="font-game" fontSize="10" fill="#059669">
              나올 가능성이 높아!
            </text>
          </g>

          <VacStickman x={208} y={226} scale={0.48} mood="sunglasses" armL={[-13, 10]} armR={[13, 4]} />

          <text x="102" y="288" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            개수 다르면 무조건 반반(1/2) <tspan fill="#DC2626">X</tspan>!
          </text>
        </svg>
      );
    }
  }
};
