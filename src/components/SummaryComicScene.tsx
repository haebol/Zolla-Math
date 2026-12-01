import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface SummaryComicSceneProps {
  sceneType: EpisodeSceneType;
  inkMode?: PrintInkMode;
}

const INK = '#141B29';

const MiniJman: React.FC<{
  x: number;
  y: number;
  scale?: number;
  pose?: 'hero' | 'sunglasses' | 'panic';
}> = ({ x, y, scale = 0.65, pose = 'hero' }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <path
      d="M -2 -13 C -4 -20, 5 -20, 2.5 -13"
      fill="none"
      stroke={INK}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <circle cx="0" cy="0" r="13" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
    {pose === 'hero' && (
      <>
        <path d="M -12.5 -4 Q 0 -7 12.5 -4" fill="none" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
        <path d="M 12 -4 L 20 -9 M 12 -3 L 19 -1" fill="none" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" />
      </>
    )}
    {pose === 'panic' ? (
      <>
        <circle cx="-4.5" cy="-2" r="2.2" fill={INK} />
        <circle cx="4.5" cy="-2" r="2.2" fill={INK} />
        <ellipse cx="0" cy="6.5" rx="3.5" ry="4" fill="#DC2626" stroke={INK} strokeWidth="1.5" />
      </>
    ) : (
      <>
        <rect x="-9.5" y="-3.5" width="8" height="5.5" rx="1.2" fill={INK} />
        <rect x="1.5" y="-3.5" width="8" height="5.5" rx="1.2" fill={INK} />
        <line x1="-1.5" y1="-1" x2="1.5" y2="-1" stroke={INK} strokeWidth="2" />
        <path d="M -4 6 Q 0 10 4.5 6" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      </>
    )}
    <line x1="0" y1="13" x2="0" y2="33" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
    <line x1="0" y1="19" x2="-14" y2="25" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
    <line x1="0" y1="19" x2="15" y2="10" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
    <line x1="0" y1="33" x2="-8.5" y2="48" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
    <line x1="0" y1="33" x2="8.5" y2="48" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
    <ellipse cx="-10" cy="49.5" rx="4.2" ry="2.4" fill="#7C3AED" stroke={INK} strokeWidth="1.3" />
    <ellipse cx="10" cy="49.5" rx="4.2" ry="2.4" fill="#7C3AED" stroke={INK} strokeWidth="1.3" />
  </g>
);

const SvgFrac: React.FC<{
  x: number;
  y: number;
  num: string | number;
  den: string | number;
  whole?: string | number;
  size?: number;
  numColor?: string;
  denColor?: string;
}> = ({
  x,
  y,
  num,
  den,
  whole,
  size = 13,
  numColor = '#EA580C',
  denColor = '#1D4ED8',
}) => {
  const barW = size * 1.45;
  return (
    <g transform={`translate(${x}, ${y})`}>
      {whole !== undefined && (
        <text
          x={-barW / 2 - 7}
          y={size * 0.35}
          textAnchor="middle"
          className="font-game"
          fontSize={size * 1.2}
          fill="#047857"
        >
          {whole}
        </text>
      )}
      <text x="0" y={-3.5} textAnchor="middle" className="font-game" fontSize={size} fill={numColor}>
        {num}
      </text>
      <line x1={-barW / 2} y1="0" x2={barW / 2} y2="0" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <text x="0" y={size + 0.5} textAnchor="middle" className="font-game" fontSize={size} fill={denColor}>
        {den}
      </text>
    </g>
  );
};

