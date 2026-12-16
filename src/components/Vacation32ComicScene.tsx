import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan } from './HeroJManVariants';

interface Vacation32ComicSceneProps {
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
      {isShock && (
        <>
          <line x1="-6" y1="20" x2="6" y2="20" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          <line x1="-5" y1="26" x2="5" y2="26" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          <line x1="-4" y1="32" x2="4" y2="32" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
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
      {mood === 'crying' && (
        <g>
          <path d="M -7.5 -3 L -3.5 -0.5 L -7.5 2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 7.5 -3 L 3.5 -0.5 L 7.5 2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -7 2.5 L -10 10" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M 7 2.5 L 10 10" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" />
          <ellipse cx="0" cy="6.5" rx="3" ry="2.2" fill="#EF4444" />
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
      {mood === 'strain' && (
        <g>
          <path d="M -8 -3 L -3 -1 L -8 1" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 8 -3 L 3 -1 L 8 1" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -5 6 L -2 5 L 1 7 L 4 5 L 6 6" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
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
}> = ({ x, y, num, den, whole, scale = 1, barWidth = 22 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {whole !== undefined && whole !== 0 && whole !== '' && (
      <text
        x={-barWidth / 2 - 9}
        y="7"
        textAnchor="middle"
        className="font-game"
        fontSize="22"
        fill="#047857"
      >
        {whole}
      </text>
    )}
    <text x="0" y="-5" textAnchor="middle" className="font-game" fontSize="16" fill="#EA580C">
      {num}
    </text>
    <line
      x1={-barWidth / 2}
      y1="0"
      x2={barWidth / 2}
      y2="0"
      stroke={INK}
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <text x="0" y="16" textAnchor="middle" className="font-game" fontSize="16" fill="#1D4ED8">
      {den}
    </text>
  </g>
);

const WhiteFracJolla: React.FC<{
  x: number;
  y: number;
  headR: number;
  bodyW: number;
  bodyH: number;
  topNum: number | string;
  botNum: number | string;
  sunglasses?: boolean;
  crying?: boolean;
  tiltDeg?: number;
}> = ({
  x,
  y,
  headR,
  bodyW,
  bodyH,
  topNum,
  botNum,
  sunglasses = false,
  crying = false,
  tiltDeg = 0,
}) => {
  const footY = headR + bodyH + 10;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${tiltDeg})`}>
      <line x1={-bodyW * 0.28} y1={headR + bodyH} x2={-bodyW * 0.28} y2={footY} stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <line x1={bodyW * 0.28} y1={headR + bodyH} x2={bodyW * 0.28} y2={footY} stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <ellipse cx={-bodyW * 0.28 - 2} cy={footY + 1.5} rx="4.6" ry="2.6" fill="#7C3AED" stroke={INK} strokeWidth="1.2" />
      <ellipse cx={bodyW * 0.28 + 2} cy={footY + 1.5} rx="4.6" ry="2.6" fill="#7C3AED" stroke={INK} strokeWidth="1.2" />

      <rect
        x={-bodyW / 2}
        y={headR}
        width={bodyW}
        height={bodyH}
        rx="4"
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth="2.6"
      />
      <text x="0" y={headR + bodyH * 0.68} textAnchor="middle" className="font-game" fontSize="17" fill="#1D4ED8">
        {botNum}
      </text>

      <path d={`M ${-bodyW / 2} ${headR + 8} Q ${-bodyW / 2 - 12} ${headR + 12} ${-bodyW / 2 - 15} ${headR + 3}`} fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <path d={`M ${bodyW / 2} ${headR + 8} Q ${bodyW / 2 + 12} ${headR + 12} ${bodyW / 2 + 15} ${headR + 3}`} fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />

      <circle cx="0" cy="0" r={headR} fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
      <LoopHair x={0} y={-headR} />
      <text x="0" y={headR * 0.25} textAnchor="middle" className="font-game" fontSize={headR >= 24 ? '24' : '16'} fill="#EA580C">
        {topNum}
      </text>

      {sunglasses && (
        <g transform={`translate(0, ${-headR * 0.34})`}>
          <rect x="-11" y="-3.5" width="9.5" height="5.5" rx="1.4" fill={INK} />
          <rect x="1.5" y="-3.5" width="9.5" height="5.5" rx="1.4" fill={INK} />
          <line x1="-1.5" y1="-0.8" x2="1.5" y2="-0.8" stroke={INK} strokeWidth="1.8" />
        </g>
      )}
      {crying && (
        <g>
          <path d="M -12 -10 L -7 -7 L -12 -4" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 12 -10 L 7 -7 L 12 -4" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -12 -3 L -16 6" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 12 -3 L 16 6" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

const StudioStageBg: React.FC<{
  skyBg?: string;
  rayFill?: string;
  hillBack?: string;
  hillFront?: string;
  lightMode: boolean;
}> = ({ lightMode }) => {
  void lightMode;
  return <rect x="0" y="0" width="240" height="316" fill="#FFFFFF" />;
};

export const Vacation32ComicScene: React.FC<Vacation32ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const lightMode = inkMode !== 'full';
  const bwMode = inkMode === 'bw_worksheet';
  const colX = [56, 94, 132, 170] as const;

  switch (sceneType) {
    /* ======================================================================
       1단원 곱셈 (1/2) : 세 자리 × 한 자리 최고 단계 (368 × 4 = 1472)
       ====================================================================== */
    case 'vac32_mul_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* Place-value rails */}
          {(['천', '백', '십', '일'] as const).map((label, idx) => (
            <g key={label}>
              <line
                x1={colX[idx]}
                y1="28"
                x2={colX[idx]}
                y2="236"
                stroke={lightMode ? '#CBD5E1' : 'rgba(37,99,235,0.16)'}
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              <text x={colX[idx]} y="21" textAnchor="middle" className="font-game" fontSize="10" fill={bwMode ? INK : '#1D4ED8'}>
                {label}
              </text>
            </g>
          ))}

          {/* Domino Carry Circles */}
          <g transform={`translate(${colX[1]}, 50)`}>
            <circle cx="0" cy="0" r="10.5" fill={bwMode ? '#FFFFFF' : '#DBEAFE'} stroke={bwMode ? INK : '#2563EB'} strokeWidth="2" />
            <text x="0" y="4" textAnchor="middle" className="font-mono-num font-bold" fontSize="12.5" fill={bwMode ? INK : '#1E40AF'}>
              2
            </text>
          </g>
          <g transform={`translate(${colX[2]}, 50)`}>
            <circle cx="0" cy="0" r="10.5" fill={bwMode ? '#FFFFFF' : '#DBEAFE'} stroke={bwMode ? INK : '#2563EB'} strokeWidth="2" />
            <text x="0" y="4" textAnchor="middle" className="font-mono-num font-bold" fontSize="12.5" fill={bwMode ? INK : '#1E40AF'}>
              3
            </text>
          </g>

          {/* Top 368 */}
          {['3', '6', '8'].map((d, idx) => (
            <text
              key={d}
              x={colX[idx + 1]}
              y="92"
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize="32"
              fill={INK}
              stroke="#FFFFFF"
              strokeWidth="4.5"
              paintOrder="stroke"
            >
              {d}
            </text>
          ))}

          {/* × 4 */}
          <text x="26" y="136" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill={INK}>
            ×
          </text>
          <text
            x={colX[3]}
            y="138"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="32"
            fill={bwMode ? INK : '#2563EB'}
            stroke="#FFFFFF"
            strokeWidth="4.5"
            paintOrder="stroke"
          >
            4
          </text>

          {/* Bar */}
          <line x1="18" y1="152" x2="194" y2="152" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
          <line x1="18" y1="152" x2="194" y2="152" stroke={INK} strokeWidth="3" strokeLinecap="round" />

          {/* Answer 1472 */}
          {['1', '4', '7', '2'].map((d, idx) => (
            <text
              key={idx}
              x={colX[idx]}
              y="196"
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize="33"
              fill={bwMode ? INK : '#1D4ED8'}
              stroke="#FFFFFF"
              strokeWidth="5"
              paintOrder="stroke"
            >
              {d}
            </text>
          ))}

          {/* Curved carry arrows showing domino steps */}
          <path d="M 182 140 Q 198 92 146 53" fill="none" stroke={bwMode ? INK : '#EA580C'} strokeWidth="2.1" strokeDasharray="3.5 2.5" />
          <path d="M 151 49 L 144 53 L 150 58" fill="none" stroke={bwMode ? INK : '#EA580C'} strokeWidth="2.1" strokeLinecap="round" />
          <text x="206" y="88" textAnchor="middle" className="font-game" fontSize="10" fill={bwMode ? INK : '#EA580C'}>
            4×8=32
          </text>

          <HeroJMan variant="super_stand" x={208} y={208} scale={0.72} flip bwMode={bwMode} />

          {/* Minimal 2 essential tips cleanly floating at bottom */}
          <text x="110" y="256" textAnchor="middle" className="font-game" fontSize="10.8" fill={INK}>
            일의 자리부터 차근차근! 올림수는 위에 살짝 쓰기
          </text>
          <text x="110" y="284" textAnchor="middle" className="font-game" fontSize="10" fill={bwMode ? INK : '#DC2626'}>
            ⚠ 올린 수 먼저 더하기 금지! (곱한 뒤 + 올림수!)
          </text>
        </svg>
      );
    }

    /* ======================================================================
       1단원 곱셈 (2/2) : 두 자리 × 두 자리 끝판왕 (48 × 96 = 4608)
       ====================================================================== */
    case 'vac32_mul_2': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* Place-value rails */}
          {(['천', '백', '십', '일'] as const).map((label, idx) => (
            <g key={label}>
              <line
                x1={colX[idx]}
                y1="24"
                x2={colX[idx]}
                y2="242"
                stroke={lightMode ? '#CBD5E1' : 'rgba(234,88,12,0.16)'}
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              <text x={colX[idx]} y="18" textAnchor="middle" className="font-game" fontSize="9.8" fill={bwMode ? INK : '#C2410C'}>
                {label}
              </text>
            </g>
          ))}

          {/* Tiny carries: floor 1 (blue 4 at 십) and floor 2 (red 7 at 백) */}
          <g transform={`translate(${colX[1]}, 39)`}>
            <circle cx="0" cy="0" r="8" fill="#FEE2E2" stroke={bwMode ? INK : '#DC2626'} strokeWidth="1.7" />
            <text x="0" y="3.2" textAnchor="middle" className="font-mono-num font-bold" fontSize="10" fill={bwMode ? INK : '#DC2626'}>
              7
            </text>
          </g>
          <g transform={`translate(${colX[2]}, 39)`}>
            <circle cx="0" cy="0" r="8" fill="#DBEAFE" stroke={bwMode ? INK : '#2563EB'} strokeWidth="1.7" />
            <text x="0" y="3.2" textAnchor="middle" className="font-mono-num font-bold" fontSize="10" fill={bwMode ? INK : '#1E40AF'}>
              4
            </text>
          </g>

          {/* Top 48 × 96 */}
          <text x={colX[2]} y="73" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={INK} stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">
            4
          </text>
          <text x={colX[3]} y="73" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={INK} stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">
            8
          </text>

          <text x="34" y="106" textAnchor="middle" className="font-mono-num font-bold" fontSize="20" fill={INK}>
            ×
          </text>
          <text x={colX[2]} y="107" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={bwMode ? INK : '#DC2626'} stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">
            9
          </text>
          <text x={colX[3]} y="107" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={bwMode ? INK : '#2563EB'} stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">
            6
          </text>

          <line x1="20" y1="118" x2="192" y2="118" stroke="#FFFFFF" strokeWidth="5.2" strokeLinecap="round" />
          <line x1="20" y1="118" x2="192" y2="118" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />

          {/* Floor 1: 288 (blue) */}
          {['2', '8', '8'].map((d, idx) => (
            <text
              key={`f1-${idx}`}
              x={colX[idx + 1]}
              y="148"
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize="26"
              fill={bwMode ? INK : '#2563EB'}
              stroke="#FFFFFF"
              strokeWidth="4"
              paintOrder="stroke"
            >
              {d}
            </text>
          ))}
          <text x="210" y="145" textAnchor="middle" className="font-game" fontSize="9.5" fill={bwMode ? INK : '#2563EB'}>
            48×6
          </text>

          {/* Floor 2: 4320 (red, shifted left with sacred red dashed 0 at 일의 자리!) */}
          {['4', '3', '2'].map((d, idx) => (
            <text
              key={`f2-${idx}`}
              x={colX[idx]}
              y="181"
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize="26"
              fill={bwMode ? INK : '#DC2626'}
              stroke="#FFFFFF"
              strokeWidth="4"
              paintOrder="stroke"
            >
              {d}
            </text>
          ))}
          <rect
            x={colX[3] - 13}
            y="159"
            width="26"
            height="27"
            rx="4"
            fill={lightMode ? '#FFFFFF' : '#FEE2E2'}
            stroke="#DC2626"
            strokeWidth="2"
            strokeDasharray="3 2"
          />
          <text x={colX[3]} y="181" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill="#DC2626">
            0
          </text>
          <text x="212" y="178" textAnchor="middle" className="font-game" fontSize="9.5" fill={bwMode ? INK : '#DC2626'}>
            48×90
          </text>

          {/* Sum Bar */}
          <text x="28" y="181" textAnchor="middle" className="font-mono-num font-bold" fontSize="18" fill={INK}>
            +
          </text>
          <line x1="20" y1="193" x2="192" y2="193" stroke="#FFFFFF" strokeWidth="5.2" strokeLinecap="round" />
          <line x1="20" y1="193" x2="192" y2="193" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />

          {/* Answer 4608 */}
          {['4', '6', '0', '8'].map((d, idx) => (
            <text
              key={`ans-${idx}`}
              x={colX[idx]}
              y="227"
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize="29"
              fill={bwMode ? INK : '#C2410C'}
              stroke="#FFFFFF"
              strokeWidth="4.5"
              paintOrder="stroke"
            >
              {d}
            </text>
          ))}

          {/* J-man holding up the 0 */}
          <VacStickman x={208} y={222} scale={0.62} mood="panic" armL={[-20, 12]} armR={[14, 10]} sweat />

          <text x="110" y="259" textAnchor="middle" className="font-game" fontSize="10.8" fill={INK}>
            2층은 십의 자리! 무조건 한 칸 왼쪽으로!
          </text>
          <text x="110" y="286" textAnchor="middle" className="font-game" fontSize="10" fill={bwMode ? INK : '#DC2626'}>
            50×4=200처럼 끝자리 0도 버리지 말기!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       2단원 나눗셈 (1/2) : 세로셈 핵심 흐름 + 나머지<나누는수 + 검산
       ====================================================================== */
    case 'vac32_div_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* Place-value rails */}
          {(['십', '일'] as const).map((label, idx) => {
            const x = idx === 0 ? 100 : 138;
            return (
              <g key={label}>
                <line x1={x} y1="22" x2={x} y2="215" stroke={lightMode ? '#CBD5E1' : 'rgba(255,255,255,0.75)'} strokeWidth="1.2" strokeDasharray="3 3" />
                <text x={x} y="16" textAnchor="middle" className="font-game" fontSize="9.5" fill={bwMode ? INK : '#047857'}>
                  {label}
                </text>
              </g>
            );
          })}

          {/* Vertical division 85 ÷ 3 = 28 … 1 */}
          <text x="100" y="42" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK} stroke="#FFFFFF" strokeWidth="3.5" paintOrder="stroke">
            2
          </text>
          <text x="138" y="42" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={bwMode ? INK : '#059669'} stroke="#FFFFFF" strokeWidth="3.5" paintOrder="stroke">
            8
          </text>
          <text x="166" y="40" textAnchor="start" className="font-game" fontSize="10" fill={bwMode ? INK : '#047857'}>
            ← 몫
          </text>

          {/* Bracket */}
          <path d="M 74 75 Q 84 61 78 49 L 158 49" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
          <path d="M 74 75 Q 84 61 78 49 L 158 49" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />

          {/* Divisor 3 & Dividend 85 */}
          <text x="58" y="72" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill={bwMode ? INK : '#059669'} stroke="#FFFFFF" strokeWidth="3.5" paintOrder="stroke">
            3
          </text>
          <text x="100" y="72" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill={INK} stroke="#FFFFFF" strokeWidth="3.5" paintOrder="stroke">
            8
          </text>
          <text x="138" y="72" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill={INK} stroke="#FFFFFF" strokeWidth="3.5" paintOrder="stroke">
            5
          </text>

          {/* Round 1: -6 */}
          <circle cx="72" cy="96" r="7.5" fill={bwMode ? '#FFFFFF' : 'rgba(250,204,21,0.45)'} stroke="#FACC15" strokeWidth="1.4" />
          <text x="72" y="100" textAnchor="middle" className="font-mono-num font-bold" fontSize="12" fill={INK}>
            -
          </text>
          <text x="100" y="102" textAnchor="middle" className="font-mono-num font-bold" fontSize="23" fill={INK} stroke="#FFFFFF" strokeWidth="3.2" paintOrder="stroke">
            6
          </text>
          <line x1="78" y1="110" x2="158" y2="110" stroke="#FFFFFF" strokeWidth="4.4" strokeLinecap="round" />
          <line x1="78" y1="110" x2="158" y2="110" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />

          {/* Bring down arrow from 5 -> 25 */}
          <path d="M 148 77 Q 159 95 149 114" fill="none" stroke={bwMode ? INK : '#EA580C'} strokeWidth="2" strokeLinecap="round" />
          <path d="M 146 109 L 149 115 L 154 111" fill="none" stroke={bwMode ? INK : '#EA580C'} strokeWidth="2" strokeLinecap="round" />
          <text x="179" y="100" textAnchor="middle" className="font-game" fontSize="9.5" fill={bwMode ? INK : '#EA580C'}>
            쏙 내려옴!
          </text>

          {/* 25 */}
          <text x="100" y="135" textAnchor="middle" className="font-mono-num font-bold" fontSize="23" fill={INK} stroke="#FFFFFF" strokeWidth="3.2" paintOrder="stroke">
            2
          </text>
          <text x="138" y="135" textAnchor="middle" className="font-mono-num font-bold" fontSize="23" fill={bwMode ? INK : '#EA580C'} stroke="#FFFFFF" strokeWidth="3.2" paintOrder="stroke">
            5
          </text>

          {/* Round 2: -24 */}
          <circle cx="72" cy="159" r="7.5" fill={bwMode ? '#FFFFFF' : 'rgba(250,204,21,0.45)'} stroke="#FACC15" strokeWidth="1.4" />
          <text x="72" y="163" textAnchor="middle" className="font-mono-num font-bold" fontSize="12" fill={INK}>
            -
          </text>
          <text x="100" y="165" textAnchor="middle" className="font-mono-num font-bold" fontSize="23" fill={INK} stroke="#FFFFFF" strokeWidth="3.2" paintOrder="stroke">
            2
          </text>
          <text x="138" y="165" textAnchor="middle" className="font-mono-num font-bold" fontSize="23" fill={INK} stroke="#FFFFFF" strokeWidth="3.2" paintOrder="stroke">
            4
          </text>
          <line x1="78" y1="173" x2="158" y2="173" stroke="#FFFFFF" strokeWidth="4.4" strokeLinecap="round" />
          <line x1="78" y1="173" x2="158" y2="173" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />

          {/* Remainder 1 */}
          <circle cx="138" cy="193" r="13" fill={lightMode ? '#FFFFFF' : '#FEF08A'} stroke={bwMode ? INK : '#DC2626'} strokeWidth="2" />
          <text x="138" y="200" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill={bwMode ? INK : '#DC2626'}>
            1
          </text>
          <text x="108" y="196" textAnchor="end" className="font-game" fontSize="10.2" fill={bwMode ? INK : '#DC2626'}>
            나머지 1 &lt; 3
          </text>

          {/* Hero J-man */}
          <HeroJMan variant="super_stand" x={205} y={162} scale={0.72} flip bwMode={bwMode} />

          {/* Clean floating summary & check */}
          <text x="110" y="244" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            검산: 3 × 28 + 1 = 85!
          </text>
          <text x="110" y="276" textAnchor="middle" className="font-game" fontSize="9.4" fill={INK}>
            큰 자리부터 → 내려쓰기 → <tspan fill={bwMode ? INK : '#DC2626'}>나머지 &lt; 나누는 수</tspan>
          </text>
        </svg>
      );
    }

    /* ======================================================================
       2단원 나눗셈 (2/2) : 세 자리 ÷ 한 자리 (왼쪽: 몫이 3자리 / 오른쪽: 몫이 2자리)
       ====================================================================== */
    case 'vac32_div_2': {
      const divCols = [44, 67, 90] as const; // 백, 십, 일 relative to half-panel
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* Center dashed separator */}
          <line x1="120" y1="14" x2="120" y2="270" stroke={lightMode ? '#CBD5E1' : '#FDBA74'} strokeWidth="1.5" strokeDasharray="4 3" />

          {/* LEFT: 몫이 3자리 (746 ÷ 3 = 248 … 2) */}
          <g transform="translate(8, 0)">
            <text x="56" y="24" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
              몫이 3자리
            </text>
            <text x="56" y="39" textAnchor="middle" className="font-game" fontSize="9.5" fill={bwMode ? INK : '#059669'}>
              백 7 ≥ 3 (백부터!)
            </text>

            {/* Place labels & faint guide lines */}
            {(['백', '십', '일'] as const).map((label, idx) => (
              <g key={`l-${label}`}>
                <line
                  x1={divCols[idx]}
                  y1="56"
                  x2={divCols[idx]}
                  y2="258"
                  stroke={lightMode ? '#E2E8F0' : 'rgba(5,150,105,0.14)'}
                  strokeWidth="1"
                  strokeDasharray="2.5 2.5"
                />
                <text x={divCols[idx]} y="53" textAnchor="middle" className="font-game" fontSize="8.8" fill={bwMode ? INK : '#047857'}>
                  {label}
                </text>
              </g>
            ))}

            {/* Quotient 248 */}
            <circle cx={divCols[0]} cy="68" r="9.5" fill={lightMode ? '#F1F5F9' : '#D1FAE5'} stroke={bwMode ? INK : '#059669'} strokeWidth="1.5" />
            <text x={divCols[0]} y="74" textAnchor="middle" className="font-mono-num font-bold" fontSize="18.5" fill={bwMode ? INK : '#059669'}>
              2
            </text>
            <text x={divCols[1]} y="74" textAnchor="middle" className="font-mono-num font-bold" fontSize="18.5" fill={INK}>
              4
            </text>
            <text x={divCols[2]} y="74" textAnchor="middle" className="font-mono-num font-bold" fontSize="18.5" fill={INK}>
              8
            </text>

            {/* Bracket */}
            <path d="M 25 103 Q 32 91 28 80 L 101 80" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

            {/* 3 ) 746 */}
            <text x="15" y="101" textAnchor="middle" className="font-mono-num font-bold" fontSize="19" fill={bwMode ? INK : '#059669'}>
              3
            </text>
            <text x={divCols[0]} y="101" textAnchor="middle" className="font-mono-num font-bold" fontSize="19" fill={INK}>
              7
            </text>
            <text x={divCols[1]} y="101" textAnchor="middle" className="font-mono-num font-bold" fontSize="19" fill={INK}>
              4
            </text>
            <text x={divCols[2]} y="101" textAnchor="middle" className="font-mono-num font-bold" fontSize="19" fill={INK}>
              6
            </text>

            {/* -6 */}
            <text x={divCols[0]} y="123" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill="#475569">
              6
            </text>
            <line x1="28" y1="129" x2="101" y2="129" stroke={INK} strokeWidth="1.8" />

            {/* 14 */}
            <text x={divCols[0]} y="148" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill={INK}>
              1
            </text>
            <text x={divCols[1]} y="148" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill={INK}>
              4
            </text>

            {/* -12 */}
            <text x={divCols[0]} y="169" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill="#475569">
              1
            </text>
            <text x={divCols[1]} y="169" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill="#475569">
              2
            </text>
            <line x1="28" y1="175" x2="101" y2="175" stroke={INK} strokeWidth="1.8" />

            {/* 26 */}
            <text x={divCols[1]} y="194" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill={INK}>
              2
            </text>
            <text x={divCols[2]} y="194" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill={INK}>
              6
            </text>

            {/* -24 */}
            <text x={divCols[1]} y="215" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill="#475569">
              2
            </text>
            <text x={divCols[2]} y="215" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill="#475569">
              4
            </text>
            <line x1="28" y1="221" x2="101" y2="221" stroke={INK} strokeWidth="1.8" />

            {/* Remainder 2 */}
            <text x={divCols[2]} y="241" textAnchor="middle" className="font-mono-num font-bold" fontSize="17.5" fill={bwMode ? INK : '#059669'}>
              2
            </text>
            <text x="56" y="264" textAnchor="middle" className="font-game" fontSize="10.2" fill={bwMode ? INK : '#047857'}>
              몫 248 … 2
            </text>
          </g>

          {/* RIGHT: 몫이 2자리 (254 ÷ 3 = 84 … 2) */}
          <g transform="translate(124, 0)">
            <text x="56" y="24" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
              몫이 2자리
            </text>
            <text x="56" y="39" textAnchor="middle" className="font-game" fontSize="9.5" fill={bwMode ? INK : '#DC2626'}>
              백 2 &lt; 3 (한 칸 옆!)
            </text>

            {/* Place labels & faint guide lines */}
            {(['백', '십', '일'] as const).map((label, idx) => (
              <g key={`r-${label}`}>
                <line
                  x1={divCols[idx]}
                  y1="56"
                  x2={divCols[idx]}
                  y2="258"
                  stroke={lightMode ? '#E2E8F0' : 'rgba(220,38,38,0.14)'}
                  strokeWidth="1"
                  strokeDasharray="2.5 2.5"
                />
                <text x={divCols[idx]} y="53" textAnchor="middle" className="font-game" fontSize="8.8" fill={bwMode ? INK : '#DC2626'}>
                  {label}
                </text>
              </g>
            ))}

            {/* Empty 백 quotient slot + 84 at 십, 일 */}
            <rect
              x={divCols[0] - 8}
              y="59"
              width="16"
              height="17"
              rx="3"
              fill="none"
              stroke={bwMode ? INK : '#DC2626'}
              strokeWidth="1.4"
              strokeDasharray="2.5 2"
            />
            <circle cx={divCols[1]} cy="68" r="9.5" fill={lightMode ? '#F1F5F9' : '#FEE2E2'} stroke={bwMode ? INK : '#DC2626'} strokeWidth="1.5" />
            <text x={divCols[1]} y="74" textAnchor="middle" className="font-mono-num font-bold" fontSize="18.5" fill={bwMode ? INK : '#DC2626'}>
              8
            </text>
            <text x={divCols[2]} y="74" textAnchor="middle" className="font-mono-num font-bold" fontSize="18.5" fill={INK}>
              4
            </text>

            {/* Bracket */}
            <path d="M 25 103 Q 32 91 28 80 L 101 80" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

            {/* 3 ) 254 */}
            <text x="15" y="101" textAnchor="middle" className="font-mono-num font-bold" fontSize="19" fill={bwMode ? INK : '#DC2626'}>
              3
            </text>
            <text x={divCols[0]} y="101" textAnchor="middle" className="font-mono-num font-bold" fontSize="19" fill={bwMode ? INK : '#DC2626'}>
              2
            </text>
            <text x={divCols[1]} y="101" textAnchor="middle" className="font-mono-num font-bold" fontSize="19" fill={INK}>
              5
            </text>
            <text x={divCols[2]} y="101" textAnchor="middle" className="font-mono-num font-bold" fontSize="19" fill={INK}>
              4
            </text>

            {/* -24 (3×80) */}
            <text x={divCols[0]} y="123" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill="#475569">
              2
            </text>
            <text x={divCols[1]} y="123" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill="#475569">
              4
            </text>
            <line x1="28" y1="129" x2="101" y2="129" stroke={INK} strokeWidth="1.8" />

            {/* 14 */}
            <text x={divCols[1]} y="148" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill={INK}>
              1
            </text>
            <text x={divCols[2]} y="148" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill={INK}>
              4
            </text>

            {/* -12 */}
            <text x={divCols[1]} y="169" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill="#475569">
              1
            </text>
            <text x={divCols[2]} y="169" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill="#475569">
              2
            </text>
            <line x1="28" y1="175" x2="101" y2="175" stroke={INK} strokeWidth="1.8" />

            {/* Remainder 2 */}
            <text x={divCols[2]} y="195" textAnchor="middle" className="font-mono-num font-bold" fontSize="17.5" fill={bwMode ? INK : '#DC2626'}>
              2
            </text>

            <text x="56" y="232" textAnchor="middle" className="font-game" fontSize="9.6" fill={bwMode ? INK : '#DC2626'}>
              25÷3=8 은 십(5) 위에!
            </text>
            <text x="56" y="264" textAnchor="middle" className="font-game" fontSize="10.2" fill={bwMode ? INK : '#DC2626'}>
              몫 84 … 2
            </text>
          </g>

          <text x="108" y="288" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            백 ≥ 나누는 수 → 3자리 | 작으면 → 십부터 2자리!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       3단원 원 (1/2) : 원 그림 하나에 중심·반지름·지름 정의만!
       ====================================================================== */
    case 'vac32_circle_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* ONE large crystal-clear circle */}
          <g transform="translate(120, 122)">
            <circle cx="0" cy="0" r="82" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />

            {/* 지름: Horizontal red line passing through center ㅇ */}
            <line x1="-82" y1="0" x2="82" y2="0" stroke="#DC2626" strokeWidth="4.4" strokeLinecap="round" />
            <circle cx="-82" cy="0" r="3.6" fill="#DC2626" />
            <circle cx="82" cy="0" r="3.6" fill="#DC2626" />

            {/* 반지름: Upper-right emerald radius from center ㅇ */}
            <line x1="0" y1="0" x2="58" y2="-58" stroke="#059669" strokeWidth="4.4" strokeLinecap="round" />
            <circle cx="58" cy="-58" r="3.6" fill="#059669" />

            {/* 원의 중심: Bright center point ㅇ */}
            <circle cx="0" cy="0" r="6.5" fill="#DC2626" stroke={INK} strokeWidth="2" />
            <text x="-11" y="18" textAnchor="middle" className="font-game" fontSize="15" fill="#DC2626">
              ㅇ
            </text>

            {/* Clean inline labels without clutter */}
            <text x="27" y="-36" textAnchor="middle" className="font-game" fontSize="13.5" fill="#059669" transform="rotate(-45 27 -36)">
              반지름
            </text>
            <text x="-38" y="-10" textAnchor="middle" className="font-game" fontSize="14.5" fill="#DC2626">
              지름
            </text>
          </g>

          {/* Definitions cleanly below the circle */}
          <g transform="translate(18, 222)">
            <circle cx="6" cy="5" r="4.5" fill="#DC2626" />
            <text x="16" y="9" className="font-game" fontSize="12" fill="#DC2626">
              원의 중심(ㅇ)
            </text>
            <text x="92" y="9" className="font-body font-bold" fontSize="10.2" fill={INK}>
              : 원의 딱 한가운데 점
            </text>

            <line x1="0" y1="26" x2="12" y2="26" stroke="#059669" strokeWidth="3.5" strokeLinecap="round" />
            <text x="16" y="30" className="font-game" fontSize="12" fill="#059669">
              반지름
            </text>
            <text x="58" y="30" className="font-body font-bold" fontSize="10.2" fill={INK}>
              : 중심 ㅇ ↔ 원 위의 한 점
            </text>

            <line x1="0" y1="47" x2="12" y2="47" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
            <text x="16" y="51" className="font-game" fontSize="12" fill="#1D4ED8">
              지름
            </text>
            <text x="46" y="51" className="font-body font-bold" fontSize="10.2" fill={INK}>
              : 중심 ㅇ을 지나 원 위 두 점 잇기
            </text>
          </g>

          {/* Cheerful J-man on upper left peeking */}
          <VacStickman x={26} y={40} scale={0.56} mood="sunglasses" armL={[-13, 14]} armR={[16, 4]} />

          <text x="108" y="294" textAnchor="middle" className="font-game" fontSize="10.8" fill={INK}>
            <tspan fill="#DC2626">지름</tspan> = 반지름 × 2  |  <tspan fill="#059669">반지름</tspan> = 지름 ÷ 2
          </text>
        </svg>
      );
    }

    /* ======================================================================
       3단원 원 (2/2) : 교과서에 나오는 원의 성질 텍스트 전부 모음
       ====================================================================== */
    case 'vac32_circle_2': {
      const props = [
        { num: '1', main: '한 원에서 반지름은 무수히 많고,', sub: '그 길이는 모두 같다.' },
        { num: '2', main: '한 원에서 지름도 무수히 많고,', sub: '그 길이는 모두 같다.' },
        { num: '3', main: '지름은 원을 똑같이 둘로 나눈다.', sub: '(겹치면 딱 포개지는 반원!)' },
        { num: '4', main: '원 안의 가장 긴 선분은', sub: '원의 중심을 지나는 지름이다.' },
        { num: '5', main: '한 원에서 지름은 반지름의 2배!', sub: '지름 = 반지름 × 2 (반지름 = 지름 ÷ 2)' },
        { num: '6', main: '컴퍼스는 반지름만큼 벌려서', sub: '침을 중심에 꾹 찍고 돌린다.' },
      ];
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {props.map((item, idx) => {
            const y = 24 + idx * 42;
            return (
              <g key={item.num} transform={`translate(14, ${y})`}>
                <circle cx="8" cy="0" r="8.5" fill={INK} />
                <text x="8" y="4" textAnchor="middle" className="font-game" fontSize="11" fill="#FFFFFF">
                  {item.num}
                </text>
                <text x="23" y="-1" className="font-game" fontSize="10.8" fill={INK}>
                  {item.main}
                </text>
                <text x="23" y="15" className="font-body font-bold" fontSize="9.6" fill="#475569">
                  {item.sub}
                </text>
              </g>
            );
          })}

          {/* J-man doing compass leg split at bottom left */}
          <VacStickman
            x={30}
            y={274}
            scale={0.46}
            mood="strain"
            armL={[-15, 12]}
            armR={[15, 12]}
            legL={[-19, 34]}
            legR={[19, 34]}
            sweat
          />
          <text x="120" y="286" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            컴퍼스 문제엔 지름을 반(÷2)으로!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       4단원 분수 (1/2) : 10의 3/5 (빨강÷ · 파랑×) + 단위분수 (3/5은 1/5이 3개)
       ====================================================================== */
    case 'vac32_frac_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* Top: 10의 3/5 = 6 (Red ÷ oval + Blue × oval + Thinking J-man) */}
          <text x="16" y="24" className="font-game" fontSize="12.5" fill={INK}>
            전체의 분수만큼은 얼마?
          </text>

          {/* Thinking Jollaman moved right/below so ② sits beside blue oval cleanly */}
          <VacStickman x={208} y={88} scale={0.6} mood="think" armL={[-8, 12]} armR={[14, 14]} />

          <g transform="translate(6, 22)">
            <text x="26" y="62" textAnchor="middle" className="font-game" fontSize="26" fill={INK}>
              10
            </text>
            <text x="50" y="61" textAnchor="middle" className="font-game" fontSize="13.5" fill="#64748B">
              의
            </text>
            <VacFrac x={74} y={56} num={3} den={5} scale={1.06} />
            <text x="102" y="63" textAnchor="middle" className="font-game" fontSize="19" fill={INK}>
              =
            </text>
            <text x="124" y="64" textAnchor="middle" className="font-game" fontSize="26" fill="#EA580C">
              6
            </text>

            {/* Step 1: Red oval 10 ÷ 5 = 2 */}
            <ellipse
              cx="49"
              cy="61"
              rx="41"
              ry="17"
              transform="rotate(17 49 61)"
              fill="none"
              stroke="#EF4444"
              strokeWidth="2.4"
            />
            <text x="70" y="102" textAnchor="middle" className="font-game" fontSize="11.8" fill="#DC2626">
              ① 10 ÷ 5 = 2 (1묶음!)
            </text>

            {/* Step 2: Blue oval × 3 + text raised directly to the right of blue oval */}
            <text x="74" y="36" textAnchor="middle" className="font-game" fontSize="13.5" fill="#2563EB">
              ×
            </text>
            <ellipse cx="74" cy="41" rx="11.5" ry="18" fill="none" stroke="#2563EB" strokeWidth="2.4" />
            <text x="92" y="39" textAnchor="start" className="font-game" fontSize="12" fill="#1D4ED8">
              ② 2 × 3 = 6개!
            </text>
          </g>

          {/* Visual 5 bundles of 2 dots (3 colored, 2 faded) */}
          <g transform="translate(18, 152)">
            {[0, 1, 2, 3, 4].map((i) => {
              const active = i < 3;
              const bx = i * 42;
              return (
                <g key={i} transform={`translate(${bx}, 0)`}>
                  <rect
                    x="0"
                    y="0"
                    width="36"
                    height="40"
                    rx="8"
                    fill={active ? '#FEF08A' : '#F1F5F9'}
                    stroke={active ? '#EA580C' : '#94A3B8'}
                    strokeWidth={active ? '2.2' : '1.4'}
                    strokeDasharray={active ? undefined : '3 2'}
                  />
                  <circle cx="12" cy="20" r="5" fill={active ? '#F59E0B' : '#CBD5E1'} stroke={INK} strokeWidth="1.2" />
                  <circle cx="24" cy="20" r="5" fill={active ? '#F59E0B' : '#CBD5E1'} stroke={INK} strokeWidth="1.2" />
                </g>
              );
            })}
          </g>

          {/* Bottom: 단위분수 */}
          <g transform="translate(22, 224)">
            <VacFrac x={20} y={14} num={3} den={5} scale={1.05} />
            <text x="42" y="19" className="font-game" fontSize="15" fill={INK}>
              은 단위분수
            </text>
            <VacFrac x={140} y={14} num={1} den={5} scale={1.0} />
            <text x="158" y="19" className="font-game" fontSize="15" fill="#EA580C">
              이 3개!
            </text>
          </g>

          <text x="106" y="286" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            분모로 먼저 나누고(<tspan fill="#DC2626">÷</tspan>), 분자만큼 곱하자(<tspan fill="#2563EB">×</tspan>)!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       4단원 분수 (2/2) : 진·가·대분수 · 1과 같은 분수 · 대분수↔가분수 · 크기비교
       ====================================================================== */
    case 'vac32_frac_2': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* Top characters: 진분수 · 1과 같은 분수 · 가분수 · 대분수 */}
          <g transform="translate(32, 34) scale(0.56)">
            <WhiteFracJolla x={0} y={0} headR={16} bodyW={24} bodyH={44} topNum={3} botNum={4} sunglasses />
          </g>
          <text x="32" y="88" textAnchor="middle" className="font-game" fontSize="9.8" fill="#047857">
            진분수 (&lt;1)
          </text>

          <g transform="translate(88, 34) scale(0.56)">
            <WhiteFracJolla x={0} y={0} headR={20} bodyW={32} bodyH={32} topNum={4} botNum={4} />
          </g>
          <text x="88" y="88" textAnchor="middle" className="font-game" fontSize="9.8" fill="#5B21B6">
            4/4 = 1
          </text>

          <g transform="translate(144, 34) scale(0.54)">
            <WhiteFracJolla x={0} y={0} headR={28} bodyW={20} bodyH={30} topNum={5} botNum={4} crying tiltDeg={-10} />
          </g>
          <text x="144" y="88" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
            가분수 (≥1)
          </text>

          <g transform="translate(203, 56)">
            <text x="-13" y="4" textAnchor="middle" className="font-game" fontSize="26" fill="#047857">
              1
            </text>
            <VacFrac x={6} y={-2} num={1} den={4} scale={0.8} />
          </g>
          <text x="203" y="88" textAnchor="middle" className="font-game" fontSize="9.8" fill="#047857">
            대분수
          </text>

          {/* Middle 1: 대분수 -> 가분수 */}
          <g transform="translate(14, 128)">
            <text x="4" y="-8" className="font-game" fontSize="10.2" fill={INK}>
              대분수 → 가분수
            </text>
            <VacFrac x={28} y={22} whole={1} num={1} den={3} scale={0.92} />
            {/* Red x bottom, Blue + top */}
            <ellipse cx="19" cy="28" rx="18" ry="8" transform="rotate(34 19 28)" fill="none" stroke="#EF4444" strokeWidth="2" />
            <text x="12" y="45" textAnchor="middle" className="font-game" fontSize="11.5" fill="#EF4444">
              ×
            </text>
            <text x="28" y="2" textAnchor="middle" className="font-game" fontSize="11.5" fill="#2563EB">
              +
            </text>
            <text x="54" y="26" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
              =
            </text>
            <VacFrac x={76} y={22} num={4} den={3} scale={0.92} />
          </g>

          {/* Middle 2: 가분수 -> 대분수 */}
          <g transform="translate(128, 128)">
            <text x="4" y="-8" className="font-game" fontSize="10.2" fill={INK}>
              가분수 → 대분수
            </text>
            <VacFrac x={18} y={22} num={7} den={2} scale={0.92} />
            <text x="38" y="26" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
              =
            </text>
            <VacFrac x={66} y={22} whole={3} num={1} den={2} scale={0.92} />
            <text x="48" y="50" textAnchor="middle" className="font-body font-bold" fontSize="9" fill="#475569">
              7÷2 = 몫3 나머지1
            </text>
          </g>

          {/* Bottom: 크기 비교 3원칙 */}
          <g transform="translate(18, 206)">
            <text x="0" y="0" className="font-game" fontSize="11" fill={INK}>
              분수 크기 비교 3초 컷!
            </text>
            <VacFrac x={24} y={28} num={3} den={5} scale={0.74} />
            <text x="42" y="32" className="font-game" fontSize="14" fill={INK}>
              &lt;
            </text>
            <VacFrac x={60} y={28} num={4} den={5} scale={0.74} />

            <VacFrac x={122} y={28} whole={1} num={3} den={5} scale={0.72} />
            <text x="148" y="32" className="font-game" fontSize="14" fill={INK}>
              &lt;
            </text>
            <VacFrac x={176} y={28} whole={2} num={1} den={5} scale={0.72} />

            <text x="90" y="64" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
              대분수 vs 가분수? → 하나로 통일해서 비교!
            </text>
          </g>
        </svg>
      );
    }

    /* ======================================================================
       5단원 무게와 들이 (1/2) : 1 L = 1000 mL, 1 kg = 1000 g, 1 t = 1000 kg
       ====================================================================== */
    case 'vac32_meas_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* 1. 들이: 1 L = 1000 mL */}
          <g transform="translate(20, 24)">
            {/* Milk carton 1L */}
            <rect x="2" y="10" width="26" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <polygon points="2,10 15,0 28,10" fill="#BFDBFE" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
            <text x="15" y="33" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
              1L
            </text>
            <text x="45" y="32" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
              =
            </text>
            <text x="112" y="33" textAnchor="middle" className="font-game" fontSize="18" fill="#059669">
              1000 mL
            </text>
            <text x="112" y="51" textAnchor="middle" className="font-body font-bold" fontSize="9.5" fill="#475569">
              예) 2 L 300 mL = 2300 mL
            </text>
          </g>

          {/* 2. 무게: 1 kg = 1000 g */}
          <g transform="translate(20, 102)">
            {/* Weight 1kg */}
            <path d="M 10 10 L 20 10 L 20 16 L 26 16 L 28 42 L 2 42 L 4 16 L 10 16 Z" fill="#CBD5E1" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
            <text x="15" y="33" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>
              1kg
            </text>
            <text x="45" y="32" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
              =
            </text>
            <text x="112" y="32" textAnchor="middle" className="font-game" fontSize="18" fill="#2563EB">
              1000 g
            </text>
            <text x="112" y="51" textAnchor="middle" className="font-body font-bold" fontSize="9.5" fill="#475569">
              예) 1 kg 500 g = 1500 g
            </text>
          </g>

          {/* 3. 큰 무게: 1 t = 1000 kg (same icon + = + value + example layout) */}
          <g transform="translate(20, 180)">
            {/* Truck 1t on left */}
            <rect x="0" y="13" width="21" height="19" rx="2" fill={lightMode ? '#F1F5F9' : '#DDD6FE'} stroke={INK} strokeWidth="1.9" />
            <polygon points="21,18 30,18 33,32 21,32" fill={lightMode ? '#E2E8F0' : '#C4B5FD'} stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
            <circle cx="8" cy="35" r="3.8" fill={INK} />
            <circle cx="26" cy="35" r="3.8" fill={INK} />
            <text x="10.5" y="26" textAnchor="middle" className="font-game" fontSize="9.5" fill="#6D28D9">
              1t
            </text>
            <text x="45" y="32" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
              =
            </text>
            <text x="112" y="32" textAnchor="middle" className="font-game" fontSize="18" fill="#B45309">
              1000 kg
            </text>
            <text x="112" y="51" textAnchor="middle" className="font-body font-bold" fontSize="9.5" fill="#475569">
              예) 2 t = 2000 kg (무거운 트럭!)
            </text>
          </g>

          <VacStickman x={208} y={108} scale={0.62} mood="sunglasses" armL={[-16, 12]} armR={[14, 18]} />

          <text x="102" y="284" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            단위 바꿀 땐 공 3개(<tspan fill="#DC2626">000</tspan>) 붙이거나 떼기!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       5단원 무게와 들이 (2/2) : ① 1000 받아올림(kg 덧셈) + ② 1000 받아내림(L 뺄셈)
       ====================================================================== */
    case 'vac32_meas_2': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* ① 받아올림: kg + g 덧셈 (1000 g -> 1 kg) */}
          <text x="16" y="24" className="font-game" fontSize="12" fill={INK}>
            ① 받아올릴 땐 1000 모이면 <tspan fill="#2563EB">+1</tspan>!
          </text>
          <g transform="translate(22, 40)">
            {/* Carry +1 kg from g column */}
            <text x="26" y="12" textAnchor="middle" className="font-game" fontSize="12.5" fill="#DC2626">
              +1
            </text>
            <text x="114" y="12" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
              1400 → 1kg 400g
            </text>
            <path d="M 74 7 Q 55 -4 38 7" fill="none" stroke="#DC2626" strokeWidth="1.9" />
            <path d="M 43 3 L 37 7 L 42 11" fill="none" stroke="#DC2626" strokeWidth="1.9" />

            <text x="26" y="34" textAnchor="middle" className="font-mono-num font-bold" fontSize="19.5" fill={INK}>
              2 kg
            </text>
            <text x="112" y="34" textAnchor="middle" className="font-mono-num font-bold" fontSize="19.5" fill={INK}>
              800 g
            </text>

            <text x="-4" y="60" className="font-mono-num font-bold" fontSize="18" fill={INK}>
              +
            </text>
            <text x="26" y="61" textAnchor="middle" className="font-mono-num font-bold" fontSize="19.5" fill={INK}>
              1 kg
            </text>
            <text x="112" y="61" textAnchor="middle" className="font-mono-num font-bold" fontSize="19.5" fill={INK}>
              600 g
            </text>

            <line x1="-6" y1="70" x2="156" y2="70" stroke={INK} strokeWidth="2.4" />
            <text x="26" y="92" textAnchor="middle" className="font-mono-num font-bold" fontSize="20.5" fill="#2563EB">
              4 kg
            </text>
            <text x="112" y="92" textAnchor="middle" className="font-mono-num font-bold" fontSize="20.5" fill="#2563EB">
              400 g
            </text>
          </g>
          <VacStickman x={208} y={72} scale={0.58} mood="sunglasses" armL={[-15, 10]} armR={[15, 4]} />

          {/* ② 받아내림: L − mL 뺄셈 (1 L -> +1000 mL) */}
          <text x="16" y="160" className="font-game" fontSize="12" fill={INK}>
            ② 받아내릴 땐 100 아님! <tspan fill="#DC2626">1000</tspan>!
          </text>
          <g transform="translate(22, 176)">
            <text x="26" y="12" textAnchor="middle" className="font-game" fontSize="13" fill="#DC2626">
              2
            </text>
            <text x="114" y="12" textAnchor="middle" className="font-game" fontSize="13" fill="#DC2626">
              +1000
            </text>
            <path d="M 38 8 Q 66 -4 94 6" fill="none" stroke="#DC2626" strokeWidth="2" />
            <path d="M 88 2 L 95 6 L 89 10" fill="none" stroke="#DC2626" strokeWidth="2" />

            <text x="26" y="34" textAnchor="middle" className="font-mono-num font-bold" fontSize="19.5" fill={INK}>
              3 L
            </text>
            <line x1="16" y1="34" x2="34" y2="20" stroke="#DC2626" strokeWidth="2.4" />
            <text x="112" y="34" textAnchor="middle" className="font-mono-num font-bold" fontSize="19.5" fill={INK}>
              200 mL
            </text>

            <text x="-4" y="60" className="font-mono-num font-bold" fontSize="18" fill={INK}>
              -
            </text>
            <text x="26" y="61" textAnchor="middle" className="font-mono-num font-bold" fontSize="19.5" fill={INK}>
              1 L
            </text>
            <text x="112" y="61" textAnchor="middle" className="font-mono-num font-bold" fontSize="19.5" fill={INK}>
              500 mL
            </text>

            <line x1="-6" y1="70" x2="156" y2="70" stroke={INK} strokeWidth="2.4" />
            <text x="26" y="92" textAnchor="middle" className="font-mono-num font-bold" fontSize="20.5" fill="#059669">
              1 L
            </text>
            <text x="112" y="92" textAnchor="middle" className="font-mono-num font-bold" fontSize="20.5" fill="#059669">
              700 mL
            </text>
          </g>
          <VacStickman x={208} y={208} scale={0.58} mood="panic" armL={[-15, 10]} armR={[15, 10]} sweat />

          <text x="104" y="292" textAnchor="middle" className="font-game" fontSize="9.4" fill={INK}>
            <tspan fill="#DC2626">1000</tspan> 모이면 +1 올리고, 빌려올 때도 <tspan fill="#DC2626">1000</tspan>!
          </text>
        </svg>
      );
    }

    /* ======================================================================
       6단원 자료와 그림그래프 (1/2) : 1) 표  2) 그림그래프 (제목 · 범례 화살표 표기)
       ====================================================================== */
    case 'vac32_graph_1': {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* 1) 표 */}
          <text x="14" y="20" className="font-game" fontSize="12" fill={INK}>
            1) 표
          </text>
          <text x="128" y="20" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            좋아하는 운동별 학생 수
          </text>

          <rect x="14" y="28" width="212" height="54" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <line x1="14" y1="54" x2="226" y2="54" stroke={INK} strokeWidth="1.6" />
          <line x1="76" y1="28" x2="76" y2="82" stroke={INK} strokeWidth="1.6" />
          <line x1="126" y1="28" x2="126" y2="82" stroke="#CBD5E1" strokeWidth="1.4" />
          <line x1="176" y1="28" x2="176" y2="82" stroke={INK} strokeWidth="1.6" />

          <text x="45" y="45" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>운동</text>
          <text x="101" y="45" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">줄넘기</text>
          <text x="151" y="45" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">축구</text>
          <text x="201" y="45" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">합계</text>

          <text x="45" y="72" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>학생 수(명)</text>
          <text x="101" y="73" textAnchor="middle" className="font-mono-num font-bold" fontSize="12" fill="#1D4ED8">23</text>
          <text x="151" y="73" textAnchor="middle" className="font-mono-num font-bold" fontSize="12" fill="#059669">12</text>
          <text x="201" y="73" textAnchor="middle" className="font-mono-num font-bold" fontSize="12" fill="#DC2626">35</text>

          {/* Transition arrow */}
          <path d="M 120 88 L 120 103" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          <polygon points="114,101 120,110 126,101" fill={INK} />

          {/* 2) 그림그래프 */}
          <text x="14" y="122" className="font-game" fontSize="12" fill={INK}>
            2) 그림그래프
          </text>

          {/* 제목 label + arrow pointing to graph title */}
          <text x="30" y="143" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            제목
          </text>
          <line x1="46" y1="139" x2="66" y2="139" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" />
          <polygon points="64,135 72,139 64,143" fill="#DC2626" />
          <text x="145" y="143" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            좋아하는 운동별 학생 수
          </text>

          {/* Pictograph Table */}
          <rect x="14" y="152" width="212" height="92" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <line x1="66" y1="152" x2="66" y2="244" stroke={INK} strokeWidth="1.6" />
          <line x1="14" y1="175" x2="226" y2="175" stroke={INK} strokeWidth="1.6" />
          <line x1="14" y1="210" x2="226" y2="210" stroke="#CBD5E1" strokeWidth="1.4" />

          <text x="40" y="167" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>운동</text>
          <text x="146" y="167" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>학생 수</text>

          {/* Row 1: 줄넘기 = 23 (2 big + 3 small) */}
          <text x="40" y="196" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">줄넘기</text>
          {[88, 114].map((ix) => (
            <g key={`b1-${ix}`} transform={`translate(${ix}, 187) scale(0.65)`}>
              <circle cx="0" cy="0" r="9.5" fill="#FDE047" stroke={INK} strokeWidth="1.8" />
              <LoopHair x={0} y={-9.5} />
              <rect x="-6.5" y="-2.5" width="5.5" height="3.2" rx="1" fill={INK} />
              <rect x="1" y="-2.5" width="5.5" height="3.2" rx="1" fill={INK} />
              <line x1="0" y1="9.5" x2="0" y2="21" stroke={INK} strokeWidth="2.4" />
              <line x1="-8" y1="13.5" x2="8" y2="13.5" stroke={INK} strokeWidth="2.2" />
              <line x1="0" y1="21" x2="-5" y2="30" stroke={INK} strokeWidth="2.2" />
              <line x1="0" y1="21" x2="5" y2="30" stroke={INK} strokeWidth="2.2" />
            </g>
          ))}
          {[144, 162, 180].map((ix) => (
            <g key={`s1-${ix}`} transform={`translate(${ix}, 193) scale(0.45)`}>
              <circle cx="0" cy="0" r="9" fill="#BAE6FD" stroke={INK} strokeWidth="1.8" />
              <LoopHair x={0} y={-9} />
              <circle cx="-3" cy="-1" r="1.3" fill={INK} />
              <circle cx="3" cy="-1" r="1.3" fill={INK} />
              <line x1="0" y1="9" x2="0" y2="21" stroke={INK} strokeWidth="2.4" />
              <line x1="-8" y1="13.5" x2="8" y2="13.5" stroke={INK} strokeWidth="2.2" />
              <line x1="0" y1="21" x2="-5" y2="30" stroke={INK} strokeWidth="2.2" />
              <line x1="0" y1="21" x2="5" y2="30" stroke={INK} strokeWidth="2.2" />
            </g>
          ))}

          {/* Row 2: 축구 = 12 (1 big + 2 small) */}
          <text x="40" y="231" textAnchor="middle" className="font-game" fontSize="11.5" fill="#059669">축구</text>
          <g transform="translate(88, 221) scale(0.65)">
            <circle cx="0" cy="0" r="9.5" fill="#FDE047" stroke={INK} strokeWidth="1.8" />
            <LoopHair x={0} y={-9.5} />
            <rect x="-6.5" y="-2.5" width="5.5" height="3.2" rx="1" fill={INK} />
            <rect x="1" y="-2.5" width="5.5" height="3.2" rx="1" fill={INK} />
            <line x1="0" y1="9.5" x2="0" y2="21" stroke={INK} strokeWidth="2.4" />
            <line x1="-8" y1="13.5" x2="8" y2="13.5" stroke={INK} strokeWidth="2.2" />
            <line x1="0" y1="21" x2="-5" y2="30" stroke={INK} strokeWidth="2.2" />
            <line x1="0" y1="21" x2="5" y2="30" stroke={INK} strokeWidth="2.2" />
          </g>
          {[116, 134].map((ix) => (
            <g key={`s2-${ix}`} transform={`translate(${ix}, 227) scale(0.45)`}>
              <circle cx="0" cy="0" r="9" fill="#BAE6FD" stroke={INK} strokeWidth="1.8" />
              <LoopHair x={0} y={-9} />
              <circle cx="-3" cy="-1" r="1.3" fill={INK} />
              <circle cx="3" cy="-1" r="1.3" fill={INK} />
              <line x1="0" y1="9" x2="0" y2="21" stroke={INK} strokeWidth="2.4" />
              <line x1="-8" y1="13.5" x2="8" y2="13.5" stroke={INK} strokeWidth="2.2" />
              <line x1="0" y1="21" x2="-5" y2="30" stroke={INK} strokeWidth="2.2" />
              <line x1="0" y1="21" x2="5" y2="30" stroke={INK} strokeWidth="2.2" />
            </g>
          ))}

          {/* 범례 label + arrow pointing to legend */}
          <text x="30" y="274" textAnchor="middle" className="font-game" fontSize="12" fill="#2563EB">
            범례
          </text>
          <line x1="46" y1="270" x2="66" y2="270" stroke="#2563EB" strokeWidth="2.2" strokeLinecap="round" />
          <polygon points="64,266 72,270 64,274" fill="#2563EB" />

          <rect x="74" y="253" width="152" height="33" rx="5" fill="#FEF9C3" stroke={INK} strokeWidth="1.7" />
          <circle cx="90" cy="270" r="7.5" fill="#FDE047" stroke={INK} strokeWidth="1.6" />
          <text x="102" y="274" className="font-game" fontSize="11" fill="#B45309">
            = 10명
          </text>
          <circle cx="152" cy="271" r="4.8" fill="#BAE6FD" stroke={INK} strokeWidth="1.5" />
          <text x="161" y="274" className="font-game" fontSize="11" fill="#1D4ED8">
            = 1명
          </text>
        </svg>
      );
    }

    /* ======================================================================
       6단원 자료와 그림그래프 (2/2) : 그림그래프의 교과서 정의 & 좋은 점
       ====================================================================== */
    case 'vac32_graph_2':
    default: {
      return (
        <svg viewBox="0 0 240 316" className="w-full h-full">
          <StudioStageBg lightMode={lightMode} />

          {/* 1. 그림그래프의 교과서 정의 */}
          <text x="16" y="28" className="font-game" fontSize="13" fill={INK}>
            1. 그림그래프란? (교과서 정의)
          </text>
          <text x="20" y="54" className="font-game" fontSize="12.2" fill={INK}>
            조사한 수를 <tspan fill="#DC2626">그림으로 나타낸</tspan> 그래프!
          </text>

          {/* Visual mini pictograph + J-man */}
          <g transform="translate(22, 70)">
            <rect x="0" y="0" width="136" height="58" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <line x1="36" y1="0" x2="36" y2="58" stroke={INK} strokeWidth="1.6" />
            <line x1="0" y1="29" x2="136" y2="29" stroke="#CBD5E1" strokeWidth="1.4" />
            <text x="18" y="19" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>봄</text>
            <circle cx="56" cy="14" r="7.5" fill="#FDE047" stroke={INK} strokeWidth="1.5" />
            <circle cx="76" cy="16" r="4.5" fill="#BAE6FD" stroke={INK} strokeWidth="1.3" />
            <text x="112" y="18" textAnchor="middle" className="font-game" fontSize="9.5" fill="#475569">11</text>

            <text x="18" y="48" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">여름</text>
            <circle cx="56" cy="43" r="7.5" fill="#FDE047" stroke={INK} strokeWidth="1.5" />
            <circle cx="76" cy="43" r="7.5" fill="#FDE047" stroke={INK} strokeWidth="1.5" />
            <circle cx="96" cy="45" r="4.5" fill="#BAE6FD" stroke={INK} strokeWidth="1.3" />
            <text x="118" y="47" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">21</text>
          </g>
          <VacStickman x={198} y={84} scale={0.62} mood="sunglasses" armL={[-16, 12]} armR={[14, 4]} />

          {/* 2. 그림그래프의 좋은 점 */}
          <text x="16" y="158" className="font-game" fontSize="13" fill={INK}>
            2. 그림그래프의 좋은 점!
          </text>

          {[
            {
              num: '1',
              main: '어느 것이 가장 많고 적은지',
              sub: '크기 차이를 한눈에 비교해요!',
            },
            {
              num: '2',
              main: '그림 크기를 다르게 정하면',
              sub: '큰 수(10·100)도 간단히 표현해요!',
            },
            {
              num: '3',
              main: '글을 오래 읽지 않아도',
              sub: '그림만 보고 바로 알 수 있어요!',
            },
          ].map((item, idx) => {
            const y = 184 + idx * 38;
            return (
              <g key={item.num} transform={`translate(16, ${y})`}>
                <circle cx="8" cy="0" r="8.5" fill={INK} />
                <text x="8" y="4" textAnchor="middle" className="font-game" fontSize="11" fill="#FFFFFF">
                  {item.num}
                </text>
                <text x="23" y="-1" className="font-game" fontSize="10.8" fill={INK}>
                  {item.main}
                </text>
                <text x="23" y="15" className="font-body font-bold" fontSize="9.5" fill="#475569">
                  {item.sub}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }
  }
};
