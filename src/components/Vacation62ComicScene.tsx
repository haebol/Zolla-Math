import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan } from './HeroJManVariants';

interface Vacation62ComicSceneProps {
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
  numColor?: string;
  denColor?: string;
}> = ({
  x,
  y,
  num,
  den,
  whole,
  scale = 1,
  barWidth = 20,
  numColor = '#DC2626',
  denColor = '#1D4ED8',
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {whole !== undefined && whole !== 0 && whole !== '' && (
      <text x={-barWidth / 2 - 9} y="7" textAnchor="middle" className="font-game" fontSize="21" fill="#059669">
        {whole}
      </text>
    )}
    <text x="0" y="-5" textAnchor="middle" className="font-game" fontSize="16" fill={numColor}>
      {num}
    </text>
    <line x1={-barWidth / 2} y1="0" x2={barWidth / 2} y2="0" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
    <text x="0" y="16" textAnchor="middle" className="font-game" fontSize="16" fill={denColor}>
      {den}
    </text>
  </g>
);

const StudioStageBg: React.FC = () => (
  <rect x="0" y="0" width="240" height="316" fill="#FFFFFF" />
);

const ObliqueCube: React.FC<{
  x: number;
  y: number;
  s?: number;
  top?: string;
  front?: string;
  side?: string;
}> = ({ x, y, s = 24, top = '#E0F2FE', front = '#FFFFFF', side = '#BAE6FD' }) => {
  const dx = s * 0.48;
  const dy = s * 0.36;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <polygon points={`0,0 ${s},0 ${s + dx},${-dy} ${dx},${-dy}`} fill={top} stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
      <rect x="0" y="0" width={s} height={s} fill={front} stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
      <polygon points={`${s},0 ${s + dx},${-dy} ${s + dx},${s - dy} ${s},${s}`} fill={side} stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
    </g>
  );
};

