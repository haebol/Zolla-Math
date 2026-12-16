import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan, HeroJManVariant } from './HeroJManVariants';

interface FracDiv6_1ComicSceneProps {
  sceneType: EpisodeSceneType;
  inkMode?: PrintInkMode;
}

const INK = '#141B29';

const Frac: React.FC<{
  x: number;
  y: number;
  whole?: number | string;
  num: number | string;
  den: number | string;
  size?: number;
  barWidth?: number;
  numCol?: string;
  denCol?: string;
  wholeCol?: string;
  crossNumCol?: string;
  crossDenCol?: string;
}> = ({
  x,
  y,
  whole,
  num,
  den,
  size = 15,
  barWidth = 24,
  numCol = '#EA580C',
  denCol = '#1D4ED8',
  wholeCol = '#047857',
  crossNumCol,
  crossDenCol,
}) => (
  <g transform={`translate(${x}, ${y})`}>
    {whole !== undefined && whole !== '' && (
      <text
        x={-barWidth / 2 - 9}
        y="5.5"
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize={size + 3}
        fill={wholeCol}
      >
        {whole}
      </text>
    )}
    <text
      x="0"
      y="-4.5"
      textAnchor="middle"
      className="font-mono-num font-bold"
      fontSize={size}
      fill={numCol}
    >
      {num}
    </text>
    {crossNumCol && (
      <line
        x1={-barWidth * 0.35}
        y1="-17"
        x2={barWidth * 0.35}
        y2="-3"
        stroke={crossNumCol}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    )}
    <line
      x1={-barWidth / 2}
      y1="0"
      x2={barWidth / 2}
      y2="0"
      stroke={INK}
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <text
      x="0"
      y={size + 1.5}
      textAnchor="middle"
      className="font-mono-num font-bold"
      fontSize={size}
      fill={denCol}
    >
      {den}
    </text>
    {crossDenCol && (
      <line
        x1={-barWidth * 0.35}
        y1="3"
        x2={barWidth * 0.35}
        y2="17"
        stroke={crossDenCol}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    )}
  </g>
);

const CancelCircle: React.FC<{
  x: number;
  y: number;
  val: string | number;
  color: string;
  bwMode: boolean;
}> = ({ x, y, val, color, bwMode }) => (
  <g transform={`translate(${x}, ${y})`}>
    <circle cx="0" cy="0" r="8" fill="#FFFFFF" stroke={bwMode ? INK : color} strokeWidth="1.6" />
    <text
      x="0"
      y="3.2"
      textAnchor="middle"
      className="font-mono-num font-bold"
      fontSize="10.2"
      fill={bwMode ? INK : color}
    >
      {val}
    </text>
  </g>
);

type FracDiv61Tone = 'blue' | 'emerald' | 'gold' | 'hazard' | 'violet';

const FD61_PALETTE: Record<
  FracDiv61Tone,
  {
    skyBg: string;
    rayFill: string;
    hillBack: string;
    hillFront: string;
    barStroke: string;
    barText: string;
  }
> = {
  blue: {
    skyBg: '#BAE6FD',
    rayFill: '#E0F2FE',
    hillBack: '#86EFAC',
    hillFront: '#4ADE80',
    barStroke: '#2563EB',
    barText: '#1E40AF',
  },
  emerald: {
    skyBg: '#BAE6FD',
    rayFill: '#E0F2FE',
    hillBack: '#86EFAC',
    hillFront: '#4ADE80',
    barStroke: '#059669',
    barText: '#065F46',
  },
  gold: {
    skyBg: '#BAE6FD',
    rayFill: '#E0F2FE',
    hillBack: '#86EFAC',
    hillFront: '#4ADE80',
    barStroke: '#D97706',
    barText: '#92400E',
  },
  hazard: {
    skyBg: '#FED7AA',
    rayFill: '#FFEDD5',
    hillBack: '#86EFAC',
    hillFront: '#4ADE80',
    barStroke: '#EA580C',
    barText: '#9A3412',
  },
  violet: {
    skyBg: '#DDD6FE',
    rayFill: '#EDE9FE',
    hillBack: '#86EFAC',
    hillFront: '#4ADE80',
    barStroke: '#7C3AED',
    barText: '#4C1D95',
  },
};

const FracDiv61CaptureShell: React.FC<{
  inkMode: PrintInkMode;
  tone: FracDiv61Tone;
  trapBanner?: string;
  headerChip?: string;
  jollaman: {
    variant: HeroJManVariant;
    flip?: boolean;
    x?: number;
    y?: number;
    scale?: number;
  };
  tipBar: string;
  children: React.ReactNode;
}> = ({ inkMode, tone, trapBanner, headerChip, jollaman, tipBar, children }) => {
  const lightMode = inkMode !== 'full';
  const bwMode = inkMode === 'bw_worksheet';
  const pal = FD61_PALETTE[tone];
  const hillTop = 186;

  return (
    <svg viewBox="0 0 240 230" className="w-full h-full">
      <rect x="0" y="0" width="240" height="230" fill={lightMode ? '#FFFFFF' : pal.skyBg} />

      <g opacity={lightMode ? '0.5' : '0.68'}>
        <polygon points="120,104 0,0 44,0" fill={lightMode ? '#F8FAFC' : pal.rayFill} />
        <polygon points="120,104 88,0 144,0" fill={lightMode ? '#F8FAFC' : pal.rayFill} />
        <polygon points="120,104 190,0 240,0 240,34" fill={lightMode ? '#F8FAFC' : pal.rayFill} />
        <polygon points="120,104 240,68 240,122" fill={lightMode ? '#F8FAFC' : pal.rayFill} />
        <polygon points="120,104 0,68 0,122" fill={lightMode ? '#F8FAFC' : pal.rayFill} />
      </g>

      <path
        d={`M 0 ${hillTop} Q 72 ${hillTop - 7} 145 ${hillTop - 1} T 240 ${hillTop - 4} L 240 230 L 0 230 Z`}
        fill={lightMode ? '#F1F5F9' : pal.hillBack}
      />
      <path
        d={`M 0 ${hillTop + 10} Q 110 ${hillTop + 5} 240 ${hillTop + 9} L 240 230 L 0 230 Z`}
        fill={lightMode ? '#E2E8F0' : pal.hillFront}
      />

      {trapBanner && (
        <g transform="translate(10, 7)">
          <rect
            x="0"
            y="0"
            width="166"
            height="19"
            rx="4"
            fill={bwMode ? '#FFFFFF' : '#FEE2E2'}
            stroke={bwMode ? INK : '#DC2626'}
            strokeWidth="1.5"
          />
          <text
            x="83"
            y="12.5"
            textAnchor="middle"
            className="font-game"
            fontSize={trapBanner.length > 22 ? 7.6 : trapBanner.length > 19 ? 8.1 : 8.6}
            fill={bwMode ? INK : '#DC2626'}
          >
            {trapBanner}
          </text>
        </g>
      )}

      {!trapBanner && headerChip && (
        <g transform="translate(12, 8)">
          <rect
            x="0"
            y="0"
            width="160"
            height="19"
            rx="9"
            fill="#FFFFFF"
            stroke={bwMode ? INK : pal.barStroke}
            strokeWidth="1.5"
          />
          <text
            x="80"
            y="12.5"
            textAnchor="middle"
            className="font-game"
            fontSize={headerChip.length > 22 ? 8.1 : 9}
            fill={bwMode ? INK : pal.barText}
          >
            {headerChip}
          </text>
        </g>
      )}

      {children}

      <HeroJMan
        variant={jollaman.variant}
        x={jollaman.x ?? 206}
        y={jollaman.y ?? 138}
        scale={jollaman.scale ?? 0.62}
        flip={jollaman.flip}
        bwMode={bwMode}
      />

      <g transform="translate(10, 198)">
        <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
        <rect
          x="0"
          y="0"
          width="220"
          height="23"
          rx="4"
          fill="#FFFFFF"
          stroke={bwMode ? INK : pal.barStroke}
          strokeWidth="1.8"
        />
        <text
          x="110"
          y="14.5"
          textAnchor="middle"
          className="font-game"
          fontSize={tipBar.length > 31 ? 7.6 : tipBar.length > 26 ? 8.3 : 9}
          fill={bwMode ? INK : pal.barText}
        >
          {tipBar}
        </text>
      </g>
    </svg>
  );
};

