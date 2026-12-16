import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan } from './HeroJManVariants';
import {
  INK,
  LoopHair,
  Stickman,
  SkeletonJMan,
  PuppyNelleum,
  PlushiePile,
  SpeechBubble,
  PadlockBadge,
  SirenBadge,
  ImpactStar,
} from './AddSubSlapstickCast';

interface AddSub1_1ComicSceneProps {
  sceneType: EpisodeSceneType;
  inkMode?: PrintInkMode;
}

export const AddSub1_1ComicScene: React.FC<AddSub1_1ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const lightMode = inkMode !== 'full';
  const bwMode = inkMode === 'bw_worksheet';
  const softBg = (fullColor: string) => (lightMode ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00. 포카 도감 설명서 (3-2-4-00 바이블) */
    case 'addsub1_1_guide': {
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        { color: '#2563EB', tag: '기본', rank: '★ N', desc: '모으기·덧셈·뺄셈·0 (4장)' },
        { color: '#059669', tag: '필살', rank: '★★ R', desc: '가로·세로셈 (4장)' },
        { color: '#D97706', tag: '핵심', rank: '★★★ SR', desc: '한 가족 짝꿍식 (1장)' },
        { color: '#EA580C', tag: '함정', rank: '★★★ SR', desc: '거꾸로 빼기 금지 (1장)' },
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
            순서: 모으기·가르기 → 덧셈·뺄셈 → 완주
          </text>

          <rect x="12" y="94" width="220" height="128" rx="2" fill={guideShadow} />
          <rect x="10" y="92" width="220" height="128" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="20" y="109" className="font-game" fontSize="10.5" fill={INK}>
            역할 &amp; 희귀도 피라미드 (표지 1 + 12장)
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

    /* 01. 수 모으기와 가르기 (도복 J-man 발차기로 5를 2·3으로 쩍!) */
    case 'addsub1_1_split_join':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="25" textAnchor="middle" className="font-game" fontSize="13.5" fill="#1E40AF">
            모으면 5! 가르면 2와 3!
          </text>

          <g transform="translate(22, 34)">
            <circle cx="98" cy="22" r="20" fill="#FEF08A" stroke={INK} strokeWidth="2.4" />
            <text x="98" y="30" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK}>5</text>

            <line x1="85" y1="39" x2="54" y2="68" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
            <line x1="111" y1="39" x2="142" y2="68" stroke="#059669" strokeWidth="3" strokeLinecap="round" />

            <circle cx="46" cy="86" r="18" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.4" />
            <text x="46" y="93" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill="#1D4ED8">2</text>

            <circle cx="150" cy="86" r="18" fill="#D1FAE5" stroke="#059669" strokeWidth="2.4" />
            <text x="150" y="93" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill="#047857">3</text>
          </g>

          <ImpactStar x={122} y={84} bwMode={bwMode} scale={0.78} />
          <HeroJMan variant="karate_kick" x={118} y={114} scale={0.72} bwMode={bwMode} />

          <SpeechBubble x={24} y={172} w={192} h={42} tailX={120} tailY={154}>
            <text x="120" y="197" textAnchor="middle" className="font-game" fontSize="11.2" fill={INK}>
              이야압! 2와 3으로 쩍, 모으면 5!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 02. 덧셈식 읽기 (초록 스카프 짝꿍과 공 모으기 하이파이브!) */
    case 'addsub1_1_add_story':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="27" textAnchor="middle" className="font-game" fontSize="13.5" fill="#1E40AF">
            + 는 더하기! 모두 몇 개?
          </text>

          <g transform="translate(26, 44)">
            {[0, 1, 2].map((i) => (
              <circle key={`a-${i}`} cx={18 + i * 24} cy={18} r="10" fill="#60A5FA" stroke={INK} strokeWidth="2" />
            ))}
            <text x="98" y="26" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill="#DC2626">+</text>
            {[0, 1].map((i) => (
              <circle key={`b-${i}`} cx={128 + i * 24} cy={18} r="10" fill="#34D399" stroke={INK} strokeWidth="2" />
            ))}
          </g>

          <text x="120" y="122" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill={INK}>
            3 <tspan fill="#DC2626">+</tspan> <tspan fill="#059669">2</tspan> = <tspan fill="#2563EB">5</tspan>
          </text>

          {/* 초록 스카프 친구 + 해피 볼빨간 J-man */}
          <Stickman
            x={30}
            y={174}
            scale={0.64}
            pose="blush_happy"
            scarfColor="#059669"
            armL={[-13, 18]}
            armR={[18, 2]}
            bwMode={bwMode}
          />
          <Stickman
            x={72}
            y={174}
            scale={0.64}
            pose="happy"
            armL={[-17, 2]}
            armR={[14, 16]}
            bwMode={bwMode}
          />
          <ImpactStar x={51} y={176} bwMode={bwMode} scale={0.48} />

          <SpeechBubble x={100} y={162} w={126} h={42} tailX={86} tailY={176}>
            <text x="163" y="187" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
              짝짝! 3 + 2는 5!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 03. 더하기 가로셈 (슈퍼 J-man 가로 비행으로 4→7 점프!) */
    case 'addsub1_1_add_horiz': {
      const hillTop = 178;
      const skyBg = lightMode ? '#FFFFFF' : '#ECFDF5';
      const rayFill = lightMode ? '#F8FAFC' : '#D1FAE5';
      const hillBack = lightMode ? '#F1F5F9' : '#A7F3D0';
      const hillFront = lightMode ? '#E2E8F0' : '#6EE7B7';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={skyBg} />
          <g opacity={lightMode ? '0.45' : '0.75'}>
            <polygon points="120,104 0,0 44,0" fill={rayFill} />
            <polygon points="120,104 88,0 144,0" fill={rayFill} />
            <polygon points="120,104 190,0 240,0 240,34" fill={rayFill} />
          </g>
          <path d={`M 0 ${hillTop} Q 72 ${hillTop - 7} 145 ${hillTop - 1} T 240 ${hillTop - 4} L 240 230 L 0 230 Z`} fill={hillBack} />
          <path d={`M 0 ${hillTop + 10} Q 110 ${hillTop + 5} 240 ${hillTop + 9} L 240 230 L 0 230 Z`} fill={hillFront} />

          <text x="58" y="66" textAnchor="middle" className="font-mono-num font-bold" fontSize="30" fill={INK} stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">4</text>
          <PadlockBadge x={41} y={44} bwMode={bwMode} />
          <text x="92" y="64" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK}>+</text>
          <text x="126" y="66" textAnchor="middle" className="font-mono-num font-bold" fontSize="30" fill={bwMode ? INK : '#2563EB'} stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">3</text>
          <text x="160" y="64" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK}>=</text>
          <text x="194" y="66" textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={bwMode ? INK : '#047857'} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">7</text>

          {[0, 1, 2].map((i) => (
            <rect key={i} x={108 + i * 13} y="79" width="10" height="10" rx="2" fill={bwMode ? '#FFFFFF' : '#DBEAFE'} stroke={bwMode ? INK : '#2563EB'} strokeWidth="1.6" />
          ))}
          <path d="M 60 86 Q 100 108 184 80" fill="none" stroke={bwMode ? INK : '#059669'} strokeWidth="2.4" strokeDasharray="4 2" />

          <HeroJMan variant="super_fly" x={126} y={132} scale={0.86} flip bwMode={bwMode} />

          <g transform="translate(10, 198)">
            <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="220" height="23" rx="4" fill="#FFFFFF" stroke={bwMode ? INK : '#059669'} strokeWidth="2" />
            <text x="110" y="15.5" textAnchor="middle" className="font-game" fontSize="10" fill={bwMode ? INK : '#065F46'}>
              큰 수 4 고정! 5 → 6 → 7 비행 완성!
            </text>
          </g>
        </svg>
      );
    }

    /* 04. 더하기 세로셈 (아이언 J-man 제트 분사!) */
    case 'addsub1_1_add_vert': {
      const hillTop = 178;
      const skyBg = lightMode ? '#FFFFFF' : '#ECFDF5';
      const rayFill = lightMode ? '#F8FAFC' : '#D1FAE5';
      const hillBack = lightMode ? '#F1F5F9' : '#A7F3D0';
      const hillFront = lightMode ? '#E2E8F0' : '#6EE7B7';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={skyBg} />
          <g opacity={lightMode ? '0.45' : '0.75'}>
            <polygon points="120,104 0,0 44,0" fill={rayFill} />
            <polygon points="120,104 88,0 144,0" fill={rayFill} />
            <polygon points="120,104 190,0 240,0 240,34" fill={rayFill} />
          </g>
          <path d={`M 0 ${hillTop} Q 72 ${hillTop - 7} 145 ${hillTop - 1} T 240 ${hillTop - 4} L 240 230 L 0 230 Z`} fill={hillBack} />
          <path d={`M 0 ${hillTop + 10} Q 110 ${hillTop + 5} 240 ${hillTop + 9} L 240 230 L 0 230 Z`} fill={hillFront} />

          <text x="122" y="30" textAnchor="middle" className="font-game" fontSize="10" fill={bwMode ? INK : '#2563EB'}>일</text>
          <line x1="122" y1="36" x2="122" y2="176" stroke={bwMode ? '#CBD5E1' : '#93C5FD'} strokeWidth="1.5" strokeDasharray="3 3" />

          <text x="122" y="76" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill={INK} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">5</text>
          <PadlockBadge x={144} y={56} bwMode={bwMode} />
          <text x="80" y="114" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK}>+</text>
          <text x="122" y="116" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill={bwMode ? INK : '#2563EB'} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">3</text>
          <line x1="70" y1="128" x2="152" y2="128" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <text x="122" y="168" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={bwMode ? INK : '#047857'} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">8</text>

          <HeroJMan variant="iron_fly" x={194} y={132} scale={0.74} bwMode={bwMode} />

          <g transform="translate(10, 198)">
            <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="220" height="23" rx="4" fill="#FFFFFF" stroke={bwMode ? INK : '#059669'} strokeWidth="2" />
            <text x="110" y="15.5" textAnchor="middle" className="font-game" fontSize="10" fill={bwMode ? INK : '#065F46'}>
              일의 자리 줄 맞춰 5 + 3 = 8 완성!
            </text>
          </g>
        </svg>
      );
    }

    /* 05. 뺄셈식 읽기 (졸라한글맨 강아지 "낼름!" 사탕 2개 뺏기 개그) */
    case 'addsub1_1_sub_story':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="27" textAnchor="middle" className="font-game" fontSize="13.5" fill="#1E40AF">
            - 는 빼기! 몇 개 남았을까?
          </text>

          <g transform="translate(30, 44)">
            {[0, 1, 2, 3, 4].map((i) => {
              const gone = i >= 3;
              const cx = 18 + i * 36;
              return (
                <g key={i}>
                  <circle cx={cx} cy={22} r="12" fill={gone ? '#F1F5F9' : '#60A5FA'} stroke={gone ? '#94A3B8' : INK} strokeWidth="2" />
                  {gone && (
                    <g>
                      <line x1={cx - 8} y1="14" x2={cx + 8} y2="30" stroke="#EF4444" strokeWidth="2.8" strokeLinecap="round" />
                      <line x1={cx + 8} y1="14" x2={cx - 8} y2="30" stroke="#EF4444" strokeWidth="2.8" strokeLinecap="round" />
                    </g>
                  )}
                </g>
              );
            })}
          </g>

          <text x="120" y="122" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill={INK}>
            5 <tspan fill="#DC2626">-</tspan> <tspan fill="#DC2626">2</tspan> = <tspan fill="#2563EB">3</tspan>
          </text>

          {/* 강아지가 2개 사탕 낼름 핥아먹는 개그! */}
          <text x="148" y="160" textAnchor="middle" className="font-game" fontSize="10.5" fill="#EA580C">
            낼름!
          </text>
          <circle cx="122" cy="193" r="8" fill="#BAE6FD" stroke="#EF4444" strokeWidth="1.6" />
          <PuppyNelleum x={156} y={185} scale={0.58} bwMode={bwMode} />
          <Stickman
            x={204}
            y={174}
            scale={0.64}
            pose="panic"
            sweat
            armL={[-17, 2]}
            armR={[14, -4]}
            bwMode={bwMode}
          />

          <SpeechBubble x={12} y={162} w={98} h={42} tailX={116} tailY={178}>
            <text x="61" y="187" textAnchor="middle" className="font-game" fontSize="10.8" fill={INK}>
              2개 뺏겨서 3!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 06. 빼기 가로셈 (스파이더 J-man 거미줄로 3개 블록 끌어내기!) */
    case 'addsub1_1_sub_horiz': {
      const hillTop = 178;
      const skyBg = lightMode ? '#FFFFFF' : '#ECFDF5';
      const rayFill = lightMode ? '#F8FAFC' : '#D1FAE5';
      const hillBack = lightMode ? '#F1F5F9' : '#A7F3D0';
      const hillFront = lightMode ? '#E2E8F0' : '#6EE7B7';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={skyBg} />
          <g opacity={lightMode ? '0.45' : '0.75'}>
            <polygon points="120,104 0,0 44,0" fill={rayFill} />
            <polygon points="120,104 88,0 144,0" fill={rayFill} />
            <polygon points="120,104 190,0 240,0 240,34" fill={rayFill} />
          </g>
          <path d={`M 0 ${hillTop} Q 72 ${hillTop - 7} 145 ${hillTop - 1} T 240 ${hillTop - 4} L 240 230 L 0 230 Z`} fill={hillBack} />
          <path d={`M 0 ${hillTop + 10} Q 110 ${hillTop + 5} 240 ${hillTop + 9} L 240 230 L 0 230 Z`} fill={hillFront} />

          <text x="58" y="66" textAnchor="middle" className="font-mono-num font-bold" fontSize="30" fill={INK} stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">7</text>
          <text x="92" y="64" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill="#DC2626">-</text>
          <text x="126" y="66" textAnchor="middle" className="font-mono-num font-bold" fontSize="30" fill={bwMode ? INK : '#2563EB'} stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">3</text>
          <text x="160" y="64" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK}>=</text>
          <text x="194" y="66" textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={bwMode ? INK : '#047857'} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">4</text>

          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const cut = i >= 4;
            const bx = 22 + i * 20;
            return (
              <g key={i}>
                <rect x={bx} y="90" width="14" height="14" rx="3" fill={cut ? '#FEE2E2' : '#D1FAE5'} stroke={cut ? '#EF4444' : '#059669'} strokeWidth="1.6" />
                {cut && <line x1={bx + 2} y1="102" x2={bx + 12} y2="92" stroke="#DC2626" strokeWidth="2.4" strokeLinecap="round" />}
              </g>
            );
          })}

          {/* 스파이더 J-man 거미줄로 빨간 블록 3개 회수! */}
          <path d="M 156 102 Q 170 124 184 150" fill="none" stroke={bwMode ? INK : '#334155'} strokeWidth="2.4" strokeDasharray="3 2" />
          <HeroJMan variant="spider_hang" x={198} y={136} scale={0.74} bwMode={bwMode} />

          <g transform="translate(10, 198)">
            <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="220" height="23" rx="4" fill="#FFFFFF" stroke={bwMode ? INK : '#059669'} strokeWidth="2" />
            <text x="110" y="15.5" textAnchor="middle" className="font-game" fontSize="10" fill={bwMode ? INK : '#065F46'}>
              7에서 3 거꾸로 세기! 6 → 5 → 4!
            </text>
          </g>
        </svg>
      );
    }

    /* 07. 빼기 세로셈 (닥터 J-man 마법진 실드로 8 - 3 = 5 분리!) */
    case 'addsub1_1_sub_vert': {
      const hillTop = 178;
      const skyBg = lightMode ? '#FFFFFF' : '#E0F2FE';
      const rayFill = lightMode ? '#F8FAFC' : '#BAE6FD';
      const hillBack = lightMode ? '#F1F5F9' : '#A7F3D0';
      const hillFront = lightMode ? '#E2E8F0' : '#6EE7B7';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={skyBg} />
          <g opacity={lightMode ? '0.45' : '0.75'}>
            <polygon points="120,104 0,0 44,0" fill={rayFill} />
            <polygon points="120,104 88,0 144,0" fill={rayFill} />
            <polygon points="120,104 190,0 240,0 240,34" fill={rayFill} />
          </g>
          <path d={`M 0 ${hillTop} Q 72 ${hillTop - 7} 145 ${hillTop - 1} T 240 ${hillTop - 4} L 240 230 L 0 230 Z`} fill={hillBack} />
          <path d={`M 0 ${hillTop + 10} Q 110 ${hillTop + 5} 240 ${hillTop + 9} L 240 230 L 0 230 Z`} fill={hillFront} />

          <text x="122" y="30" textAnchor="middle" className="font-game" fontSize="10" fill={bwMode ? INK : '#2563EB'}>일</text>
          <line x1="122" y1="36" x2="122" y2="176" stroke={bwMode ? '#CBD5E1' : '#93C5FD'} strokeWidth="1.5" strokeDasharray="3 3" />

          <text x="122" y="76" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill={INK} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">8</text>
          <text x="80" y="114" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill="#DC2626">-</text>
          <text x="122" y="116" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill={bwMode ? INK : '#2563EB'} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">3</text>
          <line x1="70" y1="128" x2="152" y2="128" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <text x="122" y="168" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={bwMode ? INK : '#047857'} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">5</text>

          <HeroJMan variant="strange_shield" x={196} y={136} scale={0.74} flip bwMode={bwMode} />

          <g transform="translate(10, 198)">
            <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="220" height="23" rx="4" fill="#FFFFFF" stroke={bwMode ? INK : '#059669'} strokeWidth="2" />
            <text x="110" y="15.5" textAnchor="middle" className="font-game" fontSize="10" fill={bwMode ? INK : '#065F46'}>
              위 8에서 아래 3을 빼서 5 완성!
            </text>
          </g>
        </svg>
      );
    }

    /* 08. 0 더하기와 0 빼기 (졸라한글맨 뽑기 명암 개그: 인형 잔뜩 vs 빈손 점선 0!) */
    case 'addsub1_1_zero_calc':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="27" textAnchor="middle" className="font-game" fontSize="13.5" fill="#1E40AF">
            0 은 아무것도 없어!
          </text>

          <g transform="translate(22, 42)">
            <rect x="0" y="0" width="196" height="44" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
            <text x="98" y="29" textAnchor="middle" className="font-mono-num font-bold" fontSize="20" fill={INK}>
              4 + <tspan fill="#64748B">0</tspan> = <tspan fill="#2563EB">4</tspan>   ·   4 - <tspan fill="#64748B">0</tspan> = <tspan fill="#2563EB">4</tspan>
            </text>
          </g>

          <g transform="translate(22, 95)">
            <rect x="0" y="0" width="196" height="44" rx="8" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2" />
            <text x="98" y="29" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill={INK}>
              4 - 4 = <tspan fill="#DC2626">0</tspan> (다 없어짐!)
            </text>
          </g>

          {/* 왼쪽: 인형 다 챙겨 볼빨간 초록스카프 친구 / 오른쪽: 다 뺏겨 빈손 점선원 보며 우는 J-man */}
          <PlushiePile x={20} y={182} bwMode={bwMode} />
          <Stickman
            x={36}
            y={178}
            scale={0.6}
            pose="blush_happy"
            scarfColor="#059669"
            armL={[-13, 14]}
            armR={[-4, 24]}
            bwMode={bwMode}
          />
          <ellipse cx="70" cy="180" rx="5.5" ry="3" fill="none" stroke="#818CF8" strokeWidth="1.8" strokeDasharray="2.5 2" />
          <Stickman
            x={88}
            y={178}
            scale={0.62}
            pose="crying"
            shoeColor={bwMode ? '#CBD5E1' : '#EF4444'}
            armL={[-22, 11]}
            armR={[13, 24]}
            bwMode={bwMode}
          />
          <SpeechBubble x={112} y={160} w={116} h={42} tailX={100} tailY={176}>
            <text x="169" y="185" textAnchor="middle" className="font-game" fontSize="10.8" fill={INK}>
              4 - 4 = 0! 내 손 텅텅ㅠ
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 09. 덧셈·뺄셈 짝꿍 (천사 날개 + 헤일로 J-man!) */
    case 'addsub1_1_fact_family':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#FFFBEB')} />
          <text x="120" y="27" textAnchor="middle" className="font-game" fontSize="13.5" fill="#B45309">
            세 수 2 · 4 · 6 은 한 식구!
          </text>

          <g transform="translate(24, 40)">
            <rect x="0" y="0" width="192" height="96" rx="8" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.2" />
            <text x="96" y="28" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill="#059669">
              2 + 4 = 6
            </text>
            <line x1="20" y1="40" x2="172" y2="40" stroke="#FDE68A" strokeWidth="2" />
            <text x="96" y="64" textAnchor="middle" className="font-mono-num font-bold" fontSize="20" fill="#2563EB">
              6 - 2 = 4
            </text>
            <text x="96" y="88" textAnchor="middle" className="font-mono-num font-bold" fontSize="20" fill="#DC2626">
              6 - 4 = 2
            </text>
          </g>

          <Stickman
            x={46}
            y={174}
            scale={0.66}
            pose="angel"
            armL={[-16, 4]}
            armR={[17, -2]}
            bwMode={bwMode}
          />
          <SpeechBubble x={84} y={160} w={140} h={42} tailX={64} tailY={172}>
            <text x="154" y="185" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
              더하기 알면 빼기도 공짜!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 10. 거꾸로 빼기 금지! (3-5-4-03 스타일 감전 해골 J-man "찌릿!!") */
    case 'addsub1_1_reverse_trap':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#FEF2F2')} />
          <text x="120" y="25" textAnchor="middle" className="font-game" fontSize="13.5" fill="#DC2626">
            작은 수에서 큰 수 못 빼!
          </text>

          <g transform="translate(20, 38)">
            <rect x="0" y="0" width="94" height="82" rx="8" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
            <text x="47" y="21" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">거꾸로 땡!</text>
            <text x="47" y="48" textAnchor="middle" className="font-mono-num font-bold" fontSize="21" fill="#94A3B8">3 - 5</text>
            <text x="47" y="72" textAnchor="middle" className="font-mono-num font-bold" fontSize="19" fill="#DC2626">= 2 ❌</text>
          </g>

          <g transform="translate(126, 38)">
            <rect x="0" y="0" width="94" height="82" rx="8" fill="#FFFFFF" stroke="#059669" strokeWidth="2.4" />
            <text x="47" y="21" textAnchor="middle" className="font-game" fontSize="11" fill="#059669">큰 수 먼저!</text>
            <text x="47" y="48" textAnchor="middle" className="font-mono-num font-bold" fontSize="21" fill={INK}>5 - 3</text>
            <text x="47" y="72" textAnchor="middle" className="font-mono-num font-bold" fontSize="19" fill="#059669">= 2 ⭕</text>
          </g>

          <SirenBadge x={24} y={142} bwMode={bwMode} scale={0.76} />
          <text x="82" y="146" textAnchor="middle" className="font-game" fontSize="11" fill={bwMode ? INK : '#D97706'}>
            찌릿!!
          </text>
          <SkeletonJMan x={54} y={176} scale={0.68} bwMode={bwMode} />
          <SpeechBubble x={98} y={162} w={128} h={42} tailX={76} tailY={178}>
            <text x="162" y="187" textAnchor="middle" className="font-game" fontSize="10.8" fill="#DC2626">
              감전! 앞이 클 때만 빼자!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 11. 최종 보스! 1-1 덧셈·뺄셈 3관문 */
    case 'addsub1_1_boss': {
      const bossStroke = lightMode ? INK : '#FFFFFF';
      const bossTextColor = bwMode ? INK : lightMode ? '#B45309' : '#FDE047';
      const bossShadow = lightMode ? '#CBD5E1' : '#FACC15';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={lightMode ? '#FFFFFF' : '#0F172A'} />
          <polygon points="0,0 50,0 120,120 0,90" fill={lightMode ? '#F8FAFC' : '#1E293B'} opacity="0.65" />
          <polygon points="240,0 190,0 120,120 240,90" fill={lightMode ? '#F8FAFC' : '#1E293B'} opacity="0.65" />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="12.5" fill={bwMode ? INK : lightMode ? '#B45309' : '#FACC15'}>
            최종 보스! 1-1 계산 3관문
          </text>

          {[
            { x: 46, tag: '1관문', eq: '4 + 3', sub: '가로 덧셈' },
            { x: 120, tag: '2관문', eq: '8 - 3', sub: '세로 뺄셈' },
            { x: 194, tag: '3관문', eq: '5 - 5', sub: '0 만들기' },
          ].map((g) => (
            <g key={g.tag} transform={`translate(${g.x}, 66)`}>
              <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
              <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
              <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">{g.tag}</text>
              <text x="-1" y="7" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>{g.eq}</text>
              <text x="-1" y="20" textAnchor="middle" className="font-game" fontSize="8.6" fill="#2563EB">{g.sub}</text>
            </g>
          ))}

          <g transform="translate(36, 134) scale(0.76)">
            <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={lightMode ? INK : '#FACC15'} strokeWidth="3" />
            <LoopHair x={0} y={-14} color={lightMode ? INK : '#FACC15'} />
            <rect x="-13" y="-7" width="26" height="4" rx="1" fill="#7C3AED" />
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

          <text x="144" y="120" textAnchor="middle" className="font-game" fontSize="10.5" fill={bossTextColor}>
            “천천히 세어 보면 다 풀려!”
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
            빈칸 3개 정답을 외쳐 보자!
          </text>
        </svg>
      );
    }

    /* 12. 완주 축하 포카 */
    case 'addsub1_1_praise':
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

          <polygon points="103,28 106,14 114,22 120,12 126,22 134,14 137,28" fill={goldAccent} stroke={lightMode ? INK : '#FACC15'} strokeWidth="1.2" strokeLinejoin="round" />
          <text x="120" y="46" textAnchor="middle" className="font-game" fontSize="14.5" fill={goldText}>
            1학년 1학기 3단원 완주!!
          </text>

          <g transform="translate(64, 90)">
            <path d="M -16 24 Q 0 14 16 24 L 22 36 L -22 36 Z" fill="#EF4444" stroke={INK} strokeWidth="1.8" />
            <circle cx="0" cy="0" r="17" fill="#FFFFFF" stroke={goldAccent} strokeWidth="3.2" />
            <LoopHair x={0} y={-17} color={goldAccent} />
            <rect x="-11" y="-5" width="9.5" height="5.5" rx="1.5" fill={INK} />
            <rect x="1.5" y="-5" width="9.5" height="5.5" rx="1.5" fill={INK} />
            <line x1="-1.5" y1="-2.2" x2="1.5" y2="-2.2" stroke={INK} strokeWidth="1.6" />
            <path d="M -5 6 Q 0 11 5 6" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          </g>

          <g transform="translate(174, 88)">
            <path d="M -20 -18 L 20 -18 L 15 8 C 12 16, -12 16, -15 8 Z" fill={lightMode ? '#FEF08A' : '#FACC15'} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <text x="0" y="-2" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>SSR!</text>
            <rect x="-4" y="13" width="8" height="10" fill={goldAccent} stroke={INK} strokeWidth="1.6" />
            <rect x="-14" y="23" width="28" height="8" rx="1.5" fill={goldAccent} stroke={INK} strokeWidth="1.8" />
          </g>

          <rect x="23" y="121" width="198" height="68" rx="4" fill={lightMode ? '#CBD5E1' : '#000000'} />
          <rect x="20" y="118" width="198" height="68" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="119" y="140" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            1-1 덧셈과 뺄셈 13장 올 클리어!
          </text>
          <text x="119" y="160" textAnchor="middle" className="font-body font-bold" fontSize="10.5" fill="#334155">
            더하기(+)와 빼기(-) 기초 완벽 정복!
          </text>
          <text x="119" y="177" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 1학년 계산 왕 등극!!
          </text>
        </svg>
      );
    }
  }
};
