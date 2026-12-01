import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckSquare,
  Printer,
  Scissors,
  Square,
  Trophy,
} from 'lucide-react';
import { ConceptCard } from '../types/card';
import { JollamanComicScene } from './JollamanComicScene';

interface CircleWorksheetViewProps {
  cards: ConceptCard[];
  onBack: () => void;
}

interface CircleCardMeta {
  pastelBg: string;
  badgeTitleKo: string;
  roman: string;
  english: string;
  storyKo: string;
  storyEn: string;
  traceItems: string[];
  exampleExpr: string;
  exampleReadKo: string;
  exampleReadRoman: string;
}

const CIRCLE_META: Record<string, CircleCardMeta> = {
  'circle-01': {
    pastelBg: 'bg-sky-50',
    badgeTitleKo: '원 알아보기 ① 지름',
    roman: 'ji-reum [diameter]',
    english: 'fold a circle evenly in half = diameter',
    storyKo: '원을 똑같이 반으로 포개지도록 접었을 때 생기는 직선 선분이 바로 ‘지름’이에요!',
    storyEn: 'Fold a circle so both halves match exactly: the crease is the diameter!',
    traceItems: ['빈칸:', '반으로 접은 선 =', '[        ]'],
    exampleExpr: '지름',
    exampleReadKo: '원의 가운데를 지남',
    exampleReadRoman: 'ji-reum',
  },
  'circle-02': {
    pastelBg: 'bg-blue-50',
    badgeTitleKo: '원 알아보기 ② 원의 중심',
    roman: 'won-ui jung-sim',
    english: 'center point ㅇ where diameters cross',
    storyKo: '두 지름이 딱 교차해 만나는 정가운데 점 ㅇ을 ‘원의 중심’이라고 불러요!',
    storyEn: 'The exact middle dot ㅇ where two diameters intersect is the center!',
    traceItems: ['빈칸:', '정중앙 점 ㅇ =', '[           ]'],
    exampleExpr: '점 ㅇ',
    exampleReadKo: '원의 중심',
    exampleReadRoman: 'won-ui jung-sim',
  },
  'circle-03': {
    pastelBg: 'bg-indigo-50',
    badgeTitleKo: '원 알아보기 ③ 반지름',
    roman: 'ban-ji-reum [radius]',
    english: 'from center ㅇ to the edge (half diameter)',
    storyKo: '원의 중심 ㅇ에서 원 테두리 한 점까지 쭉 이은 선분! 한 원에서 길이는 모두 같아요.',
    storyEn: 'A line from center ㅇ to any point on the circle. All radii are equal!',
    traceItems: ['빈칸:', '중심 ㅇ → 테두리 =', '[          ]'],
    exampleExpr: '반지름',
    exampleReadKo: '지름의 반 (half)',
    exampleReadRoman: 'ban-ji-reum',
  },
  'circle-04': {
    pastelBg: 'bg-rose-50',
    badgeTitleKo: '지름 함정! 중심 ㅇ 통과 컷',
    roman: 'ji-reum ham-jeong',
    english: 'must pass through center ㅇ!',
    storyKo: '원 위의 두 점을 이어도 중심 ㅇ을 안 지나거나 원 밖으로 나가면 지름 땡!',
    storyEn: 'If a line skips center dot ㅇ or goes outside, it is NOT a diameter!',
    traceItems: ['체크:', '중심 ㅇ 통과해야', '[      ] (○/×)'],
    exampleExpr: '중심 ㅇ 필수',
    exampleReadKo: '안 지나면 땡!',
    exampleReadRoman: 'jung-sim tong-gwa',
  },
  'circle-05': {
    pastelBg: 'bg-amber-50',
    badgeTitleKo: '원의 성질 ① 똑같이 둘로 나눔',
    roman: 'dul-lo na-nu-gi',
    english: 'diameter cuts circle into 2 equal halves',
    storyKo: '어떤 방향의 지름을 그어도 원을 똑같이 둘(반원 2개)로 나누어 완벽히 포개져요!',
    storyEn: 'Any diameter divides a circle into two identical half-circles.',
    traceItems: ['성질:', '지름은 원을', '똑같이 [   ]로 나눔'],
    exampleExpr: '반원 + 반원',
    exampleReadKo: '양쪽 크기 같음',
    exampleReadRoman: 'ttok-gat-i dul',
  },
  'circle-06': {
    pastelBg: 'bg-yellow-50',
    badgeTitleKo: '원의 성질 ② 가장 긴 선분',
    roman: 'ga-jang gin seon-bun',
    english: 'diameter is the longest chord in a circle',
    storyKo: '원 안에 그을 수 있는 수많은 선분 중 길이가 가장 긴 1등 대장 선분이 바로 지름!',
    storyEn: 'Among all lines drawn inside a circle, the diameter is the longest!',
    traceItems: ['성질:', '원 안에서 가장', '긴 선분 = [      ]'],
    exampleExpr: '길이 1등!',
    exampleReadKo: '지름이 최고 길이',
    exampleReadRoman: 'ga-jang gin seon-bun',
  },
  'circle-07': {
    pastelBg: 'bg-emerald-50',
    badgeTitleKo: '원의 성질 ③ 지름 = 반지름 × 2',
    roman: 'ban-ji-reum-ui 2-bae',
    english: 'diameter = radius × 2 / radius = diameter ÷ 2',
    storyKo: '지름은 반지름의 2배! 거꾸로 반지름은 지름의 반(÷2)이에요. (예: 3cm ↔ 6cm)',
    storyEn: 'Diameter is 2× radius; radius is diameter ÷ 2!',
    traceItems: ['공식:', '반지름 4cm →', '지름 = [     ]cm'],
    exampleExpr: '지름 = 반지름 × 2',
    exampleReadKo: '반지름 두 배가 지름',
    exampleReadRoman: 'ji-reum = ban-ji-reum × 2',
  },
  'circle-08': {
    pastelBg: 'bg-teal-50',
    badgeTitleKo: '컴퍼스로 원 그리기 3단계',
    roman: 'keom-peo-seu geu-ri-gi',
    english: 'mark center → open to radius → spin!',
    storyKo: '① 원의 중심 정하기 → ② 컴퍼스를 반지름만큼 벌리기 → ③ 침 꽂고 한 바퀴 돌리기!',
    storyEn: '1. Mark center → 2. Open to radius → 3. Pin center & rotate!',
    traceItems: ['순서:', '중심 점 → [        ]만큼', '벌려 돌리기'],
    exampleExpr: '찍고·벌리고·돌려',
    exampleReadKo: '컴퍼스 3단계',
    exampleReadRoman: 'sam-dan-gye',
  },
  'circle-09': {
    pastelBg: 'bg-rose-50',
    badgeTitleKo: '컴퍼스 함정! 반지름만큼만!',
    roman: 'keom-peo-seu ham-jeong',
    english: 'open compass to RADIUS, not diameter!',
    storyKo: '지름 6cm 원을 그릴 땐 절반인 반지름 3cm만 벌려요! 6cm 벌리면 지름 12cm가 돼요!',
    storyEn: 'To draw diameter 6cm, open compass ONLY 3cm (the radius)!',
    traceItems: ['주의:', '지름 10cm 원 →', '컴퍼스 [     ]cm'],
    exampleExpr: '6cm ÷ 2 = 3cm',
    exampleReadKo: '반지름만 벌려!',
    exampleReadRoman: 'ban-ji-reum-man',
  },
  'circle-10': {
    pastelBg: 'bg-sky-50',
    badgeTitleKo: '원으로 예쁜 모양 그리기',
    roman: 'won-eu-ro mo-yang',
    english: 'find all center points first!',
    storyKo: '꽃이나 이어진 원 모양을 그릴 땐 먼저 원의 중심(침 꽂을 곳)이 몇 개인지부터 찾아요!',
    storyEn: 'Find every center dot and the radius first before drawing!',
    traceItems: ['핵심:', '먼저 [           ]과', '반지름 길이 찾기'],
    exampleExpr: '중심 4곳 콕!',
    exampleReadKo: '중심 먼저 확인',
    exampleReadRoman: 'jung-sim meon-jeo',
  },
  'circle-12': {
    pastelBg: 'bg-violet-50',
    badgeTitleKo: '최종 보스! 원 총정리 퀴즈',
    roman: 'choe-jong bo-seu',
    english: 'box puzzle & diameter/compass mastery',
    storyKo: '한 변이 8cm인 정사각형 상자에 꼭 맞는 원의 지름은 8cm! 그럼 반지름은 4cm!',
    storyEn: 'A circle snug inside an 8cm square has diameter 8cm & radius 4cm!',
    traceItems: ['보스:', '10cm 상자 속 원 →', '반지름 [     ]cm'],
    exampleExpr: '8cm ÷ 2 = 4cm',
    exampleReadKo: '상자 한 변 = 지름',
    exampleReadRoman: 'sang-ja = ji-reum',
  },
};

