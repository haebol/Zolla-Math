import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan } from './HeroJManVariants';
import {
  INK,
  LoopHair,
  Stickman,
  SkeletonJMan,
  OrzJMan,
  SplitsJMan,
  SpeechBubble,
  PadlockBadge,
  SirenBadge,
  ImpactStar,
} from './AddSubSlapstickCast';

interface AddSub2_1ComicSceneProps {
  sceneType: EpisodeSceneType;
  inkMode?: PrintInkMode;
}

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

export const AddSub2_1ComicScene: React.FC<AddSub2_1ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const lightMode = inkMode !== 'full';
  const bwMode = inkMode === 'bw_worksheet';
  const softBg = (fullColor: string) => (lightMode ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00. 포카 도감 설명서 (3-2-4-00 바이블) */
    case 'addsub2_1_guide': {
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        { color: '#2563EB', tag: '기본', rank: '★ N', desc: '올림·빌림 없는 계산 (2장)' },
        { color: '#059669', tag: '필살', rank: '★★ R', desc: '가로·세로 받아올림·내림 (4장)' },
        { color: '#D97706', tag: '핵심', rank: '★★★ SR', desc: '□추리·세 수 계산 (2장)' },
        { color: '#EA580C', tag: '함정', rank: '★★★ SR', desc: '올림1·거꾸로·5→4 (3장)' },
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
            순서: 두 자리 덧셈 → 뺄셈 → 완주
          </text>

          <rect x="12" y="94" width="220" height="128" rx="2" fill={guideShadow} />
          <rect x="10" y="92" width="220" height="128" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="20" y="109" className="font-game" fontSize="10.5" fill={INK}>
            역할 &amp; 희귀도 피라미드 (표지 1 + 13장)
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

    /* 01. 올림 없는 두 자리 덧셈 (슈퍼 J-man 허리손 당당 포즈!) */
    case 'addsub2_1_add_no_carry':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="25" textAnchor="middle" className="font-game" fontSize="13.2" fill="#1E40AF">
            일 먼저! 십 나중에!
          </text>

          <g transform="translate(56, 38)">
            <rect x="0" y="0" width="136" height="106" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.2" />
            <text x="58" y="18" textAnchor="middle" className="font-game" fontSize="9.5" fill="#0F766E">십</text>
            <text x="94" y="18" textAnchor="middle" className="font-game" fontSize="9.5" fill="#2563EB">일</text>
            <text x="76" y="45" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={INK}>2  3</text>
            <text x="68" y="72" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill="#2563EB">+ 1  4</text>
            <line x1="18" y1="79" x2="118" y2="79" stroke={INK} strokeWidth="2.6" />
            <text x="76" y="100" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill="#047857">3  7</text>
          </g>

          <HeroJMan variant="super_stand" x={46} y={176} scale={0.68} bwMode={bwMode} />
          <SpeechBubble x={84} y={162} w={140} h={42} tailX={66} tailY={176}>
            <text x="154" y="187" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
              일 먼저! 3+4=7, 2+1=3!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 02. 가로셈! 몇십 만들어 더하기 (3-2-4-16 스타일 가랑이 찢김 "끄응!") */
    case 'addsub2_1_add_horiz_make10': {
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

          <text x="52" y="64" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={INK} stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">28</text>
          <PadlockBadge x={26} y={42} bwMode={bwMode} />
          <text x="88" y="62" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill={INK}>+</text>
          <text x="122" y="64" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={bwMode ? INK : '#2563EB'} stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">15</text>
          <text x="156" y="62" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill={INK}>=</text>
          <text x="192" y="64" textAnchor="middle" className="font-mono-num font-bold" fontSize="28" fill={bwMode ? INK : '#047857'} stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">43</text>

          <line x1="116" y1="74" x2="100" y2="96" stroke="#DC2626" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="128" y1="74" x2="144" y2="96" stroke="#DC2626" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="96" cy="108" r="11" fill="#FEF08A" stroke="#D97706" strokeWidth="1.8" />
          <text x="96" y="113" textAnchor="middle" className="font-mono-num font-bold" fontSize="13" fill="#B45309">2</text>
          <circle cx="148" cy="108" r="12" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
          <text x="148" y="113" textAnchor="middle" className="font-mono-num font-bold" fontSize="13" fill="#1D4ED8">13</text>

          <path d="M 85 106 Q 62 104 54 74" fill="none" stroke="#059669" strokeWidth="2" strokeDasharray="3 2" />
          <text x="160" y="152" textAnchor="middle" className="font-mono-num font-bold" fontSize="13.5" fill="#047857" stroke="#FFFFFF" strokeWidth="3.2" paintOrder="stroke">
            28 + 2 = 30!
          </text>

          <text x="24" y="146" textAnchor="middle" className="font-game" fontSize="9.5" fill={bwMode ? INK : '#059669'}>
            끄응!
          </text>
          <SplitsJMan x={54} y={162} scale={0.82} bwMode={bwMode} />

          <g transform="translate(10, 198)">
            <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="220" height="23" rx="4" fill="#FFFFFF" stroke={bwMode ? INK : '#059669'} strokeWidth="2" />
            <text x="110" y="15.5" textAnchor="middle" className="font-game" fontSize="10" fill={bwMode ? INK : '#065F46'}>
              28 + 2 = 30 만들고 + 13 = 43!
            </text>
          </g>
        </svg>
      );
    }

    /* 03 & 04. 세로셈 받아올림 (03: 스파이더 거미줄 발사 / 04: 감전 해골 J-man "찌릿!!") */
    case 'addsub2_1_add_vert_carry':
    case 'addsub2_1_carry_forget_trap': {
      const isTrap = sceneType === 'addsub2_1_carry_forget_trap';
      const hillTop = 178;
      const skyBg = lightMode ? '#FFFFFF' : isTrap ? '#FEF2F2' : '#ECFDF5';
      const rayFill = lightMode ? '#F8FAFC' : isTrap ? '#FEE2E2' : '#D1FAE5';
      const hillBack = lightMode ? '#F1F5F9' : '#A7F3D0';
      const hillFront = lightMode ? '#E2E8F0' : '#6EE7B7';
      const barStroke = bwMode ? INK : isTrap ? '#DC2626' : '#059669';
      const barText = bwMode ? INK : isTrap ? '#991B1B' : '#065F46';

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

          <PartnerMiniCard highlightA={2} lightMode={lightMode} bwMode={bwMode} borderColor={isTrap ? '#DC2626' : '#059669'} />

          <text x="114" y="24" textAnchor="middle" className="font-game" fontSize="9.5" fill={bwMode ? INK : '#0F766E'}>십</text>
          <text x="154" y="24" textAnchor="middle" className="font-game" fontSize="9.5" fill={bwMode ? INK : '#2563EB'}>일</text>
          <line x1="114" y1="29" x2="114" y2="176" stroke={bwMode ? '#CBD5E1' : '#99F6E4'} strokeWidth="1.4" strokeDasharray="3 3" />
          <line x1="154" y1="29" x2="154" y2="176" stroke={bwMode ? '#CBD5E1' : '#93C5FD'} strokeWidth="1.4" strokeDasharray="3 3" />

          <circle cx="114" cy="46" r="10.5" fill={bwMode ? '#FFFFFF' : '#FEF08A'} stroke={bwMode ? INK : '#EA580C'} strokeWidth="1.8" />
          <text x="114" y="50" textAnchor="middle" className="font-mono-num font-bold" fontSize="13.5" fill={bwMode ? INK : '#DC2626'}>1</text>

          <text x="114" y="84" textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={INK} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">2</text>
          <text x="154" y="84" textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={INK} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">8</text>
          <PadlockBadge x={174} y={64} bwMode={bwMode} />

          <text x="80" y="120" textAnchor="middle" className="font-mono-num font-bold" fontSize="23" fill={INK}>+</text>
          <text x="114" y="122" textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={bwMode ? INK : '#2563EB'} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">1</text>
          <text x="154" y="122" textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={bwMode ? INK : '#2563EB'} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">5</text>

          <line x1="70" y1="134" x2="174" y2="134" stroke={INK} strokeWidth="3" strokeLinecap="round" />

          <text x="114" y="170" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill={bwMode ? INK : '#047857'} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">4</text>
          <text x="154" y="170" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill={bwMode ? INK : '#047857'} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">3</text>

          {isTrap ? (
            <>
              <g transform="translate(86, 152)">
                <rect x="-24" y="-12" width="48" height="22" rx="4" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="3 2" />
                <text x="0" y="4" textAnchor="middle" className="font-mono-num font-bold" fontSize="13" fill="#DC2626">33 ❌</text>
              </g>
              <SirenBadge x={208} y={40} bwMode={bwMode} scale={0.82} />
              <text x="206" y="100" textAnchor="middle" className="font-game" fontSize="10.5" fill={bwMode ? INK : '#D97706'}>
                찌릿!!
              </text>
              <SkeletonJMan x={204} y={136} scale={0.7} bwMode={bwMode} />
            </>
          ) : (
            <>
              <path d="M 126 48 Q 186 64 188 122" fill="none" stroke={bwMode ? INK : '#334155'} strokeWidth="2" strokeDasharray="3 2" />
              <HeroJMan variant="spider_web" x={200} y={136} scale={0.72} bwMode={bwMode} />
            </>
          )}

          <g transform="translate(10, 198)">
            <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="220" height="23" rx="4" fill="#FFFFFF" stroke={barStroke} strokeWidth="2" />
            <text x="110" y="15.5" textAnchor="middle" className="font-game" fontSize="9.8" fill={barText}>
              {isTrap ? '33 ❌ 감전! 올림 1 챙겨 1+2+1=4 → 43!' : '8+5=13 → 올림 1 거미줄 슝! 43!'}
            </text>
          </g>
        </svg>
      );
    }

    /* 05. 빌림 없는 두 자리 뺄셈 (졸라한글맨 나무 뒤 쏙쏙 숨은 능글 J-man!) */
    case 'addsub2_1_sub_no_borrow':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="25" textAnchor="middle" className="font-game" fontSize="13.2" fill="#1E40AF">
            빌릴 필요 없이 일 → 십 쏙쏙 빼기!
          </text>

          <g transform="translate(56, 38)">
            <rect x="0" y="0" width="136" height="106" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.2" />
            <text x="58" y="18" textAnchor="middle" className="font-game" fontSize="9.5" fill="#0F766E">십</text>
            <text x="94" y="18" textAnchor="middle" className="font-game" fontSize="9.5" fill="#2563EB">일</text>
            <text x="76" y="45" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={INK}>4  8</text>
            <text x="68" y="72" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill="#DC2626">- 1  3</text>
            <line x1="18" y1="79" x2="118" y2="79" stroke={INK} strokeWidth="2.6" />
            <text x="76" y="100" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill="#047857">3  5</text>
          </g>

          {/* 졸라한글맨 스타일 나무 뒤에서 능글맞게 쏙 빼먹는 J-man */}
          <rect x="20" y="176" width="8" height="38" rx="2" fill={bwMode ? '#CBD5E1' : '#92400E'} stroke={INK} strokeWidth="1.6" />
          <circle cx="24" cy="164" r="14" fill={bwMode ? '#E2E8F0' : '#22C55E'} stroke={INK} strokeWidth="1.8" />
          <circle cx="32" cy="170" r="11" fill={bwMode ? '#E2E8F0' : '#4ADE80'} stroke={INK} strokeWidth="1.6" />
          <Stickman
            x={48}
            y={178}
            scale={0.64}
            pose="sly"
            shoeColor={bwMode ? '#CBD5E1' : '#EF4444'}
            armL={[-12, 16]}
            armR={[16, 4]}
            bwMode={bwMode}
          />
          <SpeechBubble x={88} y={162} w={136} h={42} tailX={68} tailY={176}>
            <text x="156" y="187" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
              안 빌려도 쏙! 35 완성!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 06. 가로셈! 나눠서 두 번 빼기 (도복 가라데 발차기 J-man!) */
    case 'addsub2_1_sub_horiz_split': {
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

          <text x="52" y="64" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={INK} stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">43</text>
          <text x="88" y="62" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill="#DC2626">-</text>
          <text x="122" y="64" textAnchor="middle" className="font-mono-num font-bold" fontSize="27" fill={bwMode ? INK : '#2563EB'} stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">15</text>
          <text x="156" y="62" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill={INK}>=</text>
          <text x="192" y="64" textAnchor="middle" className="font-mono-num font-bold" fontSize="28" fill={bwMode ? INK : '#047857'} stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">28</text>

          <line x1="116" y1="74" x2="94" y2="96" stroke="#2563EB" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="128" y1="74" x2="148" y2="96" stroke="#DC2626" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="92" cy="108" r="12" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
          <text x="92" y="113" textAnchor="middle" className="font-mono-num font-bold" fontSize="13" fill="#1D4ED8">10</text>
          <circle cx="150" cy="108" r="11" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
          <text x="150" y="113" textAnchor="middle" className="font-mono-num font-bold" fontSize="13" fill="#DC2626">5</text>

          <text x="82" y="146" textAnchor="middle" className="font-mono-num font-bold" fontSize="13" fill="#047857" stroke="#FFFFFF" strokeWidth="3" paintOrder="stroke">
            43-10=33 → 33-5=28
          </text>

          <ImpactStar x={168} y={142} bwMode={bwMode} scale={0.72} />
          <HeroJMan variant="karate_kick" x={198} y={136} scale={0.72} flip bwMode={bwMode} />

          <g transform="translate(10, 198)">
            <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="220" height="23" rx="4" fill="#FFFFFF" stroke={bwMode ? INK : '#059669'} strokeWidth="2" />
            <text x="110" y="15.5" textAnchor="middle" className="font-game" fontSize="10" fill={bwMode ? INK : '#065F46'}>
              10 먼저 빼서 33, 5 더 빼면 28!
            </text>
          </g>
        </svg>
      );
    }

    /* 07, 08, 09. 세로셈 받아내림 (07: 아이언 분사 / 08: 화남💢+좌절Orz / 09: 수영장 10튜브 구조!) */
    case 'addsub2_1_sub_vert_borrow':
    case 'addsub2_1_reverse_sub_trap':
    case 'addsub2_1_tens_zero_borrow': {
      const isTrap = sceneType === 'addsub2_1_reverse_sub_trap';
      const isZeroTrap = sceneType === 'addsub2_1_tens_zero_borrow';
      const hillTop = 178;
      const skyBg = lightMode ? '#FFFFFF' : isTrap || isZeroTrap ? '#FEF2F2' : '#E0F2FE';
      const rayFill = lightMode ? '#F8FAFC' : isTrap || isZeroTrap ? '#FEE2E2' : '#BAE6FD';
      const hillBack = lightMode ? '#F1F5F9' : '#A7F3D0';
      const hillFront = lightMode ? '#E2E8F0' : '#6EE7B7';
      const blueArrow = bwMode ? INK : '#2563EB';
      const redArrow = bwMode ? INK : '#DC2626';
      const barStroke = bwMode ? INK : isTrap || isZeroTrap ? '#DC2626' : '#059669';
      const barText = bwMode ? INK : isTrap || isZeroTrap ? '#991B1B' : '#065F46';

      const topT = isZeroTrap ? '5' : '4';
      const newT = isZeroTrap ? '4' : '3';
      const topO = isZeroTrap ? '0' : '3';
      const botT = isZeroTrap ? '2' : '1';
      const botO = isZeroTrap ? '4' : '5';
      const ansT = '2';
      const ansO = isZeroTrap ? '6' : '8';
      const midRed = isZeroTrap ? '6' : '5';
      const wrongTxt = isZeroTrap ? '36 ❌' : '32 ❌';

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

          <text x="86" y="24" textAnchor="middle" className="font-game" fontSize="9.5" fill={bwMode ? INK : '#0F766E'}>십</text>
          <text x="128" y="24" textAnchor="middle" className="font-game" fontSize="9.5" fill={bwMode ? INK : '#2563EB'}>일</text>
          <line x1="86" y1="29" x2="86" y2="176" stroke={bwMode ? '#CBD5E1' : '#99F6E4'} strokeWidth="1.4" strokeDasharray="3 3" />
          <line x1="128" y1="29" x2="128" y2="176" stroke={bwMode ? '#CBD5E1' : '#93C5FD'} strokeWidth="1.4" strokeDasharray="3 3" />

          {/* Borrowed yellow 10 above ones */}
          <rect x="111" y="34" width="34" height="19" rx="9" fill={bwMode ? '#FFFFFF' : '#FEF08A'} stroke={bwMode ? INK : '#D97706'} strokeWidth="1.8" />
          <text x="128" y="47.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="13" fill={bwMode ? INK : '#B45309'}>10</text>

          {/* Slashed tens digit & reduced digit */}
          <text x="86" y="50" textAnchor="middle" className="font-mono-num font-bold" fontSize="14" fill={redArrow}>{newT}</text>
          <text x="86" y="84" textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill="#94A3B8" stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">{topT}</text>
          <line x1="74" y1="81" x2="98" y2="61" stroke="#EF4444" strokeWidth="2.8" strokeLinecap="round" />

          <text x="128" y="84" textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={INK} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">{topO}</text>

          <text x="54" y="120" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK}>-</text>
          <text x="86" y="122" textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={INK} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">{botT}</text>
          <text x="128" y="122" textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={bwMode ? INK : '#2563EB'} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">{botO}</text>

          {/* Blue Downward Parabolic Arrow (-) & Red Upward Parabolic Arrow (+) */}
          <path d="M 148 44 C 210 50, 210 112, 148 115" fill="none" stroke={blueArrow} strokeWidth="2.6" strokeLinecap="round" />
          <polygon points="142,115 151,110 151,120" fill={blueArrow} />
          <circle cx="192" cy="78" r="8.5" fill={bwMode ? '#FFFFFF' : '#DBEAFE'} stroke={blueArrow} strokeWidth="1.8" />
          <text x="192" y="82.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="13.5" fill={blueArrow}>-</text>

          <text x="169" y="106" textAnchor="middle" className="font-mono-num font-bold" fontSize="18" fill={redArrow} stroke="#FFFFFF" strokeWidth="3.5" paintOrder="stroke">{midRed}</text>

          <path d="M 168 88 Q 163 65 147 74" fill="none" stroke={redArrow} strokeWidth="2.4" strokeLinecap="round" />
          <polygon points="141,76 148,68 151,78" fill={redArrow} />
          <circle cx="160" cy="64" r="7.5" fill={bwMode ? '#FFFFFF' : '#FEE2E2'} stroke={redArrow} strokeWidth="1.8" />
          <text x="160" y="68" textAnchor="middle" className="font-mono-num font-bold" fontSize="12" fill={redArrow}>+</text>

          <line x1="46" y1="134" x2="152" y2="134" stroke={INK} strokeWidth="3" strokeLinecap="round" />

          <text x="86" y="170" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill={bwMode ? INK : '#047857'} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">{ansT}</text>
          <text x="128" y="170" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill={bwMode ? INK : '#047857'} stroke="#FFFFFF" strokeWidth="4.2" paintOrder="stroke">{ansO}</text>

          {(isTrap || isZeroTrap) && (
            <g transform="translate(32, 152)">
              <rect x="-24" y="-12" width="48" height="22" rx="4" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="0" y="4" textAnchor="middle" className="font-mono-num font-bold" fontSize="13" fill="#DC2626">{wrongTxt}</text>
            </g>
          )}

          {isZeroTrap ? (
            <>
              {/* 09번: 졸라한글맨 수영장 구조 개그 ("어푸어푸!!" + 초록스카프 10 튜브 구조!) */}
              <SirenBadge x={28} y={36} bwMode={bwMode} scale={0.74} />
              <Stickman
                x={30}
                y={84}
                scale={0.58}
                pose="panic"
                scarfColor="#059669"
                armL={[-12, 14]}
                armR={[22, 6]}
                bwMode={bwMode}
              />
              {/* 10 Lifebuoy Ring */}
              <g transform="translate(50, 90)">
                <ellipse cx="0" cy="0" rx="9" ry="5.5" fill={bwMode ? '#FFFFFF' : '#EF4444'} stroke={INK} strokeWidth="1.6" />
                <ellipse cx="0" cy="0" rx="4" ry="2.2" fill={skyBg} stroke={INK} strokeWidth="1.3" />
              </g>
              {/* Water splash pool on bottom right */}
              <g transform="translate(198, 166)">
                <rect x="-34" y="-6" width="68" height="28" rx="8" fill={bwMode ? '#F1F5F9' : '#BAE6FD'} stroke={INK} strokeWidth="1.6" />
                <text x="0" y="-28" textAnchor="middle" className="font-game" fontSize="8.8" fill={bwMode ? INK : '#0284C7'}>
                  어푸어푸!!
                </text>
                <Stickman x={0} y={-10} scale={0.52} pose="panic" armL={[-18, -10]} armR={[18, -10]} bwMode={bwMode} />
                <rect x="-33" y="-2" width="66" height="23" rx="6" fill={bwMode ? '#E2E8F0' : '#38BDF8'} opacity="0.72" />
                <path d="M -26 -2 Q -12 -8 0 -2 Q 12 -8 26 -2" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
              </g>
            </>
          ) : isTrap ? (
            <>
              {/* 08번: 화남💢 스콜딩 친구 + 32❌에 좌절한 Orz J-man! */}
              <SirenBadge x={30} y={36} bwMode={bwMode} scale={0.76} />
              <Stickman
                x={34}
                y={84}
                scale={0.6}
                pose="angry"
                armL={[-12, 14]}
                armR={[24, -4]}
                bwMode={bwMode}
              />
              <OrzJMan x={202} y={162} scale={0.82} bwMode={bwMode} />
            </>
          ) : (
            <>
              {/* 07번: 아이언 J-man 제트 분사 받아내림! */}
              <ImpactStar x={68} y={74} bwMode={bwMode} scale={0.74} />
              <HeroJMan variant="iron_fly" x={36} y={84} scale={0.68} flip bwMode={bwMode} />
            </>
          )}

          <g transform="translate(10, 198)">
            <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="220" height="23" rx="4" fill="#FFFFFF" stroke={barStroke} strokeWidth="2" />
            <text x="110" y="15.5" textAnchor="middle" className="font-game" fontSize="9.6" fill={barText}>
              {isZeroTrap
                ? '5→4 줄이고 10-4=6! 36❌ 땡 → 26!'
                : isTrap
                ? '32❌ 땡! 4→3 빌려 10-5+3=8 → 28!'
                : '4→3 변신! 10-5=5(↓), +3=8(↑) → 28!'}
            </text>
          </g>
        </svg>
      );
    }

    /* 10. 덧셈·뺄셈 관계 & □ 구하기 (닥터 J-man 공중부양 쌍마법진 추리!) */
    case 'addsub2_1_fact_box':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#FFFBEB')} />
          <text x="120" y="25" textAnchor="middle" className="font-game" fontSize="13.2" fill="#B45309">
            빈칸 □ 는 거꾸로 식 세우기!
          </text>

          <g transform="translate(20, 38)">
            <rect x="0" y="0" width="200" height="102" rx="8" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.2" />
            <text x="100" y="32" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill={INK}>
              <tspan fill="#DC2626">□</tspan> + 15 = 43
            </text>
            <text x="100" y="58" textAnchor="middle" className="font-game" fontSize="13" fill="#059669">
              ▼ 거꾸로 빼기!
            </text>
            <text x="100" y="86" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill="#047857">
              □ = 43 - 15 = <tspan fill="#DC2626">28</tspan>
            </text>
          </g>

          <HeroJMan variant="strange_dual" x={48} y={176} scale={0.68} bwMode={bwMode} />
          <SpeechBubble x={86} y={160} w={138} h={42} tailX={68} tailY={174}>
            <text x="155" y="185" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
              더해서 43이면 43 - 15!
            </text>
          </SpeechBubble>
        </svg>
      );

    /* 11. 세 수의 덧셈·뺄셈 (3-2-4-14 명암 개그: 앞부터 푼 선글라스 반짝 vs 뒤부터 건드린 Orz!) */
    case 'addsub2_1_three_nums':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#FFFBEB')} />
          <text x="120" y="25" textAnchor="middle" className="font-game" fontSize="13.2" fill="#B45309">
            무조건 앞에서부터 두 개씩!
          </text>

          <g transform="translate(18, 38)">
            <rect x="0" y="0" width="204" height="102" rx="8" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.2" />
            <text x="102" y="30" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill={INK}>
              25 + 17 - 12
            </text>
            <path d="M 38 38 L 66 54 L 94 38" fill="none" stroke="#2563EB" strokeWidth="2.4" strokeLinecap="round" />
            <text x="66" y="72" textAnchor="middle" className="font-mono-num font-bold" fontSize="20" fill="#2563EB">42</text>
            <text x="128" y="72" textAnchor="middle" className="font-mono-num font-bold" fontSize="20" fill={INK}>- 12 = <tspan fill="#059669">30</tspan></text>
            <text x="102" y="94" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
              ① 25+17=42 먼저 → ② 42-12=30!
            </text>
          </g>

          <Stickman
            x={32}
            y={174}
            scale={0.62}
            pose="sparkle"
            armL={[-13, 18]}
            armR={[18, -2]}
            bwMode={bwMode}
          />
          <SpeechBubble x={64} y={160} w={112} h={42} tailX={48} tailY={174}>
            <text x="120" y="185" textAnchor="middle" className="font-game" fontSize="10.8" fill={INK}>
              앞부터 풀면 30 끝!
            </text>
          </SpeechBubble>
          <OrzJMan x={206} y={184} scale={0.72} bwMode={bwMode} />
        </svg>
      );

    /* 12. 최종 보스! 2-1 덧셈·뺄셈 3관문 */
    case 'addsub2_1_boss': {
      const bossStroke = lightMode ? INK : '#FFFFFF';
      const bossTextColor = bwMode ? INK : lightMode ? '#B45309' : '#FDE047';
      const bossShadow = lightMode ? '#CBD5E1' : '#FACC15';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={lightMode ? '#FFFFFF' : '#0F172A'} />
          <polygon points="0,0 50,0 120,120 0,90" fill={lightMode ? '#F8FAFC' : '#1E293B'} opacity="0.65" />
          <polygon points="240,0 190,0 120,120 240,90" fill={lightMode ? '#F8FAFC' : '#1E293B'} opacity="0.65" />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="12.5" fill={bwMode ? INK : lightMode ? '#B45309' : '#FACC15'}>
            최종 보스! 두 자리 계산 3관문
          </text>

          {[
            { x: 46, tag: '1관문', eq: '28+15', sub: '받아올림' },
            { x: 120, tag: '2관문', eq: '43-15', sub: '받아내림' },
            { x: 194, tag: '3관문', eq: '50-24', sub: '5→4 주의' },
          ].map((g) => (
            <g key={g.tag} transform={`translate(${g.x}, 66)`}>
              <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
              <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
              <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">{g.tag}</text>
              <text x="-1" y="7" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>{g.eq}</text>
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

          <text x="144" y="120" textAnchor="middle" className="font-game" fontSize="10.2" fill={bossTextColor}>
            “올림 1과 빌림 -1만 챙기자!”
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

    /* 13. 완주 축하 포카 */
    case 'addsub2_1_praise':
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
            2학년 1학기 3단원 완주!!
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
            2-1 덧셈과 뺄셈 14장 올 클리어!
          </text>
          <text x="119" y="160" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            두 자리 받아올림·받아내림 펀치 완벽 정복!
          </text>
          <text x="119" y="177" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 두 자리 계산 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
