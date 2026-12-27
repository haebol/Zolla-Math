import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan } from './HeroJManVariants';

interface Line4_2ComicSceneProps {
  sceneType: EpisodeSceneType;
  inkMode?: PrintInkMode;
}

const INK = '#141B29';

const LoopHair: React.FC<{ x?: number; y?: number; color?: string }> = ({ x = 0, y = -13, color = INK }) => (
  <path d={`M ${x} ${y} C ${x - 2} ${y - 8}, ${x + 7} ${y - 8}, ${x + 4.5} ${y}`} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
);

type StickPose = 'sunglasses' | 'happy' | 'headband' | 'panic' | 'crying';

const Stickman: React.FC<{
  x: number; y: number; scale?: number; rotate?: number; pose?: StickPose;
  armL?: [number, number]; armR?: [number, number]; legL?: [number, number]; legR?: [number, number]; sweat?: boolean;
}> = ({ x, y, scale = 1, rotate = 0, pose = 'sunglasses', armL = [-14, 24], armR = [14, 10], legL = [-8, 51], legR = [8, 51], sweat = false }) => {
  const headR = 13.5;
  const hasHeadband = pose === 'headband';
  const shoeColor = hasHeadband ? '#DC2626' : '#7C3AED';
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      {hasHeadband && <path d={`M ${-headR + 1} -6 L ${-headR - 8} -9 Q ${-headR - 11} -6 ${-headR - 9} -2`} fill="none" stroke="#EF4444" strokeWidth="2.8" strokeLinecap="round" />}
      <circle cx="0" cy="0" r={headR} fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
      <LoopHair x={0} y={-headR} />
      {sweat && <path d="M 14 -10 Q 17 -6 15 -2 Q 12 -3 14 -10 Z" fill="#38BDF8" stroke={INK} strokeWidth="1.2" />}
      {hasHeadband && <path d={`M ${-headR + 0.5} -5.5 Q 0 -3.5 ${headR - 0.5} -5.5`} fill="none" stroke="#EF4444" strokeWidth="3.6" strokeLinecap="round" />}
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
      {pose === 'headband' && (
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
      {pose === 'crying' && (
        <g>
          <path d="M -7 -2 L -3 0 L -7 2" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 7 -2 L 3 0 L 7 2" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M -5 7 Q 0 3 5 7" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M -7 2 L -8 10" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          <path d="M 7 2 L 8 10" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      <line x1="0" y1={headR} x2="0" y2="34" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <line x1="0" y1="19" x2={armL[0]} y2={armL[1]} stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <line x1="0" y1="19" x2={armR[0]} y2={armR[1]} stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx={armL[0]} cy={armL[1]} r="2.4" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <circle cx={armR[0]} cy={armR[1]} r="2.4" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <line x1="0" y1="34" x2={legL[0]} y2={legL[1]} stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <line x1="0" y1="34" x2={legR[0]} y2={legR[1]} stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <ellipse cx={legL[0] - 2} cy={legL[1] + 2} rx="5" ry="2.8" fill={shoeColor} stroke={INK} strokeWidth="1.6" />
      <ellipse cx={legR[0] + 2} cy={legR[1] + 2} rx="5" ry="2.8" fill={shoeColor} stroke={INK} strokeWidth="1.6" />
    </g>
  );
};

const OpenStage: React.FC<{
  skyTop?: string; skyBottom?: string; rayColor?: string; hillColor?: string;
  isBw: boolean; isInkSaver: boolean; tipBar?: string; tipAccent?: string; children: React.ReactNode;
}> = ({ skyTop = '#EEF2FF', skyBottom = '#FFFBEB', rayColor = '#E0E7FF', hillColor = '#DCFCE7', isBw, isInkSaver, tipBar, tipAccent = '#2563EB', children }) => {
  const showBg = !isBw && !isInkSaver;
  return (
    <svg viewBox="0 0 240 230" className="w-full h-full select-none">
      <defs>
        <linearGradient id="l42Bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={showBg ? skyTop : '#FFFFFF'} />
          <stop offset="100%" stopColor={showBg ? skyBottom : '#FFFFFF'} />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="240" height="230" rx="14" fill="url(#l42Bg)" />
      {showBg && (
        <g opacity="0.55">
          <polygon points="120,108 0,0 50,0" fill={rayColor} />
          <polygon points="120,108 98,0 142,0" fill={rayColor} />
          <polygon points="120,108 190,0 240,0" fill={rayColor} />
          <polygon points="120,108 0,100 0,165" fill={rayColor} />
          <polygon points="120,108 240,100 240,165" fill={rayColor} />
        </g>
      )}
      {showBg && <path d="M 0 184 Q 120 166 240 184 L 240 230 L 0 230 Z" fill={hillColor} />}
      {isBw && <rect x="2" y="2" width="236" height="226" rx="12" fill="none" stroke={INK} strokeWidth="2" />}
      {children}
      {tipBar && (
        <g transform="translate(10, 196)">
          <rect x="1.5" y="1.5" width="220" height="24" rx="4" fill={isInkSaver || isBw ? '#CBD5E1' : INK} />
          <rect x="0" y="0" width="220" height="24" rx="4" fill="#FFFFFF" stroke={isBw ? INK : tipAccent} strokeWidth="2" />
          <text x="110" y="16" textAnchor="middle" className="font-game" fontSize="10.2" fill={isBw ? INK : tipAccent}>{tipBar}</text>
        </g>
      )}
    </svg>
  );
};

export const Line4_2ComicScene: React.FC<Line4_2ComicSceneProps> = ({ sceneType, inkMode = 'full' }) => {
  const isBw = inkMode === 'bw_worksheet';
  const isInkSaver = inkMode === 'ink_saver';

  if (sceneType === 'line4_2_guide') {
    return (
      <OpenStage skyTop="#EFF6FF" skyBottom="#FEF3C7" rayColor="#DBEAFE" hillColor="#FEF08A" isBw={isBw} isInkSaver={isInkSaver} tipBar="기울기 · 물결선 · 예측 = 14장!" tipAccent="#2563EB">
        <text x="120" y="34" textAnchor="middle" fontSize="17" fontWeight="900" fill={INK}>4-2 꺾은선그래프 도감</text>
        <g transform="translate(26, 62)">
          <line x1="0" y1="88" x2="132" y2="88" stroke={INK} strokeWidth="2.6" />
          <line x1="0" y1="0" x2="0" y2="88" stroke={INK} strokeWidth="2.6" />
          <polyline points="12,72 44,32 76,50 118,12" fill="none" stroke={isBw ? INK : '#EF4444'} strokeWidth="3.6" />
          {[[12,72],[44,32],[76,50],[118,12]].map(([x,y]) => (
            <circle key={x} cx={x} cy={y} r="5" fill={isBw ? '#9CA3AF' : '#FACC15'} stroke={INK} strokeWidth="2" />
          ))}
        </g>
        {/* Stickman climbing up the trend line with pointer */}
        <Stickman x={182} y={96} scale={0.84} rotate={-8} pose="sunglasses" armL={[-24, -14]} armR={[18, 6]} legL={[-12, 46]} legR={[10, 52]} />
        <line x1="160" y1="86" x2="146" y2="74" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.8" strokeLinecap="round" />
        <polygon points="142,71 150,72 146,79" fill={isBw ? INK : '#DC2626'} />
      </OpenStage>
    );
  }

  if (sceneType === 'line4_2_birth') {
    return (
      <OpenStage skyTop="#EFF6FF" skyBottom="#ECFEFF" rayColor="#DBEAFE" hillColor="#CCFBF1" isBw={isBw} isInkSaver={isInkSaver} tipBar="시간별 점 찍고 선으로 연결!" tipAccent="#2563EB">
        <text x="120" y="26" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>하루 기온 변화 꺾은선!</text>
        <g transform="translate(36, 46)">
          <line x1="0" y1="112" x2="144" y2="112" stroke={INK} strokeWidth="2.4" />
          <line x1="0" y1="0" x2="0" y2="112" stroke={INK} strokeWidth="2.4" />
          <polyline points="16,84 52,46 88,18 124,60" fill="none" stroke={isBw ? INK : '#2563EB'} strokeWidth="3.6" />
          {[[16,84,'9시'],[52,46,'12시'],[88,18,'3시'],[124,60,'6시']].map(([x,y,lbl]) => (
            <g key={String(lbl)}>
              <circle cx={Number(x)} cy={Number(y)} r="5.5" fill={isBw ? '#9CA3AF' : '#EF4444'} stroke={INK} strokeWidth="2" />
              <text x={Number(x)} y="130" textAnchor="middle" fontSize="11" fontWeight="900" fill={INK}>{lbl}</text>
            </g>
          ))}
        </g>
        {/* Stickman holding red dot marker pencil plotting 6시 */}
        <Stickman x={198} y={116} scale={0.8} rotate={-10} pose="happy" armL={[-24, -8]} armR={[14, 22]} legL={[-10, 46]} legR={[8, 48]} />
        <line x1="178" y1="112" x2="164" y2="106" stroke={isBw ? INK : '#EF4444'} strokeWidth="4.2" strokeLinecap="round" />
        <polygon points="164,106 158,105 162,109" fill={INK} />
      </OpenStage>
    );
  }

  if (sceneType === 'line4_2_bar_vs_line') {
    return (
      <OpenStage skyTop="#FEF3C7" skyBottom="#EFF6FF" rayColor="#FDE68A" hillColor="#DBEAFE" isBw={isBw} isInkSaver={isInkSaver} tipBar="크기 비교=막대 · 변화=꺾은선!" tipAccent="#D97706">
        <line x1="120" y1="22" x2="120" y2="178" stroke={isBw ? INK : '#CBD5E1'} strokeWidth="2" strokeDasharray="5 4" />
        <text x="60" y="34" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#2563EB'}>막대</text>
        <g transform="translate(26, 52)">
          <rect x="6" y="36" width="16" height="44" fill={isBw ? '#D1D5DB' : '#60A5FA'} stroke={INK} strokeWidth="2" />
          <rect x="28" y="10" width="16" height="70" fill={isBw ? '#9CA3AF' : '#3B82F6'} stroke={INK} strokeWidth="2" />
          <rect x="50" y="28" width="16" height="52" fill={isBw ? '#E5E7EB' : '#93C5FD'} stroke={INK} strokeWidth="2" />
          <line x1="0" y1="80" x2="72" y2="80" stroke={INK} strokeWidth="2.4" />
        </g>
        <text x="60" y="156" textAnchor="middle" fontSize="12.5" fontWeight="900" fill={INK}>수량 비교!</text>
        <text x="180" y="34" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#DC2626'}>꺾은선</text>
        <g transform="translate(144, 52)">
          <line x1="0" y1="80" x2="72" y2="80" stroke={INK} strokeWidth="2.4" />
          <polyline points="8,62 32,20 58,42" fill="none" stroke={isBw ? INK : '#DC2626'} strokeWidth="3.4" />
          <circle cx="8" cy="62" r="4.5" fill={INK} />
          <circle cx="32" cy="20" r="4.5" fill={INK} />
          <circle cx="58" cy="42" r="4.5" fill={INK} />
        </g>
        <text x="180" y="156" textAnchor="middle" fontSize="12.5" fontWeight="900" fill={INK}>시간 변화·예측!</text>
      </OpenStage>
    );
  }

  if (sceneType === 'line4_2_slope_meaning') {
    return (
      <OpenStage skyTop="#ECFDF5" skyBottom="#FEF3C7" rayColor="#D1FAE5" hillColor="#DCFCE7" isBw={isBw} isInkSaver={isInkSaver} tipBar="가파름=급변 · 완만=조금 · 수평=0!" tipAccent="#059669">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>선 기울기 3단계 해독!</text>
        {/* Steep */}
        <line x1="26" y1="126" x2="64" y2="54" stroke={isBw ? INK : '#DC2626'} strokeWidth="5" strokeLinecap="round" />
        <text x="45" y="148" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#DC2626'}>가파름</text>
        <text x="45" y="165" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={INK}>큰 변화!</text>
        {/* Gentle */}
        <line x1="94" y1="112" x2="146" y2="86" stroke={isBw ? INK : '#2563EB'} strokeWidth="5" strokeLinecap="round" />
        <text x="120" y="148" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#2563EB'}>완만함</text>
        <text x="120" y="165" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={INK}>작은 변화</text>
        {/* Flat */}
        <line x1="168" y1="100" x2="218" y2="100" stroke={isBw ? INK : '#059669'} strokeWidth="5" strokeLinecap="round" />
        <text x="193" y="148" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#059669'}>수평</text>
        <text x="193" y="165" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={INK}>변화 없음</text>
      </OpenStage>
    );
  }

  if (sceneType === 'line4_2_zigzag_wave') {
    return (
      <OpenStage skyTop="#F5F3FF" skyBottom="#ECFEFF" rayColor="#DDD6FE" hillColor="#CCFBF1" isBw={isBw} isInkSaver={isInkSaver} tipBar="빈 구간(0~35)은 물결선(≈) 압축!" tipAccent="#7C3AED">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#7C3AED'}>물결선 아코디언 마법!</text>
        <g transform="translate(56, 44)">
          <line x1="0" y1="0" x2="0" y2="84" stroke={INK} strokeWidth="2.8" />
          {/* Zigzag wave */}
          <path d="M 0 84 Q -10 92 0 98 Q 10 104 0 112" fill="none" stroke={isBw ? INK : '#7C3AED'} strokeWidth="3.2" />
          <path d="M 6 92 Q 16 98 6 106" fill="none" stroke={isBw ? INK : '#7C3AED'} strokeWidth="2.2" />
          <line x1="0" y1="112" x2="128" y2="112" stroke={INK} strokeWidth="2.6" />
          <text x="-8" y="116" textAnchor="end" fontSize="12" fontWeight="900" fill={INK}>0</text>
          <text x="-8" y="80" textAnchor="end" fontSize="13" fontWeight="900" fill={isBw ? INK : '#7C3AED'}>36</text>
          <text x="-8" y="44" textAnchor="end" fontSize="13" fontWeight="900" fill={INK}>37</text>
          <text x="-8" y="12" textAnchor="end" fontSize="13" fontWeight="900" fill={INK}>38</text>
          <polyline points="18,74 58,40 98,10" fill="none" stroke={isBw ? INK : '#DC2626'} strokeWidth="3.4" />
          <circle cx="18" cy="74" r="4.5" fill={INK} />
          <circle cx="58" cy="40" r="4.5" fill={INK} />
          <circle cx="98" cy="10" r="4.5" fill={INK} />
        </g>
        <text x="150" y="176" textAnchor="middle" fontSize="12.5" fontWeight="900" fill={isBw ? INK : '#7C3AED'}>변화가 훨씬 크게 보여!</text>
        {/* Stickman squeezing the zigzag accordion wave from both sides */}
        <Stickman x={24} y={128} scale={0.74} rotate={12} pose="headband" armL={[-12, 16]} armR={[24, 6]} legL={[-12, 46]} legR={[10, 44]} />
        <path d="M 46 136 L 54 136" stroke={isBw ? INK : '#7C3AED'} strokeWidth="2.4" strokeLinecap="round" />
      </OpenStage>
    );
  }

  if (sceneType === 'line4_2_wave_trap') {
    return (
      <OpenStage skyTop="#FEE2E2" skyBottom="#FEF3C7" rayColor="#FECACA" hillColor="#FEE2E2" isBw={isBw} isInkSaver={isInkSaver} tipBar="시작 35 + 2칸 = 37! (2 ✗)" tipAccent="#DC2626">
        <text x="120" y="28" textAnchor="middle" fontSize="14.5" fontWeight="900" fill={isBw ? INK : '#DC2626'}>물결선 위를 2라고 읽으면 땡!</text>
        <g transform="translate(52, 48)">
          <line x1="0" y1="0" x2="0" y2="74" stroke={INK} strokeWidth="2.8" />
          <path d="M 0 74 Q -8 82 0 88 Q 8 94 0 104" fill="none" stroke={isBw ? INK : '#DC2626'} strokeWidth="3" />
          <line x1="0" y1="104" x2="88" y2="104" stroke={INK} strokeWidth="2.4" />
          <line x1="-4" y1="64" x2="80" y2="64" stroke={isBw ? '#9CA3AF' : '#CBD5E1'} strokeWidth="1.4" />
          <line x1="-4" y1="36" x2="80" y2="36" stroke={isBw ? '#9CA3AF' : '#CBD5E1'} strokeWidth="1.4" />
          <line x1="-4" y1="8" x2="80" y2="8" stroke={isBw ? '#9CA3AF' : '#CBD5E1'} strokeWidth="1.4" />
          <text x="-8" y="68" textAnchor="end" fontSize="12" fontWeight="900" fill={isBw ? INK : '#2563EB'}>35</text>
          <text x="-8" y="108" textAnchor="end" fontSize="12" fontWeight="900" fill={INK}>0</text>
          <circle cx="44" cy="8" r="6" fill={isBw ? '#9CA3AF' : '#EF4444'} stroke={INK} strokeWidth="2" />
        </g>
        <text x="172" y="76" textAnchor="middle" fontSize="17" fontWeight="900" fill={isBw ? INK : '#DC2626'}>2? ✗</text>
        <text x="172" y="104" textAnchor="middle" fontSize="19" fontWeight="900" fill={isBw ? INK : '#059669'}>37!! ○</text>
        {/* Stickman jumping back pointing alarm at 35 wave */}
        <Stickman x={198} y={126} scale={0.78} rotate={10} pose="panic" sweat armL={[-24, -14]} armR={[16, -10]} legL={[-13, 44]} legR={[11, 50]} />
      </OpenStage>
    );
  }

  if (sceneType === 'line4_2_one_tick_check') {
    return (
      <OpenStage skyTop="#EFF6FF" skyBottom="#FEF9C3" rayColor="#DBEAFE" hillColor="#FEF08A" isBw={isBw} isInkSaver={isInkSaver} tipBar="1℃ ÷ 5칸 → 1칸 = 0.2℃!" tipAccent="#2563EB">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#2563EB'}>소수 눈금 1칸 해독!</text>
        <g transform="translate(56, 46)">
          <line x1="0" y1="0" x2="0" y2="110" stroke={INK} strokeWidth="3" />
          {[0,1,2,3,4,5].map((i) => <line key={i} x1="-6" y1={110 - i*22} x2="22" y2={110 - i*22} stroke={INK} strokeWidth={i===0||i===5 ? 2.8 : 1.8} />)}
          <text x="-12" y="115" textAnchor="end" fontSize="14" fontWeight="900" fill={INK}>36℃</text>
          <text x="-12" y="6" textAnchor="end" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>37℃</text>
          <path d="M 28 88 L 40 88 L 40 110 L 28 110" fill="none" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.6" />
          <text x="48" y="104" fontSize="17" fontWeight="900" fill={isBw ? INK : '#DC2626'}>1칸 = 0.2℃</text>
          <text x="48" y="56" fontSize="15" fontWeight="900" fill={INK}>1 ÷ 5 = 0.2</text>
        </g>
        {/* Stickman detective peering through magnifying glass at 0.2℃ tick */}
        <Stickman x={194} y={122} scale={0.8} rotate={-8} pose="sunglasses" armL={[-22, 6]} armR={[14, 24]} legL={[-8, 46]} legR={[12, 48]} />
        <circle cx="170" cy="126" r="9.5" fill={isBw ? '#FFFFFF' : '#E0F2FE'} fillOpacity="0.65" stroke={INK} strokeWidth="2.2" />
        <line x1="163" y1="133" x2="156" y2="141" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      </OpenStage>
    );
  }

  if (sceneType === 'line4_2_read_between') {
    return (
      <OpenStage skyTop="#ECFDF5" skyBottom="#EFF6FF" rayColor="#D1FAE5" hillColor="#DCFCE7" isBw={isBw} isInkSaver={isInkSaver} tipBar="2시(20℃)~4시(24℃) 사이 ≈ 22℃" tipAccent="#059669">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#059669'}>안 잰 시각도 선으로 추리!</text>
        <g transform="translate(42, 50)">
          <line x1="0" y1="100" x2="140" y2="100" stroke={INK} strokeWidth="2.4" />
          <line x1="0" y1="0" x2="0" y2="100" stroke={INK} strokeWidth="2.4" />
          <line x1="26" y1="80" x2="114" y2="20" stroke={isBw ? INK : '#2563EB'} strokeWidth="3.8" />
          <circle cx="26" cy="80" r="5.5" fill={INK} />
          <circle cx="114" cy="20" r="5.5" fill={INK} />
          {/* Midpoint dotted lines */}
          <line x1="70" y1="50" x2="70" y2="100" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.2" strokeDasharray="4 3" />
          <line x1="0" y1="50" x2="70" y2="50" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.2" strokeDasharray="4 3" />
          <circle cx="70" cy="50" r="5.5" fill={isBw ? '#9CA3AF' : '#EF4444'} stroke={INK} strokeWidth="2" />
          <text x="-6" y="84" textAnchor="end" fontSize="11" fontWeight="900" fill={INK}>20</text>
          <text x="-6" y="54" textAnchor="end" fontSize="12" fontWeight="900" fill={isBw ? INK : '#DC2626'}>22</text>
          <text x="-6" y="24" textAnchor="end" fontSize="11" fontWeight="900" fill={INK}>24</text>
          <text x="26" y="118" textAnchor="middle" fontSize="11" fontWeight="900" fill={INK}>2시</text>
          <text x="70" y="118" textAnchor="middle" fontSize="12" fontWeight="900" fill={isBw ? INK : '#DC2626'}>3시?</text>
          <text x="114" y="118" textAnchor="middle" fontSize="11" fontWeight="900" fill={INK}>4시</text>
        </g>
        {/* Stickman holding ruler straight to the midpoint dot */}
        <Stickman x={198} y={118} scale={0.78} rotate={-6} pose="headband" armL={[-26, -14]} armR={[12, 22]} legL={[-10, 44]} legR={[10, 48]} />
        <line x1="176" y1="106" x2="122" y2="100" stroke={isBw ? INK : '#059669'} strokeWidth="3.6" strokeLinecap="round" />
      </OpenStage>
    );
  }

  if (sceneType === 'line4_2_pick_best_trap') {
    return (
      <OpenStage skyTop="#FEE2E2" skyBottom="#F8FAFC" rayColor="#FECACA" hillColor="#E2E8F0" isBw={isBw} isInkSaver={isInkSaver} tipBar="종류 비교는 막대! 꺾은선 ✗" tipAccent="#DC2626">
        <text x="120" y="28" textAnchor="middle" fontSize="14.5" fontWeight="900" fill={isBw ? INK : '#DC2626'}>과일 선호도는 꺾은선이 아냐!</text>
        <g transform="translate(36, 52)">
          <line x1="0" y1="88" x2="132" y2="88" stroke={INK} strokeWidth="2.4" />
          <polyline points="20,40 66,68 112,24" fill="none" stroke={isBw ? INK : '#DC2626'} strokeWidth="3.2" strokeDasharray="5 3" />
          <text x="20" y="106" textAnchor="middle" fontSize="12" fontWeight="900" fill={INK}>사과</text>
          <text x="66" y="106" textAnchor="middle" fontSize="12" fontWeight="900" fill={INK}>배</text>
          <text x="112" y="106" textAnchor="middle" fontSize="12" fontWeight="900" fill={INK}>포도</text>
          <text x="66" y="48" textAnchor="middle" fontSize="28" fontWeight="900" fill={isBw ? INK : '#EF4444'}>✗</text>
        </g>
        {/* Stickman waving red X flag stopping wrong graph */}
        <Stickman x={198} y={120} scale={0.82} rotate={8} pose="crying" sweat armL={[-20, -10]} armR={[16, 18]} legL={[-11, 46]} legR={[10, 48]} />
        <line x1="181" y1="112" x2="177" y2="90" stroke={INK} strokeWidth="2.4" />
        <polygon points="177,90 163,95 177,103" fill={isBw ? '#9CA3AF' : '#EF4444'} stroke={INK} strokeWidth="1.4" />
        <text x="104" y="180" textAnchor="middle" fontSize="12.5" fontWeight="900" fill={isBw ? INK : '#059669'}>→ 막대그래프가 정답!</text>
      </OpenStage>
    );
  }

  if (sceneType === 'line4_2_draw_steps') {
    const steps = ['① 가로·세로 축 정하기', '② 눈금 1칸·물결선 정하기', '③ 점 찍고 선분으로 잇기', '④ 제목·단위 적기!'];
    return (
      <OpenStage skyTop="#FEF9C3" skyBottom="#EFF6FF" rayColor="#FEF08A" hillColor="#DBEAFE" isBw={isBw} isInkSaver={isInkSaver} tipBar="축 → 눈금(≈) → 점·선 → 제목!" tipAccent="#D97706">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#D97706'}>꺾은선 그리기 4단계!</text>
        {steps.map((s, i) => (
          <text key={s} x="22" y={58 + i * 32} fontSize="14.5" fontWeight="900" fill={i === 2 ? (isBw ? INK : '#DC2626') : INK}>{s}</text>
        ))}
        {/* Stickman holding giant clipboard & pencil checking off steps */}
        <Stickman x={198} y={120} scale={0.8} rotate={-4} pose="happy" armL={[-20, 8]} armR={[18, -10]} legL={[-8, 46]} legR={[11, 46]} />
        <rect x="171" y="118" width="14" height="19" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
        <line x1="174" y1="124" x2="182" y2="124" stroke={isBw ? INK : '#D97706'} strokeWidth="1.8" />
        <line x1="174" y1="130" x2="181" y2="130" stroke={isBw ? INK : '#059669'} strokeWidth="1.8" />
      </OpenStage>
    );
  }

  if (sceneType === 'line4_2_biggest_change') {
    return (
      <OpenStage skyTop="#FEF3C7" skyBottom="#FEE2E2" rayColor="#FDE68A" hillColor="#FECACA" isBw={isBw} isInkSaver={isInkSaver} tipBar="가장 가파른 선분 = 최대 변화!" tipAccent="#B45309">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>제일 가파른 구간을 찾아라!</text>
        <g transform="translate(26, 48)">
          <line x1="0" y1="106" x2="152" y2="106" stroke={INK} strokeWidth="2.4" />
          <line x1="16" y1="86" x2="58" y2="76" stroke={isBw ? '#9CA3AF' : '#64748B'} strokeWidth="3.2" />
          <line x1="58" y1="76" x2="100" y2="14" stroke={isBw ? INK : '#DC2626'} strokeWidth="6" />
          <line x1="100" y1="14" x2="140" y2="28" stroke={isBw ? '#9CA3AF' : '#64748B'} strokeWidth="3.2" />
          <circle cx="16" cy="86" r="4.5" fill={INK} />
          <circle cx="58" cy="76" r="5" fill={isBw ? INK : '#DC2626'} />
          <circle cx="100" cy="14" r="5" fill={isBw ? INK : '#DC2626'} />
          <circle cx="140" cy="28" r="4.5" fill={INK} />
          <text x="64" y="42" textAnchor="end" fontSize="13" fontWeight="900" fill={isBw ? INK : '#DC2626'}>여기!!</text>
        </g>
        {/* Stickman hiking steeply up the steepest red slope with trekking pole */}
        <Stickman x={198} y={120} scale={0.8} rotate={-16} pose="headband" armL={[-24, -4]} armR={[16, 12]} legL={[-13, 44]} legR={[12, 52]} />
        <line x1="176" y1="118" x2="164" y2="150" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      </OpenStage>
    );
  }

  if (sceneType === 'line4_2_predict_future') {
    return (
      <OpenStage skyTop="#F5F3FF" skyBottom="#FEF3C7" rayColor="#DDD6FE" hillColor="#FDE68A" isBw={isBw} isInkSaver={isInkSaver} tipBar="흐름(+2씩)을 이어 다음 값 예측!" tipAccent="#7C3AED">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#7C3AED'}>다음 점은 어디쯤일까?</text>
        <g transform="translate(28, 52)">
          <line x1="0" y1="102" x2="164" y2="102" stroke={INK} strokeWidth="2.4" />
          <polyline points="16,86 58,66 100,46" fill="none" stroke={isBw ? INK : '#7C3AED'} strokeWidth="4" />
          <line x1="100" y1="46" x2="142" y2="26" stroke={isBw ? INK : '#DC2626'} strokeWidth="3.6" strokeDasharray="6 4" />
          <circle cx="16" cy="86" r="5" fill={INK} />
          <circle cx="58" cy="66" r="5" fill={INK} />
          <circle cx="100" cy="46" r="5" fill={INK} />
          <circle cx="142" cy="26" r="7" fill={isBw ? '#E5E7EB' : '#FDE047'} stroke={isBw ? INK : '#DC2626'} strokeWidth="2.4" />
          <text x="142" y="14" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>약 10?</text>
        </g>
        {/* Stickman reaching high up to place the glowing predicted dot */}
        <Stickman x={202} y={114} scale={0.78} rotate={-12} pose="happy" armL={[-24, -18]} armR={[18, -6]} legL={[-10, 46]} legR={[12, 40]} />
      </OpenStage>
    );
  }

  if (sceneType === 'line4_2_boss') {
    return (
      <OpenStage skyTop="#FEE2E2" skyBottom="#FEF3C7" rayColor="#FECACA" hillColor="#FDE68A" isBw={isBw} isInkSaver={isInkSaver} tipBar="20→26℃! 가파른 변화량 = +6℃" tipAccent="#DC2626">
        <text x="120" y="28" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>BOSS! 물결선·기울기 격파!</text>
        <HeroJMan variant="karate_kick" x={66} y={114} scale={0.86} bwMode={isBw} />
        <polygon points="122,94 132,78 138,92 152,84 142,100 156,108 140,112 142,126 130,112 118,120 124,104 112,96" fill={isBw ? '#FFFFFF' : '#FACC15'} stroke={INK} strokeWidth="1.8" />
        <g transform="translate(152, 62)">
          <line x1="0" y1="74" x2="62" y2="12" stroke={isBw ? INK : '#DC2626'} strokeWidth="5" />
          <circle cx="0" cy="74" r="5" fill={INK} />
          <circle cx="62" cy="12" r="5" fill={INK} />
          <text x="31" y="96" textAnchor="middle" fontSize="16" fontWeight="900" fill={isBw ? INK : '#DC2626'}>+6℃!</text>
        </g>
      </OpenStage>
    );
  }

  return (
    <OpenStage skyTop="#FEF3C7" skyBottom="#ECFDF5" rayColor="#FDE68A" hillColor="#D1FAE5" isBw={isBw} isInkSaver={isInkSaver} tipBar="꺾은선그래프 14장 완전 정복!" tipAccent="#D97706">
      <text x="120" y="32" textAnchor="middle" fontSize="17" fontWeight="900" fill={isBw ? INK : '#B45309'}>꺾은선 마스터!</text>
      <HeroJMan variant="super_stand" x={76} y={118} scale={0.92} bwMode={isBw} />
      <g transform="translate(132, 72)">
        <polyline points="0,72 26,42 46,56 76,8" fill="none" stroke={isBw ? INK : '#F59E0B'} strokeWidth="5" />
        <circle cx="76" cy="8" r="8" fill={isBw ? '#D1D5DB' : '#FACC15'} stroke={INK} strokeWidth="2" />
      </g>
      <text x="166" y="168" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#059669'}>14 / 14 CLEAR!</text>
    </OpenStage>
  );
};