export const SummaryComicScene: React.FC<SummaryComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isBw = inkMode === 'bw_worksheet';
  const isLight = inkMode !== 'full';

  const softBg = (hex: string) => (isLight ? '#FFFFFF' : hex);
  const hlBg = (hex: string) => (isLight ? '#F8FAFC' : hex);
  const shadowInk = isLight ? '#E2E8F0' : INK;
  const colBlue = isBw ? INK : '#1D4ED8';
  const colRed = isBw ? INK : '#DC2626';
  const colGreen = isBw ? INK : '#059669';
  const colViolet = isBw ? INK : '#6D28D9';
  const colAmber = isBw ? INK : '#B45309';

  switch (sceneType) {
    /* 1/2. 2-2 곱셈구구 ① (곱셈의 뜻 + 2~5단 전체 식) */
    case 'summary_gugudan_1': {
      const dans = [
        { d: 2, head: '#2563EB', tint: '#EFF6FF' },
        { d: 3, head: '#059669', tint: '#ECFDF5' },
        { d: 4, head: '#D97706', tint: '#FFFBEB' },
        { d: 5, head: '#7C3AED', tint: '#F5F3FF' },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFDF5')} />

          {/* Top Principle Banner */}
          <rect x="8" y="8" width="224" height="36" rx="2" fill={shadowInk} />
          <rect x="6" y="6" width="224" height="36" rx="2" fill={hlBg('#FEF08A')} stroke={INK} strokeWidth="1.8" />
          <MiniJman x={24} y={14} scale={0.44} pose="hero" />
          <text x="132" y="21" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            곱셈 = 똑같은 수 더하기! (~씩 ~묶음 · ~배)
          </text>
          <text x="132" y="36" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill={colBlue}>
            2+2+2 = 2×3 = 6  |  순서 바꿔도 OK (3×4 = 4×3)
          </text>

          {/* 2단 ~ 5단 4 Columns */}
          {dans.map(({ d, head, tint }, idx) => {
            const x = 6 + idx * 57.5;
            return (
              <g key={d} transform={`translate(${x}, 48)`}>
                <rect x="2" y="2" width="54" height="174" rx="2" fill={shadowInk} />
                <rect x="0" y="0" width="54" height="174" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
                <rect x="0" y="0" width="54" height="20" rx="1" fill={isLight ? '#FFFFFF' : isBw ? '#1E293B' : head} stroke={INK} strokeWidth="1.6" />
                <text
                  x="27"
                  y="14"
                  textAnchor="middle"
                  className="font-game"
                  fontSize="11.5"
                  fill={isLight ? INK : '#FFFFFF'}
                >
                  {d}단
                </text>

                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => {
                  const ry = 33 + (n - 1) * 16.5;
                  const isAnchor = n === 5;
                  return (
                    <g key={n}>
                      {isAnchor && (
                        <rect
                          x="2.5"
                          y={ry - 10}
                          width="49"
                          height="13.5"
                          rx="1.5"
                          fill={isLight ? '#F1F5F9' : '#FEF08A'}
                          stroke={isLight ? '#64748B' : tint === '#FFFBEB' ? '#D97706' : '#F59E0B'}
                          strokeWidth="1"
                        />
                      )}
                      <text
                        x="27"
                        y={ry}
                        textAnchor="middle"
                        className="font-mono-num font-bold"
                        fontSize="9.3"
                        fill={isAnchor ? colRed : INK}
                      >
                        {d}×{n}={d * n}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      );
    }

    /* 2/2. 2-2 곱셈구구 ② (6~9단 전체 식 + 0·1 + 짝꿍수) */
    case 'summary_gugudan_2': {
      const dans = [
        { d: 6, head: '#0284C7' },
        { d: 7, head: '#D97706' },
        { d: 8, head: '#EA580C' },
        { d: 9, head: '#7C3AED' },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F0F9FF')} />

          {/* 6단 ~ 9단 4 Columns */}
          {dans.map(({ d, head }, idx) => {
            const x = 6 + idx * 57.5;
            return (
              <g key={d} transform={`translate(${x}, 6)`}>
                <rect x="2" y="2" width="54" height="170" rx="2" fill={shadowInk} />
                <rect x="0" y="0" width="54" height="170" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
                <rect x="0" y="0" width="54" height="20" rx="1" fill={isLight ? '#FFFFFF' : isBw ? '#1E293B' : head} stroke={INK} strokeWidth="1.6" />
                <text
                  x="27"
                  y="14"
                  textAnchor="middle"
                  className="font-game"
                  fontSize="11.5"
                  fill={isLight ? INK : '#FFFFFF'}
                >
                  {d}단
                </text>

                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => {
                  const ry = 32.5 + (n - 1) * 16;
                  const isAnchor = n === 5;
                  return (
                    <g key={n}>
                      {isAnchor && (
                        <rect
                          x="2.5"
                          y={ry - 10}
                          width="49"
                          height="13.5"
                          rx="1.5"
                          fill={isLight ? '#F1F5F9' : '#FEF08A'}
                          stroke={isLight ? '#64748B' : '#F59E0B'}
                          strokeWidth="1"
                        />
                      )}
                      <text
                        x="27"
                        y={ry}
                        textAnchor="middle"
                        className="font-mono-num font-bold"
                        fontSize="9.3"
                        fill={isAnchor ? colRed : INK}
                      >
                        {d}×{n}={d * n}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}

          {/* Bottom 0/1 Rule & Same-Answer Pairs */}
          <rect x="6" y="182" width="104" height="42" rx="2" fill={hlBg('#FEE2E2')} stroke={INK} strokeWidth="1.7" />
          <text x="58" y="196" textAnchor="middle" className="font-game" fontSize="9.5" fill={colRed}>
            0·1 블랙홀 함정!
          </text>
          <text x="58" y="209" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.2" fill={INK}>
            □×0 = 0 (무조건 0)
          </text>
          <text x="58" y="220" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.2" fill={colBlue}>
            □×1 = □ (그대로)
          </text>

          <rect x="115" y="182" width="119" height="42" rx="2" fill={hlBg('#FEF9C3')} stroke={INK} strokeWidth="1.7" />
          <text x="174.5" y="196" textAnchor="middle" className="font-game" fontSize="9.5" fill={colAmber}>
            같은 답 짝꿍 암기!
          </text>
          <text x="174.5" y="209" textAnchor="middle" className="font-mono-num font-bold" fontSize="8.5" fill={INK}>
            12=2×6=3×4 | 18=2×9=3×6
          </text>
          <text x="174.5" y="220" textAnchor="middle" className="font-mono-num font-bold" fontSize="8.5" fill={INK}>
            24=3×8=4×6 | 36=4×9=6×6
          </text>
        </svg>
      );
    }

    /* 3. 3-2 곱셈 총정리 */
    case 'summary_mul3': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />

          {/* Left Top: (세 자리)×(한 자리) */}
          <rect x="9" y="9" width="108" height="106" rx="2" fill={shadowInk} />
          <rect x="7" y="7" width="108" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="61" y="21" textAnchor="middle" className="font-game" fontSize="9.5" fill={colBlue}>
            ① (세 자리)×(한 자리)
          </text>
          <text x="53" y="34" textAnchor="middle" className="font-mono-num font-bold" fontSize="8.5" fill={colRed}>2</text>
          <text x="68" y="34" textAnchor="middle" className="font-mono-num font-bold" fontSize="8.5" fill={colBlue}>3</text>
          <text x="65" y="48" textAnchor="middle" className="font-mono-num font-bold" fontSize="13.5" fill={INK}>3 6 8</text>
          <text x="38" y="62" textAnchor="middle" className="font-mono-num font-bold" fontSize="12" fill={INK}>×</text>
          <text x="80" y="62" textAnchor="middle" className="font-mono-num font-bold" fontSize="13.5" fill={INK}>4</text>
          <line x1="25" y1="67" x2="95" y2="67" stroke={INK} strokeWidth="1.8" />
          <text x="61" y="83" textAnchor="middle" className="font-mono-num font-bold" fontSize="14" fill={colBlue}>1 4 7 2</text>
          <text x="61" y="102" textAnchor="middle" className="font-body font-bold" fontSize="8.4" fill="#334155">
            곱한 뒤 올림수 더하기!
          </text>

          {/* Right Top: (두 자리)×(두 자리) 2층 세로셈 */}
          <rect x="125" y="9" width="108" height="106" rx="2" fill={shadowInk} />
          <rect x="123" y="7" width="108" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="177" y="21" textAnchor="middle" className="font-game" fontSize="9.5" fill={colGreen}>
            ② 2층 세로셈 (27×34)
          </text>
          <text x="175" y="37" textAnchor="middle" className="font-mono-num font-bold" fontSize="13" fill={INK}>2 7</text>
          <text x="152" y="51" textAnchor="middle" className="font-mono-num font-bold" fontSize="12" fill={INK}>×</text>
          <text x="175" y="51" textAnchor="middle" className="font-mono-num font-bold" fontSize="13" fill={INK}>3 4</text>
          <line x1="138" y1="55" x2="212" y2="55" stroke={INK} strokeWidth="1.6" />
          <text x="172" y="69" textAnchor="middle" className="font-mono-num font-bold" fontSize="12" fill={colBlue}>1 0 8</text>
          <text x="208" y="69" textAnchor="middle" className="font-body font-bold" fontSize="7.5" fill={colBlue}>1층</text>
          <text x="163" y="83" textAnchor="middle" className="font-mono-num font-bold" fontSize="12" fill={colGreen}>8 1</text>
          <text x="206" y="83" textAnchor="middle" className="font-body font-bold" fontSize="7.5" fill={colGreen}>밀기!</text>
          <line x1="138" y1="88" x2="212" y2="88" stroke={INK} strokeWidth="1.6" />
          <text x="172" y="103" textAnchor="middle" className="font-mono-num font-bold" fontSize="13.5" fill={INK}>9 1 8</text>

          {/* Bottom Left: 0 Rules & Mid-Zero Trap */}
          <rect x="7" y="121" width="132" height="101" rx="2" fill={hlBg('#FEF2F2')} stroke={INK} strokeWidth="1.8" />
          <text x="73" y="137" textAnchor="middle" className="font-game" fontSize="10" fill={colRed}>
            ③ 0 개수 &amp; 가운데 0 함정!
          </text>
          <text x="14" y="154" className="font-mono-num font-bold" fontSize="9.5" fill={INK}>
            • 30×40 = 1200 (0 두 개!)
          </text>
          <text x="14" y="170" className="font-mono-num font-bold" fontSize="9.5" fill={INK}>
            • 24×30 = 720 (0 한 개!)
          </text>
          <rect x="13" y="178" width="120" height="37" rx="2" fill="#FFFFFF" stroke={colRed} strokeWidth="1.3" />
          <text x="73" y="193" textAnchor="middle" className="font-mono-num font-bold" fontSize="10" fill={colRed}>
            304 × 5 = 1520 ⭕
          </text>
          <text x="73" y="208" textAnchor="middle" className="font-body font-bold" fontSize="8.3" fill="#475569">
            0×5=0에 올림 2 더하기! (1502❌)
          </text>

          {/* Bottom Right: 4-Box + J-man */}
          <rect x="145" y="121" width="88" height="101" rx="2" fill={hlBg('#FEF9C3')} stroke={INK} strokeWidth="1.8" />
          <text x="189" y="136" textAnchor="middle" className="font-game" fontSize="9.5" fill={colAmber}>
            어림 1초 컷!
          </text>
          <text x="189" y="151" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.2" fill={INK}>
            49×21 ≈ 50×20
          </text>
          <text x="189" y="164" textAnchor="middle" className="font-mono-num font-bold" fontSize="10" fill={colBlue}>
            = 1000 근처!
          </text>
          <MiniJman x={189} y={183} scale={0.55} pose="hero" />
        </svg>
      );
    }

    /* 4. 3-2 나눗셈 총정리 */
    case 'summary_div3': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />

          {/* Top Bar: Division Terms */}
          <rect x="9" y="8" width="224" height="58" rx="2" fill={shadowInk} />
          <rect x="7" y="6" width="224" height="58" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="119" y="30" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill={INK}>
            17 ÷ 5 = 3 … 2
          </text>
          <text x="53" y="45" textAnchor="middle" className="font-body font-bold" fontSize="8" fill="#475569">나누어지는수</text>
          <text x="95" y="45" textAnchor="middle" className="font-body font-bold" fontSize="8" fill={colBlue}>나누는수</text>
          <text x="135" y="45" textAnchor="middle" className="font-body font-bold" fontSize="8.5" fill={colGreen}>몫</text>
          <text x="175" y="45" textAnchor="middle" className="font-body font-bold" fontSize="8.5" fill={colRed}>나머지</text>
          <text x="119" y="58" textAnchor="middle" className="font-game" fontSize="8.5" fill={colGreen}>
            ★ 세로셈은 왼쪽 큰 자리(백→십→일)부터 나누기!
          </text>

          {/* Left Mid: 내림 & 두 자리 몫 */}
          <rect x="7" y="72" width="111" height="90" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="62.5" y="87" textAnchor="middle" className="font-game" fontSize="9.5" fill={colGreen}>
            ① 내림 &amp; 자릿수
          </text>
          <text x="62.5" y="105" textAnchor="middle" className="font-mono-num font-bold" fontSize="11.5" fill={INK}>
            48 ÷ 3 = 16
          </text>
          <text x="62.5" y="119" textAnchor="middle" className="font-body font-bold" fontSize="8.3" fill="#475569">
            남은 10이 내려와 18 합체!
          </text>
          <line x1="14" y1="126" x2="111" y2="126" stroke="#CBD5E1" strokeWidth="1.2" />
          <text x="62.5" y="142" textAnchor="middle" className="font-mono-num font-bold" fontSize="11.5" fill={colBlue}>
            256 ÷ 4 = 64
          </text>
          <text x="62.5" y="155" textAnchor="middle" className="font-body font-bold" fontSize="8.3" fill="#475569">
            2&lt;4면 십의 자리부터 (2자리 몫)
          </text>

          {/* Right Mid: 중간 0 함정 */}
          <rect x="123" y="72" width="110" height="90" rx="2" fill={hlBg('#FEF2F2')} stroke={INK} strokeWidth="1.8" />
          <text x="178" y="87" textAnchor="middle" className="font-game" fontSize="9.5" fill={colRed}>
            ② 중간 0 함정!
          </text>
          <text x="178" y="106" textAnchor="middle" className="font-mono-num font-bold" fontSize="12.5" fill={INK}>
            416 ÷ 4 = 104 ⭕
          </text>
          <text x="178" y="122" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.5" fill={colRed}>
            (14 쓰면 땡!! ❌)
          </text>
          <text x="178" y="140" textAnchor="middle" className="font-body font-bold" fontSize="8.4" fill="#334155">
            내린 수 1이 4보다 작아
          </text>
          <text x="178" y="153" textAnchor="middle" className="font-body font-bold" fontSize="8.4" fill={colRed}>
            못 나누면 몫에 ‘0’ 꼭 쓰기!
          </text>

          {/* Bottom: Remainder Rule + Verify */}
          <rect x="7" y="168" width="226" height="55" rx="2" fill={hlBg('#FEF9C3')} stroke={INK} strokeWidth="1.8" />
          <MiniJman x={26} y={182} scale={0.5} pose="hero" />
          <text x="136" y="185" textAnchor="middle" className="font-game" fontSize="10.5" fill={colRed}>
            절대 철칙: 나머지 &lt; 나누는 수 !
          </text>
          <text x="136" y="201" textAnchor="middle" className="font-body font-bold" fontSize="9.2" fill={INK}>
            나머지 0 = 나누어떨어진다
          </text>
          <text x="136" y="216" textAnchor="middle" className="font-game" fontSize="9.5" fill={colBlue}>
            검산: (나누는 수 × 몫) + 나머지 = 나누어지는 수
          </text>
        </svg>
      );
    }

    /* 5. 3-2 원 총정리 */
    case 'summary_circle3': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />

          {/* Left Top: Circle Diagram */}
          <rect x="7" y="7" width="110" height="118" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <circle cx="62" cy="60" r="42" fill={hlBg('#EFF6FF')} stroke={INK} strokeWidth="2.2" />
          <line x1="20" y1="60" x2="104" y2="60" stroke={colBlue} strokeWidth="2.4" />
          <line x1="62" y1="60" x2="92" y2="30" stroke={colRed} strokeWidth="2.4" />
          <circle cx="62" cy="60" r="3.8" fill={colViolet} stroke={INK} strokeWidth="1" />
          <text x="44" y="55" textAnchor="middle" className="font-game" fontSize="9.2" fill={colBlue}>지름</text>
          <text x="86" y="48" textAnchor="middle" className="font-game" fontSize="8.8" fill={colRed}>반지름</text>
          <text x="62" y="75" textAnchor="middle" className="font-game" fontSize="8.5" fill={colViolet}>원의 중심 ㅇ</text>
          <text x="62" y="117" textAnchor="middle" className="font-game" fontSize="8.8" fill={INK}>
            지름 = 반지름 × 2
          </text>

          {/* Right Top: 4 Circle Properties */}
          <rect x="124" y="9" width="110" height="118" rx="2" fill={shadowInk} />
          <rect x="122" y="7" width="110" height="118" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="177" y="22" textAnchor="middle" className="font-game" fontSize="10" fill={colViolet}>
            원의 4대 핵심 성질
          </text>
          <line x1="128" y1="27" x2="226" y2="27" stroke="#E2E8F0" strokeWidth="1.2" />
          <text x="128" y="42" className="font-body font-bold" fontSize="8.6" fill={INK}>① 중심 지나야 지름!</text>
          <text x="128" y="57" className="font-body font-bold" fontSize="8.6" fill={colBlue}>② 지름은 반으로 둘 나눔</text>
          <text x="128" y="72" className="font-body font-bold" fontSize="8.6" fill={colGreen}>③ 원 안 가장 긴 선분</text>
          <text x="128" y="87" className="font-body font-bold" fontSize="8.6" fill={INK}>④ 한 원의 지름·반지름</text>
          <text x="137" y="99" className="font-body font-bold" fontSize="8.4" fill={colViolet}>무수히 많고 길이 같음!</text>
          <text x="177" y="117" textAnchor="middle" className="font-game" fontSize="8.6" fill={colRed}>
            반지름 길수록 큰 원!
          </text>

          {/* Bottom: Compass Trap + Square Box Circle */}
          <rect x="7" y="131" width="133" height="92" rx="2" fill={hlBg('#FEF9C3')} stroke={INK} strokeWidth="1.8" />
          <text x="73.5" y="146" textAnchor="middle" className="font-game" fontSize="9.8" fill={colRed}>
            컴퍼스 반지름 함정!
          </text>
          <MiniJman x={24} y={165} scale={0.48} pose="panic" />
          <text x="86" y="164" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill={INK}>
            ① 침을 원의 중심에 콕!
          </text>
          <text x="86" y="179" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill={colRed}>
            ② 반지름만큼만 벌리기!
          </text>
          <text x="73.5" y="201" textAnchor="middle" className="font-mono-num font-bold" fontSize="9" fill={colBlue}>
            지름 10cm → 5cm 벌려!
          </text>
          <text x="73.5" y="215" textAnchor="middle" className="font-body font-bold" fontSize="8" fill="#475569">
            (10cm 벌리면 2배 커짐 ❌)
          </text>

          <rect x="145" y="131" width="87" height="92" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="188.5" y="145" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
            네모 상자 속 원
          </text>
          <rect x="167" y="152" width="44" height="44" fill={hlBg('#F8FAFC')} stroke={INK} strokeWidth="1.6" />
          <circle cx="189" cy="174" r="22" fill="#FFFFFF" stroke={colViolet} strokeWidth="1.8" />
          <line x1="167" y1="174" x2="211" y2="174" stroke={colRed} strokeWidth="1.4" strokeDasharray="3 2" />
          <text x="188.5" y="212" textAnchor="middle" className="font-game" fontSize="8.8" fill={colViolet}>
            지름 = 한 변!
          </text>
        </svg>
      );
    }

    /* 6. 3-2 분수 ① (분모/분자 · 단위분수 · 전체의 분수만큼) */
    case 'summary_frac3_1': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFDF2')} />

          {/* Left Top: 분수 구조 */}
          <rect x="7" y="7" width="110" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="62" y="22" textAnchor="middle" className="font-game" fontSize="10" fill={colBlue}>
            ① 분모 · 분자 구조
          </text>
          <SvgFrac x={34} y={54} num="3" den="5" size={16} />
          <text x="84" y="46" textAnchor="middle" className="font-game" fontSize="9.5" fill="#EA580C">
            분자 (부분)
          </text>
          <text x="84" y="69" textAnchor="middle" className="font-game" fontSize="9.5" fill={colBlue}>
            분모 (전체)
          </text>
          <text x="62" y="92" textAnchor="middle" className="font-body font-bold" fontSize="8.6" fill={INK}>
            아래부터 “5분의 3”
          </text>
          <text x="62" y="105" textAnchor="middle" className="font-body font-bold" fontSize="8.3" fill={colRed}>
            똑같이 나누기 필수!
          </text>

          {/* Right Top: 단위분수 레고 */}
          <rect x="123" y="7" width="110" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="178" y="22" textAnchor="middle" className="font-game" fontSize="10" fill={colGreen}>
            ② 단위분수 합체!
          </text>
          <text x="178" y="38" textAnchor="middle" className="font-body font-bold" fontSize="8.6" fill="#475569">
            분자 = 1 인 분수 (1/5)
          </text>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={133 + i * 18}
              y="48"
              width="17"
              height="22"
              fill={i < 3 ? (isLight ? '#CBD5E1' : '#FACC15') : '#FFFFFF'}
              stroke={INK}
              strokeWidth="1.5"
            />
          ))}
          <text x="178" y="88" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            1/5 이 3개 = 3/5!
          </text>
          <text x="178" y="104" textAnchor="middle" className="font-body font-bold" fontSize="8.2" fill={colGreen}>
            1/5씩 딸깍! 합체
          </text>

          {/* Bottom Box: 전체의 분수만큼 (10의 3/5) */}
          <rect x="9" y="121" width="224" height="102" rx="2" fill={shadowInk} />
          <rect x="7" y="119" width="224" height="102" rx="2" fill={hlBg('#FEF9C3')} stroke={INK} strokeWidth="1.8" />
          <text x="119" y="135" textAnchor="middle" className="font-game" fontSize="10.5" fill={colViolet}>
            ③ 전체의 분수만큼! (10의 3/5 은?)
          </text>

          {/* 5 groups of 2 circles (first 3 groups shaded) */}
          {[0, 1, 2, 3, 4].map((g) => {
            const gx = 16 + g * 42;
            const active = g < 3;
            return (
              <g key={g} transform={`translate(${gx}, 144)`}>
                <rect
                  x="0"
                  y="0"
                  width="36"
                  height="26"
                  rx="2"
                  fill={active ? (isLight ? '#F1F5F9' : '#DBEAFE') : '#FFFFFF'}
                  stroke={active ? colBlue : '#94A3B8'}
                  strokeWidth={active ? '1.6' : '1.2'}
                />
                <circle cx="11" cy="13" r="4.5" fill={active ? colBlue : '#E2E8F0'} stroke={INK} strokeWidth="1" />
                <circle cx="25" cy="13" r="4.5" fill={active ? colBlue : '#E2E8F0'} stroke={INK} strokeWidth="1" />
              </g>
            );
          })}

          <MiniJman x={26} y={180} scale={0.48} pose="hero" />
          <text x="136" y="191" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            ① ÷ 분모 (10÷5=2) → ② × 분자 (2×3=6!)
          </text>
          <text x="136" y="208" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill={colRed}>
            분모로 똑같이 묶고, 분자만큼 세면 1초 컷!
          </text>
        </svg>
      );
    }

    /* 7. 3-2 분수 ② (진·가·대분수 · 변환 · 수직선 · 비교) */
    case 'summary_frac3_2': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />

          {/* Top 3 Fraction Types */}
          <rect x="6" y="7" width="73" height="58" rx="2" fill={hlBg('#DBEAFE')} stroke={INK} strokeWidth="1.6" />
          <text x="42.5" y="20" textAnchor="middle" className="font-game" fontSize="9.5" fill={colBlue}>진분수 (&lt;1)</text>
          <SvgFrac x={42.5} y={42} num="2" den="5" size={11} />
          <text x="42.5" y="61" textAnchor="middle" className="font-body font-bold" fontSize="8" fill={INK}>분자 &lt; 분모</text>

          <rect x="83" y="7" width="74" height="58" rx="2" fill={hlBg('#FEF9C3')} stroke={INK} strokeWidth="1.6" />
          <text x="120" y="20" textAnchor="middle" className="font-game" fontSize="9.5" fill={colAmber}>가분수 (≥1)</text>
          <SvgFrac x={106} y={42} num="5" den="5" size={11} />
          <text x="122" y="45" textAnchor="middle" className="font-mono-num font-bold" fontSize="9" fill={INK}>=1,</text>
          <SvgFrac x={140} y={42} num="7" den="5" size={11} />
          <text x="120" y="61" textAnchor="middle" className="font-body font-bold" fontSize="8" fill={INK}>분자 ≥ 분모</text>

          <rect x="161" y="7" width="73" height="58" rx="2" fill={hlBg('#D1FAE5')} stroke={INK} strokeWidth="1.6" />
          <text x="197.5" y="20" textAnchor="middle" className="font-game" fontSize="9.5" fill={colGreen}>대분수</text>
          <SvgFrac x={202} y={42} whole="1" num="2" den="5" size={11} />
          <text x="197.5" y="61" textAnchor="middle" className="font-body font-bold" fontSize="8" fill={INK}>자연수+진분수</text>

          {/* Middle: Conversions */}
          <rect x="6" y="71" width="111" height="80" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="61.5" y="85" textAnchor="middle" className="font-game" fontSize="9.2" fill={colViolet}>
            대분수 → 가분수
          </text>
          <SvgFrac x={32} y={110} whole="1" num="2" den="3" size={12} />
          <text x="59" y="114" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>→</text>
          <SvgFrac x={88} y={110} num="5" den="3" size={12} />
          <text x="61.5" y="141" textAnchor="middle" className="font-body font-bold" fontSize="8.3" fill={colViolet}>
            분모고정! 3×1+2 = 5
          </text>

          <rect x="123" y="71" width="111" height="80" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="178.5" y="85" textAnchor="middle" className="font-game" fontSize="9.2" fill={colBlue}>
            가분수 → 대분수
          </text>
          <SvgFrac x={144} y={110} num="7" den="3" size={12} />
          <text x="169" y="114" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>→</text>
          <SvgFrac x={204} y={110} whole="2" num="1" den="3" size={12} />
          <text x="178.5" y="141" textAnchor="middle" className="font-body font-bold" fontSize="8.3" fill={colBlue}>
            7÷3 = 몫 2 … 나머지 1
          </text>

          {/* Bottom: Number Line & Compare */}
          <rect x="6" y="157" width="228" height="66" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <line x1="20" y1="181" x2="220" y2="181" stroke={INK} strokeWidth="2" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((s) => {
            const tx = 26 + s * 23.5;
            const isW = s % 4 === 0;
            return (
              <g key={s}>
                <line x1={tx} y1={isW ? 173 : 177} x2={tx} y2={isW ? 189 : 185} stroke={isW ? colGreen : INK} strokeWidth={isW ? '2.2' : '1.3'} />
                {isW && (
                  <text x={tx} y="199" textAnchor="middle" className="font-mono-num font-bold" fontSize="9" fill={colGreen}>
                    {s / 4}
                  </text>
                )}
              </g>
            );
          })}
          <text x="120" y="170" textAnchor="middle" className="font-body font-bold" fontSize="8.3" fill={colRed}>
            수직선 함정: 0~1 사이 칸 수(분모) 먼저 세기! (4칸→분모4)
          </text>
          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
            비교: 분모 같으면 분자 큰 쪽! 대↔가는 형태 통일!
          </text>
        </svg>
      );
    }

    /* 8. 3-2 들이와 무게 총정리 */
    case 'summary_measure3': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />

          {/* Top Unit Conversion */}
          <rect x="9" y="8" width="224" height="68" rx="2" fill={shadowInk} />
          <rect x="7" y="6" width="224" height="68" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="119" y="21" textAnchor="middle" className="font-game" fontSize="10.2" fill={colAmber}>
            ① 핵심 단위 환산 (1000배 점프!)
          </text>
          <text x="119" y="37" textAnchor="middle" className="font-mono-num font-bold" fontSize="11.2" fill={colBlue}>
            1 L = 1000 mL  |  1 kg = 1000 g  |  1 t = 1000 kg
          </text>
          <text x="119" y="52" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.5" fill={colRed}>
            ★ 0 함정 주의: 3050 mL = 3 L 50 mL (500 ❌)
          </text>
          <text x="119" y="66" textAnchor="middle" className="font-body font-bold" fontSize="8.5" fill={colViolet}>
            솜 1 kg과 쇠 1 kg의 무게는 서로 같다!
          </text>

          {/* Mid Left: 눈금 읽기 */}
          <rect x="7" y="82" width="111" height="72" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="62.5" y="96" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>
            ② 눈금 읽기 원칙
          </text>
          <rect x="15" y="103" width="22" height="42" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
          <rect x="15" y="122" width="22" height="23" fill={isLight ? '#E2E8F0' : '#BAE6FD'} stroke={colBlue} strokeWidth="1" />
          <line x1="39" y1="122" x2="54" y2="122" stroke={colRed} strokeWidth="1.4" strokeDasharray="2 2" />
          <circle cx="58" cy="122" r="4" fill="#FFFFFF" stroke={INK} strokeWidth="1.3" />
          <circle cx="58" cy="122" r="1.4" fill={INK} />
          <text x="89" y="117" textAnchor="middle" className="font-body font-bold" fontSize="8.4" fill={colBlue}>비커 눈높이</text>
          <text x="89" y="129" textAnchor="middle" className="font-body font-bold" fontSize="8.4" fill={colRed}>수평 맞추기!</text>
          <text x="89" y="144" textAnchor="middle" className="font-body font-bold" fontSize="8" fill="#475569">저울 1칸 세기</text>

          {/* Mid Right: 어림 기준 */}
          <rect x="123" y="82" width="110" height="72" rx="2" fill={hlBg('#FEF9C3')} stroke={INK} strokeWidth="1.8" />
          <text x="178" y="96" textAnchor="middle" className="font-game" fontSize="9.5" fill={colAmber}>
            ③ 실생활 어림 짝꿍
          </text>
          <text x="131" y="113" className="font-body font-bold" fontSize="8.6" fill={INK}>• 우유 1팩 ≈ 200 mL</text>
          <text x="131" y="126" className="font-body font-bold" fontSize="8.6" fill={INK}>• 큰 생수 ≈ 2 L (2 kg)</text>
          <text x="131" y="139" className="font-body font-bold" fontSize="8.6" fill={INK}>• 귤 1개 ≈ 100 g</text>
          <text x="131" y="150" className="font-body font-bold" fontSize="8.4" fill={colViolet}>• 승용차·코끼리 ≈ 1~5 t</text>

          {/* Bottom: Add/Sub 1000 Rule */}
          <rect x="7" y="160" width="226" height="63" rx="2" fill={hlBg('#FEE2E2')} stroke={INK} strokeWidth="1.8" />
          <MiniJman x={25} y={175} scale={0.48} pose="panic" />
          <text x="135" y="176" textAnchor="middle" className="font-game" fontSize="10" fill={colRed}>
            ④ 덧셈·뺄셈 = 1000 빌려오기! (100 ❌)
          </text>
          <text x="135" y="193" textAnchor="middle" className="font-mono-num font-bold" fontSize="9" fill={INK}>
            덧셈: 1L 700mL + 1L 600mL = 3L 300mL
          </text>
          <text x="135" y="210" textAnchor="middle" className="font-mono-num font-bold" fontSize="9" fill={colBlue}>
            뺄셈: 3kg 200g - 1kg 500g = 2kg 1200g - 1kg 500g
          </text>
        </svg>
      );
    }

    default:
      return null;
  }
};
