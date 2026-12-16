import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface AddSub2ComicSceneProps {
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

type StickPose = 'sunglasses' | 'happy' | 'headband' | 'hero' | 'panic';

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
      {pose === 'panic' && (
        <g>
          <circle cx="-5" cy="-2" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <circle cx="5" cy="-2" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <circle cx="-5" cy="-2" r="1" fill={INK} />
          <circle cx="5" cy="-2" r="1" fill={INK} />
          <ellipse cx="0" cy="6" rx="3.5" ry="4" fill="#FCA5A5" stroke={INK} strokeWidth="1.6" />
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

export const AddSub2ComicScene: React.FC<AddSub2ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const lightMode = inkMode !== 'full';
  const bwMode = inkMode === 'bw_worksheet';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00. 도감 설명서 (3-2-4-00 바이블) */
    case 'addsub2_guide': {
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        { color: '#2563EB', tag: '기본', rank: '★ N', desc: '가르기·0·세수 (4장)' },
        { color: '#059669', tag: '필살', rank: '★★ R', desc: '10만들기·10빼기 (4장)' },
        { color: '#D97706', tag: '핵심', rank: '★★★ SR', desc: '10짝꿍수·묶기 (2장)' },
        { color: '#EA580C', tag: '함정', rank: '★★★ SR', desc: '0생략·거꾸로 (2장)' },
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
          <rect x="10" y="52" width="220" height="30" rx="2" fill={isInkSaving ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2.2" />
          <text x="120" y="71" textAnchor="middle" className="font-game" fontSize="9.6" fill={INK}>
            순서: 짝꿍수 → 10만들기·빼기 → 완주
          </text>

          <rect x="12" y="94" width="220" height="128" rx="2" fill={guideShadow} />
          <rect x="10" y="92" width="220" height="128" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="20" y="109" className="font-game" fontSize="10.5" fill={INK}>
            역할 &amp; 희귀도 피라미드 (표지 1 + 14장)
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

    /* 01. 한 자리 수 모으기와 가르기 */
    case 'addsub2_prereq_split':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#EFF6FF')} />
          <rect x="14" y="10" width="212" height="26" rx="6" fill="#DBEAFE" stroke={INK} strokeWidth="2" />
          <text x="120" y="27" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#1E40AF">
            쪼개면 가르기! 합치면 모으기!
          </text>

          {/* 가르기 */}
          <g transform="translate(16, 44)">
            <rect x="0" y="0" width="98" height="106" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
            <text x="49" y="17" textAnchor="middle" fontSize="10" fontWeight="900" fill="#2563EB">
              가르기 (7)
            </text>
            <circle cx="49" cy="40" r="14" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
            <text x="49" y="45" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>7</text>
            <line x1="42" y1="53" x2="26" y2="72" stroke="#2563EB" strokeWidth="2.4" />
            <line x1="56" y1="53" x2="72" y2="72" stroke="#2563EB" strokeWidth="2.4" />
            <circle cx="24" cy="84" r="13" fill="#FEF08A" stroke="#D97706" strokeWidth="2" />
            <text x="24" y="89" textAnchor="middle" fontSize="13.5" fontWeight="900" fill={INK}>3</text>
            <circle cx="74" cy="84" r="13" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
            <text x="74" y="89" textAnchor="middle" fontSize="13.5" fontWeight="900" fill={INK}>4</text>
          </g>

          {/* 모으기 */}
          <g transform="translate(126, 44)">
            <rect x="0" y="0" width="98" height="106" rx="8" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
            <text x="49" y="17" textAnchor="middle" fontSize="10" fontWeight="900" fill="#059669">
              모으기 (3·5)
            </text>
            <circle cx="24" cy="40" r="13" fill="#FEF08A" stroke="#D97706" strokeWidth="2" />
            <text x="24" y="45" textAnchor="middle" fontSize="13.5" fontWeight="900" fill={INK}>3</text>
            <circle cx="74" cy="40" r="13" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
            <text x="74" y="45" textAnchor="middle" fontSize="13.5" fontWeight="900" fill={INK}>5</text>
            <line x1="28" y1="52" x2="43" y2="70" stroke="#059669" strokeWidth="2.4" />
            <line x1="70" y1="52" x2="55" y2="70" stroke="#059669" strokeWidth="2.4" />
            <circle cx="49" cy="84" r="14.5" fill="#D1FAE5" stroke="#059669" strokeWidth="2.2" />
            <text x="49" y="89.5" textAnchor="middle" fontSize="15.5" fontWeight="900" fill="#047857">8</text>
          </g>

          <Stickman x={48} y={194} scale={0.72} pose="sunglasses" armR={[18, -4]} />
          <SpeechBubble x={82} y={166} w={144} h={48} tailX={64} tailY={184}>
            <text x="154" y="186" textAnchor="middle" fontSize="9.8" fontWeight="900" fill={INK}>
              가르기는 둘로 쪼개고,
            </text>
            <text x="154" y="203" textAnchor="middle" fontSize="9.8" fontWeight="900" fill="#2563EB">
              모으기는 둘을 합해 하나!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 02. 0 더하기와 0 빼기 */
    case 'addsub2_zero_add_sub':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#EFF6FF')} />
          <rect x="14" y="10" width="212" height="26" rx="6" fill="#DBEAFE" stroke={INK} strokeWidth="2" />
          <text x="120" y="27" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#1E40AF">
            0은 투명 망토! 더해도 빼도 그대로!
          </text>

          <g transform="translate(14, 44)">
            <rect x="0" y="0" width="212" height="34" rx="7" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
            <text x="106" y="22.5" textAnchor="middle" fontSize="14.5" fontWeight="900" fill={INK}>
              5 + <tspan fill="#94A3B8">0</tspan> = <tspan fill="#2563EB">5</tspan>
              <tspan fontSize="9.5" fill="#475569">  (아무것도 안 더함)</tspan>
            </text>
          </g>

          <g transform="translate(14, 84)">
            <rect x="0" y="0" width="212" height="34" rx="7" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
            <text x="106" y="22.5" textAnchor="middle" fontSize="14.5" fontWeight="900" fill={INK}>
              5 - <tspan fill="#94A3B8">0</tspan> = <tspan fill="#059669">5</tspan>
              <tspan fontSize="9.5" fill="#475569">  (아무것도 안 뺌)</tspan>
            </text>
          </g>

          <g transform="translate(14, 124)">
            <rect x="0" y="0" width="212" height="34" rx="7" fill="#FEF2F2" stroke="#DC2626" strokeWidth="2" />
            <text x="106" y="22.5" textAnchor="middle" fontSize="14.5" fontWeight="900" fill={INK}>
              5 - <tspan fill="#DC2626">5</tspan> = <tspan fill="#DC2626">0</tspan>
              <tspan fontSize="9.5" fill="#B91C1C">  (똑같은 수 빼면 0!)</tspan>
            </text>
          </g>

          <Stickman x={48} y={194} scale={0.72} pose="happy" armR={[18, -4]} />
          <SpeechBubble x={82} y={168} w={144} h={46} tailX={64} tailY={184}>
            <text x="154" y="187" textAnchor="middle" fontSize="9.8" fontWeight="900" fill={INK}>
              0을 더하거나 빼면 그대로!
            </text>
            <text x="154" y="203" textAnchor="middle" fontSize="9.8" fontWeight="900" fill="#DC2626">
              자기 자신을 빼버리면 0!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 03. 10이 되는 짝꿍수 5쌍 */
    case 'addsub2_complement_10':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#FFFBEB')} />
          <rect x="14" y="10" width="212" height="28" rx="6" fill="#FEF08A" stroke={INK} strokeWidth="2" />
          <text x="120" y="29" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            더해서 10! 짝꿍수 5쌍 외우기!
          </text>

          {[
            { a: 1, b: 9, col: '#DC2626' },
            { a: 2, b: 8, col: '#EA580C' },
            { a: 3, b: 7, col: '#059669' },
            { a: 4, b: 6, col: '#2563EB' },
            { a: 5, b: 5, col: '#7C3AED' },
          ].map((pair, idx) => {
            const ry = 46 + idx * 24;
            return (
              <g key={pair.a} transform={`translate(18, ${ry})`}>
                <rect x="0" y="0" width="128" height="20" rx="5" fill="#FFFFFF" stroke={bwMode ? INK : pair.col} strokeWidth="1.8" />
                <text x="64" y="14" textAnchor="middle" className="font-mono-num font-bold" fontSize="12" fill={bwMode ? INK : pair.col}>
                  {pair.a}  +  {pair.b}  =  10
                </text>
              </g>
            );
          })}

          {/* 10-frame visual */}
          <g transform="translate(156, 52)">
            <rect x="0" y="0" width="68" height="54" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            {Array.from({ length: 10 }).map((_, i) => {
              const col = i % 5;
              const row = Math.floor(i / 5);
              return (
                <rect
                  key={i}
                  x={6 + col * 11.5}
                  y={9 + row * 18}
                  width="9.5"
                  height="13"
                  rx="2"
                  fill={i < 6 ? (bwMode ? '#E2E8F0' : '#BFDBFE') : bwMode ? '#FFFFFF' : '#FEF08A'}
                  stroke={i < 6 ? '#2563EB' : '#D97706'}
                  strokeWidth="1.4"
                />
              );
            })}
          </g>

          <Stickman x={190} y={148} scale={0.7} pose="sunglasses" armL={[-16, 12]} armR={[16, -6]} />

          <g transform="translate(10, 198)">
            <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="220" height="23" rx="4" fill="#FFFFFF" stroke={bwMode ? INK : '#D97706'} strokeWidth="2" />
            <text x="110" y="15.5" textAnchor="middle" className="font-game" fontSize="9.6" fill={bwMode ? INK : '#92400E'}>
              1↔9 · 2↔8 · 3↔7 · 4↔6 · 5↔5 = 10!
            </text>
          </g>
        </svg>
      );

    /* 04. 10이 되는 더하기 가로셈 (6 + □ = 10) */
    case 'addsub2_make10_horiz':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#ECFDF5')} />
          <rect x="14" y="10" width="212" height="26" rx="6" fill="#D1FAE5" stroke={INK} strokeWidth="2" />
          <text x="120" y="27" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#065F46">
            10 만드는 빈칸은 짝꿍수로 1초 컷!
          </text>

          <g transform="translate(18, 48)">
            <rect x="0" y="0" width="204" height="72" rx="9" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
            <text x="102" y="38" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={INK}>
              6 + <tspan fill="#DC2626">□</tspan> = <tspan fill="#059669">10</tspan>
            </text>
            <rect x="86" y="12" width="26" height="32" rx="4" fill="#FEF08A" opacity="0.45" stroke="#D97706" strokeWidth="1.6" strokeDasharray="3 2" />
            <text x="102" y="61" textAnchor="middle" fontSize="11" fontWeight="900" fill="#2563EB">
              6의 10 짝꿍수는 4! → 6 + 4 = 10 ◎
            </text>
          </g>

          <Stickman x={52} y={176} scale={0.76} pose="sunglasses" armR={[18, -6]} />
          <SpeechBubble x={86} y={142} w={138} h={46} tailX={68} tailY={162}>
            <text x="155" y="161" textAnchor="middle" fontSize="9.8" fontWeight="900" fill={INK}>
              6에 자물쇠 채우고
            </text>
            <text x="155" y="177" textAnchor="middle" fontSize="9.8" fontWeight="900" fill="#059669">
              짝꿍 4를 모으면 10!
            </text>
          </SpeechBubble>

          <g transform="translate(10, 198)">
            <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="220" height="23" rx="4" fill="#FFFFFF" stroke={bwMode ? INK : '#059669'} strokeWidth="2" />
            <text x="110" y="15.5" textAnchor="middle" className="font-game" fontSize="9.8" fill={bwMode ? INK : '#065F46'}>
              6 + 4 = 10 (10 짝꿍수: 4 ↔ 6)
            </text>
          </g>
        </svg>
      );

    /* 05. 10이 되는 더하기 세로셈 (6 + 4 = 10 — 1-2-6-05 바이블 계산완료 화면) */
    case 'addsub2_make10_vert':
    case 'addsub2_make10_zero_trap': {
      const isTrap = sceneType === 'addsub2_make10_zero_trap';
      const railTensX = 114;
      const railOnesX = 152;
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

      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={skyBg} />

          {/* Soft Pastel Studio Rays */}
          <g opacity={lightMode ? '0.45' : '0.75'}>
            <polygon points="120,104 0,0 44,0" fill={rayFill} />
            <polygon points="120,104 88,0 144,0" fill={rayFill} />
            <polygon points="120,104 190,0 240,0 240,34" fill={rayFill} />
            <polygon points="120,104 240,68 240,122" fill={rayFill} />
            <polygon points="120,104 0,68 0,122" fill={rayFill} />
          </g>

          {/* Rolling Hill */}
          <path d={`M 0 ${hillTop} Q 72 ${hillTop - 7} 145 ${hillTop - 1} T 240 ${hillTop - 4} L 240 230 L 0 230 Z`} fill={hillBack} />
          <path d={`M 0 ${hillTop + 10} Q 110 ${hillTop + 5} 240 ${hillTop + 9} L 240 230 L 0 230 Z`} fill={hillFront} />

          {/* Place-Value Rails (십 · 일) */}
          {(
            [
              { label: '십', x: railTensX, color: bwMode ? INK : '#047857' },
              { label: '일', x: railOnesX, color: bwMode ? INK : '#2563EB' },
            ] as const
          ).map((col) => (
            <g key={col.label}>
              <line x1={col.x} y1="26" x2={col.x} y2={hillTop + 10} stroke={railStroke} strokeWidth="1.2" strokeDasharray="3 3" />
              <text x={col.x} y="19" textAnchor="middle" className="font-game" fontSize="9.5" fill={col.color}>
                {col.label}
              </text>
            </g>
          ))}

          {isTrap && (
            <g transform="translate(12, 46)">
              <rect x="0" y="0" width="54" height="22" rx="4" fill={bwMode ? '#FFFFFF' : '#FEE2E2'} stroke={bwMode ? INK : '#DC2626'} strokeWidth="1.5" />
              <text x="27" y="14.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="10" fill={bwMode ? INK : '#DC2626'}>
                1 ❌
              </text>
            </g>
          )}

          {/* Bottom-Left 10-Partner Mini Card (4 ↔ 6 highlighted) */}
          <g transform="translate(12, 102)">
            <rect x="1.5" y="1.5" width="54" height="76" rx="3" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="54" height="76" rx="3" fill="#FFFFFF" stroke={barStroke} strokeWidth="1.8" />
            <rect x="0" y="0" width="54" height="14" rx="2.5" fill={bwMode ? INK : '#7C3AED'} />
            <text x="27" y="10.2" textAnchor="middle" className="font-game" fontSize="7.6" fill="#FFFFFF">
              10 짝꿍수
            </text>
            {[
              { a: 1, b: 9, hit: false },
              { a: 2, b: 8, hit: false },
              { a: 3, b: 7, hit: false },
              { a: 4, b: 6, hit: true },
              { a: 5, b: 5, hit: false },
            ].map((row, rIdx) => {
              const ry = 24 + rIdx * 10.5;
              return (
                <g key={row.a}>
                  {row.hit && (
                    <rect x="3.5" y={ry - 7.8} width="47" height="10" rx="2" fill={bwMode ? '#E2E8F0' : '#FEF08A'} stroke={bwMode ? INK : '#D97706'} strokeWidth="1" />
                  )}
                  <text
                    x="27"
                    y={ry}
                    textAnchor="middle"
                    className="font-mono-num font-bold"
                    fontSize={row.hit ? '8.4' : '7.6'}
                    fill={row.hit ? (bwMode ? INK : '#B45309') : '#64748B'}
                  >
                    {row.a} ↔ {row.b}
                  </text>
                </g>
              );
            })}
          </g>

          {/* Red Grouping Arc (6 + 4 squares = 10) */}
          <path d="M 141 64 C 141 96, 186 96, 186 58" fill="none" stroke={bwMode ? INK : '#EF4444'} strokeWidth="2" strokeLinecap="round" />

          {/* Top Digit: 6 + Golden Padlock */}
          <text x={railOnesX} y="74" textAnchor="middle" className="font-mono-num font-bold" fontSize="29" fill={INK} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">
            6
          </text>
          <g transform="translate(134, 50) scale(0.62)">
            <path d="M -5 -4 L -5 -9 A 5 5 0 0 1 5 -9 L 5 -4" fill="none" stroke={bwMode ? INK : '#B45309'} strokeWidth="2.8" strokeLinecap="round" />
            <rect x="-8" y="-4" width="16" height="12" rx="3" fill={bwMode ? '#FFFFFF' : '#FACC15'} stroke={INK} strokeWidth="2" />
            <circle cx="0" cy="2" r="1.8" fill={INK} />
          </g>

          {/* + Operator & 4 */}
          <text x="104" y="108" textAnchor="middle" className="font-mono-num font-bold" fontSize="21" fill={INK} stroke="#FFFFFF" strokeWidth="3.5" paintOrder="stroke">
            +
          </text>
          <text x={railOnesX} y="111" textAnchor="middle" className="font-mono-num font-bold" fontSize="29" fill={addFill} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">
            4
          </text>

          {/* 4 Green Unit Squares Beside 6 (10 Complete!) */}
          {[52, 62, 72, 82].map((sqY, idx) => (
            <rect
              key={idx}
              x="171"
              y={sqY - 4}
              width="7.4"
              height="7.4"
              rx="1.6"
              fill={bwMode ? '#FFFFFF' : '#D1FAE5'}
              stroke={bwMode ? INK : '#059669'}
              strokeWidth="1.4"
            />
          ))}

          {/* Horizontal Bar */}
          <line x1="90" y1="123" x2="180" y2="123" stroke="#FFFFFF" strokeWidth="5.4" strokeLinecap="round" />
          <line x1="90" y1="123" x2="180" y2="123" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />

          {/* Completed Answer: 10 (with glowing 0 in trap view) */}
          <text x={railTensX} y="159" textAnchor="middle" className="font-mono-num font-bold" fontSize="28" fill={ansFill} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">
            1
          </text>
          {isTrap && !bwMode && (
            <circle cx={railOnesX} cy="150" r="14" fill="#FEF08A" opacity="0.65" />
          )}
          <text
            x={railOnesX}
            y="159"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="28"
            fill={isTrap && !bwMode ? '#D97706' : ansFill}
            stroke="#FFFFFF"
            strokeWidth="4.5"
            paintOrder="stroke"
          >
            0
          </text>

          {/* Sunglasses J-man */}
          <g transform="translate(211, 140) rotate(-4) scale(0.66)">
            <Stickman x={0} y={0} scale={1} pose="sunglasses" armL={[-15, 16]} armR={[15, -4]} />
          </g>

          {/* Bottom Summary Bar */}
          <g transform="translate(10, 198)">
            <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="220" height="23" rx="4" fill="#FFFFFF" stroke={barStroke} strokeWidth="2" />
            <text x="110" y="15.5" textAnchor="middle" className="font-game" fontSize="9.4" fill={barText}>
              {isTrap ? '6 + 4 = 10 (일의 자리 0 꼭 써서 10!)' : '6 + 4 = 10 (십 1, 일 0 완성!)'}
            </text>
          </g>
        </svg>
      );
    }

    /* 07. 10에서 빼기 가로셈 (10 - 3 = 7) */
    case 'addsub2_sub_from10_horiz':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#ECFDF5')} />
          <rect x="14" y="10" width="212" height="26" rx="6" fill="#D1FAE5" stroke={INK} strokeWidth="2" />
          <text x="120" y="27" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#065F46">
            10에서 빼기는 짝꿍수 가르기 놀이!
          </text>

          <g transform="translate(18, 46)">
            <rect x="0" y="0" width="204" height="82" rx="9" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
            <text x="102" y="34" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK}>
              10 - <tspan fill="#2563EB">3</tspan> = <tspan fill="#059669">7</tspan>
            </text>
            <line x1="72" y1="40" x2="54" y2="54" stroke="#2563EB" strokeWidth="2" />
            <line x1="82" y1="40" x2="100" y2="54" stroke="#059669" strokeWidth="2" />
            <text x="52" y="70" textAnchor="middle" className="font-mono-num font-bold" fontSize="14" fill="#2563EB">
              3
            </text>
            <text x="102" y="70" textAnchor="middle" className="font-mono-num font-bold" fontSize="14" fill="#059669">
              7 (남음!)
            </text>
          </g>

          <Stickman x={52} y={176} scale={0.76} pose="sunglasses" armR={[18, -6]} />
          <SpeechBubble x={86} y={144} w={138} h={44} tailX={68} tailY={164}>
            <text x="155" y="162" textAnchor="middle" fontSize="9.8" fontWeight="900" fill={INK}>
              10을 3과 7로 가른 뒤
            </text>
            <text x="155" y="178" textAnchor="middle" fontSize="9.8" fontWeight="900" fill="#059669">
              3을 쏙 빼면 7 완성!
            </text>
          </SpeechBubble>

          <g transform="translate(10, 198)">
            <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="220" height="23" rx="4" fill="#FFFFFF" stroke={bwMode ? INK : '#059669'} strokeWidth="2" />
            <text x="110" y="15.5" textAnchor="middle" className="font-game" fontSize="9.8" fill={bwMode ? INK : '#065F46'}>
              10 - 3 = 7 (10 짝꿍수: 3 ↔ 7)
            </text>
          </g>
        </svg>
      );

    /* 08~09. 10에서 빼기 세로셈 (10 - 3 = 7 — 1-2-6-09 바이블 계산완료 화면) */
    case 'addsub2_sub_from10_vert':
    case 'addsub2_sub10_reverse_trap': {
      const isTrap = sceneType === 'addsub2_sub10_reverse_trap';
      const railTensX = 82;
      const railOnesX = 114;
      const hillTop = 178;
      const skyBg = lightMode ? '#FFFFFF' : isTrap ? '#FFF7ED' : '#ECFDF5';
      const rayFill = lightMode ? '#F8FAFC' : isTrap ? '#FFEDD5' : '#D1FAE5';
      const hillBack = lightMode ? '#F1F5F9' : '#A7F3D0';
      const hillFront = lightMode ? '#E2E8F0' : '#6EE7B7';
      const railStroke = lightMode ? '#CBD5E1' : isTrap ? 'rgba(234, 88, 12, 0.16)' : 'rgba(5, 150, 105, 0.18)';
      const ansFill = bwMode ? INK : '#047857';
      const blueCol = bwMode ? INK : '#2563EB';
      const redCol = bwMode ? INK : '#DC2626';
      const barStroke = bwMode ? INK : isTrap ? '#EA580C' : '#059669';
      const barText = bwMode ? INK : isTrap ? '#9A3412' : '#065F46';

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

          {(
            [
              { label: '십', x: railTensX, color: bwMode ? INK : '#047857' },
              { label: '일', x: railOnesX, color: bwMode ? INK : '#2563EB' },
            ] as const
          ).map((col) => (
            <g key={col.label}>
              <line x1={col.x} y1="26" x2={col.x} y2={hillTop + 10} stroke={railStroke} strokeWidth="1.2" strokeDasharray="3 3" />
              <text x={col.x} y="19" textAnchor="middle" className="font-game" fontSize="9.5" fill={col.color}>
                {col.label}
              </text>
            </g>
          ))}

          {isTrap && (
            <g transform="translate(12, 46)">
              <rect x="0" y="0" width="48" height="22" rx="4" fill={bwMode ? '#FFFFFF' : '#FEE2E2'} stroke={bwMode ? INK : '#DC2626'} strokeWidth="1.5" />
              <text x="24" y="14.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="10" fill={bwMode ? INK : '#DC2626'}>
                13 ❌
              </text>
            </g>
          )}

          {/* Top Tens Digit: 1 (slashed -> red 0 above) */}
          <text x={railTensX} y="78" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill="#94A3B8" stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">
            1
          </text>
          <line x1={railTensX - 10} y1="76" x2={railTensX + 10} y2="58" stroke={redCol} strokeWidth="2.4" strokeLinecap="round" />
          <text x={railTensX} y="50" textAnchor="middle" className="font-mono-num font-bold" fontSize="11.5" fill={redCol} stroke="#FFFFFF" strokeWidth="2.5" paintOrder="stroke">
            0
          </text>

          {/* Borrowed '10' Pill Above '0' */}
          <g transform={`translate(${railOnesX}, 45)`}>
            <rect x="-12" y="-7.5" width="24" height="15" rx="6.5" fill={bwMode ? '#FFFFFF' : '#FEF08A'} stroke={bwMode ? INK : '#D97706'} strokeWidth="1.5" />
            <text x="0" y="3.2" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.8" fill={bwMode ? INK : '#B45309'}>
              10
            </text>
          </g>

          {/* Top Ones Digit: 0 */}
          <text x={railOnesX} y="78" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={INK} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">
            0
          </text>

          {/* Minus Operator & Bottom Digit: 3 */}
          <text x="54" y="109" textAnchor="middle" className="font-mono-num font-bold" fontSize="21" fill={INK} stroke="#FFFFFF" strokeWidth="3.5" paintOrder="stroke">
            -
          </text>
          <text x={railOnesX} y="112" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={blueCol} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">
            3
          </text>

          {/* Blue Downward Parabolic Arrow (10 -> 3) with '-' */}
          <path d="M 129 44 C 188 46, 188 106, 128 108" fill="none" stroke={blueCol} strokeWidth="2" strokeLinecap="round" />
          <polygon points="124,108 131,104 131,112" fill={blueCol} />
          <g transform="translate(173, 72)">
            <circle cx="0" cy="0" r="6.8" fill={bwMode ? '#FFFFFF' : '#DBEAFE'} stroke={blueCol} strokeWidth="1.5" />
            <text x="0" y="3.2" textAnchor="middle" className="font-mono-num font-bold" fontSize="11" fill={blueCol}>
              -
            </text>
          </g>

          {/* Result '7' Beside Blue Arrow (Red) */}
          <text x="150" y="100" textAnchor="middle" className="font-mono-num font-bold" fontSize="15.5" fill={redCol} stroke="#FFFFFF" strokeWidth="3" paintOrder="stroke">
            7
          </text>

          {/* Red Upward Parabolic Arrow (7 -> 0) with '+' */}
          <path d="M 149 85 Q 145 66 128 73" fill="none" stroke={redCol} strokeWidth="2" strokeLinecap="round" />
          <polygon points="124,74 129,69 131,76" fill={redCol} />
          <g transform="translate(142, 67)">
            <circle cx="0" cy="0" r="6.5" fill={bwMode ? '#FFFFFF' : '#FEE2E2'} stroke={redCol} strokeWidth="1.5" />
            <text x="0" y="3.1" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.2" fill={redCol}>
              +
            </text>
          </g>

          {/* Horizontal Bar */}
          <line x1="44" y1="123" x2="142" y2="123" stroke="#FFFFFF" strokeWidth="5.4" strokeLinecap="round" />
          <line x1="44" y1="123" x2="142" y2="123" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />

          {/* Completed Answer: 7 */}
          <text x={railOnesX} y="159" textAnchor="middle" className="font-mono-num font-bold" fontSize="29" fill={ansFill} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">
            7
          </text>

          {/* Sunglasses J-man */}
          <g transform="translate(211, 140) rotate(-4) scale(0.66)">
            <Stickman x={0} y={0} scale={1} pose="sunglasses" armL={[-15, 16]} armR={[15, -4]} />
          </g>

          {/* Bottom Summary Bar */}
          <g transform="translate(10, 198)">
            <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="220" height="23" rx="4" fill="#FFFFFF" stroke={barStroke} strokeWidth="2" />
            <text x="110" y="15.5" textAnchor="middle" className="font-game" fontSize="9.3" fill={barText}>
              {isTrap ? '거꾸로 3-0=3 (13 ❌) 금지! 빌려와 7!' : '10 - 3 = (10 - 3) + 0 = 7'}
            </text>
          </g>
        </svg>
      );
    }

    /* 10. 세 수의 덧셈 (2 + 3 + 4 = 9) */
    case 'addsub2_three_add':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#EFF6FF')} />
          <rect x="14" y="10" width="212" height="26" rx="6" fill="#DBEAFE" stroke={INK} strokeWidth="2" />
          <text x="120" y="27" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#1E40AF">
            세 수의 덧셈! 앞에서부터 두 개씩!
          </text>

          <g transform="translate(18, 46)">
            <rect x="0" y="0" width="204" height="84" rx="9" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.2" />
            <text x="102" y="34" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill={INK}>
              <tspan fill="#2563EB">2 + 3</tspan> + 4 = <tspan fill="#059669">9</tspan>
            </text>
            <path d="M 48 40 L 66 56 L 84 40" fill="none" stroke="#2563EB" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="66" cy="66" r="11" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
            <text x="66" y="70" textAnchor="middle" className="font-mono-num font-bold" fontSize="13" fill="#1D4ED8">
              5
            </text>
            <path d="M 80 68 Q 102 74 114 54" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" />
            <text x="150" y="69" textAnchor="middle" fontSize="11" fontWeight="900" fill="#059669">
              ② 5 + 4 = 9!
            </text>
          </g>

          <Stickman x={52} y={180} scale={0.74} pose="sunglasses" armR={[18, -4]} />
          <SpeechBubble x={86} y={146} w={138} h={44} tailX={68} tailY={166}>
            <text x="155" y="164" textAnchor="middle" fontSize="9.8" fontWeight="900" fill={INK}>
              ① 앞의 두 수 2+3=5 먼저!
            </text>
            <text x="155" y="180" textAnchor="middle" fontSize="9.8" fontWeight="900" fill="#2563EB">
              ② 거기에 4를 더해 9!
            </text>
          </SpeechBubble>

          <g transform="translate(10, 198)">
            <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="220" height="23" rx="4" fill="#FFFFFF" stroke={bwMode ? INK : '#2563EB'} strokeWidth="2" />
            <text x="110" y="15.5" textAnchor="middle" className="font-game" fontSize="9.8" fill={bwMode ? INK : '#1E40AF'}>
              2 + 3 + 4 = 5 + 4 = 9
            </text>
          </g>
        </svg>
      );

    /* 11. 세 수의 뺄셈 (9 - 3 - 2 = 4) */
    case 'addsub2_three_sub':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#EFF6FF')} />
          <rect x="14" y="10" width="212" height="26" rx="6" fill="#FEE2E2" stroke={INK} strokeWidth="2" />
          <text x="120" y="27" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#B91C1C">
            세 수의 뺄셈! 무조건 앞에서부터!
          </text>

          <g transform="translate(18, 46)">
            <rect x="0" y="0" width="204" height="84" rx="9" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.2" />
            <text x="102" y="34" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill={INK}>
              <tspan fill="#DC2626">9 - 3</tspan> - 2 = <tspan fill="#059669">4</tspan>
            </text>
            <path d="M 48 40 L 66 56 L 84 40" fill="none" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="66" cy="66" r="11" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
            <text x="66" y="70" textAnchor="middle" className="font-mono-num font-bold" fontSize="13" fill="#B91C1C">
              6
            </text>
            <text x="148" y="69" textAnchor="middle" fontSize="11" fontWeight="900" fill="#059669">
              ② 6 - 2 = 4!
            </text>
          </g>

          <Stickman x={52} y={180} scale={0.74} pose="headband" armR={[18, -4]} />
          <SpeechBubble x={86} y={146} w={138} h={44} tailX={68} tailY={166}>
            <text x="155" y="164" textAnchor="middle" fontSize="9.8" fontWeight="900" fill={INK}>
              뒤(3-2)부터 빼면 절대 땡!
            </text>
            <text x="155" y="180" textAnchor="middle" fontSize="9.8" fontWeight="900" fill="#DC2626">
              앞에서 9-3=6 → 6-2=4!
            </text>
          </SpeechBubble>

          <g transform="translate(10, 198)">
            <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="220" height="23" rx="4" fill="#FFFFFF" stroke={bwMode ? INK : '#DC2626'} strokeWidth="2" />
            <text x="110" y="15.5" textAnchor="middle" className="font-game" fontSize="9.8" fill={bwMode ? INK : '#991B1B'}>
              9 - 3 - 2 = 6 - 2 = 4
            </text>
          </g>
        </svg>
      );

    /* 12. 세 수의 혼합 & 10 먼저 만들기 (4 + 6 + 5) */
    case 'addsub2_three_mix_10':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#FFFBEB')} />
          <rect x="14" y="10" width="212" height="26" rx="6" fill="#FEF08A" stroke={INK} strokeWidth="2" />
          <text x="120" y="27" textAnchor="middle" fontSize="11.2" fontWeight="900" fill="#92400E">
            더하기는 10 짝꿍 먼저! 섞이면 앞에서!
          </text>

          <g transform="translate(14, 44)">
            <rect x="0" y="0" width="212" height="58" rx="8" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
            <text x="18" y="26" className="font-mono-num font-bold" fontSize="17" fill={INK}>
              <tspan fill="#D97706">4 + 6</tspan> + 5 = <tspan fill="#059669">15</tspan>
            </text>
            <rect x="14" y="10" width="46" height="22" rx="4" fill="#FEF08A" opacity="0.45" stroke="#D97706" strokeWidth="1.4" />
            <text x="18" y="47" fontSize="10" fontWeight="900" fill="#B45309">
              10 짝꿍수 먼저 묶어 10 + 5 = 15!
            </text>
          </g>

          <g transform="translate(14, 108)">
            <rect x="0" y="0" width="212" height="46" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
            <text x="18" y="21" className="font-mono-num font-bold" fontSize="15" fill={INK}>
              <tspan fill="#DC2626">8 - 5</tspan> + 3 = <tspan fill="#2563EB">6</tspan>
            </text>
            <text x="18" y="38" fontSize="9.8" fontWeight="900" fill="#1D4ED8">
              +와 - 섞이면 앞에서부터! 8-5=3 → 3+3=6
            </text>
          </g>

          <Stickman x={48} y={190} scale={0.7} pose="sunglasses" armR={[18, -4]} />
          <SpeechBubble x={82} y={164} w={144} h={46} tailX={64} tailY={180}>
            <text x="154" y="183" textAnchor="middle" fontSize="9.5" fontWeight="900" fill={INK}>
              더하기만 있을 땐 10 짝꿍 치트키!
            </text>
            <text x="154" y="199" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#D97706">
              섞여 있으면 꼭 앞에서부터!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 13. 최종 보스! 덧셈·뺄셈(2) 3관문 */
    case 'addsub2_boss': {
      const bossStroke = lightMode ? INK : '#FFFFFF';
      const bossTextColor = bwMode ? INK : lightMode ? '#B45309' : '#FDE047';
      const bossShadow = lightMode ? '#CBD5E1' : '#FACC15';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={lightMode ? '#FFFFFF' : '#0F172A'} />
          <polygon points="0,0 50,0 120,120 0,90" fill={lightMode ? '#F8FAFC' : '#1E293B'} opacity="0.65" />
          <polygon points="240,0 190,0 120,120 240,90" fill={lightMode ? '#F8FAFC' : '#1E293B'} opacity="0.65" />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="12.2" fill={bwMode ? INK : lightMode ? '#B45309' : '#FACC15'}>
            최종 보스! 덧셈·뺄셈(2) 3관문
          </text>

          {[
            { x: 46, tag: '1관문', eq: '7+□=10', sub: '10 짝꿍!' },
            { x: 120, tag: '2관문', eq: '10 − 4', sub: '10 빌림!' },
            { x: 194, tag: '3관문', eq: '3+7+5', sub: '10 먼저!' },
          ].map((g) => (
            <g key={g.tag} transform={`translate(${g.x}, 66)`}>
              <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
              <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
              <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
                {g.tag}
              </text>
              <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="9.6" fill={INK}>
                {g.eq}
              </text>
              <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
                {g.sub}
              </text>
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

          <text x="144" y="120" textAnchor="middle" className="font-game" fontSize="10.2" fill={bossTextColor}>
            “10 짝꿍수만 기억하면 1초 컷!”
          </text>

          <rect x="64" y="132" width="164" height="60" rx="2" fill={bossShadow} />
          <rect x="61" y="129" width="164" height="60" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {[91, 143, 195].map((bx) => (
            <g key={bx} transform={`translate(${bx}, 159)`}>
              <rect x="-18" y="-14" width="36" height="28" rx="2" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
              <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">
                ?
              </text>
            </g>
          ))}

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="12" fill={bossTextColor}>
            빈칸 3개 정답을 머릿속으로 외쳐 보자!
          </text>
        </svg>
      );
    }

    /* 14. 완주 축하 포카 */
    case 'addsub2_praise':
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
            1학년 2학기 4단원 완주!!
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
            <text x="0" y="-2" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
              SSR!
            </text>
            <rect x="-4" y="13" width="8" height="10" fill={goldAccent} stroke={INK} strokeWidth="1.6" />
            <rect x="-14" y="23" width="28" height="8" rx="1.5" fill={goldAccent} stroke={INK} strokeWidth="1.8" />
          </g>

          <rect x="23" y="121" width="198" height="68" rx="4" fill={lightMode ? '#CBD5E1' : '#000000'} />
          <rect x="20" y="118" width="198" height="68" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="119" y="138" textAnchor="middle" className="font-game" fontSize="12.2" fill="#1D4ED8">
            멋진 도전자, 덧셈·뺄셈(2) 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            1-2 10 짝꿍수와 세 수 계산 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 10 마법 계산 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