export const FracDiv6_1ComicScene: React.FC<FracDiv6_1ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const lightMode = inkMode !== 'full';
  const bwMode = inkMode === 'bw_worksheet';
  const guideShadow = lightMode ? '#CBD5E1' : INK;

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'fracdiv6_1_guide': {
      const legend = [
        { color: '#2563EB', tag: '기본', rank: '★ N', desc: '1÷자연수 기초 (1장)' },
        { color: '#059669', tag: '필살', rank: '★★ R', desc: '×1/자연수·약분 (5장)' },
        { color: '#D97706', tag: '핵심', rank: '★★★ SR', desc: '▲÷●·만능×1/● (2장)' },
        { color: '#EA580C', tag: '함정·도전', rank: '★★★ SR', desc: '함정4·응용2 (6장)' },
        { color: '#0F172A', tag: '보스·칭찬', rank: '★★★★ SSR', desc: '최종보스·완주보상 (2장)' },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={lightMode ? '#FFFFFF' : '#F8FAFC'} />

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
            <ellipse cx="-9" cy="54" rx="5" ry="2.8" fill={bwMode ? INK : '#7C3AED'} stroke={INK} strokeWidth="1.2" />
            <ellipse cx="9" cy="54" rx="5" ry="2.8" fill={bwMode ? INK : '#7C3AED'} stroke={INK} strokeWidth="1.2" />
          </g>

          <text x="136" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            J-man 포카 도감!
          </text>
          <text x="136" y="40" textAnchor="middle" className="font-game" fontSize="9.8" fill={bwMode ? INK : '#EA580C'}>
            오늘도 숫자한테 당하는 J-man 모으기!
          </text>

          <rect x="12" y="54" width="220" height="30" rx="2" fill={guideShadow} />
          <rect
            x="10"
            y="52"
            width="220"
            height="30"
            rx="2"
            fill={lightMode ? '#FFFFFF' : '#FEF08A'}
            stroke={INK}
            strokeWidth="2.2"
          />
          <text x="120" y="71" textAnchor="middle" className="font-game" fontSize="9.6" fill={INK}>
            순서: 자연수÷자연수 → 분수÷자연수 → 완주
          </text>

          <rect x="12" y="94" width="220" height="128" rx="2" fill={guideShadow} />
          <rect x="10" y="92" width="220" height="128" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="20" y="109" className="font-game" fontSize="10.5" fill={INK}>
            역할 &amp; 희귀도 피라미드 (표지 1 + 16장)
          </text>
          {legend.map((row, idx) => {
            const ry = 127 + idx * 20;
            const bwSwatch = ['#E2E8F0', '#CBD5E1', '#94A3B8', '#475569', '#141B29'][idx] ?? '#CBD5E1';
            return (
              <g key={row.tag}>
                <rect x="16" y={ry - 7.5} width="9" height="9" rx="1" fill={bwMode ? bwSwatch : row.color} stroke={INK} strokeWidth="1.3" />
                <text x="29" y={ry} className="font-game" fontSize="8.8" fill={bwMode ? INK : row.color}>
                  {row.tag}
                </text>
                <text x="76" y={ry} className="font-mono-num font-bold" fontSize="7.4" fill={INK}>
                  {row.rank}
                </text>
                <text x="129" y={ry} className="font-body font-bold" fontSize="8.2" fill={bwMode ? INK : '#475569'}>
                  {row.desc}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    /* 01: 1 ÷ 4 = 1/4 */
    case 'fracdiv6_1_one_div_nat':
      return (
        <FracDiv61CaptureShell
          inkMode={inkMode}
          tone="blue"
          headerChip="1 ÷ (자연수) = 1 / (자연수)!"
          jollaman={{ variant: 'super_stand', x: 204, y: 132, scale: 0.6 }}
          tipBar="1(피자) → 위 분자! 4(사람) → 아래 분모!"
        >
          <rect x="12" y="34" width="164" height="148" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <g transform="translate(56, 98)">
            <circle cx="0" cy="0" r="30" fill={bwMode ? '#FFFFFF' : '#FEF3C7'} stroke={INK} strokeWidth="2" />
            <line x1="-30" y1="0" x2="30" y2="0" stroke={INK} strokeWidth="1.6" />
            <line x1="0" y1="-30" x2="0" y2="30" stroke={INK} strokeWidth="1.6" />
            <g transform="translate(4, -4)">
              <path d="M 0 0 L 0 -30 A 30 30 0 0 1 30 0 Z" fill={bwMode ? '#E2E8F0' : '#F97316'} stroke={INK} strokeWidth="1.8" />
            </g>
            <text x="0" y="45" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>
              4조각 중 1조각!
            </text>
          </g>
          <text x="116" y="102" textAnchor="middle" className="font-mono-num font-bold" fontSize="14" fill={INK}>
            1÷4 =
          </text>
          <Frac
            x={154}
            y={98}
            num={1}
            den={4}
            size={18}
            numCol={bwMode ? INK : '#EA580C'}
            denCol={bwMode ? INK : '#1D4ED8'}
          />
          <text x="134" y="146" textAnchor="middle" className="font-game" fontSize="9.2" fill={bwMode ? INK : '#1D4ED8'}>
            한 사람 = 1/4판!
          </text>
        </FracDiv61CaptureShell>
      );

    /* 02: 3 ÷ 4 = 3/4 */
    case 'fracdiv6_1_nat_div_nat':
      return (
        <FracDiv61CaptureShell
          inkMode={inkMode}
          tone="gold"
          headerChip="★핵심★ ▲ ÷ ● = ▲ / ●!"
          jollaman={{ variant: 'iron_fly', x: 204, y: 126, scale: 0.6 }}
          tipBar="앞의 수(3) → 위 분자! 뒤의 수(4) → 아래 분모!"
        >
          <rect x="12" y="34" width="164" height="72" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${38 + i * 54}, 64)`}>
              <circle cx="0" cy="0" r="18" fill={bwMode ? '#FFFFFF' : '#FEF3C7'} stroke={INK} strokeWidth="1.8" />
              <line x1="-18" y1="0" x2="18" y2="0" stroke={INK} strokeWidth="1.2" />
              <line x1="0" y1="-18" x2="0" y2="18" stroke={INK} strokeWidth="1.2" />
              <path d="M 0 0 L 0 -18 A 18 18 0 0 1 18 0 Z" fill={bwMode ? '#CBD5E1' : '#F97316'} stroke={INK} strokeWidth="1.4" />
            </g>
          ))}
          <text x="94" y="97" textAnchor="middle" className="font-game" fontSize="8.8" fill={INK}>
            1/4조각씩 3개 모으면 3/4판!
          </text>

          <rect x="12" y="114" width="164" height="68" rx="8" fill={bwMode ? '#FFFFFF' : '#FFFBEB'} stroke={bwMode ? INK : '#D97706'} strokeWidth="2.2" />
          <text x="58" y="152" textAnchor="middle" className="font-mono-num font-bold" fontSize="15" fill={INK}>
            3 ÷ 4 =
          </text>
          <Frac
            x={106}
            y={148}
            num={3}
            den={4}
            size={18}
            numCol={bwMode ? INK : '#EA580C'}
            denCol={bwMode ? INK : '#1D4ED8'}
          />
          <text x="148" y="140" textAnchor="middle" className="font-game" fontSize="8.8" fill={bwMode ? INK : '#EA580C'}>
            앞→위!
          </text>
          <text x="148" y="158" textAnchor="middle" className="font-game" fontSize="8.8" fill={bwMode ? INK : '#1D4ED8'}>
            뒤→아래!
          </text>
        </FracDiv61CaptureShell>
      );

    /* 03: 5 ÷ 3 = 5/3 = 1과 2/3 */
    case 'fracdiv6_1_improper_quotient':
      return (
        <FracDiv61CaptureShell
          inkMode={inkMode}
          tone="emerald"
          headerChip="몫이 1보다 큰 자연수 ÷ 자연수"
          jollaman={{ variant: 'super_fly', x: 204, y: 126, scale: 0.6 }}
          tipBar="앞 수가 더 크면 가분수 5/3 → 대분수 1과 2/3!"
        >
          <rect x="12" y="34" width="164" height="62" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={20 + i * 30}
              y="44"
              width="25"
              height="20"
              rx="3"
              fill={bwMode ? '#FFFFFF' : i < 3 ? '#FDE68A' : '#FED7AA'}
              stroke={INK}
              strokeWidth="1.6"
            />
          ))}
          <text x="94" y="83" textAnchor="middle" className="font-game" fontSize="8.8" fill={bwMode ? INK : '#047857'}>
            빵 5개 ÷ 3명 = 한 사람 1개 넘게!
          </text>

          <rect x="12" y="106" width="164" height="76" rx="8" fill={bwMode ? '#FFFFFF' : '#ECFDF5'} stroke={bwMode ? INK : '#059669'} strokeWidth="2.2" />
          <text x="42" y="148" textAnchor="middle" className="font-mono-num font-bold" fontSize="13.5" fill={INK}>
            5÷3 =
          </text>
          <Frac x={80} y={144} num={5} den={3} size={15} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#1D4ED8'} />
          <text x="104" y="148" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>
          <Frac
            x={146}
            y={144}
            whole={1}
            num={2}
            den={3}
            size={15}
            wholeCol={bwMode ? INK : '#047857'}
            numCol={bwMode ? INK : '#EA580C'}
            denCol={bwMode ? INK : '#1D4ED8'}
          />
        </FracDiv61CaptureShell>
      );

    /* 04: 3 ÷ 5 함정 */
    case 'fracdiv6_1_order_swap_trap':
      return (
        <FracDiv61CaptureShell
          inkMode={inkMode}
          tone="hazard"
          trapBanner="경보! 5/3 ❌ 순서 뒤집기 대참사!"
          jollaman={{ variant: 'karate_kick', flip: true, x: 206, y: 132, scale: 0.6 }}
          tipBar="3 ÷ 5 는 1보다 작은 3/5! 앞→위, 뒤→아래!"
        >
          <rect x="10" y="34" width="78" height="148" rx="6" fill={bwMode ? '#FFFFFF' : '#FEE2E2'} stroke={bwMode ? INK : '#DC2626'} strokeWidth="2" />
          <text x="49" y="52" textAnchor="middle" className="font-game" fontSize="10.2" fill={bwMode ? INK : '#DC2626'}>
            실수 ❌
          </text>
          <text x="49" y="72" textAnchor="middle" className="font-mono-num font-bold" fontSize="11.5" fill={INK}>
            3 ÷ 5 =
          </text>
          <Frac x={49} y={108} num={5} den={3} size={17} numCol={bwMode ? INK : '#DC2626'} denCol={bwMode ? INK : '#DC2626'} />
          <line x1="24" y1="86" x2="74" y2="132" stroke={bwMode ? INK : '#DC2626'} strokeWidth="2.8" strokeLinecap="round" />
          <text x="49" y="156" textAnchor="middle" className="font-game" fontSize="8.4" fill={bwMode ? INK : '#DC2626'}>
            큰 수 5가 아래?!
          </text>

          <rect x="94" y="34" width="84" height="148" rx="6" fill={bwMode ? '#FFFFFF' : '#DCFCE7'} stroke={bwMode ? INK : '#059669'} strokeWidth="2.2" />
          <text x="136" y="52" textAnchor="middle" className="font-game" fontSize="10.2" fill={bwMode ? INK : '#059669'}>
            정답 ⭕
          </text>
          <text x="136" y="72" textAnchor="middle" className="font-mono-num font-bold" fontSize="11.5" fill={INK}>
            3 ÷ 5 =
          </text>
          <Frac x={136} y={108} num={3} den={5} size={18} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#1D4ED8'} />
          <text x="136" y="156" textAnchor="middle" className="font-game" fontSize="8.8" fill={bwMode ? INK : '#047857'}>
            앞(3)→위 · 뒤(5)→아래!
          </text>
        </FracDiv61CaptureShell>
      );

    /* 05: 6/7 ÷ 3 = 2/7 */
    case 'fracdiv6_1_num_divisible':
      return (
        <FracDiv61CaptureShell
          inkMode={inkMode}
          tone="emerald"
          headerChip="분자가 배수면? 분자만 ÷ 자연수!"
          jollaman={{ variant: 'strange_shield', flip: true, x: 206, y: 132, scale: 0.6 }}
          tipBar="분모 7 자물쇠 고정! 분자 6만 ÷ 3 = 2/7!"
        >
          <rect x="12" y="34" width="164" height="66" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          {Array.from({ length: 7 }).map((_, i) => (
            <rect
              key={i}
              x={18 + i * 22}
              y="45"
              width="20"
              height="24"
              rx="2"
              fill={
                bwMode
                  ? i < 6
                    ? '#CBD5E1'
                    : '#FFFFFF'
                  : i < 2
                  ? '#34D399'
                  : i < 4
                  ? '#60A5FA'
                  : i < 6
                  ? '#FBBF24'
                  : '#F1F5F9'
              }
              stroke={INK}
              strokeWidth="1.4"
            />
          ))}
          <text x="94" y="88" textAnchor="middle" className="font-game" fontSize="8.8" fill={INK}>
            6칸을 3명에게 나누면 각 2칸(2/7)!
          </text>

          <rect x="12" y="110" width="164" height="72" rx="8" fill={bwMode ? '#FFFFFF' : '#ECFDF5'} stroke={bwMode ? INK : '#059669'} strokeWidth="2.2" />
          <Frac x={34} y={146} num={6} den={7} size={15} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#1D4ED8'} />
          <text x="58" y="150" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>÷3=</text>
          <Frac x={96} y={146} num="6÷3" den={7} size={13} barWidth={34} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#1D4ED8'} />
          <text x="126" y="150" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>=</text>
          <Frac x={152} y={146} num={2} den={7} size={17} numCol={bwMode ? INK : '#047857'} denCol={bwMode ? INK : '#1D4ED8'} />
        </FracDiv61CaptureShell>
      );

    /* 06: 3/5 ÷ 2 = 6/10 ÷ 2 = 3/10 */
    case 'fracdiv6_1_equiv_scale':
      return (
        <FracDiv61CaptureShell
          inkMode={inkMode}
          tone="emerald"
          headerChip="안 나눠지면? 배수 분수로 쪼개기!"
          jollaman={{ variant: 'spider_web', x: 204, y: 132, scale: 0.6 }}
          tipBar="분모·분자에 ×2! 3/5 → 6/10 ÷ 2 = 3/10!"
        >
          <rect x="12" y="34" width="164" height="66" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          {Array.from({ length: 10 }).map((_, i) => (
            <rect
              key={i}
              x={18 + i * 15.2}
              y="45"
              width="14"
              height="24"
              rx="2"
              fill={
                bwMode
                  ? i < 6
                    ? '#CBD5E1'
                    : '#FFFFFF'
                  : i < 3
                  ? '#10B981'
                  : i < 6
                  ? '#93C5FD'
                  : '#F1F5F9'
              }
              stroke={INK}
              strokeWidth="1.2"
            />
          ))}
          <text x="94" y="88" textAnchor="middle" className="font-game" fontSize="8.8" fill={bwMode ? INK : '#1D4ED8'}>
            3/5 = 6/10 변신 → 반 나누면 3/10!
          </text>

          <rect x="12" y="110" width="164" height="72" rx="8" fill={bwMode ? '#FFFFFF' : '#FFFFFF'} stroke={INK} strokeWidth="2.2" />
          <Frac x={30} y={146} num={3} den={5} size={14} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#1D4ED8'} />
          <text x="49" y="150" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>÷2=</text>
          <Frac x={78} y={146} num={6} den={10} size={14} numCol={bwMode ? INK : '#2563EB'} denCol={bwMode ? INK : '#2563EB'} />
          <text x="108" y="150" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>÷2=</text>
          <Frac x={144} y={146} num={3} den={10} size={16} numCol={bwMode ? INK : '#047857'} denCol={bwMode ? INK : '#1D4ED8'} />
        </FracDiv61CaptureShell>
      );

    /* 07: 3/5 ÷ 4 = 3/5 × 1/4 = 3/20 */
    case 'fracdiv6_1_mul_reciprocal':
      return (
        <FracDiv61CaptureShell
          inkMode={inkMode}
          tone="gold"
          headerChip="★만능 공식★ ÷ ● = × (1 / ●)!"
          jollaman={{ variant: 'strange_dual', x: 204, y: 126, scale: 0.6 }}
          tipBar="4로 나누기 = 4등분 중 1칸 = × 1/4 = 3/20!"
        >
          <rect x="12" y="34" width="164" height="148" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          {/* 5×4 mini grid */}
          <g transform="translate(22, 46)">
            {Array.from({ length: 4 }).map((_, r) =>
              Array.from({ length: 5 }).map((__, c) => (
                <rect
                  key={`${r}-${c}`}
                  x={c * 14}
                  y={r * 14}
                  width="13"
                  height="13"
                  fill={
                    bwMode
                      ? c < 3 && r === 0
                        ? '#94A3B8'
                        : '#FFFFFF'
                      : c < 3 && r === 0
                      ? '#10B981'
                      : c < 3
                      ? '#FED7AA'
                      : r === 0
                      ? '#BFDBFE'
                      : '#F8FAFC'
                  }
                  stroke={INK}
                  strokeWidth="1"
                />
              ))
            )}
            <text x="35" y="70" textAnchor="middle" className="font-game" fontSize="8.4" fill={INK}>
              20칸 중 초록 3칸!
            </text>
          </g>

          <g transform="translate(132, 82)">
            <Frac x={-18} y={0} num={3} den={5} size={14} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#1D4ED8'} />
            <text x="0" y="4" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>÷4</text>
            <text x="20" y="4" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>=</text>
          </g>
          <g transform="translate(116, 146)">
            <Frac x={-48} y={0} num={3} den={5} size={14} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#1D4ED8'} />
            <text x="-26" y="4" textAnchor="middle" className="font-game" fontSize="13" fill={bwMode ? INK : '#059669'}>×</text>
            <Frac x={-4} y={0} num={1} den={4} size={14} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#1D4ED8'} />
            <text x="16" y="4" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>=</text>
            <Frac x={38} y={0} num={3} den={20} size={15} numCol={bwMode ? INK : '#B45309'} denCol={bwMode ? INK : '#1D4ED8'} />
          </g>
        </FracDiv61CaptureShell>
      );

    /* 08: 3/5 ÷ 2 함정 (6/5 ❌ -> 3/10 ⭕) */
    case 'fracdiv6_1_mul_instead_trap':
      return (
        <FracDiv61CaptureShell
          inkMode={inkMode}
          tone="hazard"
          trapBanner="경보! 6/5 ❌ 분자 곱셈 뻥튀기!"
          jollaman={{ variant: 'karate_kick', flip: true, x: 206, y: 132, scale: 0.6 }}
          tipBar="나누는 수 2는 아래(분모)로! 3/(5×2) = 3/10!"
        >
          <rect x="10" y="34" width="78" height="148" rx="6" fill={bwMode ? '#FFFFFF' : '#FEE2E2'} stroke={bwMode ? INK : '#DC2626'} strokeWidth="2" />
          <text x="49" y="52" textAnchor="middle" className="font-game" fontSize="10.2" fill={bwMode ? INK : '#DC2626'}>
            실수 ❌
          </text>
          <Frac x={49} y={88} num="3×2" den={5} size={13} barWidth={34} numCol={bwMode ? INK : '#DC2626'} denCol={INK} />
          <text x="49" y="132" textAnchor="middle" className="font-mono-num font-bold" fontSize="12" fill={bwMode ? INK : '#DC2626'}>
            = 6/5 (2배!)
          </text>
          <line x1="24" y1="68" x2="74" y2="112" stroke={bwMode ? INK : '#DC2626'} strokeWidth="2.6" strokeLinecap="round" />
          <text x="49" y="160" textAnchor="middle" className="font-game" fontSize="8.3" fill={bwMode ? INK : '#DC2626'}>
            나눴는데 커지면 땡!
          </text>

          <rect x="94" y="34" width="84" height="148" rx="6" fill={bwMode ? '#FFFFFF' : '#DCFCE7'} stroke={bwMode ? INK : '#059669'} strokeWidth="2.2" />
          <text x="136" y="52" textAnchor="middle" className="font-game" fontSize="10.2" fill={bwMode ? INK : '#059669'}>
            정답 ⭕
          </text>
          <Frac x={136} y={88} num={3} den="5×2" size={13} barWidth={34} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#047857'} />
          <text x="136" y="136" textAnchor="middle" className="font-mono-num font-bold" fontSize="13.5" fill={bwMode ? INK : '#047857'}>
            = 3/10 ⭕
          </text>
          <text x="136" y="160" textAnchor="middle" className="font-game" fontSize="8.4" fill={bwMode ? INK : '#047857'}>
            나누는 수는 분모로!
          </text>
        </FracDiv61CaptureShell>
      );

    /* 09: 9/4 ÷ 6 = 9/4 × 1/6 = 3/8 */
    case 'fracdiv6_1_improper_div_nat':
      return (
        <FracDiv61CaptureShell
          inkMode={inkMode}
          tone="emerald"
          headerChip="가분수 ÷ 자연수: X 레이저 약분!"
          jollaman={{ variant: 'spider_hang', x: 204, y: 126, scale: 0.6 }}
          tipBar="÷6 → ×1/6 변신 뒤 9↔6 X약분(3,2) = 3/8!"
        >
          <rect x="12" y="34" width="164" height="148" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="94" y="54" textAnchor="middle" className="font-mono-num font-bold" fontSize="12" fill={INK}>
            9/4 ÷ 6 = 9/4 × 1/6
          </text>
          <Frac
            x={42}
            y={104}
            num={9}
            den={4}
            size={17}
            numCol={bwMode ? INK : '#EA580C'}
            denCol={bwMode ? INK : '#1D4ED8'}
            crossNumCol={bwMode ? INK : '#DC2626'}
          />
          <text x="66" y="108" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>×</text>
          <Frac
            x={90}
            y={104}
            num={1}
            den={6}
            size={17}
            numCol={bwMode ? INK : '#EA580C'}
            denCol={bwMode ? INK : '#1D4ED8'}
            crossDenCol={bwMode ? INK : '#DC2626'}
          />
          <line x1="42" y1="88" x2="90" y2="122" stroke={bwMode ? INK : '#DC2626'} strokeWidth="2.2" />
          <CancelCircle x={42} y={71} val={3} color="#DC2626" bwMode={bwMode} />
          <CancelCircle x={90} y={139} val={2} color="#DC2626" bwMode={bwMode} />
          <text x="118" y="108" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>=</text>
          <Frac x={148} y={104} num={3} den={8} size={18} numCol={bwMode ? INK : '#059669'} denCol={bwMode ? INK : '#059669'} />
          <text x="94" y="168" textAnchor="middle" className="font-game" fontSize="9.2" fill={bwMode ? INK : '#047857'}>
            (3×1) / (4×2) = 3/8 완성!
          </text>
        </FracDiv61CaptureShell>
      );

    /* 10: 2와 2/3 ÷ 4 = 2/3 */
    case 'fracdiv6_1_mixed_div_nat':
      return (
        <FracDiv61CaptureShell
          inkMode={inkMode}
          tone="emerald"
          headerChip="대분수 ÷ 자연수 표준 3단계!"
          jollaman={{ variant: 'super_stand', x: 204, y: 132, scale: 0.6 }}
          tipBar="①가분수 8/3 ②×1/4 ③8↔4 약분 = 2/3!"
        >
          <rect x="12" y="34" width="164" height="148" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="94" y="54" textAnchor="middle" className="font-mono-num font-bold" fontSize="11.5" fill={INK}>
            2와 2/3 ÷ 4 → 8/3 × 1/4
          </text>
          <Frac
            x={42}
            y={104}
            num={8}
            den={3}
            size={17}
            numCol={bwMode ? INK : '#EA580C'}
            denCol={bwMode ? INK : '#1D4ED8'}
            crossNumCol={bwMode ? INK : '#2563EB'}
          />
          <text x="66" y="108" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>×</text>
          <Frac
            x={90}
            y={104}
            num={1}
            den={4}
            size={17}
            numCol={bwMode ? INK : '#EA580C'}
            denCol={bwMode ? INK : '#1D4ED8'}
            crossDenCol={bwMode ? INK : '#2563EB'}
          />
          <line x1="42" y1="88" x2="90" y2="122" stroke={bwMode ? INK : '#2563EB'} strokeWidth="2.2" />
          <CancelCircle x={42} y={71} val={2} color="#2563EB" bwMode={bwMode} />
          <CancelCircle x={90} y={139} val={1} color="#2563EB" bwMode={bwMode} />
          <text x="118" y="108" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>=</text>
          <Frac x={148} y={104} num={2} den={3} size={18} numCol={bwMode ? INK : '#059669'} denCol={bwMode ? INK : '#059669'} />
          <text x="94" y="168" textAnchor="middle" className="font-game" fontSize="9.2" fill={bwMode ? INK : '#047857'}>
            무조건 가분수 변신 후 X약분!
          </text>
        </FracDiv61CaptureShell>
      );

    /* 11: 4와 1/3 ÷ 2 함정 */
    case 'fracdiv6_1_mixed_split_trap':
      return (
        <FracDiv61CaptureShell
          inkMode={inkMode}
          tone="hazard"
          trapBanner="경보! 자연수만 나누고 분수 깜빡!"
          jollaman={{ variant: 'karate_kick', flip: true, x: 206, y: 132, scale: 0.6 }}
          tipBar="4와1/3 ÷ 2 = 13/3 × 1/2 = 2와 1/6 ⭕!"
        >
          <rect x="10" y="34" width="78" height="148" rx="6" fill={bwMode ? '#FFFFFF' : '#FEE2E2'} stroke={bwMode ? INK : '#DC2626'} strokeWidth="2" />
          <text x="49" y="52" textAnchor="middle" className="font-game" fontSize="10" fill={bwMode ? INK : '#DC2626'}>
            실수 ❌
          </text>
          <text x="49" y="76" textAnchor="middle" className="font-game" fontSize="8.8" fill={INK}>
            (4÷2)+1/3
          </text>
          <Frac x={54} y={114} whole={2} num={1} den={3} size={15} wholeCol={bwMode ? INK : '#DC2626'} numCol={bwMode ? INK : '#DC2626'} denCol={bwMode ? INK : '#DC2626'} />
          <line x1="22" y1="90" x2="74" y2="136" stroke={bwMode ? INK : '#DC2626'} strokeWidth="2.6" strokeLinecap="round" />
          <text x="49" y="158" textAnchor="middle" className="font-game" fontSize="8.2" fill={bwMode ? INK : '#DC2626'}>
            1/3 방치 대참사!
          </text>

          <rect x="94" y="34" width="84" height="148" rx="6" fill={bwMode ? '#FFFFFF' : '#DCFCE7'} stroke={bwMode ? INK : '#059669'} strokeWidth="2.2" />
          <text x="136" y="52" textAnchor="middle" className="font-game" fontSize="10" fill={bwMode ? INK : '#059669'}>
            정답 ⭕
          </text>
          <text x="136" y="76" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.2" fill={INK}>
            13/3 × 1/2
          </text>
          <Frac x={142} y={114} whole={2} num={1} den={6} size={15} wholeCol={bwMode ? INK : '#047857'} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#1D4ED8'} />
          <text x="136" y="158" textAnchor="middle" className="font-game" fontSize="8.5" fill={bwMode ? INK : '#047857'}>
            가분수 통째 변신!
          </text>
        </FracDiv61CaptureShell>
      );

    /* 12: 6/8 ÷ 3 기약분수 약분 깜빡 함정 */
    case 'fracdiv6_1_forget_reduce_trap':
      return (
        <FracDiv61CaptureShell
          inkMode={inkMode}
          tone="hazard"
          trapBanner="경보! 6/24 ❌ 기약분수 약분 깜빡!"
          jollaman={{ variant: 'strange_shield', flip: true, x: 206, y: 132, scale: 0.6 }}
          tipBar="6/24에서 ÷6 한 번 더! 기약분수 1/4 ⭕!"
        >
          <rect x="12" y="34" width="164" height="58" rx="6" fill={bwMode ? '#FFFFFF' : '#FEE2E2'} stroke={bwMode ? INK : '#DC2626'} strokeWidth="2" />
          <text x="58" y="66" textAnchor="middle" className="font-mono-num font-bold" fontSize="12" fill={INK}>
            6/8 ÷ 3 =
          </text>
          <Frac x={106} y={62} num={6} den={24} size={14} numCol={bwMode ? INK : '#DC2626'} denCol={bwMode ? INK : '#DC2626'} />
          <text x="148" y="66" textAnchor="middle" className="font-game" fontSize="10" fill={bwMode ? INK : '#DC2626'}>
            미완성 △!
          </text>

          <rect x="12" y="102" width="164" height="80" rx="8" fill={bwMode ? '#FFFFFF' : '#DCFCE7'} stroke={bwMode ? INK : '#059669'} strokeWidth="2.2" />
          <text x="94" y="118" textAnchor="middle" className="font-game" fontSize="9.4" fill={bwMode ? INK : '#047857'}>
            공약수 6으로 끝까지 약분!
          </text>
          <Frac x={40} y={149} num={6} den={24} size={13.5} barWidth={22} crossNumCol={bwMode ? INK : '#DC2626'} crossDenCol={bwMode ? INK : '#DC2626'} />
          <CancelCircle x={64} y={136} val={1} color="#DC2626" bwMode={bwMode} />
          <CancelCircle x={64} y={164} val={4} color="#DC2626" bwMode={bwMode} />
          <text x="98" y="153" textAnchor="middle" className="font-game" fontSize="12" fill={bwMode ? INK : '#DC2626'}>
            ÷6 →
          </text>
          <Frac x={140} y={149} num={1} den={4} size={16.5} numCol={bwMode ? INK : '#059669'} denCol={bwMode ? INK : '#059669'} />
        </FracDiv61CaptureShell>
      );

    /* 13: 도형 응용 넓이 ÷ 가로 */
    case 'fracdiv6_1_area_length':
      return (
        <FracDiv61CaptureShell
          inkMode={inkMode}
          tone="violet"
          headerChip="도형 응용: 넓이 ÷ 가로 = 세로!"
          jollaman={{ variant: 'strange_dual', x: 204, y: 128, scale: 0.6 }}
          tipBar="2와 4/5 ÷ 7 = 14/5 × 1/7 = 2/5 cm!"
        >
          <rect x="30" y="42" width="134" height="58" rx="4" fill={bwMode ? '#FFFFFF' : '#EDE9FE'} stroke={INK} strokeWidth="2.2" />
          <text x="97" y="75" textAnchor="middle" className="font-game" fontSize="11" fill={bwMode ? INK : '#6D28D9'}>
            넓이 = 2와 4/5 cm²
          </text>
          <text x="97" y="114" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            가로 = 7 cm
          </text>
          <text x="19" y="75" textAnchor="middle" className="font-game" fontSize="11.5" fill={bwMode ? INK : '#DC2626'}>
            ?
          </text>

          <rect x="12" y="124" width="164" height="58" rx="8" fill="#FFFFFF" stroke={bwMode ? INK : '#7C3AED'} strokeWidth="2" />
          <text x="94" y="146" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.2" fill={bwMode ? INK : '#1D4ED8'}>
            14/5 ÷ 7 = 14/5 × 1/7
          </text>
          <text x="94" y="169" textAnchor="middle" className="font-game" fontSize="11.5" fill={bwMode ? INK : '#6D28D9'}>
            (14↔7 약분) = 2/5 cm!
          </text>
        </FracDiv61CaptureShell>
      );

    /* 14: 단위량 문장제 */
    case 'fracdiv6_1_unit_rate':
      return (
        <FracDiv61CaptureShell
          inkMode={inkMode}
          tone="violet"
          headerChip="실생활 응용: ‘1m당 무게’ 구하기!"
          jollaman={{ variant: 'super_fly', x: 204, y: 128, scale: 0.6 }}
          tipBar="‘1m당’의 단위(m)가 무조건 ÷ 뒤로!"
        >
          <rect x="12" y="34" width="164" height="60" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <line x1="24" y1="56" x2="164" y2="56" stroke={bwMode ? INK : '#6D28D9'} strokeWidth="3.8" strokeLinecap="round" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line key={i} x1={24 + i * 28} y1="50" x2={24 + i * 28} y2="62" stroke={INK} strokeWidth="1.6" />
          ))}
          <text x="94" y="81" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
            철사 5m = 3과 3/4 kg → 1m는?
          </text>

          <rect x="12" y="104" width="164" height="78" rx="8" fill={bwMode ? '#FFFFFF' : '#F5F3FF'} stroke={bwMode ? INK : '#6D28D9'} strokeWidth="2.2" />
          <text x="94" y="126" textAnchor="middle" className="font-game" fontSize="9.6" fill={bwMode ? INK : '#DC2626'}>
            (무게) ÷ (길이m) 순서!
          </text>
          <text x="94" y="147" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.2" fill={bwMode ? INK : '#1D4ED8'}>
            3과 3/4 ÷ 5 = 15/4 × 1/5
          </text>
          <text x="94" y="169" textAnchor="middle" className="font-game" fontSize="12" fill={bwMode ? INK : '#6D28D9'}>
            = 3/4 kg!
          </text>
        </FracDiv61CaptureShell>
      );

    /* 15: 보스전 */
    case 'fracdiv6_1_boss': {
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
            최종 보스! 분수 나눗셈 3관문
          </text>

          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill={bwMode ? INK : '#DC2626'}>
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              4와1/2 m
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill={bwMode ? INK : '#2563EB'}>
              가분수 변신?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill={bwMode ? INK : '#DC2626'}>
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              6도막 자름
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="8.6" fill={bwMode ? INK : '#2563EB'}>
              한 도막(m)?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill={bwMode ? INK : '#DC2626'}>
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              정사각 4변
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill={bwMode ? INK : '#2563EB'}>
              한 변(m)?
            </text>
          </g>

          <g transform="translate(36, 134) scale(0.76)">
            <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={bwMode ? INK : lightMode ? INK : '#FACC15'} strokeWidth="3" />
            <path d="M 0 -14 C -2 -23, 8 -23, 5 -14" fill="none" stroke={bwMode ? INK : lightMode ? INK : '#FACC15'} strokeWidth="2.4" strokeLinecap="round" />
            <rect x="-13" y="-7" width="26" height="4" rx="1" fill={bwMode ? INK : '#EF4444'} />
            <path d="M -13 -5 L -22 -9 M -13 -3 L -21 -2" stroke={bwMode ? INK : '#EF4444'} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="-4" cy="0" r="1.8" fill={INK} />
            <circle cx="4" cy="0" r="1.8" fill={INK} />
            <path d="M -4 6 Q 0 9 4 6" fill="none" stroke={INK} strokeWidth="1.8" />
            <line x1="0" y1="14" x2="0" y2="38" stroke={bossStroke} strokeWidth="4.4" strokeLinecap="round" />
            <path d="M 0 21 L 24 16" stroke={bossStroke} strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 0 21 L -14 29" stroke={bossStroke} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="0" y1="38" x2="-9" y2="55" stroke={bossStroke} strokeWidth="3.4" strokeLinecap="round" />
            <line x1="0" y1="38" x2="9" y2="55" stroke={bossStroke} strokeWidth="3.4" strokeLinecap="round" />
            <ellipse cx="-11" cy="57" rx="5.5" ry="3.2" fill={bwMode ? INK : '#7C3AED'} stroke={lightMode ? INK : '#FFFFFF'} strokeWidth="1.2" />
            <ellipse cx="11" cy="57" rx="5.5" ry="3.2" fill={bwMode ? INK : '#7C3AED'} stroke={lightMode ? INK : '#FFFFFF'} strokeWidth="1.2" />
          </g>

          <text x="144" y="120" textAnchor="middle" className="font-game" fontSize="9.6" fill={bossTextColor}>
            “가분수 변신 후 ÷자연수는 ×1/수!”
          </text>

          <rect x="64" y="132" width="164" height="60" rx="2" fill={bossShadow} />
          <rect x="61" y="129" width="164" height="60" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <g transform="translate(91, 159) scale(0.88)">
            <rect x="-10" y="-22" width="20" height="18" rx="1.5" fill={bwMode ? '#FFFFFF' : '#FFF7ED'} stroke={bwMode ? INK : '#EA580C'} strokeWidth="2" strokeDasharray="3 2" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
            <rect x="-10" y="4" width="20" height="18" rx="1.5" fill={bwMode ? '#FFFFFF' : '#EFF6FF'} stroke={bwMode ? INK : '#1D4ED8'} strokeWidth="2" strokeDasharray="3 2" />
          </g>
          <g transform="translate(143, 159) scale(0.88)">
            <rect x="-10" y="-22" width="20" height="18" rx="1.5" fill={bwMode ? '#FFFFFF' : '#FFF7ED'} stroke={bwMode ? INK : '#EA580C'} strokeWidth="2" strokeDasharray="3 2" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
            <rect x="-10" y="4" width="20" height="18" rx="1.5" fill={bwMode ? '#FFFFFF' : '#EFF6FF'} stroke={bwMode ? INK : '#1D4ED8'} strokeWidth="2" strokeDasharray="3 2" />
          </g>
          <g transform="translate(195, 159) scale(0.88)">
            <rect x="-10" y="-22" width="20" height="18" rx="1.5" fill={bwMode ? '#FFFFFF' : '#FFF7ED'} stroke={bwMode ? INK : '#EA580C'} strokeWidth="2" strokeDasharray="3 2" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
            <rect x="-10" y="4" width="20" height="18" rx="1.5" fill={bwMode ? '#FFFFFF' : '#EFF6FF'} stroke={bwMode ? INK : '#1D4ED8'} strokeWidth="2" strokeDasharray="3 2" />
          </g>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="12" fill={bossTextColor}>
            빈칸 3개 정답을 머릿속으로 외쳐 보자!
          </text>
        </svg>
      );
    }

    /* 16: 칭찬 카드 */
    case 'fracdiv6_1_praise': {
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
            fill={bwMode ? '#E2E8F0' : goldAccent}
            stroke={bwMode ? INK : lightMode ? INK : '#FACC15'}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <text x="120" y="46" textAnchor="middle" className="font-game" fontSize="14.5" fill={goldText}>
            6학년 1학기 1단원 완주!!
          </text>

          <g transform="translate(64, 90)">
            <path d="M -16 24 Q 0 14 16 24 L 22 36 L -22 36 Z" fill={bwMode ? '#CBD5E1' : '#EF4444'} stroke={INK} strokeWidth="1.8" />
            <circle cx="0" cy="0" r="17" fill="#FFFFFF" stroke={goldAccent} strokeWidth="3.2" />
            <path d="M 0 -17 C -2 -26, 8 -26, 5 -17" fill="none" stroke={goldAccent} strokeWidth="2.4" strokeLinecap="round" />
            <rect x="-11" y="-5" width="9.5" height="5.5" rx="1.5" fill={INK} />
            <rect x="1.5" y="-5" width="9.5" height="5.5" rx="1.5" fill={INK} />
            <line x1="-1.5" y1="-2.2" x2="1.5" y2="-2.2" stroke={INK} strokeWidth="1.6" />
            <path d="M -5 6 Q 0 11 5 6" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M 14 21 L 26 8" stroke={goldAccent} strokeWidth="3.4" strokeLinecap="round" />
            <circle cx="27" cy="7" r="3.6" fill="#FFFFFF" stroke={goldAccent} strokeWidth="1.8" />
          </g>

          <g transform="translate(174, 88)">
            <path d="M -18 -14 C -30 -14, -30 4, -15 4" fill="none" stroke={goldAccent} strokeWidth="3" strokeLinecap="round" />
            <path d="M 18 -14 C 30 -14, 30 4, 15 4" fill="none" stroke={goldAccent} strokeWidth="3" strokeLinecap="round" />
            <path
              d="M -20 -18 L 20 -18 L 15 8 C 12 16, -12 16, -15 8 Z"
              fill={bwMode ? '#FFFFFF' : lightMode ? '#FEF08A' : '#FACC15'}
              stroke={INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <text x="0" y="-2" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
              SSR!
            </text>
            <rect x="-4" y="13" width="8" height="10" fill={bwMode ? '#CBD5E1' : goldAccent} stroke={INK} strokeWidth="1.6" />
            <rect x="-14" y="23" width="28" height="8" rx="1.5" fill={bwMode ? '#E2E8F0' : goldAccent} stroke={INK} strokeWidth="1.8" />
          </g>

          <rect x="23" y="121" width="198" height="68" rx="4" fill={lightMode ? '#CBD5E1' : '#000000'} />
          <rect x="20" y="118" width="198" height="68" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="119" y="138" textAnchor="middle" className="font-game" fontSize="12.5" fill={bwMode ? INK : '#1D4ED8'}>
            멋진 도전자, 분수의 나눗셈 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill={bwMode ? INK : '#334155'}>
            6-1 분수의 나눗셈 개념 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill={bwMode ? INK : '#DC2626'}>
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 분수 나눗셈 챔피언 등극!!
          </text>
        </svg>
      );
    }

    default:
      return null;
  }
};