const CirclePartsDiagramSvg: React.FC<{ size?: number }> = ({ size = 84 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    className="shrink-0"
    aria-hidden="true"
  >
    <circle cx="50" cy="50" r="40" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2.6" />
    {/* Diameter */}
    <line x1="10" y1="50" x2="90" y2="50" stroke="#2563EB" strokeWidth="2.8" />
    {/* Radius */}
    <line x1="50" y1="50" x2="78" y2="22" stroke="#E11D48" strokeWidth="2.8" />
    {/* Center */}
    <circle cx="50" cy="50" r="4" fill="#0F172A" />
    <text x="44" y="64" fontSize="11" fontWeight="bold" fill="#0F172A">ㅇ</text>
    <text x="16" y="45" fontSize="9.5" fontWeight="bold" fill="#1D4ED8">지름</text>
    <text x="64" y="33" fontSize="9.5" fontWeight="bold" fill="#BE123C">반지름</text>
  </svg>
);

const SquareBoxCircleSvg: React.FC<{ sideLabel?: string }> = ({
  sideLabel = '8 cm',
}) => (
  <svg width="96" height="92" viewBox="0 0 110 104" className="shrink-0" aria-hidden="true">
    <rect x="16" y="10" width="76" height="76" fill="#FEF3C7" stroke="#0F172A" strokeWidth="2.4" />
    <circle cx="54" cy="48" r="38" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2.2" />
    <line x1="16" y1="48" x2="92" y2="48" stroke="#E11D48" strokeWidth="2" strokeDasharray="4 2" />
    <circle cx="54" cy="48" r="3.5" fill="#0F172A" />
    <text x="40" y="99" fontSize="11" fontWeight="bold" fill="#0F172A">{sideLabel}</text>
  </svg>
);

const CircleCardBox: React.FC<{
  card: ConceptCard;
  meta: CircleCardMeta;
  showRoman: boolean;
}> = ({ card, meta, showRoman }) => (
  <article
    className={`min-w-0 border-2 border-slate-900 ${meta.pastelBg} p-3 print:p-2.5 flex flex-col justify-between gap-2`}
  >
    {/* Header */}
    <div className="w-full min-w-0 bg-white border border-slate-900 px-2.5 py-1.5 print:py-1">
      <div className="min-w-0 text-xs sm:text-[13px] print:text-[11px] font-bold leading-snug break-keep">
        <span className="text-indigo-700 font-mono-num mr-1.5">
          {card.cardCode.slice(-2)}
        </span>
        <span className="text-slate-900">{meta.badgeTitleKo}</span>
        {showRoman && (
          <span className="text-violet-700 ml-1.5 inline-block break-normal">
            [{meta.roman}]
          </span>
        )}
      </div>
      <div className="text-[10.5px] print:text-[9.5px] font-bold text-slate-600 leading-tight mt-0.5 break-words">
        {meta.english}
      </div>
    </div>

    {/* Comic + Explanation */}
    <div className="flex items-center gap-2.5 min-w-0">
      <div className="w-24 h-[88px] print:w-[86px] print:h-[80px] border border-slate-900 bg-white overflow-hidden shrink-0">
        <JollamanComicScene
          sceneType={card.sceneType}
          denominator={card.denominator}
          numerator={card.numerator}
          whole={card.whole}
        />
      </div>

      <div className="flex-1 min-w-0 space-y-1.5">
        <p className="text-xs print:text-[10.5px] font-bold text-slate-900 leading-snug break-keep">
          {meta.storyKo}
        </p>
        <p className="text-[11px] print:text-[9.5px] text-slate-700 leading-snug break-words">
          {meta.storyEn}
        </p>
      </div>
    </div>

    {/* Blank + Example */}
    <div className="bg-white border border-slate-400 px-2.5 py-1.5 print:py-1 flex flex-wrap items-center justify-between gap-1.5 text-[11px] print:text-[10px] min-w-0">
      <span className="font-bold text-slate-900 inline-flex flex-wrap items-center gap-x-1 gap-y-0.5 min-w-0 break-keep">
        {meta.traceItems.map((chunk, idx) => (
          <span key={idx} className="whitespace-nowrap">
            {chunk}
          </span>
        ))}
      </span>
      <span className="max-w-full px-2 py-0.5 border border-slate-900 bg-amber-100 font-bold inline-flex flex-wrap items-center gap-x-1 gap-y-0.5 text-left break-keep">
        <span className="font-mono-num text-indigo-800 whitespace-nowrap">
          {meta.exampleExpr}
        </span>
        <span className="whitespace-nowrap">{meta.exampleReadKo}</span>
        {showRoman && (
          <span className="text-violet-700 whitespace-nowrap">
            [{meta.exampleReadRoman}]
          </span>
        )}
      </span>
    </div>
  </article>
);

const PageFooter: React.FC<{ pageNum: number; totalPages: number }> = ({
  pageNum,
  totalPages,
}) => (
  <footer className="mt-auto pt-2 border-t border-slate-300 flex items-center justify-between gap-2 text-[10px] print:text-[9.5px] text-slate-600 font-bold break-keep">
    <span>J-man수학 | haebol.com · 3-2 원</span>
    <span className="font-mono-num shrink-0 whitespace-nowrap">
      Page {pageNum} / {totalPages}
    </span>
  </footer>
);

export const CircleWorksheetView: React.FC<CircleWorksheetViewProps> = ({
  cards,
  onBack,
}) => {
  const [showRoman, setShowRoman] = useState<boolean>(true);
  const [showKey, setShowKey] = useState<boolean>(true);

  const totalPages = showKey ? 7 : 6;

  const cardMap = useMemo(() => new Map(cards.map((c) => [c.id, c])), [cards]);

  const pickCards = (ids: string[]) =>
    ids.map((id) => cardMap.get(id)).filter((c): c is ConceptCard => Boolean(c));

  const page1Cards = useMemo(
    () => pickCards(['circle-01', 'circle-02', 'circle-03', 'circle-04']),
    [cardMap]
  );

  const page2Cards = useMemo(
    () =>
      pickCards([
        'circle-05',
        'circle-06',
        'circle-07',
        'circle-08',
        'circle-09',
        'circle-10',
      ]),
    [cardMap]
  );

  const bossCard = cardMap.get('circle-12');

  const cutoutCards = useMemo(
    () =>
      pickCards([
        'circle-02',
        'circle-03',
        'circle-04',
        'circle-07',
        'circle-09',
        'circle-10',
      ]),
    [cardMap]
  );

  const praiseCard = cardMap.get('circle-13');

  return (
    <div className="min-h-screen bg-slate-200 print:bg-white text-slate-900 overflow-x-hidden">
      {/* Sticky Top Toolbar (Hidden in Print) */}
      <header className="sticky top-0 z-40 bg-white border-b-2 border-slate-900 shadow-sm print:hidden">
        <div className="max-w-[960px] mx-auto px-2 sm:px-5 py-2 sm:py-0 sm:h-14 flex items-center justify-between gap-1.5 sm:gap-2">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="h-9 px-2 sm:px-3 border-2 border-slate-900 bg-white hover:bg-slate-100 text-[11px] sm:text-xs font-bold inline-flex items-center gap-1 cursor-pointer shrink-0 whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="sm:hidden">뒤로</span>
              <span className="hidden sm:inline">돌아가기</span>
            </button>
            <div className="hidden sm:block min-w-0">
              <div className="font-game text-sm sm:text-base text-slate-900 truncate">
                3-2 원 · 한국어 강사 &amp; 중도입국 가정용 학습지
              </div>
              <div className="hidden md:block text-[11px] text-slate-600 font-bold truncate">
                A4 일반 인쇄 · A4 절반(1장 2매) 중철 양면인쇄 겸용 ({totalPages}쪽)
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowRoman((v) => !v)}
              aria-pressed={showRoman}
              className={`h-9 px-2 sm:px-3 border-2 border-slate-900 text-[11px] sm:text-xs font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap ${
                showRoman ? 'bg-amber-200 text-slate-900' : 'bg-white text-slate-600'
              }`}
            >
              {showRoman ? (
                <CheckSquare className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <Square className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>로마자</span>
              <span className="hidden sm:inline">(Roman)</span>
            </button>

            <button
              type="button"
              onClick={() => setShowKey((v) => !v)}
              aria-pressed={showKey}
              className={`h-9 px-2 sm:px-3 border-2 border-slate-900 text-[11px] sm:text-xs font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap ${
                showKey ? 'bg-emerald-200 text-slate-900' : 'bg-white text-slate-600'
              }`}
            >
              {showKey ? (
                <CheckSquare className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <Square className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>정답지</span>
              <span className="hidden sm:inline">(Key)</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="h-9 px-2.5 sm:px-4 border-2 border-slate-900 bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] sm:text-xs font-bold inline-flex items-center gap-1 sm:gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="sm:hidden">인쇄/PDF</span>
              <span className="hidden sm:inline">인쇄 / PDF 저장</span>
            </button>
          </div>
        </div>
      </header>

      {/* Spacious A4 Portrait Workbook Stack (6p Student / 7p w/ Answer Key) */}
      <main className="max-w-[216mm] mx-auto py-3 sm:py-5 print:py-0 px-2 sm:px-4 print:px-0 space-y-5 sm:space-y-6 print:space-y-0">
        {/* ================================================================ */}
        {/* PAGE 1: COVER + KOREAN CIRCLE VOCAB + CARDS 01~04                */}
        {/* ================================================================ */}
        <section className="worksheet-page w-full overflow-hidden bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 print:p-0 flex flex-col justify-between gap-3 print:gap-2">
          <div className="space-y-3 print:space-y-2.5 min-w-0">
            {/* Masthead */}
            <div className="border-2 border-slate-900 bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-600 text-white p-3.5 print:p-2.5 flex flex-col sm:flex-row print:flex-row sm:items-center print:items-center justify-between gap-2.5">
              <div className="min-w-0">
                <div className="text-[11px] print:text-[10px] font-bold tracking-wide text-yellow-200 break-keep">
                  한국어 강사 · 중도입국 학생 가정용 | Korean Math Bridge
                </div>
                <h1 className="font-game text-2xl sm:text-3xl print:text-2xl leading-tight break-keep">
                  3-2 원 {showRoman && <span className="text-yellow-200 text-lg">[won]</span>} · Circles &amp; Compass
                </h1>
              </div>

              <div className="w-full sm:w-auto sm:shrink-0 print:w-auto bg-white text-slate-900 border-2 border-slate-900 px-3 py-1.5 print:py-1 text-xs font-bold space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  <span className="whitespace-nowrap">이름(Name): ________</span>
                  <span className="whitespace-nowrap">날짜(Date): ______</span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="whitespace-nowrap">J-man 수학 HP</span>
                  <span aria-label="하트 5개" className="whitespace-nowrap">
                    ❤️ ❤️ ❤️ ❤️ ❤️
                  </span>
                </div>
              </div>
            </div>

            {/* Korean Circle Terms & Homonym Tip */}
            <div className="border-2 border-slate-900 bg-amber-100 p-3 print:p-2.5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-game text-base print:text-sm text-slate-900 break-keep">
                  💡 한국어 ‘원’ 핵심 용어 &amp; 말의 비밀 (Circle Vocabulary Trick!)
                </span>
                <span className="px-2 py-0.5 bg-white border border-slate-900 text-[11px] font-bold text-rose-700 whitespace-nowrap">
                  반(half) + 지름 = 반지름!
                </span>
              </div>

              <div className="flex flex-col sm:flex-row print:flex-row items-center gap-3">
                <CirclePartsDiagramSvg size={78} />
                <div className="flex-1 min-w-0 space-y-1.5">
                  <p className="text-xs sm:text-[13px] print:text-[11px] font-body text-slate-900 leading-relaxed break-keep">
                    돈(₩)을 부를 때도 ‘원’이지만, 도형에서는 <strong>동그라미(Circle)</strong>를{' '}
                    <strong>원{showRoman ? ' [won]' : ''}</strong>이라고 해요! 또{' '}
                    <strong>지름</strong>의 정확히 <strong>반(half)</strong>이라서 이름이{' '}
                    <strong className="text-rose-700 whitespace-nowrap">
                      반지름{showRoman ? ' [ban-ji-reum]' : ''}
                    </strong>
                    이에요!
                  </p>
                  <div className="bg-white border border-slate-900 px-2.5 py-1 text-[11px] print:text-[10px] font-bold text-slate-900 break-keep">
                    🚨 중도입국 학생 1순위 실수: <strong>컴퍼스</strong>는 꼭{' '}
                    <span className="text-rose-700">반지름</span>만큼만 벌려야 해요! (지름만큼 벌리면 2배 큰 원!)
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5 pt-0.5">
                {[
                  { ko: '원의 중심 (점 ㅇ)', roman: 'won-ui jung-sim', en: 'center point', bg: 'bg-white' },
                  { ko: '반지름', roman: 'ban-ji-reum', en: 'radius (half)', bg: 'bg-rose-50' },
                  { ko: '지름', roman: 'ji-reum', en: 'diameter (full)', bg: 'bg-sky-50' },
                  { ko: '컴퍼스', roman: 'keom-peo-seu', en: 'compass', bg: 'bg-emerald-50' },
                ].map((v) => (
                  <div
                    key={v.ko}
                    className={`border border-slate-900 ${v.bg} px-2 py-1 text-[11px] print:text-[10px] font-bold leading-tight break-keep`}
                  >
                    <div className="text-slate-900 whitespace-nowrap">{v.ko}</div>
                    {showRoman && (
                      <div className="text-violet-700 whitespace-nowrap">[{v.roman}]</div>
                    )}
                    <div className="text-slate-600 text-[10px] print:text-[9px]">{v.en}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Part 1 Concept Cards (4 Spacious Cards, 2x2) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-3 print:gap-2">
              {page1Cards.map((card) => {
                const meta = CIRCLE_META[card.id];
                if (!meta) return null;
                return (
                  <CircleCardBox
                    key={card.id}
                    card={card}
                    meta={meta}
                    showRoman={showRoman}
                  />
                );
              })}
            </div>
          </div>

          <PageFooter pageNum={1} totalPages={totalPages} />
        </section>

        {/* ================================================================ */}
        {/* PAGE 2: CONCEPT PART 2 (6 CARDS 05~10 IN 2x3 GRID)               */}
        {/* ================================================================ */}
        <section className="worksheet-page w-full overflow-hidden bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 print:p-0 flex flex-col justify-between gap-3 print:gap-2">
          <div className="space-y-3 print:space-y-2.5 min-w-0">
            <div className="border-2 border-slate-900 bg-sky-100 px-3 py-2 print:py-1.5 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-game text-base sm:text-lg print:text-base text-slate-900 break-keep">
                PART 2 · 원의 성질 3가지 &amp; 컴퍼스 그리기{' '}
                {showRoman && (
                  <span className="text-xs font-body font-bold text-violet-700 inline-block">
                    [won-ui seong-jil · keom-peo-seu]
                  </span>
                )}
              </h2>
              <span className="text-[11px] font-bold text-slate-700">
                Properties of Circles &amp; Drawing with a Compass
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-3 print:gap-2">
              {page2Cards.map((card) => {
                const meta = CIRCLE_META[card.id];
                if (!meta) return null;
                return (
                  <CircleCardBox
                    key={card.id}
                    card={card}
                    meta={meta}
                    showRoman={showRoman}
                  />
                );
              })}
            </div>
          </div>

          <PageFooter pageNum={2} totalPages={totalPages} />
        </section>

        {/* ================================================================ */}
        {/* PAGE 3: PART 3 — BOSS CARD + 3 GOLDEN RULES + CONVERSION TABLE   */}
        {/* ================================================================ */}
        <section className="worksheet-page w-full overflow-hidden bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 print:p-0 flex flex-col justify-between gap-3 print:gap-2">
          <div className="space-y-3.5 print:space-y-2.5 min-w-0">
            <div className="border-2 border-slate-900 bg-violet-100 px-3 py-2 print:py-1.5 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-game text-base sm:text-lg print:text-base text-slate-900 break-keep">
                PART 3 · 최종 보스 &amp; 원 핵심 공식 치트시트{' '}
                {showRoman && (
                  <span className="text-xs font-body font-bold text-violet-700 inline-block">
                    [choe-jong bo-seu · gong-sik]
                  </span>
                )}
              </h2>
              <span className="text-[11px] font-bold text-slate-700">
                Boss Quiz, 3 Rules &amp; Diameter–Radius Chart
              </span>
            </div>

            {bossCard && CIRCLE_META[bossCard.id] && (
              <CircleCardBox
                card={bossCard}
                meta={CIRCLE_META[bossCard.id]}
                showRoman={showRoman}
              />
            )}

            {/* 3 Core Rules Cheat Sheet */}
            <div className="border-2 border-slate-900 bg-slate-900 text-white p-3 print:p-2.5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-game text-base print:text-sm text-yellow-300 break-keep">
                  📌 3-2 원 절대 3원칙 치트시트 (3 Core Circle Rules)
                </h3>
                {showRoman && (
                  <span className="text-[11px] text-slate-300 font-mono-num">
                    [jung-sim · ×2/÷2 · keom-peo-seu]
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 print:grid-cols-3 gap-2.5 print:gap-2 text-slate-900">
                {[
                  {
                    badge: '원칙 ① 중심 ㅇ 통과!',
                    roman: 'jung-sim ㅇ tong-gwa',
                    en: 'Must Pass Center ㅇ',
                    rule: '지름은 반드시 원의 중심 ㅇ을 지나야 하고, 원 안에서 가장 긴 선분이에요!',
                    ex: '중심 X → 지름 아님!',
                    bg: 'bg-sky-50',
                  },
                  {
                    badge: '원칙 ② ×2 · ÷2 변신',
                    roman: 'ji-reum = ban-ji-reum × 2',
                    en: 'Diameter = 2 × Radius',
                    rule: '반지름을 2배 하면 지름, 지름을 반으로 나누면(÷2) 반지름이 돼요!',
                    ex: '반지름 5cm ↔ 지름 10cm',
                    bg: 'bg-emerald-50',
                  },
                  {
                    badge: '원칙 ③ 컴퍼스는 반지름!',
                    roman: 'keom-peo-seu = ban-ji-reum',
                    en: 'Compass = Radius Only',
                    rule: '원 문제에서 “지름이 □cm”를 주면 꼭 ÷2해서 반지름만큼만 벌려요!',
                    ex: '지름 12cm → 6cm 벌림',
                    bg: 'bg-rose-50',
                  },
                ].map((r) => (
                  <div
                    key={r.badge}
                    className={`border-2 border-white ${r.bg} p-2.5 print:p-2 flex flex-col justify-between gap-1.5 break-keep`}
                  >
                    <div>
                      <div className="text-xs sm:text-sm print:text-xs font-bold text-slate-900">
                        {r.badge}
                      </div>
                      {showRoman && (
                        <div className="text-[10px] font-bold text-violet-700">
                          [{r.roman}]
                        </div>
                      )}
                      <div className="text-[10.5px] print:text-[9.5px] font-bold text-slate-600">
                        {r.en}
                      </div>
                    </div>
                    <p className="text-[11px] print:text-[9.5px] font-bold text-slate-800 leading-snug">
                      {r.rule}
                    </p>
                    <div className="bg-white border border-slate-900 px-2 py-0.5 text-center text-xs font-bold text-indigo-800">
                      {r.ex}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Radius <-> Diameter Conversion Chart */}
            <div className="border-2 border-slate-900 bg-amber-50 p-3 print:p-2.5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-game text-sm sm:text-base print:text-sm text-slate-900 break-keep">
                  📏 반지름 ↔ 지름 짝꿍표 &amp; 한국어 읽기 (Radius &amp; Diameter Pairs)
                </h3>
                <span className="text-[11px] font-bold text-rose-700 whitespace-nowrap">
                  반지름 × 2 = 지름 · 지름 ÷ 2 = 반지름
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 print:grid-cols-3 gap-1.5 text-[11px] print:text-[10px] font-bold">
                {[
                  { r: '2 cm', d: '4 cm', ko: '이 센티미터 ↔ 사 센티미터' },
                  { r: '3 cm', d: '6 cm', ko: '삼 센티미터 ↔ 육 센티미터' },
                  { r: '4 cm', d: '8 cm', ko: '사 센티미터 ↔ 팔 센티미터' },
                  { r: '5 cm', d: '10 cm', ko: '오 센티미터 ↔ 십 센티미터' },
                  { r: '6 cm', d: '12 cm', ko: '육 센티미터 ↔ 십이 센티미터' },
                  { r: '9 cm', d: '18 cm', ko: '구 센티미터 ↔ 십팔 센티미터' },
                ].map((pair) => (
                  <div
                    key={pair.r}
                    className="bg-white border border-slate-400 px-2.5 py-1.5 space-y-0.5 break-keep"
                  >
                    <div className="flex items-center justify-between font-mono-num text-xs text-slate-900">
                      <span className="text-rose-700">반 {pair.r}</span>
                      <span className="text-slate-400">↔</span>
                      <span className="text-blue-700">지 {pair.d}</span>
                    </div>
                    <div className="text-[10px] text-slate-600">{pair.ko}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <PageFooter pageNum={3} totalPages={totalPages} />
        </section>

        {/* ================================================================ */}
        {/* PAGE 4: PRACTICE PART 1 — MISSION 1 (MATCH) & MISSION 2 (READ)   */}
        {/* ================================================================ */}
        <section className="worksheet-page w-full overflow-hidden bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 print:p-0 flex flex-col justify-between gap-3 print:gap-2">
          <div className="space-y-4 print:space-y-3 min-w-0">
            <div className="border-2 border-slate-900 bg-gradient-to-r from-emerald-500 to-teal-600 text-white p-3.5 print:p-2.5 flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <h2 className="font-game text-lg sm:text-2xl print:text-xl leading-tight break-keep">
                  PART 4 · J-man 원 실전 연습 (1){' '}
                  {showRoman && (
                    <span className="text-yellow-200 text-xs sm:text-sm inline-block">
                      [sil-jeon yeon-seup]
                    </span>
                  )}
                </h2>
                <p className="text-xs print:text-[11px] text-emerald-50 font-bold break-keep">
                  Mission 1 &amp; Mission 2 · 선을 잇고 한국어 도형 이름을 직접 써 보세요!
                </p>
              </div>
              <div className="bg-white text-slate-900 border-2 border-slate-900 px-3 py-1.5 font-game text-sm sm:text-base shrink-0 whitespace-nowrap">
                점수 (Score): _______ / 100점
              </div>
            </div>

            {/* MISSION 1: Match Diagrams & Cards (25점) */}
            <div className="border-2 border-slate-900 bg-sky-50/70 p-3 sm:p-4 print:p-3 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <h3 className="font-game text-base sm:text-lg print:text-base text-slate-900 break-keep">
                  ⚔️ Mission 1 (25점): 그림·설명을 보고 알맞은 답을 선으로 이으세요!
                </h3>
                <span className="text-xs print:text-[10.5px] font-bold text-slate-600 whitespace-nowrap">
                  Draw a line to match {showRoman ? '[seon it-gi]' : ''}
                </span>
              </div>

              <div className="grid grid-cols-[1.08fr_20px_1fr] sm:grid-cols-[1fr_56px_1fr] print:grid-cols-[1fr_48px_1fr] items-stretch gap-2">
                <div className="space-y-3 print:space-y-2.5 min-w-0 flex flex-col justify-between">
                  {[
                    {
                      label: '(1) 정가운데 점 ㅇ의 이름',
                      en: 'the exact center dot ㅇ',
                      node: (
                        <div className="w-14 h-11 border border-slate-900 bg-white overflow-hidden shrink-0">
                          <JollamanComicScene
                            sceneType="circle_center_point"
                            denominator={2}
                            numerator={1}
                            whole={0}
                          />
                        </div>
                      ),
                    },
                    {
                      label: '(2) 중심 ㅇ에서 테두리까지 선분',
                      en: 'from center ㅇ to the edge',
                      node: (
                        <div className="w-14 h-11 border border-slate-900 bg-white overflow-hidden shrink-0">
                          <JollamanComicScene
                            sceneType="circle_radius_line"
                            denominator={2}
                            numerator={1}
                            whole={0}
                          />
                        </div>
                      ),
                    },
                    {
                      label: '(3) 반으로 포개 접은 가장 긴 선분',
                      en: 'longest line through center ㅇ',
                      node: (
                        <div className="w-14 h-11 border border-slate-900 bg-white overflow-hidden shrink-0">
                          <JollamanComicScene
                            sceneType="circle_prop_longest"
                            denominator={2}
                            numerator={1}
                            whole={0}
                          />
                        </div>
                      ),
                    },
                    {
                      label: '(4) 지름 6cm 원 → 컴퍼스 벌리기',
                      en: 'open compass for 6cm diameter',
                      node: (
                        <div className="w-14 h-11 border border-slate-900 bg-white overflow-hidden shrink-0">
                          <JollamanComicScene
                            sceneType="circle_compass_trap"
                            denominator={2}
                            numerator={1}
                            whole={0}
                          />
                        </div>
                      ),
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="w-full min-w-0 min-h-[72px] print:min-h-[62px] bg-white border border-slate-900 px-2.5 py-2 flex items-center justify-between gap-2"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2.5 min-w-0 flex-1">
                        <div className="shrink-0">{item.node}</div>
                        <div className="min-w-0">
                          <div className="text-xs print:text-[11px] font-bold text-slate-900 leading-snug break-keep">
                            {item.label}
                          </div>
                          <div className="text-[10.5px] print:text-[9.5px] text-slate-600 leading-tight break-words">
                            {item.en}
                          </div>
                        </div>
                      </div>
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-900 shrink-0" />
                    </div>
                  ))}
                </div>

                <div className="h-full flex flex-col items-center justify-around py-4 text-xs text-slate-400 font-bold select-none">
                  <span>···</span>
                  <span>···</span>
                  <span>···</span>
                  <span>···</span>
                </div>

                <div className="space-y-3 print:space-y-2.5 min-w-0 flex flex-col justify-between">
                  {[
                    {
                      tag: 'A',
                      title: '반지름',
                      roman: 'ban-ji-reum',
                      en: 'radius (half)',
                    },
                    {
                      tag: 'B',
                      title: '3 cm만 벌린다!',
                      roman: 'ban-ji-reum 3cm',
                      en: 'half of 6cm diameter',
                    },
                    {
                      tag: 'C',
                      title: '원의 중심',
                      roman: 'won-ui jung-sim',
                      en: 'center of a circle',
                    },
                    {
                      tag: 'D',
                      title: '지름',
                      roman: 'ji-reum',
                      en: 'diameter (longest)',
                    },
                  ].map((opt) => (
                    <div
                      key={opt.tag}
                      className="w-full min-w-0 min-h-[72px] print:min-h-[62px] bg-white border border-slate-900 px-2.5 py-2 flex items-center gap-2"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 shrink-0" />
                      <div className="min-w-0 flex-1 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2.5">
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="font-mono-num text-xs font-bold text-slate-500">
                            {opt.tag}.
                          </span>
                          <span className="font-game text-base sm:text-lg print:text-base text-slate-900 whitespace-nowrap">
                            {opt.title}
                          </span>
                        </div>
                        <div className="min-w-0 text-[11px] print:text-[10px] leading-snug break-keep">
                          {showRoman && (
                            <div className="font-bold text-violet-700">
                              [{opt.roman}]
                            </div>
                          )}
                          <div className="text-slate-600">{opt.en}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* MISSION 2: Korean Circle Vocabulary & Formula Writing (25점) */}
            <div className="border-2 border-slate-900 bg-amber-50/80 p-3 sm:p-4 print:p-3 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-game text-base sm:text-lg print:text-base text-slate-900 break-keep">
                  ✍️ Mission 2 (25점): 한국어 ‘원’ 핵심 용어 쓰기 연습
                </h3>
                <span className="text-xs print:text-[10.5px] font-bold text-rose-700 whitespace-nowrap">
                  원 [won] · 중심 [jung-sim] · 반지름 [ban-ji-reum] · 지름 [ji-reum]
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 print:gap-2">
                {[
                  {
                    num: '예시',
                    prompt: 'center of a circle (점 ㅇ)',
                    answerHint: '원의 중심',
                    romanHint: 'won-ui jung-sim',
                    isExample: true,
                  },
                  {
                    num: '1번',
                    prompt: 'longest line through center ㅇ',
                    answerHint: '(            )',
                    romanHint: 'ji-reum (diameter)',
                    isExample: false,
                  },
                  {
                    num: '2번',
                    prompt: 'half of diameter (center → edge)',
                    answerHint: '(               ) = 지름 ÷ 2',
                    romanHint: 'ban-ji-reum (radius)',
                    isExample: false,
                  },
                  {
                    num: '3번',
                    prompt: 'tool opened to radius to draw a circle',
                    answerHint: '(               )는 반지름만큼!',
                    romanHint: 'keom-peo-seu (compass)',
                    isExample: false,
                  },
                ].map((q) => (
                  <div
                    key={q.num}
                    className={`min-w-0 border border-slate-900 px-3 py-2.5 print:py-2 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 ${
                      q.isExample ? 'bg-amber-200/70' : 'bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="px-2 py-0.5 bg-slate-900 text-white text-xs font-bold whitespace-nowrap shrink-0">
                        {q.num}
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-slate-700 break-keep">
                        {q.prompt}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0 text-right space-y-0.5">
                      <div className="text-sm sm:text-base print:text-sm font-bold text-slate-900 whitespace-nowrap">
                        {q.answerHint}
                      </div>
                      {showRoman && (
                        <div className="text-[11px] print:text-[10px] text-violet-700 font-bold">
                          [{q.romanHint}]
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <PageFooter pageNum={4} totalPages={totalPages} />
        </section>

        {/* ================================================================ */}
        {/* PAGE 5: PRACTICE PART 2 — MISSION 3 (BLANKS) & MISSION 4 (PUZZLE)*/}
        {/* ================================================================ */}
        <section className="worksheet-page w-full overflow-hidden bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 print:p-0 flex flex-col justify-between gap-3 print:gap-2">
          <div className="space-y-4 print:space-y-3 min-w-0">
            {/* MISSION 3: Picture-Guided Blanks (25점) */}
            <div className="border-2 border-slate-900 bg-violet-50/70 p-3 sm:p-4 print:p-3 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-game text-base sm:text-lg print:text-base text-slate-900 break-keep">
                  🧩 Mission 3 (25점): 그림을 보고 알맞은 말·숫자를 채우세요!
                </h2>
                <span className="text-xs print:text-[10.5px] font-bold text-slate-600 whitespace-nowrap">
                  Fill in the blanks {showRoman ? '[bin-kan chae-u-gi]' : ''}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2 print:gap-1.5">
                {[
                  {
                    no: 'Q1',
                    scene: 'circle_diameter_trap' as const,
                    parts: [
                      '원 위의 두 점을 이어도 [           ]을 안 지나면 지름이 아니에요!',
                    ],
                    hint: showRoman
                      ? '힌트: 정가운데 점 ㅇ → 원의 중심 (won-ui jung-sim)'
                      : 'Hint: Must pass through the center point ㅇ!',
                  },
                  {
                    no: 'Q2',
                    scene: 'circle_prop_double' as const,
                    parts: [
                      '반지름이 7 cm이면 지름은 [     ] cm! 지름이 18 cm이면 반지름은 [     ] cm!',
                    ],
                    hint: showRoman
                      ? '힌트: 지름 = 반지름 × 2, 반지름 = 지름 ÷ 2'
                      : 'Hint: ×2 for diameter, ÷2 for radius!',
                  },
                  {
                    no: 'Q3',
                    scene: 'circle_compass_steps' as const,
                    parts: [
                      '반지름이 4 cm인 원을 그릴 때, 컴퍼스 침을 중심에 꽂고 [     ] cm 벌려 돌립니다.',
                    ],
                    hint: showRoman
                      ? '힌트: 컴퍼스 = 무조건 반지름(ban-ji-reum)만큼!'
                      : 'Hint: Always open compass equal to the radius!',
                  },
                  {
                    no: 'Q4',
                    scene: 'circle_prop_half' as const,
                    parts: [
                      '한 원에서 그을 수 있는 지름의 길이는 모두 [        ]고, 원을 똑같이 둘로 나눠요.',
                    ],
                    hint: showRoman
                      ? '힌트: gat-da (equal / all the same length)'
                      : 'Hint: All diameters in one circle are the same!',
                  },
                ].map((q) => (
                  <div
                    key={q.no}
                    className="bg-white border border-slate-900 p-2.5 print:p-2 flex items-center gap-3 min-w-0"
                  >
                    <div className="w-20 h-[72px] print:w-[70px] print:h-[64px] border border-slate-900 bg-slate-50 overflow-hidden shrink-0">
                      <JollamanComicScene
                        sceneType={q.scene}
                        denominator={2}
                        numerator={1}
                        whole={0}
                      />
                    </div>
                    <div className="min-w-0 space-y-1 flex-1">
                      <div className="text-xs sm:text-[13px] print:text-[11px] font-bold text-slate-900 leading-relaxed flex flex-wrap items-center gap-x-1 gap-y-0.5 break-keep">
                        <span className="text-violet-700 mr-0.5">{q.no}.</span>
                        {q.parts.map((part, pIdx) => (
                          <span key={pIdx} className="inline-block">
                            {part}
                          </span>
                        ))}
                      </div>
                      <div className="text-[11px] print:text-[9.5px] text-slate-600 font-bold break-keep">
                        {q.hint}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* MISSION 4: Square-Box Circle Challenge & Compass Trap (25점) */}
            <div className="border-2 border-slate-900 bg-rose-50/70 p-3 sm:p-4 print:p-3 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-game text-base sm:text-lg print:text-base text-slate-900 break-keep">
                  🔥 Mission 4 (25점): 정사각형 상자 속 원 · 크기 비교 · 컴퍼스 실전!
                </h2>
                <span className="text-xs print:text-[10.5px] font-bold text-rose-700 whitespace-nowrap">
                  Circle in a Box, Compare &amp; Compass
                </span>
              </div>

              {/* A. Square Box + Compare */}
              <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2.5 print:gap-2">
                <div className="bg-white border border-slate-900 p-3 print:p-2 flex items-center gap-3 break-keep">
                  <SquareBoxCircleSvg sideLabel="8 cm" />
                  <div className="min-w-0 space-y-1.5 text-xs sm:text-[13px] print:text-[11px] font-bold text-slate-900">
                    <div className="text-indigo-800">
                      ① 한 변 8 cm 상자 속 가장 큰 원
                    </div>
                    <div className="whitespace-nowrap">
                      지름 = [     ] cm
                    </div>
                    <div className="whitespace-nowrap">
                      반지름 = [     ] cm
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-slate-900 p-3 print:p-2 space-y-2 break-keep">
                  <div className="text-xs print:text-[11px] font-bold text-rose-700">
                    ② 더 큰 원 고르기 (부등호 &gt; , = , &lt;)
                  </div>
                  <div className="space-y-1.5 text-xs sm:text-sm print:text-xs font-bold text-slate-900">
                    <div className="flex items-center justify-between gap-2">
                      <span className="whitespace-nowrap">지름 10 cm 원</span>
                      <span className="w-7 h-7 border-2 border-slate-900 bg-amber-50 inline-flex items-center justify-center shrink-0">
                        {' '}
                      </span>
                      <span className="whitespace-nowrap">반지름 6 cm 원</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="whitespace-nowrap">반지름 4 cm 원</span>
                      <span className="w-7 h-7 border-2 border-slate-900 bg-amber-50 inline-flex items-center justify-center shrink-0">
                        {' '}
                      </span>
                      <span className="whitespace-nowrap">지름 8 cm 원</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* B. Compass Pattern Challenge */}
              <div className="bg-white border border-slate-900 p-3 print:p-2.5 space-y-2 break-keep">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs print:text-[11px] font-bold text-emerald-800">
                    ③ 문장제 도전: 똑같은 원 3개를 나란히 붙여 그렸어요!
                  </span>
                  <span className="text-[10.5px] font-bold text-slate-500">
                    3 identical circles side-by-side
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] print:text-[11px] font-bold text-slate-900 leading-relaxed">
                  반지름이 <strong>3 cm</strong>인 똑같은 원 3개를 겹치지 않게 한 줄로 나란히 붙였습니다.
                  원 1개의 지름과 전체 가로 길이는 얼마일까요?{' '}
                  <span className="text-slate-600 font-normal">
                    (3 circles of radius 3cm placed in a row)
                  </span>
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 text-xs sm:text-sm print:text-xs font-bold text-slate-900 pt-0.5">
                  <div className="bg-slate-50 border border-slate-400 px-3 py-2 whitespace-nowrap">
                    원 1개의 지름: 3 × 2 = [     ] cm
                  </div>
                  <div className="bg-emerald-50 border border-emerald-400 px-3 py-2 whitespace-nowrap">
                    전체 가로 길이: [     ] × 3 = [     ] cm
                  </div>
                </div>
              </div>
            </div>
          </div>

          <PageFooter pageNum={5} totalPages={totalPages} />
        </section>

        {/* ================================================================ */}
        {/* PAGE 6: CUTOUT MINI PHOTOCARDS (6 LARGE) + MASTERY CERTIFICATE   */}
        {/* ================================================================ */}
        <section className="worksheet-page w-full overflow-hidden bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 print:p-0 flex flex-col justify-between gap-3 print:gap-2">
          <div className="space-y-4 print:space-y-3 min-w-0">
            <div className="border-2 border-slate-900 bg-amber-50/70 p-3 sm:p-4 print:p-3 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-game text-base sm:text-lg print:text-base text-slate-900 inline-flex flex-wrap items-center gap-1.5 break-keep">
                  <Scissors className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>오려 쓰는 ‘3-2 원 수학포카’ 미니 카드 (6장)</span>
                  {showRoman && (
                    <span className="text-violet-700 text-xs whitespace-nowrap">
                      [su-hak-po-ka]
                    </span>
                  )}
                </h2>
                <span className="text-[11px] print:text-[10px] font-bold text-slate-600 break-keep">
                  점선을 따라 오려 한국어 도형 단어 카드로 복습하세요!
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 print:grid-cols-3 gap-2.5 sm:gap-3 print:gap-2.5">
                {cutoutCards.map((card) => {
                  const meta = CIRCLE_META[card.id];
                  if (!meta) return null;
                  return (
                    <div
                      key={card.id}
                      className={`min-w-0 border-2 border-dashed border-slate-700 ${meta.pastelBg} p-2 sm:p-2.5 print:p-2 flex flex-col items-center text-center gap-1.5`}
                    >
                      <div className="w-full flex items-center justify-between text-[11px] print:text-[10px] font-bold text-slate-700">
                        <span className="font-mono-num">{card.cardCode.slice(-2)}</span>
                        <span className="font-mono-num text-indigo-800 whitespace-nowrap">
                          {meta.exampleExpr}
                        </span>
                      </div>
                      <div className="w-24 h-[84px] print:w-[84px] print:h-[74px] border border-slate-900 bg-white overflow-hidden">
                        <JollamanComicScene
                          sceneType={card.sceneType}
                          denominator={card.denominator}
                          numerator={card.numerator}
                          whole={card.whole}
                        />
                      </div>
                      <div className="text-xs sm:text-sm print:text-xs font-bold text-slate-900 leading-snug break-keep">
                        {meta.badgeTitleKo}
                      </div>
                      {showRoman && (
                        <div className="text-[10px] sm:text-[10.5px] print:text-[9.5px] font-bold text-violet-700 leading-tight break-words">
                          [{meta.roman}]
                        </div>
                      )}
                      <div className="text-[10px] sm:text-[10.5px] print:text-[9.5px] text-slate-700 font-bold leading-tight break-words">
                        {meta.english}
                      </div>
                      <div className="w-full pt-1 border-t border-slate-300 text-[10.5px] print:text-[9.5px] font-bold text-slate-900 break-keep">
                        {meta.exampleReadKo}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Completion Certificate */}
            <div className="border-2 border-slate-900 bg-gradient-to-r from-amber-100 via-yellow-50 to-indigo-100 p-4 print:p-3 flex flex-col sm:flex-row print:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0 w-full sm:w-auto">
                <div className="w-20 h-[76px] print:w-16 print:h-[60px] border-2 border-slate-900 bg-white overflow-hidden shrink-0">
                  {praiseCard ? (
                    <JollamanComicScene
                      sceneType={praiseCard.sceneType}
                      denominator={praiseCard.denominator}
                      numerator={praiseCard.numerator}
                      whole={praiseCard.whole}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-amber-600">
                      <Trophy className="w-7 h-7" />
                    </div>
                  )}
                </div>
                <div className="space-y-1 min-w-0 break-keep">
                  <div className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-800 uppercase">
                    <Trophy className="w-3.5 h-3.5 shrink-0" />
                    <span>Certificate of Mastery · 수료증</span>
                  </div>
                  <h3 className="font-game text-lg sm:text-xl print:text-lg text-slate-900 leading-tight">
                    “3-2 한국어 원 마스터 인증!”
                  </h3>
                  <p className="text-xs print:text-[10.5px] font-bold text-slate-700">
                    I Mastered Korean Circles &amp; Compass!{' '}
                    {showRoman && (
                      <span className="text-violet-700 inline-block">
                        [han-guk-eo won ma-seu-teo]
                      </span>
                    )}
                  </p>
                </div>
              </div>

              <div className="w-full sm:w-auto sm:shrink-0 print:w-auto bg-white border border-slate-900 px-3.5 py-2 text-xs print:text-[10.5px] font-bold space-y-1">
                <div className="whitespace-nowrap">학생 이름 (Name): _______________</div>
                <div className="whitespace-nowrap">날짜 (Date): ____________________</div>
                <div className="whitespace-nowrap">강사·부모님 확인 (Sign): _________</div>
              </div>
            </div>
          </div>

          <PageFooter pageNum={6} totalPages={totalPages} />
        </section>

        {/* ================================================================ */}
        {/* PAGE 7 (OPTIONAL): TEACHER / PARENT ANSWER KEY & COACHING GUIDE  */}
        {/* ================================================================ */}
        {showKey && (
          <section className="worksheet-page w-full overflow-hidden bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 print:p-0 flex flex-col justify-between gap-3 print:gap-2">
            <div className="space-y-3.5 print:space-y-2.5 min-w-0">
              <div className="border-2 border-slate-900 bg-emerald-700 text-white p-3.5 print:p-2.5">
                <h2 className="font-game text-lg sm:text-2xl print:text-xl leading-tight break-keep">
                  ✅ 강사 · 학부모용 정답지 &amp; 지도 가이드 (3-2 원)
                </h2>
                <p className="text-xs print:text-[11px] text-emerald-100 font-bold break-keep mt-0.5">
                  Answer Key &amp; KSL Teaching Notes · 학생용 인쇄 시 상단 [정답지]를 끄면 이 페이지는 제외됩니다.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2.5 print:gap-2 text-xs print:text-[10.5px] text-slate-900">
                <div className="bg-emerald-50 border-2 border-slate-900 p-3 print:p-2 space-y-1 break-keep">
                  <div className="font-game text-sm sm:text-base print:text-sm text-emerald-900">
                    1. Mission 1 정답 (선 잇기 · 25점)
                  </div>
                  <div className="space-y-0.5 font-bold">
                    <div>(1) → C (원의 중심)</div>
                    <div>(2) → A (반지름)</div>
                    <div>(3) → D (지름)</div>
                    <div>(4) → B (3 cm만 벌린다!)</div>
                  </div>
                </div>

                <div className="bg-amber-50 border-2 border-slate-900 p-3 print:p-2 space-y-1 break-keep">
                  <div className="font-game text-sm sm:text-base print:text-sm text-amber-900">
                    2. Mission 2 정답 (용어 쓰기 · 25점)
                  </div>
                  <div className="space-y-0.5 font-bold">
                    <div>1번: <strong>지름</strong> [ji-reum]</div>
                    <div>2번: <strong>반지름</strong> [ban-ji-reum]</div>
                    <div>3번: <strong>컴퍼스</strong> [keom-peo-seu]</div>
                  </div>
                </div>

                <div className="bg-violet-50 border-2 border-slate-900 p-3 print:p-2 space-y-1 break-keep">
                  <div className="font-game text-sm sm:text-base print:text-sm text-violet-900">
                    3. Mission 3 정답 (그림 빈칸 · 25점)
                  </div>
                  <div className="space-y-0.5 font-bold">
                    <div>Q1: 원의 중심 (점 ㅇ)</div>
                    <div>Q2: 지름 14 cm · 반지름 9 cm</div>
                    <div>Q3: 4 cm</div>
                    <div>Q4: 같다 (길이가 모두 같고)</div>
                  </div>
                </div>

                <div className="bg-rose-50 border-2 border-slate-900 p-3 print:p-2 space-y-1 break-keep">
                  <div className="font-game text-sm sm:text-base print:text-sm text-rose-900">
                    4. Mission 4 정답 (상자·비교·문장제 · 25점)
                  </div>
                  <div className="space-y-0.5 font-bold">
                    <div>① 지름 = 8 cm · 반지름 = 4 cm</div>
                    <div>② 지름 10 cm &lt; 반지름 6 cm(지름 12 cm) · 반지름 4 cm = 지름 8 cm</div>
                    <div>③ 원 1개 지름 = 6 cm · 전체 가로 길이 = 6 × 3 = 18 cm</div>
                  </div>
                </div>
              </div>

              <div className="border-2 border-slate-900 bg-slate-50 p-3.5 print:p-2.5 space-y-2 break-keep">
                <h3 className="font-game text-base print:text-sm text-slate-900">
                  🧑‍🏫 한국어 강사 · 중도입국 학생 가정 지도 팁 3가지 (Coaching Tips)
                </h3>
                <ul className="space-y-1.5 text-xs print:text-[10.5px] font-bold text-slate-800 leading-relaxed list-disc pl-5">
                  <li>
                    <strong>‘원(₩)’과 ‘원(○)’ 구별하기:</strong> 중도입국 학생들은 생활 한국어에서 돈 단위 ‘원’을 먼저 배우므로, 도형 ‘원’은{' '}
                    <span className="text-indigo-700">“동그란 원(Circle)”</span>으로 그림과 함께 먼저 구분해 주세요.
                  </li>
                  <li>
                    <strong>‘반(half) + 지름 = 반지름’ 어원으로 외우기:</strong> 영어의 radius와 diameter는 모양이 전혀 다르지만 한국어는{' '}
                    <span className="text-rose-700">“지름의 반이라서 반지름”</span>이라는 뜻을 알려주면 절반 계산(÷2)을 훨씬 빨리 이해합니다.
                  </li>
                  <li>
                    <strong>비교할 땐 둘 다 ‘지름’ 또는 ‘반지름’으로 통일:</strong> “지름 10cm vs 반지름 6cm”처럼 단어가 섞인 비교 문제에서 숫자만 보고 10&gt;6으로 착각하기 쉬우므로, 둘 다 지름(10 vs 12)으로 고쳐 비교하게 지도하세요.
                  </li>
                </ul>
              </div>
            </div>

            <PageFooter pageNum={7} totalPages={totalPages} />
          </section>
        )}
      </main>
    </div>
  );
};

export default CircleWorksheetView;