export const Vacation62ComicScene: React.FC<Vacation62ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const bwMode = inkMode === 'bw_worksheet';

  switch (sceneType) {
    /* ======================================================================
       1단원 분수의 나눗셈 (1/2) : 분모 같은 나눗셈 & 통분 나눗셈
       ====================================================================== */
    case 'vac62_fdiv_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg />

          {/* 1) 분모가 같을 때 */}
          <text x="14" y="26" className="font-game" fontSize="12.2" fill={INK}>
            1) 분모가 같으면 분자끼리만!
          </text>

          <g transform="translate(8, 72)">
            <VacFrac
              x={28}
              y={0}
              num={6}
              den={7}
              scale={1.18}
              numColor={bwMode ? INK : '#DC2626'}
              denColor={bwMode ? INK : '#64748B'}
            />
            <line x1="16" y1="13" x2="40" y2="11" stroke="#94A3B8" strokeWidth="1.8" />
            <text x="56" y="6" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
              ÷
            </text>
            <VacFrac
              x={84}
              y={0}
              num={2}
              den={7}
              scale={1.18}
              numColor={bwMode ? INK : '#DC2626'}
              denColor={bwMode ? INK : '#64748B'}
            />
            <line x1="72" y1="13" x2="96" y2="11" stroke="#94A3B8" strokeWidth="1.8" />

            <text x="112" y="6" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
              =
            </text>
            <text x="146" y="7" textAnchor="middle" className="font-game" fontSize="18" fill={bwMode ? INK : '#DC2626'}>
              6 ÷ 2
            </text>
            <text x="180" y="6" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
              =
            </text>
            <text x="200" y="9" textAnchor="middle" className="font-game" fontSize="24" fill={bwMode ? INK : '#2563EB'}>
              3
            </text>
          </g>

          <line x1="14" y1="116" x2="226" y2="116" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="4 3" />

          {/* 2) 분모가 다를 때: 통분 */}
          <text x="14" y="142" className="font-game" fontSize="12.2" fill={INK}>
            2) 분모가 다르면 통분 먼저!
          </text>

          <g transform="translate(8, 184)">
            <VacFrac
              x={22}
              y={0}
              num={3}
              den={4}
              scale={1.06}
              numColor={bwMode ? INK : '#DC2626'}
              denColor={bwMode ? INK : '#2563EB'}
            />
            <text x="45" y="6" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
              ÷
            </text>
            <VacFrac
              x={68}
              y={0}
              num={1}
              den={8}
              scale={1.06}
              numColor={bwMode ? INK : '#DC2626'}
              denColor={bwMode ? INK : '#2563EB'}
            />

            {/* 통분 arrow */}
            <path d="M 86 -2 L 106 -2" stroke={bwMode ? INK : '#059669'} strokeWidth="2.2" strokeLinecap="round" />
            <polygon points="104,-6 111,-2 104,2" fill={bwMode ? INK : '#059669'} />
            <text x="98" y="-9" textAnchor="middle" className="font-game" fontSize="9.5" fill={bwMode ? INK : '#059669'}>
              통분
            </text>

            <VacFrac
              x={130}
              y={0}
              num={6}
              den={8}
              scale={1.06}
              numColor={bwMode ? INK : '#DC2626'}
              denColor={bwMode ? INK : '#059669'}
            />
            <text x="154" y="6" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
              ÷
            </text>
            <VacFrac
              x={178}
              y={0}
              num={1}
              den={8}
              scale={1.06}
              numColor={bwMode ? INK : '#DC2626'}
              denColor={bwMode ? INK : '#059669'}
            />
          </g>

          <text x="108" y="242" textAnchor="middle" className="font-game" fontSize="20" fill={INK}>
            = <tspan fill={bwMode ? INK : '#DC2626'}>6 ÷ 1</tspan> ={' '}
            <tspan fontSize="24" fill={bwMode ? INK : '#2563EB'}>
              6
            </tspan>
          </text>

          <HeroJMan variant="super_stand" x={204} y={222} scale={0.64} flip bwMode={bwMode} />

          <text x="104" y="282" textAnchor="middle" className="font-game" fontSize="10.4" fill={INK}>
            분모 같게 맞춘 뒤, <tspan fill={bwMode ? INK : '#DC2626'}>분자끼리</tspan>만 쏙 나누기!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       1단원 분수의 나눗셈 (2/2) : 나누기를 곱하기로 (÷ → × 역수) & 대분수
       ====================================================================== */
    case 'vac62_fdiv_2': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg />

          {/* 1) ÷ 분수 = × 뒤집기 */}
          <text x="14" y="26" className="font-game" fontSize="12.2" fill={INK}>
            1) ÷ 분수는 × 뒤집기(역수)!
          </text>

          <g transform="translate(8, 72)">
            <VacFrac
              x={22}
              y={0}
              num={3}
              den={5}
              scale={1.08}
              numColor={bwMode ? INK : '#059669'}
              denColor={bwMode ? INK : '#059669'}
            />
            <text x="22" y="34" textAnchor="middle" className="font-game" fontSize="9.4" fill={bwMode ? INK : '#059669'}>
              그대로!
            </text>

            <text x="45" y="6" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
              ÷
            </text>

            <VacFrac
              x={68}
              y={0}
              num={2}
              den={7}
              scale={1.08}
              numColor={bwMode ? INK : '#DC2626'}
              denColor={bwMode ? INK : '#2563EB'}
            />
            <text x="68" y="34" textAnchor="middle" className="font-game" fontSize="9.4" fill={bwMode ? INK : '#DC2626'}>
              뒤집기!
            </text>

            {/* ÷ -> × arrow */}
            <path d="M 88 -2 L 110 -2" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
            <polygon points="108,-6 115,-2 108,2" fill={INK} />

            <VacFrac
              x={132}
              y={0}
              num={3}
              den={5}
              scale={1.08}
              numColor={bwMode ? INK : '#059669'}
              denColor={bwMode ? INK : '#059669'}
            />
            <text x="155" y="6" textAnchor="middle" className="font-game" fontSize="17" fill={bwMode ? INK : '#DC2626'}>
              ×
            </text>
            <VacFrac
              x={182}
              y={0}
              num={7}
              den={2}
              scale={1.08}
              numColor={bwMode ? INK : '#2563EB'}
              denColor={bwMode ? INK : '#DC2626'}
            />
            {/* Flip swap arrows around 7/2 */}
            <path d="M 200 -10 Q 209 0 200 10" fill="none" stroke={bwMode ? INK : '#DC2626'} strokeWidth="1.8" />
            <polygon points="198,8 202,13 204,7" fill={bwMode ? INK : '#DC2626'} />
          </g>

          <g transform="translate(8, 134)">
            <text x="62" y="5" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
              =
            </text>
            <VacFrac x={90} y={0} num={21} den={10} scale={0.96} barWidth={24} numColor={INK} denColor={INK} />
            <text x="116" y="5" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
              =
            </text>
            <VacFrac x={152} y={0} whole={2} num={1} den={10} scale={1.0} barWidth={22} numColor={bwMode ? INK : '#2563EB'} denColor={bwMode ? INK : '#2563EB'} />
          </g>

          <line x1="14" y1="166" x2="226" y2="166" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="4 3" />

          {/* 2) 대분수는 가분수로 */}
          <text x="14" y="190" className="font-game" fontSize="12.2" fill={INK}>
            2) 대분수는 무조건 가분수로!
          </text>

          <g transform="translate(10, 232)">
            <VacFrac x={26} y={0} whole={1} num={1} den={2} scale={0.92} numColor={INK} denColor={INK} />
            <text x="50" y="5" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
              ÷
            </text>
            <VacFrac x={72} y={0} num={3} den={4} scale={0.92} numColor={bwMode ? INK : '#DC2626'} denColor={bwMode ? INK : '#2563EB'} />
            <text x="93" y="5" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
              =
            </text>
            <VacFrac x={114} y={0} num={3} den={2} scale={0.92} numColor={INK} denColor={INK} />
            <text x="134" y="5" textAnchor="middle" className="font-game" fontSize="15" fill={bwMode ? INK : '#DC2626'}>
              ×
            </text>
            <VacFrac x={154} y={0} num={4} den={3} scale={0.92} numColor={bwMode ? INK : '#2563EB'} denColor={bwMode ? INK : '#DC2626'} />

            {/* Cross-cancel strokes */}
            <line x1="108" y1="-4" x2="120" y2="-16" stroke="#DC2626" strokeWidth="2" />
            <line x1="148" y1="18" x2="160" y2="6" stroke="#DC2626" strokeWidth="2" />
            <line x1="108" y1="18" x2="120" y2="6" stroke="#2563EB" strokeWidth="2" />
            <line x1="148" y1="-4" x2="160" y2="-16" stroke="#2563EB" strokeWidth="2" />
            <text x="159" y="-17" textAnchor="middle" className="font-game" fontSize="10" fill="#2563EB">
              2
            </text>

            <text x="176" y="5" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
              =
            </text>
            <text x="195" y="8" textAnchor="middle" className="font-game" fontSize="22" fill={bwMode ? INK : '#2563EB'}>
              2
            </text>
          </g>

          <VacStickman x={208} y={114} scale={0.54} mood="panic" armL={[-15, 10]} armR={[14, 14]} sweat />

          <text x="104" y="284" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            앞 수 뒤집기 X! <tspan fill={bwMode ? INK : '#DC2626'}>÷ 뒤의 분수만</tspan> 뒤집어요!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       2단원 소수의 나눗셈 (1/2) : 소수점 같이 옮겨 세로셈 (4.68 ÷ 1.2 = 3.9)
       ====================================================================== */
    case 'vac62_ddiv_1': {
      const col = [98, 128, 158] as const;
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg />

          <text x="14" y="24" className="font-game" fontSize="12" fill={INK}>
            1) 나누는 수를 자연수로! (같은 칸 점 이동)
          </text>

          {/* Dashed red guide from moved decimal point straight up to quotient */}
          <line
            x1="143"
            y1="32"
            x2="143"
            y2="112"
            stroke={bwMode ? '#94A3B8' : 'rgba(220,38,38,0.4)'}
            strokeWidth="1.6"
            strokeDasharray="3 3"
          />

          {/* Quotient 3.9 */}
          <text x={col[1]} y="52" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill={bwMode ? INK : '#2563EB'}>
            3
          </text>
          <circle cx="143" cy="50" r="2.8" fill={bwMode ? INK : '#DC2626'} />
          <text x={col[2]} y="52" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill={bwMode ? INK : '#2563EB'}>
            9
          </text>

          {/* Division bracket */}
          <path d="M 74 91 Q 83 76 78 62 L 176 62" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />

          {/* Divisor 1.2 -> 12. */}
          <text x="34" y="88" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK}>
            1
          </text>
          <circle cx="47" cy="86" r="2.2" fill="#94A3B8" />
          <line x1="43" y1="89" x2="51" y2="83" stroke="#DC2626" strokeWidth="1.8" />
          <text x="58" y="88" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK}>
            2
          </text>
          <circle cx="70" cy="86" r="2.5" fill={bwMode ? INK : '#DC2626'} />
          <path d="M 47 92 Q 58 103 69 92" fill="none" stroke={bwMode ? INK : '#DC2626'} strokeWidth="2" />
          <polygon points="66,94 71,90 71,96" fill={bwMode ? INK : '#DC2626'} />

          {/* Dividend 4.68 -> 46.8 */}
          <text x={col[0]} y="88" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill={INK}>
            4
          </text>
          <circle cx="113" cy="86" r="2.2" fill="#94A3B8" />
          <line x1="109" y1="89" x2="117" y2="83" stroke="#DC2626" strokeWidth="1.8" />
          <text x={col[1]} y="88" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill={INK}>
            6
          </text>
          <circle cx="143" cy="86" r="2.7" fill={bwMode ? INK : '#DC2626'} />
          <path d="M 113 92 Q 128 103 142 92" fill="none" stroke={bwMode ? INK : '#DC2626'} strokeWidth="2" />
          <polygon points="139,94 144,90 144,96" fill={bwMode ? INK : '#DC2626'} />
          <text x={col[2]} y="88" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill={INK}>
            8
          </text>

          {/* - 3 6 */}
          <text x={col[0]} y="122" textAnchor="middle" className="font-mono-num font-bold" fontSize="23" fill="#475569">
            3
          </text>
          <text x={col[1]} y="122" textAnchor="middle" className="font-mono-num font-bold" fontSize="23" fill="#475569">
            6
          </text>
          <line x1="78" y1="130" x2="176" y2="130" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />

          {/* 1 0 8 */}
          <text x={col[0]} y="156" textAnchor="middle" className="font-mono-num font-bold" fontSize="23" fill={INK}>
            1
          </text>
          <text x={col[1]} y="156" textAnchor="middle" className="font-mono-num font-bold" fontSize="23" fill={INK}>
            0
          </text>
          <text x={col[2]} y="156" textAnchor="middle" className="font-mono-num font-bold" fontSize="23" fill={INK}>
            8
          </text>

          {/* - 1 0 8 */}
          <text x={col[0]} y="186" textAnchor="middle" className="font-mono-num font-bold" fontSize="23" fill="#475569">
            1
          </text>
          <text x={col[1]} y="186" textAnchor="middle" className="font-mono-num font-bold" fontSize="23" fill="#475569">
            0
          </text>
          <text x={col[2]} y="186" textAnchor="middle" className="font-mono-num font-bold" fontSize="23" fill="#475569">
            8
          </text>
          <line x1="78" y1="194" x2="176" y2="194" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />

          {/* 0 */}
          <text x={col[2]} y="220" textAnchor="middle" className="font-mono-num font-bold" fontSize="23" fill={bwMode ? INK : '#059669'}>
            0
          </text>

          <HeroJMan variant="super_stand" x={205} y={142} scale={0.68} flip bwMode={bwMode} />

          <text x="108" y="252" textAnchor="middle" className="font-game" fontSize="10.6" fill={INK}>
            몫의 소수점은 <tspan fill={bwMode ? INK : '#DC2626'}>옮긴 점 자리</tspan> 그대로 위로 ↑
          </text>
          <text x="104" y="282" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            모자란 자리는 <tspan fill={bwMode ? INK : '#2563EB'}>0 채우기</tspan>! (7 ÷ 0.5 → 70 ÷ 5)
          </text>
        </svg>
      );
    }

    /* ======================================================================
       2단원 소수의 나눗셈 (2/2) : 남는 양 소수점 함정 & 몫 반올림
       ====================================================================== */
    case 'vac62_ddiv_2': {
      const col = [92, 122] as const;
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg />

          <text x="14" y="24" className="font-game" fontSize="12" fill={INK}>
            1) 남는 양은 <tspan fill={bwMode ? INK : '#DC2626'}>원래 소수점</tspan> 그대로!
          </text>

          {/* Vertical drop line from original decimal point of 4.6 */}
          <line
            x1="107"
            y1="78"
            x2="107"
            y2="162"
            stroke={bwMode ? '#94A3B8' : '#DC2626'}
            strokeWidth="1.9"
            strokeDasharray="3.5 2.5"
          />

          {/* Quotient 3 */}
          <text x={col[1]} y="49" textAnchor="middle" className="font-mono-num font-bold" fontSize="23" fill={bwMode ? INK : '#2563EB'}>
            3
          </text>

          {/* Bracket */}
          <path d="M 68 85 Q 76 71 72 58 L 146 58" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />

          {/* Divisor 1.5 */}
          <text x="30" y="83" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill={INK}>
            1
          </text>
          <circle cx="42" cy="81" r="2" fill="#94A3B8" />
          <text x="53" y="83" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill={INK}>
            5
          </text>
          <circle cx="64" cy="81" r="2.2" fill="#94A3B8" />
          <path d="M 42 87 Q 53 96 63 87" fill="none" stroke="#94A3B8" strokeWidth="1.7" />

          {/* Dividend 4.6 */}
          <text x={col[0]} y="83" textAnchor="middle" className="font-mono-num font-bold" fontSize="23" fill={INK}>
            4
          </text>
          <circle cx="107" cy="81" r="3" fill={bwMode ? INK : '#DC2626'} />
          <text x={col[1]} y="83" textAnchor="middle" className="font-mono-num font-bold" fontSize="23" fill={INK}>
            6
          </text>
          <circle cx="136" cy="81" r="2.1" fill="#94A3B8" />
          <path d="M 107 87 Q 121 96 135 87" fill="none" stroke="#94A3B8" strokeWidth="1.7" />

          {/* - 4 5 */}
          <text x={col[0]} y="115" textAnchor="middle" className="font-mono-num font-bold" fontSize="21" fill="#475569">
            4
          </text>
          <text x={col[1]} y="115" textAnchor="middle" className="font-mono-num font-bold" fontSize="21" fill="#475569">
            5
          </text>
          <line x1="72" y1="123" x2="146" y2="123" stroke={INK} strokeWidth="2.1" />

          {/* Remainder 0.1 */}
          <text x={col[0]} y="152" textAnchor="middle" className="font-mono-num font-bold" fontSize="23" fill={bwMode ? INK : '#DC2626'}>
            0
          </text>
          <circle cx="107" cy="150" r="3" fill={bwMode ? INK : '#DC2626'} />
          <text x={col[1]} y="152" textAnchor="middle" className="font-mono-num font-bold" fontSize="23" fill={bwMode ? INK : '#DC2626'}>
            1
          </text>

          <text x="166" y="138" textAnchor="middle" className="font-game" fontSize="10.5" fill="#64748B">
            1 ❌
          </text>
          <text x="166" y="156" textAnchor="middle" className="font-game" fontSize="11.5" fill={bwMode ? INK : '#DC2626'}>
            0.1 ⭕
          </text>

          <VacStickman x={206} y={96} scale={0.54} mood="panic" armL={[-15, 10]} armR={[14, 14]} sweat />

          <line x1="14" y1="176" x2="226" y2="176" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="4 3" />

          {/* 2) 몫 반올림 */}
          <text x="14" y="200" className="font-game" fontSize="12" fill={INK}>
            2) 몫을 반올림할 땐 한 자리 더!
          </text>

          <text x="112" y="232" textAnchor="middle" className="font-mono-num font-bold" fontSize="18" fill={INK}>
            13.4 ÷ 3 = 4.4<tspan fill={bwMode ? INK : '#DC2626'}>6</tspan>6…
          </text>
          <path d="M 155 246 L 155 236" stroke={bwMode ? INK : '#DC2626'} strokeWidth="2" strokeLinecap="round" />
          <polygon points="152,238 155,233 158,238" fill={bwMode ? INK : '#DC2626'} />
          <text x="108" y="261" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            소수 첫째 자리까지 → 둘째 자리(6)에서 <tspan fill={bwMode ? INK : '#2563EB'}>4.5</tspan>
          </text>

          <text x="104" y="286" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            반올림할 바로 아래 자리까지만 계산해요!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       3단원 공간과 입체 (1/2) : 위 · 앞 · 옆에서 본 모양
       ====================================================================== */
    case 'vac62_space_1': {
      const s = 23;
      const dx = s * 0.48;
      const dy = s * 0.36;
      // 4-cube stack: back-left(h=2), back-right(h=1), front-left(h=1)
      const ox = 84;
      const oy = 96;

      const drawGrid2x2 = (gx: number, gy: number, label: string, filled: [number, number][], fill: string) => (
        <g transform={`translate(${gx}, ${gy})`}>
          <text x="20" y="-6" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            {label}
          </text>
          {[0, 1].map((r) =>
            [0, 1].map((c) => {
              const isFilled = filled.some(([fr, fc]) => fr === r && fc === c);
              return (
                <rect
                  key={`${r}-${c}`}
                  x={c * 20}
                  y={r * 20}
                  width="20"
                  height="20"
                  fill={isFilled ? (bwMode ? '#CBD5E1' : fill) : '#FFFFFF'}
                  stroke={INK}
                  strokeWidth="1.7"
                />
              );
            })
          )}
        </g>
      );

      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg />

          <text x="14" y="24" className="font-game" fontSize="12" fill={INK}>
            1) 위 · 앞 · 옆에서 본 모양!
          </text>

          {/* 3D Stacked cubes (painter order: back-left x2, back-right, front-left) */}
          <ObliqueCube x={ox + dx} y={oy - dy} s={s} />
          <ObliqueCube x={ox + dx} y={oy - dy - s} s={s} />
          <ObliqueCube x={ox + dx + s} y={oy - dy} s={s} />
          <ObliqueCube x={ox} y={oy} s={s} />

          {/* Sight arrows: 위, 앞, 옆 */}
          {/* 위 */}
          <line x1="112" y1="34" x2="112" y2="54" stroke={bwMode ? INK : '#2563EB'} strokeWidth="2.4" strokeLinecap="round" />
          <polygon points="107,52 112,59 117,52" fill={bwMode ? INK : '#2563EB'} />
          <text x="128" y="45" className="font-game" fontSize="11" fill={bwMode ? INK : '#2563EB'}>
            위
          </text>

          {/* 앞 */}
          <line x1="106" y1="146" x2="106" y2="127" stroke={bwMode ? INK : '#DC2626'} strokeWidth="2.4" strokeLinecap="round" />
          <polygon points="101,129 106,122 111,129" fill={bwMode ? INK : '#DC2626'} />
          <text x="122" y="143" className="font-game" fontSize="11" fill={bwMode ? INK : '#DC2626'}>
            앞
          </text>

          {/* 옆 */}
          <line x1="176" y1="102" x2="156" y2="102" stroke={bwMode ? INK : '#059669'} strokeWidth="2.4" strokeLinecap="round" />
          <polygon points="158,97 151,102 158,107" fill={bwMode ? INK : '#059669'} />
          <text x="184" y="106" className="font-game" fontSize="11" fill={bwMode ? INK : '#059669'}>
            옆
          </text>

          <VacStickman x={40} y={84} scale={0.55} mood="sunglasses" armL={[-13, 12]} armR={[15, 6]} />

          <line x1="14" y1="158" x2="226" y2="158" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="4 3" />

          {/* 2) 3 Views */}
          <text x="14" y="178" className="font-game" fontSize="12" fill={INK}>
            2) 방향별 2D 모양 비교
          </text>

          {drawGrid2x2(26, 206, '위에서', [[0, 0], [0, 1], [1, 0]], '#93C5FD')}
          {drawGrid2x2(98, 206, '앞에서', [[0, 0], [1, 0], [1, 1]], '#FCA5A5')}
          {drawGrid2x2(170, 206, '옆에서', [[0, 1], [1, 0], [1, 1]], '#86EFAC')}

          <text x="104" y="282" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            <tspan fill={bwMode ? INK : '#DC2626'}>앞</tspan>과 <tspan fill={bwMode ? INK : '#059669'}>옆</tspan>은 보는 방향 따라 좌우가 바뀌어요!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       3단원 공간과 입체 (2/2) : 위에서 본 모양에 수 쓰기 & 층별 나타내기
       ====================================================================== */
    case 'vac62_space_2': {
      const s = 20;
      const dx = s * 0.48;
      const dy = s * 0.36;
      const ox = 24;
      const oy = 84;
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg />

          <text x="14" y="24" className="font-game" fontSize="12" fill={INK}>
            1) 위에서 본 모양에 수 쓰기
          </text>

          {/* 3D stack */}
          <ObliqueCube x={ox + dx} y={oy - dy} s={s} />
          <ObliqueCube x={ox + dx} y={oy - dy - s} s={s} />
          <ObliqueCube x={ox + dx + s} y={oy - dy} s={s} />
          <ObliqueCube x={ox} y={oy} s={s} />
          <text x="48" y="118" textAnchor="middle" className="font-game" fontSize="9.8" fill={bwMode ? INK : '#DC2626'}>
            ↑ 앞
          </text>

          {/* Arrow */}
          <path d="M 88 76 L 106 76" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <polygon points="104,72 111,76 104,80" fill={INK} />

          {/* Numbered top view grid */}
          <g transform="translate(120, 48)">
            <rect x="0" y="0" width="26" height="26" fill={bwMode ? '#F1F5F9' : '#DBEAFE'} stroke={INK} strokeWidth="1.8" />
            <text x="13" y="19" textAnchor="middle" className="font-mono-num font-bold" fontSize="16" fill={bwMode ? INK : '#2563EB'}>
              2
            </text>
            <rect x="26" y="0" width="26" height="26" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
            <text x="39" y="19" textAnchor="middle" className="font-mono-num font-bold" fontSize="16" fill={INK}>
              1
            </text>
            <rect x="0" y="26" width="26" height="26" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
            <text x="13" y="45" textAnchor="middle" className="font-mono-num font-bold" fontSize="16" fill={INK}>
              1
            </text>
            <rect x="26" y="26" width="26" height="26" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="3 2" />
          </g>

          <text x="198" y="72" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            모두
          </text>
          <text x="198" y="90" textAnchor="middle" className="font-game" fontSize="13" fill={bwMode ? INK : '#2563EB'}>
            4개!
          </text>

          <text x="120" y="138" textAnchor="middle" className="font-game" fontSize="9.8" fill={bwMode ? INK : '#DC2626'}>
            ⚠ 앞·옆만 보면 가려진(숨은) 나무를 놓쳐요!
          </text>

          <line x1="14" y1="152" x2="226" y2="152" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="4 3" />

          {/* 2) 층별로 나누어 그리기 */}
          <text x="14" y="174" className="font-game" fontSize="12" fill={INK}>
            2) 층별로 나타낸 모양 (1층 · 2층)
          </text>

          {/* 1층 */}
          <g transform="translate(28, 198)">
            <text x="22" y="-6" textAnchor="middle" className="font-game" fontSize="11" fill={bwMode ? INK : '#2563EB'}>
              1층 (3개)
            </text>
            <rect x="0" y="0" width="22" height="22" fill={bwMode ? '#CBD5E1' : '#93C5FD'} stroke={INK} strokeWidth="1.7" />
            <rect x="22" y="0" width="22" height="22" fill={bwMode ? '#CBD5E1' : '#93C5FD'} stroke={INK} strokeWidth="1.7" />
            <rect x="0" y="22" width="22" height="22" fill={bwMode ? '#CBD5E1' : '#93C5FD'} stroke={INK} strokeWidth="1.7" />
            <rect x="22" y="22" width="22" height="22" fill="#FFFFFF" stroke={INK} strokeWidth="1.7" />
          </g>

          {/* 2층 */}
          <g transform="translate(106, 198)">
            <text x="22" y="-6" textAnchor="middle" className="font-game" fontSize="11" fill={bwMode ? INK : '#DC2626'}>
              2층 (1개)
            </text>
            <rect x="0" y="0" width="22" height="22" fill={bwMode ? '#CBD5E1' : '#FCA5A5'} stroke={INK} strokeWidth="1.7" />
            <rect x="22" y="0" width="22" height="22" fill="#FFFFFF" stroke={INK} strokeWidth="1.7" />
            <rect x="0" y="22" width="22" height="22" fill="#FFFFFF" stroke={INK} strokeWidth="1.7" />
            <rect x="22" y="22" width="22" height="22" fill="#FFFFFF" stroke={INK} strokeWidth="1.7" />
          </g>

          <VacStickman x={198} y={200} scale={0.56} mood="think" armL={[-10, 12]} armR={[14, 14]} />

          <text x="104" y="282" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            1층 블록이 있는 칸 위에만 2층·3층을 올려요!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       4단원 비례식과 비례배분 (1/2) : 비의 성질 & 비례식 (외항 × = 내항 ×)
       ====================================================================== */
    case 'vac62_ratio_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg />

          <text x="14" y="24" className="font-game" fontSize="12" fill={INK}>
            1) 비의 성질 (0 아닌 같은 수 ×, ÷)
          </text>

          {/* Simple natural number ratio */}
          <text x="22" y="54" className="font-mono-num font-bold" fontSize="14.5" fill={INK}>
            0.4 : 0.6
          </text>
          <text x="100" y="53" textAnchor="middle" className="font-game" fontSize="10" fill={bwMode ? INK : '#059669'}>
            ×10 →
          </text>
          <text x="138" y="54" textAnchor="middle" className="font-mono-num font-bold" fontSize="14.5" fill={INK}>
            4 : 6
          </text>
          <text x="174" y="53" textAnchor="middle" className="font-game" fontSize="10" fill={bwMode ? INK : '#059669'}>
            ÷2 →
          </text>
          <text x="210" y="54" textAnchor="middle" className="font-mono-num font-bold" fontSize="15.5" fill={bwMode ? INK : '#2563EB'}>
            2 : 3
          </text>

          {/* Fraction ratio */}
          <g transform="translate(22, 92)">
            <VacFrac x={14} y={0} num={1} den={2} scale={0.78} barWidth={16} numColor={INK} denColor={INK} />
            <text x="30" y="4" textAnchor="middle" className="font-mono-num font-bold" fontSize="15" fill={INK}>
              :
            </text>
            <VacFrac x={46} y={0} num={1} den={3} scale={0.78} barWidth={16} numColor={INK} denColor={INK} />
            <text x="86" y="4" textAnchor="middle" className="font-game" fontSize="10.5" fill={bwMode ? INK : '#059669'}>
              ×6 (공배수) →
            </text>
            <text x="150" y="6" textAnchor="middle" className="font-mono-num font-bold" fontSize="16" fill={bwMode ? INK : '#2563EB'}>
              3 : 2
            </text>
          </g>

          <line x1="14" y1="122" x2="226" y2="122" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="4 3" />

          {/* 2) 비례식의 성질 */}
          <text x="14" y="144" className="font-game" fontSize="12" fill={INK}>
            2) 비례식: 외항의 곱 = 내항의 곱!
          </text>

          {/* Inner arc (내항) */}
          <path d="M 88 175 Q 112 152 136 175" fill="none" stroke={bwMode ? INK : '#DC2626'} strokeWidth="2.4" />
          <text x="112" y="159" textAnchor="middle" className="font-game" fontSize="10.5" fill={bwMode ? INK : '#DC2626'}>
            내항: 3 × 6 = 18
          </text>

          {/* Huge proportion 2 : 3 = 6 : 9 */}
          <text x="42" y="200" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={bwMode ? INK : '#2563EB'}>
            2
          </text>
          <text x="65" y="198" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK}>
            :
          </text>
          <text x="88" y="200" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={bwMode ? INK : '#DC2626'}>
            3
          </text>
          <text x="112" y="198" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill={INK}>
            =
          </text>
          <text x="136" y="200" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={bwMode ? INK : '#DC2626'}>
            6
          </text>
          <text x="159" y="198" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK}>
            :
          </text>
          <text x="182" y="200" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={bwMode ? INK : '#2563EB'}>
            9
          </text>

          {/* Outer arc (외항) */}
          <path d="M 42 208 Q 112 246 182 208" fill="none" stroke={bwMode ? INK : '#2563EB'} strokeWidth="2.4" />
          <text x="112" y="242" textAnchor="middle" className="font-game" fontSize="10.5" fill={bwMode ? INK : '#2563EB'}>
            외항: 2 × 9 = 18
          </text>

          <HeroJMan variant="super_stand" x={208} y={224} scale={0.62} flip bwMode={bwMode} />

          <text x="104" y="282" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            안끼리 곱 = 바깥끼리 곱! (□ = 짝꿍 곱 ÷ 남은 수)
          </text>
        </svg>
      );
    }

    /* ======================================================================
       4단원 비례식과 비례배분 (2/2) : 비례배분
       ====================================================================== */
    case 'vac62_ratio_2': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg />

          <text x="14" y="24" className="font-game" fontSize="12" fill={INK}>
            1) 비례배분: 전체를 <tspan fill={bwMode ? INK : '#DC2626'}>비의 합</tspan>으로 나누기!
          </text>

          <text x="120" y="50" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            사탕 20개를 <tspan fill={bwMode ? INK : '#2563EB'}>2</tspan> : <tspan fill={bwMode ? INK : '#EA580C'}>3</tspan>으로 나누면?
          </text>

          {/* 5-slot tape bar */}
          <g transform="translate(20, 62)">
            {[0, 1].map((i) => (
              <rect
                key={`b-${i}`}
                x={i * 40}
                y="0"
                width="40"
                height="28"
                fill={bwMode ? '#E2E8F0' : '#DBEAFE'}
                stroke={INK}
                strokeWidth="2"
              />
            ))}
            {[2, 3, 4].map((i) => (
              <rect
                key={`o-${i}`}
                x={i * 40}
                y="0"
                width="40"
                height="28"
                fill={bwMode ? '#FFFFFF' : '#FFEDD5'}
                stroke={INK}
                strokeWidth="2"
              />
            ))}
            <text x="40" y="18" textAnchor="middle" className="font-game" fontSize="11.5" fill={bwMode ? INK : '#1D4ED8'}>
              2칸
            </text>
            <text x="140" y="18" textAnchor="middle" className="font-game" fontSize="11.5" fill={bwMode ? INK : '#C2410C'}>
              3칸
            </text>
            <text x="100" y="45" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
              전체 20개 = <tspan fill={bwMode ? INK : '#DC2626'}>총 2 + 3 = 5칸</tspan>!
            </text>
          </g>

          <line x1="14" y1="124" x2="226" y2="124" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="4 3" />

          {/* 2) Equations */}
          <text x="14" y="146" className="font-game" fontSize="12" fill={INK}>
            2) 분모 자리에 꼭 (비의 합)!
          </text>

          <g transform="translate(24, 182)">
            <circle cx="0" cy="0" r="4.5" fill={bwMode ? INK : '#2563EB'} />
            <text x="32" y="6" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
              20 ×
            </text>
            <VacFrac x={76} y={0} num={2} den="2+3" scale={0.92} barWidth={34} numColor={bwMode ? INK : '#2563EB'} denColor={bwMode ? INK : '#DC2626'} />
            <text x="108" y="6" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
              =
            </text>
            <text x="142" y="7" textAnchor="middle" className="font-game" fontSize="18" fill={bwMode ? INK : '#2563EB'}>
              8개
            </text>
          </g>

          <g transform="translate(24, 226)">
            <circle cx="0" cy="0" r="4.5" fill={bwMode ? INK : '#EA580C'} />
            <text x="32" y="6" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
              20 ×
            </text>
            <VacFrac x={76} y={0} num={3} den="2+3" scale={0.92} barWidth={34} numColor={bwMode ? INK : '#EA580C'} denColor={bwMode ? INK : '#DC2626'} />
            <text x="108" y="6" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
              =
            </text>
            <text x="142" y="7" textAnchor="middle" className="font-game" fontSize="18" fill={bwMode ? INK : '#EA580C'}>
              12개
            </text>
          </g>

          <VacStickman x={202} y={194} scale={0.56} mood="happy" armL={[-16, 12]} armR={[15, 6]} />

          <text x="104" y="264" textAnchor="middle" className="font-game" fontSize="10" fill={bwMode ? INK : '#059669'}>
            검산: 8 + 12 = 20개 딱!
          </text>
          <text x="104" y="286" textAnchor="middle" className="font-game" fontSize="9.8" fill={bwMode ? INK : '#DC2626'}>
            ⚠ 분모에 2만 넣기 X! 꼭 (2 + 3)으로 나눠요!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       5단원 원의 둘레와 넓이 (1/2) : 원주율 · 원주 · 반원 둘레 함정
       ====================================================================== */
    case 'vac62_circle_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg />

          <text x="14" y="24" className="font-game" fontSize="12" fill={INK}>
            1) 원주율(≈3.14) &amp; 원주 구하기
          </text>

          {/* Circle diagram */}
          <g transform="translate(64, 88)">
            <circle cx="0" cy="0" r="39" fill="#FFFFFF" stroke={bwMode ? INK : '#2563EB'} strokeWidth="3.2" />
            <line x1="-39" y1="0" x2="39" y2="0" stroke={bwMode ? INK : '#DC2626'} strokeWidth="3" />
            <circle cx="0" cy="0" r="3" fill={INK} />
            <text x="0" y="-7" textAnchor="middle" className="font-game" fontSize="10.5" fill={bwMode ? INK : '#DC2626'}>
              지름
            </text>
            <text x="0" y="-44" textAnchor="middle" className="font-game" fontSize="10.5" fill={bwMode ? INK : '#2563EB'}>
              원주(둘레)
            </text>
          </g>

          {/* Formulas right of circle */}
          <g transform="translate(114, 58)">
            <text x="0" y="6" className="font-game" fontSize="10.5" fill={INK}>
              원주율 = <tspan fill={bwMode ? INK : '#2563EB'}>원주</tspan> ÷ <tspan fill={bwMode ? INK : '#DC2626'}>지름</tspan>
            </text>
            <text x="0" y="22" className="font-body font-bold" fontSize="9.4" fill="#475569">
              (≈ 3.14, 원 커져도 일정!)
            </text>

            <text x="0" y="50" className="font-game" fontSize="11.2" fill={INK}>
              원주 = <tspan fill={bwMode ? INK : '#DC2626'}>지름</tspan> × 3.14
            </text>
            <text x="0" y="67" className="font-body font-bold" fontSize="9.4" fill="#475569">
              (= 반지름 × 2 × 3.14)
            </text>
          </g>

          <line x1="14" y1="146" x2="226" y2="146" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="4 3" />

          {/* 2) 반원 둘레 함정 */}
          <text x="14" y="168" className="font-game" fontSize="12" fill={INK}>
            2) <tspan fill={bwMode ? INK : '#DC2626'}>⚠</tspan> 반원 둘레 함정 조심!
          </text>

          <g transform="translate(96, 232)">
            {/* Blue curved semicircle */}
            <path d="M -48 0 A 48 48 0 0 1 48 0" fill="#EFF6FF" stroke={bwMode ? INK : '#2563EB'} strokeWidth="3.2" />
            {/* Red flat diameter bottom */}
            <line x1="-48" y1="0" x2="48" y2="0" stroke={bwMode ? INK : '#DC2626'} strokeWidth="3.8" strokeLinecap="round" />
            <text x="0" y="-22" textAnchor="middle" className="font-game" fontSize="11" fill={bwMode ? INK : '#2563EB'}>
              곡선 (원주 ÷ 2)
            </text>
            <text x="0" y="18" textAnchor="middle" className="font-game" fontSize="11.5" fill={bwMode ? INK : '#DC2626'}>
              + 지름 꼭 더하기!
            </text>
          </g>

          <VacStickman x={198} y={200} scale={0.58} mood="panic" armL={[-18, 12]} armR={[14, 14]} sweat />

          <text x="104" y="284" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            반원 둘레 = (원주 ÷ 2) + <tspan fill={bwMode ? INK : '#DC2626'}>지름</tspan>! 빼먹으면 탈락!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       5단원 원의 둘레와 넓이 (2/2) : 원의 넓이 유도 (직사각형 변신!)
       ====================================================================== */
    case 'vac62_circle_2': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg />

          <text x="14" y="24" className="font-game" fontSize="12" fill={INK}>
            1) 원을 잘라 붙이면 직사각형!
          </text>

          {/* Pie-cut circle on left */}
          <g transform="translate(52, 82)">
            <circle cx="0" cy="0" r="34" fill="#DBEAFE" stroke={INK} strokeWidth="2.2" />
            <path d="M 0 0 L 0 -34 A 34 34 0 0 1 34 0 Z" fill={bwMode ? '#CBD5E1' : '#FCA5A5'} stroke={INK} strokeWidth="1.4" />
            <path d="M 0 0 L 0 34 A 34 34 0 0 1 -34 0 Z" fill={bwMode ? '#CBD5E1' : '#FCA5A5'} stroke={INK} strokeWidth="1.4" />
            <line x1="-34" y1="0" x2="34" y2="0" stroke={INK} strokeWidth="1.4" />
            <line x1="0" y1="-34" x2="0" y2="34" stroke={INK} strokeWidth="1.4" />
            <line x1="-24" y1="-24" x2="24" y2="24" stroke={INK} strokeWidth="1.2" />
            <line x1="-24" y1="24" x2="24" y2="-24" stroke={INK} strokeWidth="1.2" />
          </g>

          {/* Arrow */}
          <path d="M 94 82 L 112 82" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <polygon points="110,78 117,82 110,86" fill={INK} />

          {/* Rearranged rectangle on right */}
          <g transform="translate(124, 62)">
            <rect x="0" y="0" width="90" height="36" rx="3" fill={bwMode ? '#F1F5F9' : '#EFF6FF'} stroke={INK} strokeWidth="2.2" />
            {[15, 30, 45, 60, 75].map((vx, i) => (
              <line
                key={vx}
                x1={vx}
                y1="0"
                x2={i % 2 === 0 ? vx - 5 : vx + 5}
                y2="36"
                stroke={bwMode ? '#94A3B8' : i % 2 === 0 ? '#2563EB' : '#DC2626'}
                strokeWidth="1.3"
              />
            ))}
            {/* 가로 = 반지름 × 3.14 */}
            <text x="45" y="-6" textAnchor="middle" className="font-game" fontSize="9.5" fill={bwMode ? INK : '#2563EB'}>
              가로 = 원주의 1/2
            </text>
            <text x="45" y="50" textAnchor="middle" className="font-body font-bold" fontSize="9" fill={bwMode ? INK : '#2563EB'}>
              (= 반지름 × 원주율)
            </text>
            {/* 세로 = 반지름 */}
            <text x="95" y="21" className="font-game" fontSize="9" fill={bwMode ? INK : '#DC2626'}>
              반지름
            </text>
          </g>

          <line x1="14" y1="136" x2="226" y2="136" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="4 3" />

          {/* 2) 원의 넓이 공식 */}
          <text x="14" y="160" className="font-game" fontSize="12" fill={INK}>
            2) 원의 넓이 공식!
          </text>

          <rect x="14" y="172" width="168" height="34" rx="6" fill={bwMode ? '#F8FAFC' : '#EFF6FF'} stroke={bwMode ? INK : '#2563EB'} strokeWidth="2" />
          <text x="98" y="194" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            <tspan fill={bwMode ? INK : '#DC2626'}>반지름 × 반지름</tspan> × 3.14
          </text>

          <text x="98" y="232" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            예) 반지름 5 cm
          </text>
          <text x="98" y="252" textAnchor="middle" className="font-mono-num font-bold" fontSize="13" fill={bwMode ? INK : '#2563EB'}>
            5 × 5 × 3.14 = 78.5 cm²
          </text>

          <HeroJMan variant="super_stand" x={206} y={214} scale={0.64} flip bwMode={bwMode} />

          <text x="104" y="284" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            지름이 나오면 반(÷2)으로 <tspan fill={bwMode ? INK : '#DC2626'}>반지름</tspan>부터 구해요!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       6단원 원기둥·원뿔·구 (1/2) : 원기둥 성질 & 전개도 핵심 공식
       ====================================================================== */
    case 'vac62_solid_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg />

          <text x="14" y="22" className="font-game" fontSize="12" fill={INK}>
            1) 원기둥의 뜻과 구성
          </text>

          {/* 3D Cylinder */}
          <g transform="translate(56, 44)">
            <path d="M -26 0 L -26 56 A 26 9 0 0 0 26 56 L 26 0" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
            <ellipse cx="0" cy="56" rx="26" ry="9" fill={bwMode ? '#E2E8F0' : '#DBEAFE'} stroke={INK} strokeWidth="2" />
            <ellipse cx="0" cy="0" rx="26" ry="9" fill={bwMode ? '#E2E8F0' : '#DBEAFE'} stroke={INK} strokeWidth="2.2" />
            {/* Height line */}
            <line x1="0" y1="0" x2="0" y2="56" stroke={bwMode ? INK : '#DC2626'} strokeWidth="2" strokeDasharray="3 2" />
            <text x="10" y="34" className="font-game" fontSize="9.5" fill={bwMode ? INK : '#DC2626'}>
              높이
            </text>
          </g>

          <g transform="translate(102, 52)">
            <text x="0" y="0" className="font-game" fontSize="10.2" fill={bwMode ? INK : '#2563EB'}>
              • 두 밑면: 평행·합동인 원
            </text>
            <text x="0" y="19" className="font-game" fontSize="10.2" fill={INK}>
              • 옆면: 굽은 면 (1개)
            </text>
            <text x="0" y="38" className="font-game" fontSize="10.2" fill={bwMode ? INK : '#DC2626'}>
              • 높이: 두 밑면 수직 거리
            </text>
          </g>

          <line x1="14" y1="122" x2="226" y2="122" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="4 3" />

          {/* 2) 원기둥 전개도 */}
          <text x="14" y="142" className="font-game" fontSize="12" fill={INK}>
            2) 원기둥 전개도 핵심 공식!
          </text>

          {/* Net */}
          <g transform="translate(36, 152)">
            {/* Top circle */}
            <circle cx="62" cy="15" r="14" fill={bwMode ? '#F1F5F9' : '#DBEAFE'} stroke={INK} strokeWidth="2" />
            {/* Side rectangle */}
            <rect x="0" y="29" width="124" height="52" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
            {/* Bottom circle */}
            <circle cx="62" cy="95" r="14" fill={bwMode ? '#F1F5F9' : '#DBEAFE'} stroke={INK} strokeWidth="2" />

            {/* Width = 원주 */}
            <line x1="6" y1="53" x2="118" y2="53" stroke={bwMode ? INK : '#DC2626'} strokeWidth="2" />
            <polygon points="8,49 2,53 8,57" fill={bwMode ? INK : '#DC2626'} />
            <polygon points="116,49 122,53 116,57" fill={bwMode ? INK : '#DC2626'} />
            <text x="62" y="47" textAnchor="middle" className="font-game" fontSize="9.8" fill={bwMode ? INK : '#DC2626'}>
              가로 = 밑면의 원주
            </text>
            <text x="62" y="70" textAnchor="middle" className="font-body font-bold" fontSize="9.2" fill="#475569">
              (지름 × 3.14)
            </text>

            {/* Height = 세로 */}
            <text x="-8" y="58" textAnchor="end" className="font-game" fontSize="9.5" fill={bwMode ? INK : '#2563EB'}>
              높이
            </text>
          </g>

          <VacStickman x={202} y={196} scale={0.56} mood="sunglasses" armL={[-14, 10]} armR={[14, 6]} />

          <text x="104" y="284" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            두 밑면이 옆면 <tspan fill={bwMode ? INK : '#DC2626'}>같은 쪽</tspan>에 붙으면 겹쳐요!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       6단원 원기둥·원뿔·구 (2/2) : 원뿔 · 구 비교 & 회전체 3대장
       ====================================================================== */
    case 'vac62_solid_2':
    default: {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg />

          <text x="14" y="22" className="font-game" fontSize="12" fill={INK}>
            1) 원뿔 vs 구 한눈에 비교!
          </text>

          {/* Left: Cone */}
          <g transform="translate(64, 44)">
            <ellipse cx="0" cy="68" rx="34" ry="10" fill={bwMode ? '#F1F5F9' : '#FEF3C7'} stroke={INK} strokeWidth="2" />
            <line x1="-34" y1="68" x2="0" y2="0" stroke={INK} strokeWidth="2.2" />
            <line x1="34" y1="68" x2="0" y2="0" stroke={bwMode ? INK : '#059669'} strokeWidth="2.8" />
            {/* Height */}
            <line x1="0" y1="0" x2="0" y2="68" stroke={bwMode ? INK : '#2563EB'} strokeWidth="2" strokeDasharray="3 2" />
            <polyline points="0,61 7,61 7,68" fill="none" stroke={bwMode ? INK : '#2563EB'} strokeWidth="1.5" />
            {/* Apex */}
            <circle cx="0" cy="0" r="3.4" fill={bwMode ? INK : '#DC2626'} />

            <text x="-4" y="42" textAnchor="end" className="font-game" fontSize="9.2" fill={bwMode ? INK : '#2563EB'}>
              높이
            </text>
            <text x="26" y="34" className="font-game" fontSize="9.5" fill={bwMode ? INK : '#059669'}>
              모선
            </text>
            <text x="0" y="96" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
              <tspan fill={bwMode ? INK : '#059669'}>모선</tspan> &gt; <tspan fill={bwMode ? INK : '#2563EB'}>높이</tspan>
            </text>
          </g>

          {/* Right: Sphere */}
          <g transform="translate(174, 78)">
            <circle cx="0" cy="0" r="34" fill={bwMode ? '#F8FAFC' : '#EFF6FF'} stroke={INK} strokeWidth="2.2" />
            <ellipse cx="0" cy="0" rx="34" ry="10" fill="none" stroke={INK} strokeWidth="1.4" strokeDasharray="3 2" />
            <line x1="0" y1="0" x2="34" y2="0" stroke={bwMode ? INK : '#059669'} strokeWidth="2.4" />
            <circle cx="0" cy="0" r="3.4" fill={bwMode ? INK : '#DC2626'} />
            <text x="17" y="-5" textAnchor="middle" className="font-game" fontSize="9" fill={bwMode ? INK : '#059669'}>
              반지름
            </text>
            <text x="0" y="62" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
              어디든 잘라도 원!
            </text>
          </g>

          <line x1="14" y1="158" x2="226" y2="158" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="4 3" />

          {/* 2) 회전체 3대장 */}
          <text x="14" y="178" className="font-game" fontSize="12" fill={INK}>
            2) 평면도형 1바퀴 회전체!
          </text>

          {/* 1. 직사각형 -> 원기둥 */}
          <g transform="translate(40, 198)">
            <line x1="0" y1="-4" x2="0" y2="44" stroke={bwMode ? INK : '#DC2626'} strokeWidth="1.6" strokeDasharray="2.5 2" />
            <rect x="0" y="4" width="16" height="32" fill={bwMode ? '#E2E8F0' : '#DBEAFE'} stroke={INK} strokeWidth="1.7" />
            <path d="M -8 2 Q 0 -4 8 2" fill="none" stroke={bwMode ? INK : '#DC2626'} strokeWidth="1.6" />
            <text x="0" y="56" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
              원기둥
            </text>
          </g>

          {/* 2. 직각삼각형 -> 원뿔 */}
          <g transform="translate(116, 198)">
            <line x1="0" y1="-4" x2="0" y2="44" stroke={bwMode ? INK : '#DC2626'} strokeWidth="1.6" strokeDasharray="2.5 2" />
            <polygon points="0,4 0,36 18,36" fill={bwMode ? '#E2E8F0' : '#FEF3C7'} stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
            <path d="M -8 2 Q 0 -4 8 2" fill="none" stroke={bwMode ? INK : '#DC2626'} strokeWidth="1.6" />
            <text x="0" y="56" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
              원뿔
            </text>
          </g>

          {/* 3. 반원 -> 구 */}
          <g transform="translate(188, 198)">
            <line x1="0" y1="-4" x2="0" y2="44" stroke={bwMode ? INK : '#DC2626'} strokeWidth="1.6" strokeDasharray="2.5 2" />
            <path d="M 0 4 A 16 16 0 0 1 0 36 Z" fill={bwMode ? '#E2E8F0' : '#DCFCE7'} stroke={INK} strokeWidth="1.7" />
            <path d="M -8 2 Q 0 -4 8 2" fill="none" stroke={bwMode ? INK : '#DC2626'} strokeWidth="1.6" />
            <text x="0" y="56" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
              구
            </text>
          </g>

          <text x="104" y="284" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            원뿔의 모선은 무수히 많고 길이가 모두 같아요!
          </text>
        </svg>
      );
    }
  }
};
