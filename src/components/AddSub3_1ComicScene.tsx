import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface AddSub3_1ComicSceneProps {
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

type StickPose = 'sunglasses' | 'happy' | 'headband' | 'hero';

const Stickman: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  pose?: StickPose;
  armL?: [number, number];
  armR?: [number, number];
  legL?: [number, number];
  legR?: [number, number];
  strokeColor?: string;
}> = ({
  x,
  y,
  scale = 1,
  rotate = 0,
  pose = 'sunglasses',
  armL,
  armR,
  legL,
  legR,
  strokeColor = INK,
}) => {
  const headR = 13.5;
  const isHero = pose === 'hero';
  const hasHeadband = pose === 'headband' || isHero;

  const resolvedArmL: [number, number] = armL ?? [-14, 24];
  const resolvedArmR: [number, number] = armR ?? [14, 10];
  const resolvedLegL: [number, number] = legL ?? [-9, 50];
  const resolvedLegR: [number, number] = legR ?? [9, 50];
  const shoeColor = isHero ? '#FACC15' : '#7C3AED';

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      {hasHeadband && (
        <path
          d={`M ${-headR + 1} -6 L ${-headR - 8} -9 Q ${-headR - 11} -6 ${-headR - 9} -2`}
          fill="none"
          stroke="#7C3AED"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      )}

      <circle cx="0" cy="0" r={headR} fill="#FFFFFF" stroke={strokeColor} strokeWidth="2.8" />
      <LoopHair x={0} y={-headR} color={strokeColor} />

      {hasHeadband && (
        <path
          d={`M ${-headR + 0.5} -5.5 Q 0 -3.5 ${headR - 0.5} -5.5`}
          fill="none"
          stroke="#7C3AED"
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

      <line x1="0" y1={headR} x2="0" y2="36" stroke={strokeColor} strokeWidth="3.2" strokeLinecap="round" />
      <line x1="0" y1="20" x2={resolvedArmL[0]} y2={resolvedArmL[1]} stroke={strokeColor} strokeWidth="2.8" strokeLinecap="round" />
      <line x1="0" y1="20" x2={resolvedArmR[0]} y2={resolvedArmR[1]} stroke={strokeColor} strokeWidth="2.8" strokeLinecap="round" />
      <circle cx={resolvedArmL[0]} cy={resolvedArmL[1]} r="2.8" fill="#FFFFFF" stroke={strokeColor} strokeWidth="1.6" />
      <circle cx={resolvedArmR[0]} cy={resolvedArmR[1]} r="2.8" fill="#FFFFFF" stroke={strokeColor} strokeWidth="1.6" />
      <line x1="0" y1="36" x2={resolvedLegL[0]} y2={resolvedLegL[1]} stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
      <line x1="0" y1="36" x2={resolvedLegR[0]} y2={resolvedLegR[1]} stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
      <ellipse cx={resolvedLegL[0] - 1} cy={resolvedLegL[1] + 2} rx="5.5" ry="2.8" fill={shoeColor} stroke={INK} strokeWidth="1.5" />
      <ellipse cx={resolvedLegR[0] + 1} cy={resolvedLegR[1] + 2} rx="5.5" ry="2.8" fill={shoeColor} stroke={INK} strokeWidth="1.5" />
    </g>
  );
};

const SpeechBubble: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  tailX?: number;
  tailY?: number;
  fill?: string;
  stroke?: string;
  children: React.ReactNode;
}> = ({ x, y, w, h, tailX, tailY, fill = '#FFFFFF', stroke = INK, children }) => {
  const hasTail = tailX !== undefined && tailY !== undefined;
  const side: 'left' | 'right' | 'top' | 'bottom' = !hasTail
    ? 'bottom'
    : tailX! < x
    ? 'left'
    : tailX! > x + w
    ? 'right'
    : tailY! < y
    ? 'top'
    : 'bottom';

  const midY = hasTail ? Math.max(y + 12, Math.min(y + h - 12, tailY!)) : y + h / 2;
  const midX = hasTail ? Math.max(x + 16, Math.min(x + w - 16, tailX!)) : x + w / 2;

  const tailPoints = !hasTail
    ? ''
    : side === 'left'
    ? `${x + 2},${midY - 5} ${tailX},${tailY} ${x + 2},${midY + 5}`
    : side === 'right'
    ? `${x + w - 2},${midY - 5} ${tailX},${tailY} ${x + w - 2},${midY + 5}`
    : side === 'top'
    ? `${midX - 6},${y + 2} ${tailX},${tailY} ${midX + 6},${y + 2}`
    : `${midX - 6},${y + h - 2} ${tailX},${tailY} ${midX + 6},${y + h - 2}`;

  return (
    <g>
      {hasTail && (
        <polygon
          points={tailPoints}
          fill={fill}
          stroke={stroke}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      <rect x={x} y={y} width={w} height={h} rx="7" fill={fill} stroke={stroke} strokeWidth="2.2" />
      {hasTail && side === 'left' && (
        <rect x={x - 1.5} y={midY - 4} width={4.5} height={8} fill={fill} />
      )}
      {hasTail && side === 'right' && (
        <rect x={x + w - 3} y={midY - 4} width={4.5} height={8} fill={fill} />
      )}
      {hasTail && side === 'top' && (
        <rect x={midX - 4.8} y={y - 1.5} width={9.6} height={4.5} fill={fill} />
      )}
      {hasTail && side === 'bottom' && (
        <rect x={midX - 4.8} y={y + h - 3} width={9.6} height={4.5} fill={fill} />
      )}
      {children}
    </g>
  );
};

const PadlockBadge: React.FC<{ x: number; y: number; bwMode: boolean }> = ({ x, y, bwMode }) => (
  <g transform={`translate(${x}, ${y}) scale(0.58)`}>
    <path d="M -5 -4 L -5 -9 A 5 5 0 0 1 5 -9 L 5 -4" fill="none" stroke={bwMode ? INK : '#B45309'} strokeWidth="2.8" strokeLinecap="round" />
    <rect x="-8" y="-4" width="16" height="12" rx="3" fill={bwMode ? '#FFFFFF' : '#FACC15'} stroke={INK} strokeWidth="2" />
    <circle cx="0" cy="2" r="1.8" fill={INK} />
  </g>
);

const PartnerMiniCard: React.FC<{
  highlightA: number;
  lightMode: boolean;
  bwMode: boolean;
  borderColor: string;
}> = ({ highlightA, lightMode, bwMode, borderColor }) => (
  <g transform="translate(8, 102)">
    <rect x="1.5" y="1.5" width="48" height="76" rx="3" fill={lightMode ? '#CBD5E1' : INK} />
    <rect x="0" y="0" width="48" height="76" rx="3" fill="#FFFFFF" stroke={borderColor} strokeWidth="1.8" />
    <rect x="0" y="0" width="48" height="14" rx="2.5" fill={bwMode ? INK : '#7C3AED'} />
    <text x="24" y="10.2" textAnchor="middle" className="font-game" fontSize="7.2" fill="#FFFFFF">
      10 짝꿍수
    </text>
    {[
      { a: 1, b: 9 },
      { a: 2, b: 8 },
      { a: 3, b: 7 },
      { a: 4, b: 6 },
      { a: 5, b: 5 },
    ].map((row, rIdx) => {
      const ry = 24 + rIdx * 10.5;
      const hit = row.a === highlightA;
      return (
        <g key={row.a}>
          {hit && (
            <rect x="3" y={ry - 7.8} width="42" height="10" rx="2" fill={bwMode ? '#E2E8F0' : '#FEF08A'} stroke={bwMode ? INK : '#D97706'} strokeWidth="1" />
          )}
          <text
            x="24"
            y={ry}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize={hit ? '8' : '7.3'}
            fill={hit ? (bwMode ? INK : '#B45309') : '#64748B'}
          >
            {row.a} ↔ {row.b}
          </text>
        </g>
      );
    })}
  </g>
);

export const AddSub3_1ComicScene: React.FC<AddSub3_1ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const lightMode = inkMode !== 'full';
  const bwMode = inkMode === 'bw_worksheet';
  const softBg = (fullColor: string) => (lightMode ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00. 3-1 도감 설명서 (3-2-4-00 바이블) */
    case 'addsub3_1_guide': {
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        { color: '#2563EB', tag: '기본', rank: '★ N', desc: '복습·올림없는세로 (3장)' },
        { color: '#059669', tag: '필살', rank: '★★ R', desc: '올림·빌림 세로셈 (4장)' },
        { color: '#D97706', tag: '핵심', rank: '★★★ SR', desc: '몇백 어림 검산 (2장)' },
        { color: '#EA580C', tag: '함정·도전', rank: '★★★ SR', desc: '천넘침·0연쇄·□ (4장)' },
        { color: '#0F172A', tag: '보스·칭찬', rank: '★★★★ SSR', desc: '최종보스·완주보상 (2장)' },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F8FAFC')} />

          <g transform="translate(28, 28) scale(0.7)">
            <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
            <LoopHair x={0} y={-14} />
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

          <rect x="12" y="54" width="220" height="30" rx="2" fill={guideShadow} />
          <rect x="10" y="52" width="220" height="30" rx="2" fill={lightMode ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2.2" />
          <text x="120" y="71" textAnchor="middle" className="font-game" fontSize="9.6" fill={INK}>
            순서: 일→십→백 → 0받아내림 → 완주
          </text>

          <rect x="12" y="94" width="220" height="128" rx="2" fill={guideShadow} />
          <rect x="10" y="92" width="220" height="128" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="20" y="109" className="font-game" fontSize="10.5" fill={INK}>
            역할 &amp; 희귀도 피라미드 (표지 1 + 15장)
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

    /* 01. 두 자리 받아올림·받아내림 1초 복습 */
    case 'addsub3_1_prereq_2digit':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#EFF6FF')} />
          <rect x="14" y="10" width="212" height="26" rx="6" fill="#DBEAFE" stroke={INK} strokeWidth="2" />
          <text x="120" y="27" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#1E40AF">
            세 자리도 두 자리 원리 그대로!
          </text>

          <g transform="translate(14, 44)">
            <rect x="0" y="0" width="100" height="106" rx="8" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
            <text x="50" y="18" textAnchor="middle" fontSize="10" fontWeight="900" fill="#059669">
              10 넘으면 올림 1
            </text>
            <circle cx="42" cy="34" r="8" fill="#FEF08A" stroke="#EA580C" strokeWidth="1.5" />
            <text x="42" y="37.5" textAnchor="middle" fontSize="10" fontWeight="900" fill="#DC2626">1</text>
            <text x="54" y="54" textAnchor="middle" className="font-mono-num font-bold" fontSize="20" fill={INK}>2 7</text>
            <text x="50" y="75" textAnchor="middle" className="font-mono-num font-bold" fontSize="20" fill="#2563EB">+ 5</text>
            <line x1="20" y1="81" x2="82" y2="81" stroke={INK} strokeWidth="2.2" />
            <text x="54" y="100" textAnchor="middle" className="font-mono-num font-bold" fontSize="20" fill="#047857">3 2</text>
          </g>

          <g transform="translate(126, 44)">
            <rect x="0" y="0" width="100" height="106" rx="8" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2" />
            <text x="50" y="18" textAnchor="middle" fontSize="10" fontWeight="900" fill="#DC2626">
              못 빼면 10 빌림
            </text>
            <text x="41" y="37" textAnchor="middle" fontSize="10" fontWeight="900" fill="#DC2626">1</text>
            <rect x="52" y="26" width="22" height="13" rx="5" fill="#FEF08A" stroke="#D97706" strokeWidth="1.4" />
            <text x="63" y="36" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#B45309">10</text>
            <text x="54" y="54" textAnchor="middle" className="font-mono-num font-bold" fontSize="20" fill={INK}>2 3</text>
            <line x1="34" y1="53" x2="48" y2="41" stroke="#DC2626" strokeWidth="2" />
            <text x="50" y="75" textAnchor="middle" className="font-mono-num font-bold" fontSize="20" fill="#2563EB">- 7</text>
            <line x1="20" y1="81" x2="82" y2="81" stroke={INK} strokeWidth="2.2" />
            <text x="54" y="100" textAnchor="middle" className="font-mono-num font-bold" fontSize="20" fill="#047857">1 6</text>
          </g>

          <Stickman x={48} y={194} scale={0.72} pose="sunglasses" armR={[18, -4]} />
          <SpeechBubble x={82} y={166} w={144} h={48} tailX={64} tailY={184}>
            <text x="154" y="186" textAnchor="middle" fontSize="9.6" fontWeight="900" fill={INK}>
              백의 자리까지 늘어나도
            </text>
            <text x="154" y="203" textAnchor="middle" fontSize="9.6" fontWeight="900" fill="#2563EB">
              오른쪽(일)부터 똑같이 풀면 돼!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 02. 받아올림 없는 세 자리 덧셈 (324 + 251 = 575) */
    case 'addsub3_1_add_no_carry': {
      const colH = 98;
      const colT = 128;
      const colO = 158;
      const hillTop = 178;
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={lightMode ? '#FFFFFF' : '#EFF6FF'} />
          <g opacity={lightMode ? '0.45' : '0.75'}>
            <polygon points="120,104 0,0 44,0" fill={lightMode ? '#F8FAFC' : '#DBEAFE'} />
            <polygon points="120,104 88,0 144,0" fill={lightMode ? '#F8FAFC' : '#DBEAFE'} />
            <polygon points="120,104 190,0 240,0 240,34" fill={lightMode ? '#F8FAFC' : '#DBEAFE'} />
          </g>
          <path d={`M 0 ${hillTop} Q 72 ${hillTop - 7} 145 ${hillTop - 1} T 240 ${hillTop - 4} L 240 230 L 0 230 Z`} fill={lightMode ? '#F1F5F9' : '#BFDBFE'} />
          <path d={`M 0 ${hillTop + 10} Q 110 ${hillTop + 5} 240 ${hillTop + 9} L 240 230 L 0 230 Z`} fill={lightMode ? '#E2E8F0' : '#93C5FD'} />

          {[
            { label: '백', x: colH, color: bwMode ? INK : '#7C3AED' },
            { label: '십', x: colT, color: bwMode ? INK : '#047857' },
            { label: '일', x: colO, color: bwMode ? INK : '#2563EB' },
          ].map((col) => (
            <g key={col.label}>
              <line x1={col.x} y1="26" x2={col.x} y2={hillTop + 10} stroke={lightMode ? '#CBD5E1' : 'rgba(37,99,235,0.18)'} strokeWidth="1.2" strokeDasharray="3 3" />
              <text x={col.x} y="19" textAnchor="middle" className="font-game" fontSize="9.5" fill={col.color}>
                {col.label}
              </text>
            </g>
          ))}

          <PadlockBadge x={colO + 16} y={48} bwMode={bwMode} />
          <text x={colH} y="76" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={INK} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">3</text>
          <text x={colT} y="76" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={INK} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">2</text>
          <text x={colO} y="76" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={INK} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">4</text>

          <text x="68" y="109" textAnchor="middle" className="font-mono-num font-bold" fontSize="21" fill={INK} stroke="#FFFFFF" strokeWidth="3.5" paintOrder="stroke">+</text>
          <text x={colH} y="111" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={bwMode ? INK : '#2563EB'} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">2</text>
          <text x={colT} y="111" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={bwMode ? INK : '#2563EB'} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">5</text>
          <text x={colO} y="111" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={bwMode ? INK : '#2563EB'} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">1</text>

          <line x1="56" y1="123" x2="178" y2="123" stroke="#FFFFFF" strokeWidth="5.4" strokeLinecap="round" />
          <line x1="56" y1="123" x2="178" y2="123" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />

          <text x={colH} y="159" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={bwMode ? INK : '#047857'} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">5</text>
          <text x={colT} y="159" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={bwMode ? INK : '#047857'} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">7</text>
          <text x={colO} y="159" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={bwMode ? INK : '#047857'} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">5</text>

          <g transform="translate(211, 140) rotate(-4) scale(0.66)">
            <Stickman x={0} y={0} scale={1} pose="sunglasses" armL={[-15, 16]} armR={[15, -4]} />
          </g>

          <g transform="translate(10, 198)">
            <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="220" height="23" rx="4" fill="#FFFFFF" stroke={bwMode ? INK : '#2563EB'} strokeWidth="2" />
            <text x="110" y="15.5" textAnchor="middle" className="font-game" fontSize="9.6" fill={bwMode ? INK : '#1E40AF'}>
              324 + 251 = 575 (일 → 십 → 백 순서!)
            </text>
          </g>
        </svg>
      );
    }

    /* 03~05. 세 자리 받아올림 덧셈 (467+218=685 / 468+275=743 / 567+485=1052) — 1-2-6-05 바이블 계산완료 화면 */
    case 'addsub3_1_add_carry_one':
    case 'addsub3_1_add_carry_multi':
    case 'addsub3_1_add_carry_trap': {
      const isMulti = sceneType === 'addsub3_1_add_carry_multi';
      const isTrap = sceneType === 'addsub3_1_add_carry_trap';

      const colTh = 86;
      const colH = isTrap ? 114 : 102;
      const colT = isTrap ? 140 : 132;
      const colO = isTrap ? 166 : 162;

      const hillTop = 178;
      const skyBg = lightMode ? '#FFFFFF' : isTrap ? '#FFF7ED' : '#ECFDF5';
      const rayFill = lightMode ? '#F8FAFC' : isTrap ? '#FFEDD5' : '#D1FAE5';
      const hillBack = lightMode ? '#F1F5F9' : '#A7F3D0';
      const hillFront = lightMode ? '#E2E8F0' : '#6EE7B7';
      const railStroke = lightMode ? '#CBD5E1' : isTrap ? 'rgba(234, 88, 12, 0.16)' : 'rgba(5, 150, 105, 0.18)';
      const ansFill = bwMode ? INK : '#047857';
      const addFill = bwMode ? INK : '#2563EB';
      const barStroke = bwMode ? INK : isTrap ? '#EA580C' : '#059669';
      const barText = bwMode ? INK : isTrap ? '#9A3412' : '#065F46';

      const topDigits = isMulti ? ['4', '6', '8'] : isTrap ? ['5', '6', '7'] : ['4', '6', '7'];
      const botDigits = isMulti ? ['2', '7', '5'] : isTrap ? ['4', '8', '5'] : ['2', '1', '8'];
      const ansDigits = isMulti ? ['7', '4', '3'] : isTrap ? ['1', '0', '5', '2'] : ['6', '8', '5'];
      const partnerHighlight = isMulti ? 2 : 3;

      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={skyBg} />

          <g opacity={lightMode ? '0.45' : '0.75'}>
            <polygon points="120,104 0,0 44,0" fill={rayFill} />
            <polygon points="120,104 88,0 144,0" fill={rayFill} />
            <polygon points="120,104 190,0 240,0 240,34" fill={rayFill} />
            <polygon points="120,104 240,68 240,122" fill={rayFill} />
            <polygon points="120,104 0,68 0,122" fill={rayFill} />
          </g>

          <path d={`M 0 ${hillTop} Q 72 ${hillTop - 7} 145 ${hillTop - 1} T 240 ${hillTop - 4} L 240 230 L 0 230 Z`} fill={hillBack} />
          <path d={`M 0 ${hillTop + 10} Q 110 ${hillTop + 5} 240 ${hillTop + 9} L 240 230 L 0 230 Z`} fill={hillFront} />

          {/* Place-Value Rails */}
          {(isTrap
            ? [
                { label: '천', x: colTh, color: bwMode ? INK : '#DC2626' },
                { label: '백', x: colH, color: bwMode ? INK : '#7C3AED' },
                { label: '십', x: colT, color: bwMode ? INK : '#047857' },
                { label: '일', x: colO, color: bwMode ? INK : '#2563EB' },
              ]
            : [
                { label: '백', x: colH, color: bwMode ? INK : '#7C3AED' },
                { label: '십', x: colT, color: bwMode ? INK : '#047857' },
                { label: '일', x: colO, color: bwMode ? INK : '#2563EB' },
              ]
          ).map((col) => (
            <g key={col.label}>
              <line x1={col.x} y1="26" x2={col.x} y2={hillTop + 10} stroke={railStroke} strokeWidth="1.2" strokeDasharray="3 3" />
              <text x={col.x} y="19" textAnchor="middle" className="font-game" fontSize="9.5" fill={col.color}>
                {col.label}
              </text>
            </g>
          ))}

          {isTrap && (
            <g transform="translate(8, 46)">
              <rect x="0" y="0" width="48" height="22" rx="4" fill={bwMode ? '#FFFFFF' : '#FEE2E2'} stroke={bwMode ? INK : '#DC2626'} strokeWidth="1.5" />
              <text x="24" y="14.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.8" fill={bwMode ? INK : '#DC2626'}>
                942 ❌
              </text>
            </g>
          )}

          {/* 10 Partner Mini Card */}
          <PartnerMiniCard highlightA={partnerHighlight} lightMode={lightMode} bwMode={bwMode} borderColor={barStroke} />

          {/* Carry 1 Badges */}
          <g transform={`translate(${colT}, 42)`}>
            <circle cx="0" cy="0" r="8" fill={bwMode ? '#FFFFFF' : '#FEF08A'} stroke={bwMode ? INK : '#EA580C'} strokeWidth="1.6" />
            <text x="0" y="3.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.5" fill={bwMode ? INK : '#DC2626'}>
              1
            </text>
          </g>
          {(isMulti || isTrap) && (
            <g transform={`translate(${colH}, 42)`}>
              <circle cx="0" cy="0" r="8" fill={bwMode ? '#FFFFFF' : '#FEF08A'} stroke={bwMode ? INK : '#EA580C'} strokeWidth="1.6" />
              <text x="0" y="3.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.5" fill={bwMode ? INK : '#DC2626'}>
                1
              </text>
            </g>
          )}

          {/* Red Grouping Arc on Ones */}
          <path
            d={`M ${colO - 10} 66 C ${colO - 10} 92, ${colO + 24} 92, ${colO + 24} 60`}
            fill="none"
            stroke={bwMode ? INK : '#EF4444'}
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Top Digits + Padlock on Ones */}
          <text x={colH} y="76" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill={INK} stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">{topDigits[0]}</text>
          <text x={colT} y="76" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill={INK} stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">{topDigits[1]}</text>
          <text x={colO} y="76" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill={INK} stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">{topDigits[2]}</text>
          <PadlockBadge x={colO + 15} y={48} bwMode={bwMode} />

          {/* + Operator & Bottom Digits */}
          <text x={isTrap ? 66 : 74} y="109" textAnchor="middle" className="font-mono-num font-bold" fontSize="20" fill={INK} stroke="#FFFFFF" strokeWidth="3.5" paintOrder="stroke">+</text>
          <text x={colH} y="111" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill={addFill} stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">{botDigits[0]}</text>
          <text x={colT} y="111" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill={addFill} stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">{botDigits[1]}</text>
          <text x={colO} y="111" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill={addFill} stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">{botDigits[2]}</text>

          {/* Small unit squares beside ones */}
          {[56, 67, 94, 105].map((sqY, idx) => (
            <rect
              key={idx}
              x={colO + 15}
              y={sqY}
              width="6.5"
              height="6.5"
              rx="1.5"
              fill={idx < 2 ? (bwMode ? '#FFFFFF' : '#D1FAE5') : bwMode ? '#FFFFFF' : '#DBEAFE'}
              stroke={idx < 2 ? (bwMode ? INK : '#059669') : bwMode ? INK : '#2563EB'}
              strokeWidth="1.3"
            />
          ))}

          {/* Horizontal Bar */}
          <line x1={isTrap ? 64 : 68} y1="123" x2={colO + 20} y2="123" stroke="#FFFFFF" strokeWidth="5.4" strokeLinecap="round" />
          <line x1={isTrap ? 64 : 68} y1="123" x2={colO + 20} y2="123" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />

          {/* Completed Answer */}
          {isTrap ? (
            <>
              <text x={colTh} y="159" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill={bwMode ? INK : '#DC2626'} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">{ansDigits[0]}</text>
              <text x={colH} y="159" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill={ansFill} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">{ansDigits[1]}</text>
              <text x={colT} y="159" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill={ansFill} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">{ansDigits[2]}</text>
              <text x={colO} y="159" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill={ansFill} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">{ansDigits[3]}</text>
            </>
          ) : (
            <>
              <text x={colH} y="159" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={ansFill} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">{ansDigits[0]}</text>
              <text x={colT} y="159" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={ansFill} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">{ansDigits[1]}</text>
              <text x={colO} y="159" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={ansFill} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">{ansDigits[2]}</text>
            </>
          )}

          {/* Sunglasses J-man */}
          <g transform="translate(212, 140) rotate(-4) scale(0.64)">
            <Stickman x={0} y={0} scale={1} pose="sunglasses" armL={[-15, 16]} armR={[15, -4]} />
          </g>

          <g transform="translate(10, 198)">
            <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="220" height="23" rx="4" fill="#FFFFFF" stroke={barStroke} strokeWidth="2" />
            <text x="110" y="15.5" textAnchor="middle" className="font-game" fontSize="9.2" fill={barText}>
              {isTrap
                ? '567 + 485 = 1052 (올림 1 챙겨 천의 자리 돌파!)'
                : isMulti
                ? '468 + 275 = 743 (십 올림 1, 백 올림 1!)'
                : '467 + 218 = 685 (일 15 → 십 올림 1!)'}
            </text>
          </g>
        </svg>
      );
    }

    /* 06. 세 자리 수 덧셈 어림하기 (298 + 403) */
    case 'addsub3_1_estimate_add':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#FFFBEB')} />
          <rect x="14" y="10" width="212" height="26" rx="6" fill="#FEF08A" stroke={INK} strokeWidth="2" />
          <text x="120" y="27" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#92400E">
            몇백으로 어림하면 1초 만에 검산!
          </text>

          <g transform="translate(14, 44)">
            <rect x="0" y="0" width="212" height="96" rx="8" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
            <text x="106" y="25" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill={INK}>
              298  +  403
            </text>
            <text x="58" y="47" textAnchor="middle" fontSize="11" fontWeight="900" fill="#2563EB">
              ↓ 약 300
            </text>
            <text x="150" y="47" textAnchor="middle" fontSize="11" fontWeight="900" fill="#059669">
              ↓ 약 400
            </text>
            <rect x="18" y="56" width="176" height="28" rx="6" fill="#FEF9C3" stroke="#D97706" strokeWidth="1.6" />
            <text x="106" y="75" textAnchor="middle" className="font-game" fontSize="12" fill="#92400E">
              어림 합 ≈ 300 + 400 = 700!
            </text>
          </g>

          <Stickman x={48} y={180} scale={0.7} pose="sunglasses" armR={[18, -4]} />
          <SpeechBubble x={82} y={148} w={144} h={42} tailX={64} tailY={166}>
            <text x="154" y="166" textAnchor="middle" fontSize="9.5" fontWeight="900" fill={INK}>
              실제 답은 701!
            </text>
            <text x="154" y="181" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#059669">
              약 700 근처면 계산 성공!
            </text>
          </SpeechBubble>

          <g transform="translate(10, 198)">
            <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="220" height="23" rx="4" fill="#FFFFFF" stroke={bwMode ? INK : '#D97706'} strokeWidth="2" />
            <text x="110" y="15.5" textAnchor="middle" className="font-game" fontSize="9.5" fill={bwMode ? INK : '#92400E'}>
              298+403 ≈ 300+400 = 700 (실제 701)
            </text>
          </g>
        </svg>
      );

    /* 07. 받아내림 없는 세 자리 뺄셈 (587 - 243 = 344) */
    case 'addsub3_1_sub_no_borrow': {
      const colH = 98;
      const colT = 128;
      const colO = 158;
      const hillTop = 178;
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={lightMode ? '#FFFFFF' : '#EFF6FF'} />
          <g opacity={lightMode ? '0.45' : '0.75'}>
            <polygon points="120,104 0,0 44,0" fill={lightMode ? '#F8FAFC' : '#DBEAFE'} />
            <polygon points="120,104 88,0 144,0" fill={lightMode ? '#F8FAFC' : '#DBEAFE'} />
            <polygon points="120,104 190,0 240,0 240,34" fill={lightMode ? '#F8FAFC' : '#DBEAFE'} />
          </g>
          <path d={`M 0 ${hillTop} Q 72 ${hillTop - 7} 145 ${hillTop - 1} T 240 ${hillTop - 4} L 240 230 L 0 230 Z`} fill={lightMode ? '#F1F5F9' : '#BFDBFE'} />
          <path d={`M 0 ${hillTop + 10} Q 110 ${hillTop + 5} 240 ${hillTop + 9} L 240 230 L 0 230 Z`} fill={lightMode ? '#E2E8F0' : '#93C5FD'} />

          {[
            { label: '백', x: colH, color: bwMode ? INK : '#7C3AED' },
            { label: '십', x: colT, color: bwMode ? INK : '#047857' },
            { label: '일', x: colO, color: bwMode ? INK : '#2563EB' },
          ].map((col) => (
            <g key={col.label}>
              <line x1={col.x} y1="26" x2={col.x} y2={hillTop + 10} stroke={lightMode ? '#CBD5E1' : 'rgba(37,99,235,0.18)'} strokeWidth="1.2" strokeDasharray="3 3" />
              <text x={col.x} y="19" textAnchor="middle" className="font-game" fontSize="9.5" fill={col.color}>
                {col.label}
              </text>
            </g>
          ))}

          <PadlockBadge x={colO + 16} y={48} bwMode={bwMode} />
          <text x={colH} y="76" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={INK} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">5</text>
          <text x={colT} y="76" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={INK} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">8</text>
          <text x={colO} y="76" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={INK} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">7</text>

          <text x="68" y="109" textAnchor="middle" className="font-mono-num font-bold" fontSize="21" fill={INK} stroke="#FFFFFF" strokeWidth="3.5" paintOrder="stroke">-</text>
          <text x={colH} y="111" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={bwMode ? INK : '#2563EB'} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">2</text>
          <text x={colT} y="111" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={bwMode ? INK : '#2563EB'} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">4</text>
          <text x={colO} y="111" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={bwMode ? INK : '#2563EB'} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">3</text>

          <line x1="56" y1="123" x2="178" y2="123" stroke="#FFFFFF" strokeWidth="5.4" strokeLinecap="round" />
          <line x1="56" y1="123" x2="178" y2="123" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />

          <text x={colH} y="159" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={bwMode ? INK : '#047857'} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">3</text>
          <text x={colT} y="159" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={bwMode ? INK : '#047857'} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">4</text>
          <text x={colO} y="159" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={bwMode ? INK : '#047857'} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">4</text>

          <g transform="translate(211, 140) rotate(-4) scale(0.66)">
            <Stickman x={0} y={0} scale={1} pose="sunglasses" armL={[-15, 16]} armR={[15, -4]} />
          </g>

          <g transform="translate(10, 198)">
            <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="220" height="23" rx="4" fill="#FFFFFF" stroke={bwMode ? INK : '#2563EB'} strokeWidth="2" />
            <text x="110" y="15.5" textAnchor="middle" className="font-game" fontSize="9.6" fill={bwMode ? INK : '#1E40AF'}>
              587 - 243 = 344 (일 → 십 → 백 그대로!)
            </text>
          </g>
        </svg>
      );
    }

    /* 08~10. 세 자리 받아내림 뺄셈 (643-217=426 / 532-167=365 / 402-158=244) — 1-2-6-09 바이블 계산완료 화면 */
    case 'addsub3_1_sub_borrow_one':
    case 'addsub3_1_sub_borrow_multi':
    case 'addsub3_1_sub_zero_chain_trap': {
      const isMulti = sceneType === 'addsub3_1_sub_borrow_multi';
      const isZeroTrap = sceneType === 'addsub3_1_sub_zero_chain_trap';

      const colH = isZeroTrap ? 66 : 62;
      const colT = isZeroTrap ? 96 : 92;
      const colO = isZeroTrap ? 126 : 122;

      const hillTop = 178;
      const skyBg = lightMode ? '#FFFFFF' : isZeroTrap ? '#FFF7ED' : '#ECFDF5';
      const rayFill = lightMode ? '#F8FAFC' : isZeroTrap ? '#FFEDD5' : '#D1FAE5';
      const hillBack = lightMode ? '#F1F5F9' : '#A7F3D0';
      const hillFront = lightMode ? '#E2E8F0' : '#6EE7B7';
      const railStroke = lightMode ? '#CBD5E1' : isZeroTrap ? 'rgba(234, 88, 12, 0.16)' : 'rgba(5, 150, 105, 0.18)';
      const ansFill = bwMode ? INK : '#047857';
      const blueCol = bwMode ? INK : '#2563EB';
      const redCol = bwMode ? INK : '#DC2626';
      const barStroke = bwMode ? INK : isZeroTrap ? '#EA580C' : '#059669';
      const barText = bwMode ? INK : isZeroTrap ? '#9A3412' : '#065F46';

      const topH = isZeroTrap ? '4' : isMulti ? '5' : '6';
      const topT = isZeroTrap ? '0' : isMulti ? '3' : '4';
      const topO = isZeroTrap ? '2' : isMulti ? '2' : '3';
      const botH = isZeroTrap ? '1' : isMulti ? '1' : '2';
      const botT = isZeroTrap ? '5' : isMulti ? '6' : '1';
      const botO = isZeroTrap ? '8' : isMulti ? '7' : '7';
      const ansH = isZeroTrap ? '2' : isMulti ? '3' : '4';
      const ansT = isZeroTrap ? '4' : isMulti ? '6' : '2';
      const ansO = isZeroTrap ? '4' : isMulti ? '5' : '6';
      const redOnesMid = isZeroTrap ? '2' : isMulti ? '3' : '3';

      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={skyBg} />

          <g opacity={lightMode ? '0.45' : '0.75'}>
            <polygon points="120,104 0,0 44,0" fill={rayFill} />
            <polygon points="120,104 88,0 144,0" fill={rayFill} />
            <polygon points="120,104 190,0 240,0 240,34" fill={rayFill} />
            <polygon points="120,104 240,68 240,122" fill={rayFill} />
            <polygon points="120,104 0,68 0,122" fill={rayFill} />
          </g>

          <path d={`M 0 ${hillTop} Q 72 ${hillTop - 7} 145 ${hillTop - 1} T 240 ${hillTop - 4} L 240 230 L 0 230 Z`} fill={hillBack} />
          <path d={`M 0 ${hillTop + 10} Q 110 ${hillTop + 5} 240 ${hillTop + 9} L 240 230 L 0 230 Z`} fill={hillFront} />

          {[
            { label: '백', x: colH, color: bwMode ? INK : '#7C3AED' },
            { label: '십', x: colT, color: bwMode ? INK : '#047857' },
            { label: '일', x: colO, color: bwMode ? INK : '#2563EB' },
          ].map((col) => (
            <g key={col.label}>
              <line x1={col.x} y1="26" x2={col.x} y2={hillTop + 10} stroke={railStroke} strokeWidth="1.2" strokeDasharray="3 3" />
              <text x={col.x} y="19" textAnchor="middle" className="font-game" fontSize="9.5" fill={col.color}>
                {col.label}
              </text>
            </g>
          ))}

          {isZeroTrap && (
            <g transform="translate(8, 42)">
              <rect x="0" y="0" width="44" height="20" rx="4" fill={bwMode ? '#FFFFFF' : '#FEE2E2'} stroke={bwMode ? INK : '#DC2626'} strokeWidth="1.4" />
              <text x="22" y="13.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.2" fill={bwMode ? INK : '#DC2626'}>
                254 ❌
              </text>
            </g>
          )}

          {/* Top Hundreds Digit */}
          <text
            x={colH}
            y="78"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="24"
            fill={isMulti || isZeroTrap ? '#94A3B8' : INK}
            stroke="#FFFFFF"
            strokeWidth="4"
            paintOrder="stroke"
          >
            {topH}
          </text>
          {(isMulti || isZeroTrap) && (
            <>
              <line x1={colH - 9} y1="76" x2={colH + 9} y2="60" stroke={redCol} strokeWidth="2.2" strokeLinecap="round" />
              <text x={colH} y="53" textAnchor="middle" className="font-mono-num font-bold" fontSize="11" fill={redCol} stroke="#FFFFFF" strokeWidth="2.5" paintOrder="stroke">
                {isZeroTrap ? '3' : '4'}
              </text>
            </>
          )}

          {/* Top Tens Digit (slashed) */}
          <text x={colT} y="78" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill="#94A3B8" stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">
            {topT}
          </text>
          <line x1={colT - 9} y1="76" x2={colT + 9} y2="60" stroke={redCol} strokeWidth="2.2" strokeLinecap="round" />
          {isZeroTrap ? (
            <>
              <text x={colT - 2} y="53" textAnchor="middle" className="font-mono-num font-bold" fontSize="10" fill="#94A3B8" stroke="#FFFFFF" strokeWidth="2" paintOrder="stroke">
                10
              </text>
              <line x1={colT - 9} y1="53" x2={colT + 5} y2="43" stroke={redCol} strokeWidth="1.8" strokeLinecap="round" />
              <text x={colT} y="37" textAnchor="middle" className="font-mono-num font-bold" fontSize="11" fill={redCol} stroke="#FFFFFF" strokeWidth="2.5" paintOrder="stroke">
                9
              </text>
            </>
          ) : isMulti ? (
            <>
              <text x={colT} y="54" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.5" fill={redCol} stroke="#FFFFFF" strokeWidth="2.2" paintOrder="stroke">
                2
              </text>
              <g transform={`translate(${colT}, 36)`}>
                <rect x="-11" y="-6.5" width="22" height="13" rx="5.5" fill={bwMode ? '#FFFFFF' : '#FEF08A'} stroke={bwMode ? INK : '#D97706'} strokeWidth="1.3" />
                <text x="0" y="3" textAnchor="middle" className="font-mono-num font-bold" fontSize="8.8" fill={bwMode ? INK : '#B45309'}>
                  10
                </text>
              </g>
            </>
          ) : (
            <text x={colT} y="51" textAnchor="middle" className="font-mono-num font-bold" fontSize="11.5" fill={redCol} stroke="#FFFFFF" strokeWidth="2.5" paintOrder="stroke">
              3
            </text>
          )}

          {/* Borrowed '10' Pill Above Ones */}
          <g transform={`translate(${colO}, 45)`}>
            <rect x="-11.5" y="-7.5" width="23" height="14.5" rx="6" fill={bwMode ? '#FFFFFF' : '#FEF08A'} stroke={bwMode ? INK : '#D97706'} strokeWidth="1.5" />
            <text x="0" y="3" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.4" fill={bwMode ? INK : '#B45309'}>
              10
            </text>
          </g>

          {/* Top Ones Digit */}
          <text x={colO} y="78" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK} stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">
            {topO}
          </text>

          {/* Minus & Bottom Digits */}
          <text x="41" y="109" textAnchor="middle" className="font-mono-num font-bold" fontSize="20" fill={INK} stroke="#FFFFFF" strokeWidth="3.5" paintOrder="stroke">-</text>
          <text x={colH} y="112" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK} stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">{botH}</text>
          <text x={colT} y="112" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK} stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">{botT}</text>
          <text x={colO} y="112" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={blueCol} stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">{botO}</text>

          {/* Blue Downward Parabolic Arrow (10 -> botO) with '-' */}
          <path d={`M ${colO + 14} 44 C ${colO + 72} 46, ${colO + 72} 106, ${colO + 13} 108`} fill="none" stroke={blueCol} strokeWidth="2" strokeLinecap="round" />
          <polygon points={`${colO + 9},108 ${colO + 16},104 ${colO + 16},112`} fill={blueCol} />
          <g transform={`translate(${colO + 57}, 72)`}>
            <circle cx="0" cy="0" r="6.5" fill={bwMode ? '#FFFFFF' : '#DBEAFE'} stroke={blueCol} strokeWidth="1.5" />
            <text x="0" y="3.2" textAnchor="middle" className="font-mono-num font-bold" fontSize="11" fill={blueCol}>-</text>
          </g>

          {/* Red Intermediate Result */}
          <text x={colO + 35} y="100" textAnchor="middle" className="font-mono-num font-bold" fontSize="14.5" fill={redCol} stroke="#FFFFFF" strokeWidth="3" paintOrder="stroke">
            {redOnesMid}
          </text>

          {/* Red Upward Parabolic Arrow (red -> topO) with '+' */}
          <path d={`M ${colO + 34} 85 Q ${colO + 30} 66 ${colO + 13} 73`} fill="none" stroke={redCol} strokeWidth="2" strokeLinecap="round" />
          <polygon points={`${colO + 9},74 ${colO + 14},69 ${colO + 16},76`} fill={redCol} />
          <g transform={`translate(${colO + 27}, 67)`}>
            <circle cx="0" cy="0" r="6.2" fill={bwMode ? '#FFFFFF' : '#FEE2E2'} stroke={redCol} strokeWidth="1.5" />
            <text x="0" y="3.1" textAnchor="middle" className="font-mono-num font-bold" fontSize="10" fill={redCol}>+</text>
          </g>

          {/* Horizontal Bar */}
          <line x1="34" y1="123" x2={colO + 20} y2="123" stroke="#FFFFFF" strokeWidth="5.4" strokeLinecap="round" />
          <line x1="34" y1="123" x2={colO + 20} y2="123" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />

          {/* Completed Answer */}
          <text x={colH} y="159" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill={ansFill} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">{ansH}</text>
          <text x={colT} y="159" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill={ansFill} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">{ansT}</text>
          <text x={colO} y="159" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill={ansFill} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">{ansO}</text>

          {/* Sunglasses J-man */}
          <g transform="translate(212, 140) rotate(-4) scale(0.64)">
            <Stickman x={0} y={0} scale={1} pose="sunglasses" armL={[-15, 16]} armR={[15, -4]} />
          </g>

          <g transform="translate(10, 198)">
            <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="220" height="23" rx="4" fill="#FFFFFF" stroke={barStroke} strokeWidth="2" />
            <text x="110" y="15.5" textAnchor="middle" className="font-game" fontSize="9.1" fill={barText}>
              {isZeroTrap
                ? '402 - 158 = 244 (0 빌려주면 10 → 9!)'
                : isMulti
                ? '532 - 167 = 365 (일·십 연속 받아내림!)'
                : '643 - 217 = 426 (10-7=3, 3+3=6!)'}
            </text>
          </g>
        </svg>
      );
    }

    /* 11. 세 자리 ± 두 자리 자릿수 함정 (325 + 48 = 373) */
    case 'addsub3_1_align_trap': {
      const colH = 88;
      const colT = 118;
      const colO = 148;
      const hillTop = 178;
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={lightMode ? '#FFFFFF' : '#FFF7ED'} />
          <g opacity={lightMode ? '0.45' : '0.75'}>
            <polygon points="120,104 0,0 44,0" fill={lightMode ? '#F8FAFC' : '#FFEDD5'} />
            <polygon points="120,104 88,0 144,0" fill={lightMode ? '#F8FAFC' : '#FFEDD5'} />
            <polygon points="120,104 190,0 240,0 240,34" fill={lightMode ? '#F8FAFC' : '#FFEDD5'} />
          </g>
          <path d={`M 0 ${hillTop} Q 72 ${hillTop - 7} 145 ${hillTop - 1} T 240 ${hillTop - 4} L 240 230 L 0 230 Z`} fill={lightMode ? '#F1F5F9' : '#A7F3D0'} />
          <path d={`M 0 ${hillTop + 10} Q 110 ${hillTop + 5} 240 ${hillTop + 9} L 240 230 L 0 230 Z`} fill={lightMode ? '#E2E8F0' : '#6EE7B7'} />

          {[
            { label: '백', x: colH, color: bwMode ? INK : '#7C3AED' },
            { label: '십', x: colT, color: bwMode ? INK : '#047857' },
            { label: '일', x: colO, color: bwMode ? INK : '#2563EB' },
          ].map((col) => (
            <g key={col.label}>
              <line x1={col.x} y1="26" x2={col.x} y2={hillTop + 10} stroke={lightMode ? '#CBD5E1' : 'rgba(234,88,12,0.16)'} strokeWidth="1.2" strokeDasharray="3 3" />
              <text x={col.x} y="19" textAnchor="middle" className="font-game" fontSize="9.5" fill={col.color}>{col.label}</text>
            </g>
          ))}

          <g transform="translate(10, 44)">
            <rect x="0" y="0" width="52" height="22" rx="4" fill={bwMode ? '#FFFFFF' : '#FEE2E2'} stroke={bwMode ? INK : '#DC2626'} strokeWidth="1.5" />
            <text x="26" y="14.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.8" fill={bwMode ? INK : '#DC2626'}>
              805 ❌
            </text>
          </g>

          <g transform={`translate(${colT}, 42)`}>
            <circle cx="0" cy="0" r="8" fill={bwMode ? '#FFFFFF' : '#FEF08A'} stroke={bwMode ? INK : '#EA580C'} strokeWidth="1.6" />
            <text x="0" y="3.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.5" fill={bwMode ? INK : '#DC2626'}>1</text>
          </g>
          <PadlockBadge x={colO + 16} y={48} bwMode={bwMode} />

          <text x={colH} y="76" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={INK} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">3</text>
          <text x={colT} y="76" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={INK} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">2</text>
          <text x={colO} y="76" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={INK} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">5</text>

          <text x="64" y="109" textAnchor="middle" className="font-mono-num font-bold" fontSize="21" fill={INK} stroke="#FFFFFF" strokeWidth="3.5" paintOrder="stroke">+</text>
          <text x={colT} y="111" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={bwMode ? INK : '#2563EB'} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">4</text>
          <text x={colO} y="111" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={bwMode ? INK : '#2563EB'} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">8</text>

          <line x1="54" y1="123" x2="174" y2="123" stroke="#FFFFFF" strokeWidth="5.4" strokeLinecap="round" />
          <line x1="54" y1="123" x2="174" y2="123" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />

          <text x={colH} y="159" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={bwMode ? INK : '#047857'} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">3</text>
          <text x={colT} y="159" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={bwMode ? INK : '#047857'} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">7</text>
          <text x={colO} y="159" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={bwMode ? INK : '#047857'} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">3</text>

          <g transform="translate(211, 140) rotate(-4) scale(0.66)">
            <Stickman x={0} y={0} scale={1} pose="sunglasses" armL={[-15, 16]} armR={[15, -4]} />
          </g>

          <g transform="translate(10, 198)">
            <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="220" height="23" rx="4" fill="#FFFFFF" stroke={bwMode ? INK : '#EA580C'} strokeWidth="2" />
            <text x="110" y="15.5" textAnchor="middle" className="font-game" fontSize="9.3" fill={bwMode ? INK : '#9A3412'}>
              325 + 48 = 373 (오른쪽 끝 일의 자리 맞춤!)
            </text>
          </g>
        </svg>
      );
    }

    /* 12. 세 자리 수 뺄셈 어림하기 (712 - 395) */
    case 'addsub3_1_estimate_sub':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#FFFBEB')} />
          <rect x="14" y="10" width="212" height="26" rx="6" fill="#FEF08A" stroke={INK} strokeWidth="2" />
          <text x="120" y="27" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#92400E">
            뺄셈도 몇백 어림으로 실수 방지!
          </text>

          <g transform="translate(14, 44)">
            <rect x="0" y="0" width="212" height="96" rx="8" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
            <text x="106" y="25" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill={INK}>
              712  -  395
            </text>
            <text x="58" y="47" textAnchor="middle" fontSize="11" fontWeight="900" fill="#2563EB">
              ↓ 약 700
            </text>
            <text x="150" y="47" textAnchor="middle" fontSize="11" fontWeight="900" fill="#DC2626">
              ↓ 약 400
            </text>
            <rect x="18" y="56" width="176" height="28" rx="6" fill="#FEF9C3" stroke="#D97706" strokeWidth="1.6" />
            <text x="106" y="75" textAnchor="middle" className="font-game" fontSize="12" fill="#92400E">
              어림 차 ≈ 700 - 400 = 300!
            </text>
          </g>

          <Stickman x={48} y={180} scale={0.7} pose="sunglasses" armR={[18, -4]} />
          <SpeechBubble x={82} y={148} w={144} h={42} tailX={64} tailY={166}>
            <text x="154" y="166" textAnchor="middle" fontSize="9.5" fontWeight="900" fill={INK}>
              실제 답은 317!
            </text>
            <text x="154" y="181" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#059669">
              약 300 근처라서 안심!
            </text>
          </SpeechBubble>

          <g transform="translate(10, 198)">
            <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="220" height="23" rx="4" fill="#FFFFFF" stroke={bwMode ? INK : '#D97706'} strokeWidth="2" />
            <text x="110" y="15.5" textAnchor="middle" className="font-game" fontSize="9.5" fill={bwMode ? INK : '#92400E'}>
              712-395 ≈ 700-400 = 300 (실제 317)
            </text>
          </g>
        </svg>
      );

    /* 13. 세로셈 빈칸 □ 알맞은 숫자 찾기 */
    case 'addsub3_1_missing_digit': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#F5F3FF')} />
          <rect x="14" y="10" width="212" height="26" rx="6" fill="#EDE9FE" stroke={INK} strokeWidth="2" />
          <text x="120" y="27" textAnchor="middle" fontSize="11.2" fontWeight="900" fill="#5B21B6">
            올림 1까지 따져 숨은 □ 찾기!
          </text>

          <g transform="translate(16, 44)">
            <rect x="0" y="0" width="112" height="106" rx="8" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2" />
            <circle cx="56" cy="20" r="8" fill="#FEF08A" stroke="#EA580C" strokeWidth="1.5" />
            <text x="56" y="23.5" textAnchor="middle" fontSize="10" fontWeight="900" fill="#DC2626">1</text>
            <text x="58" y="46" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill={INK}>
              4 <tspan fill="#DC2626">6</tspan> 8
            </text>
            <text x="54" y="70" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill="#2563EB">
              + 2 5 <tspan fill="#DC2626">3</tspan>
            </text>
            <line x1="18" y1="77" x2="96" y2="77" stroke={INK} strokeWidth="2.4" />
            <text x="58" y="99" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill="#047857">
              7 2 1
            </text>
          </g>

          <g transform="translate(136, 44)">
            <rect x="0" y="0" width="90" height="106" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.8" />
            <text x="45" y="24" textAnchor="middle" fontSize="10" fontWeight="900" fill="#2563EB">① 일의 자리</text>
            <text x="45" y="40" textAnchor="middle" fontSize="10.5" fontWeight="900" fill={INK}>8+□ = 11</text>
            <text x="45" y="54" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#DC2626">→ □ = 3 (올림1)</text>
            <text x="45" y="74" textAnchor="middle" fontSize="10" fontWeight="900" fill="#059669">② 십의 자리</text>
            <text x="45" y="90" textAnchor="middle" fontSize="10" fontWeight="900" fill={INK}>1+□+5 = 12</text>
            <text x="45" y="102" textAnchor="middle" fontSize="10" fontWeight="900" fill="#DC2626">→ □ = 6</text>
          </g>

          <Stickman x={48} y={194} scale={0.72} pose="sunglasses" armR={[18, -4]} />
          <SpeechBubble x={82} y={166} w={144} h={46} tailX={64} tailY={182}>
            <text x="154" y="185" textAnchor="middle" fontSize="9.5" fontWeight="900" fill={INK}>
              끝자리가 작아졌으면 10 넘은 것!
            </text>
            <text x="154" y="201" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#7C3AED">
              올림 1을 꼭 챙겨서 추리하자!
            </text>
          </SpeechBubble>
        </svg>
      );
    }

    /* 14. 최종 보스! 세 자리 덧셈·뺄셈 3관문 */
    case 'addsub3_1_boss': {
      const bossStroke = lightMode ? INK : '#FFFFFF';
      const bossTextColor = bwMode ? INK : lightMode ? '#B45309' : '#FDE047';
      const bossShadow = lightMode ? '#CBD5E1' : '#FACC15';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={lightMode ? '#FFFFFF' : '#0F172A'} />
          <polygon points="0,0 50,0 120,120 0,90" fill={lightMode ? '#F8FAFC' : '#1E293B'} opacity="0.65" />
          <polygon points="240,0 190,0 120,120 240,90" fill={lightMode ? '#F8FAFC' : '#1E293B'} opacity="0.65" />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="11.8" fill={bwMode ? INK : lightMode ? '#B45309' : '#FACC15'}>
            최종 보스! 세 자리 계산 3관문
          </text>

          {[
            { x: 46, tag: '1관문', eq: '468+275', sub: '연속 올림' },
            { x: 120, tag: '2관문', eq: '567+485', sub: '천 넘침' },
            { x: 194, tag: '3관문', eq: '402−158', sub: '0 연쇄내림' },
          ].map((g) => (
            <g key={g.tag} transform={`translate(${g.x}, 66)`}>
              <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
              <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
              <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">{g.tag}</text>
              <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="8.8" fill={INK}>{g.eq}</text>
              <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="8.6" fill="#2563EB">{g.sub}</text>
            </g>
          ))}

          <g transform="translate(36, 134) scale(0.76)">
            <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={lightMode ? INK : '#FACC15'} strokeWidth="3" />
            <path d="M 0 -14 C -2 -23, 8 -23, 5 -14" fill="none" stroke={lightMode ? INK : '#FACC15'} strokeWidth="2.4" strokeLinecap="round" />
            <rect x="-13" y="-7" width="26" height="4" rx="1" fill="#7C3AED" />
            <path d="M -13 -5 L -22 -9 M -13 -3 L -21 -2" stroke="#7C3AED" strokeWidth="2.5" strokeLinecap="round" />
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

          <text x="144" y="120" textAnchor="middle" className="font-game" fontSize="10" fill={bossTextColor}>
            “올림 1과 10→9만 조심하면 1초 컷!”
          </text>

          <rect x="64" y="132" width="164" height="60" rx="2" fill={bossShadow} />
          <rect x="61" y="129" width="164" height="60" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {[91, 143, 195].map((bx) => (
            <g key={bx} transform={`translate(${bx}, 159)`}>
              <rect x="-18" y="-14" width="36" height="28" rx="2" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
              <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">?</text>
            </g>
          ))}

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="12" fill={bossTextColor}>
            빈칸 3개 정답을 머릿속으로 외쳐 보자!
          </text>
        </svg>
      );
    }

    /* 15. 완주 축하 포카 */
    case 'addsub3_1_praise':
    default: {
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
          </g>

          <path d="M 8 20 L 8 8 L 20 8" fill="none" stroke={goldAccent} strokeWidth="2.4" />
          <path d="M 220 8 L 232 8 L 232 20" fill="none" stroke={goldAccent} strokeWidth="2.4" />
          <path d="M 8 210 L 8 222 L 20 222" fill="none" stroke={goldAccent} strokeWidth="2.4" />
          <path d="M 220 222 L 232 222 L 232 210" fill="none" stroke={goldAccent} strokeWidth="2.4" />

          <polygon points="103,28 106,14 114,22 120,12 126,22 134,14 137,28" fill={goldAccent} stroke={lightMode ? INK : '#FACC15'} strokeWidth="1.2" strokeLinejoin="round" />
          <text x="120" y="46" textAnchor="middle" className="font-game" fontSize="14.5" fill={goldText}>
            3학년 1학기 1단원 완주!!
          </text>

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

          <g transform="translate(174, 88)">
            <path d="M -18 -14 C -30 -14, -30 4, -15 4" fill="none" stroke={goldAccent} strokeWidth="3" strokeLinecap="round" />
            <path d="M 18 -14 C 30 -14, 30 4, 15 4" fill="none" stroke={goldAccent} strokeWidth="3" strokeLinecap="round" />
            <path d="M -20 -18 L 20 -18 L 15 8 C 12 16, -12 16, -15 8 Z" fill={lightMode ? '#FEF08A' : '#FACC15'} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <text x="0" y="-2" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>SSR!</text>
            <rect x="-4" y="13" width="8" height="10" fill={goldAccent} stroke={INK} strokeWidth="1.6" />
            <rect x="-14" y="23" width="28" height="8" rx="1.5" fill={goldAccent} stroke={INK} strokeWidth="1.8" />
          </g>

          <rect x="23" y="121" width="198" height="68" rx="4" fill={lightMode ? '#CBD5E1' : '#000000'} />
          <rect x="20" y="118" width="198" height="68" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="119" y="138" textAnchor="middle" className="font-game" fontSize="12.2" fill="#1D4ED8">
            멋진 도전자, 3-1 덧셈과 뺄셈 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10" fill="#334155">
            연속 받아올림 &amp; 0 연쇄 받아내림 완벽 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 세 자리 계산 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
