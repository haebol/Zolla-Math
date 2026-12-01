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

interface DivisionWorksheetViewProps {
  cards: ConceptCard[];
  onBack: () => void;
}

interface DivisionCardMeta {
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

const DIVISION_META: Record<string, DivisionCardMeta> = {
  'div-01': {
    pastelBg: 'bg-sky-50',
    badgeTitleKo: '(몇십) ÷ (몇) 딱 떨어져!',
    roman: 'myeot-sip na-nu-gi myeot',
    english: 'tens divided by one-digit',
    storyKo: '10원 동전 6개를 3명에게 나누면 2개씩! 6÷3=2에 뒤에 0만 쏙 붙여 20!',
    storyEn: 'Share 6 ten-won coins among 3: 6÷3=2, then add one 0 → 20!',
    traceItems: ['빈칸:', '60 ÷ 3 →', '6 ÷ 3 = [   ] → [     ]'],
    exampleExpr: '60 ÷ 3 = 20',
    exampleReadKo: '육십 나누기 삼은 이십',
    exampleReadRoman: 'yuk-sip na-nu-gi sam-eun i-sip',
  },
  'div-02': {
    pastelBg: 'bg-emerald-50',
    badgeTitleKo: '남은 10원은 1원 10개로!',
    roman: 'sip-won jjo-gae-gi',
    english: 'regroup leftover 10 into 10 ones',
    storyKo: '50÷2! 10원 2개씩 주면 10원 1개가 남아요. 1원 10개로 쪼개 5원씩 더 주면 25!',
    storyEn: 'Split the leftover 10 into 10 ones, share 5 each → 20 + 5 = 25!',
    traceItems: ['빈칸:', '50 ÷ 2 =', '20 + [   ] = [     ]'],
    exampleExpr: '50 ÷ 2 = 25',
    exampleReadKo: '오십 나누기 이는 이십오',
    exampleReadRoman: 'o-sip na-nu-gi i-neun i-sip-o',
  },
  'div-03': {
    pastelBg: 'bg-blue-50',
    badgeTitleKo: '큰 자리(왼쪽)부터 차례대로!',
    roman: 'keun ja-ri-bu-teo',
    english: 'divide from left (tens first!)',
    storyKo: '나눗셈은 큰 자리(왼쪽)부터! 십의 자리 4÷2=2 먼저 쓰고, 일의 자리 8÷2=4 → 24!',
    storyEn: 'Unlike +, -, ×, division starts from the left! 4÷2=2, then 8÷2=4.',
    traceItems: ['순서:', '① 4÷2=[   ],', '② 8÷2=[   ] → [     ]'],
    exampleExpr: '48 ÷ 2 = 24',
    exampleReadKo: '사십팔 나누기 이는 이십사',
    exampleReadRoman: 'sa-sip-pal na-nu-gi i-neun i-sip-sa',
  },
  'div-04': {
    pastelBg: 'bg-teal-50',
    badgeTitleKo: '남은 10이 내려와 합체!',
    roman: 'nae-rim hap-che',
    english: 'bring down & combine with tens',
    storyKo: '52÷2! 5÷2=2 하고 남은 1(10)에 일의 자리 2가 내려와 12로 합체! 12÷2=6 → 26!',
    storyEn: 'Leftover 1 ten + 2 ones make 12! Then 12÷2=6 → 26.',
    traceItems: ['합체:', '남은 10 + 2 = [   ] →', '[   ] ÷ 2 = 6'],
    exampleExpr: '52 ÷ 2 = 26',
    exampleReadKo: '오십이 나누기 이는 이십육',
    exampleReadRoman: 'o-sip-i na-nu-gi i-neun i-sim-nyuk',
  },
  'div-05': {
    pastelBg: 'bg-rose-50',
    badgeTitleKo: '세로셈 줄맞춤 & 0 함정!',
    roman: 'se-ro-sem 0 ham-jeong',
    english: 'align columns & never skip 0!',
    storyKo: '십의 자리 몫은 십의 자리 위에! 60÷3처럼 끝이 0이어도 몫의 0을 빼먹으면 땡!',
    storyEn: 'Keep digits aligned! Never drop the trailing 0 in 60÷3 = 20!',
    traceItems: ['주의:', '60 ÷ 3 = 2 (×) →', '정답 [     ] (○)'],
    exampleExpr: '60 ÷ 3 = 20',
    exampleReadKo: '몫의 끝자리 0 필수!',
    exampleReadRoman: 'mok-ui kkeut-ja-ri 0',
  },
  'div-06': {
    pastelBg: 'bg-amber-50',
    badgeTitleKo: '남으면 그건 바로 나머지!',
    roman: 'na-meo-ji [remainder]',
    english: 'leftover after equal sharing',
    storyKo: '47÷3 = 15 … 2! 똑같이 나눠 주고 더 못 나눠서 남은 짜투리를 ‘나머지’라고 부르고 ‘…’ 뒤에 써요.',
    storyEn: 'Whatever cannot be shared equally is the remainder, written after “…”.',
    traceItems: ['빈칸:', '47 ÷ 3 =', '몫 [     ] … 나머지 [   ]'],
    exampleExpr: '47 ÷ 3 = 15 … 2',
    exampleReadKo: '몫 십오, 나머지 이',
    exampleReadRoman: 'mok sip-o, na-meo-ji i',
  },
  'div-07': {
    pastelBg: 'bg-orange-50',
    badgeTitleKo: '나머지 < 나누는 수 철칙!',
    roman: 'na-meo-ji < na-nu-neun su',
    english: 'remainder must be smaller than divisor',
    storyKo: '23÷4 = 4 … 7? 땡! 나머지(7)가 나누는 수(4)보다 크면 1번 더 나눌 수 있어요!',
    storyEn: 'If remainder ≥ divisor, you can divide one more time! Always r < d.',
    traceItems: ['고치기:', '23 ÷ 4 =', '몫 [   ] … 나머지 [   ]'],
    exampleExpr: '23 ÷ 4 = 5 … 3',
    exampleReadKo: '나머지 3 < 나누는 수 4',
    exampleReadRoman: 'na-meo-ji 3 < 4',
  },
  'div-08': {
    pastelBg: 'bg-yellow-50',
    badgeTitleKo: '나머지 0 = 나누어떨어진다!',
    roman: 'na-nu-eo-tteol-eo-jin-da',
    english: 'divisible (remainder is 0)',
    storyKo: '24÷4 = 6 (나머지 0)! 이처럼 남는 게 하나도 없을 때 ‘나누어떨어진다’고 말해요.',
    storyEn: 'When the remainder is 0, we say it “divides evenly” (나누어떨어진다).',
    traceItems: ['빈칸:', '24 ÷ 4 = [   ],', '나머지 = [   ]'],
    exampleExpr: '24 ÷ 4 = 6',
    exampleReadKo: '나누어떨어진다',
    exampleReadRoman: 'na-nu-eo-tteol-eo-jin-da',
  },
  'div-09': {
    pastelBg: 'bg-indigo-50',
    badgeTitleKo: '(세 자리) ÷ (한 자리) 3층 컷',
    roman: 'se ja-ri na-nut-sem',
    english: '3-digit ÷ 1-digit step by step',
    storyKo: '486÷2! 백의 자리(4÷2=2) → 십의 자리(8÷2=4) → 일의 자리(6÷2=3) 계단처럼 내려와요!',
    storyEn: 'Go step-by-step like stairs: hundreds → tens → ones!',
    traceItems: ['빈칸:', '486 ÷ 2 =', '백[  ] · 십[  ] · 일[  ]'],
    exampleExpr: '486 ÷ 2 = 243',
    exampleReadKo: '이백사십삼',
    exampleReadRoman: 'i-baek-sa-sip-sam',
  },
  'div-10': {
    pastelBg: 'bg-rose-50',
    badgeTitleKo: '몫 두 자리 & 중간 0 함정!',
    roman: 'jung-gan 0 ham-jeong',
    english: 'never skip middle 0 in quotient!',
    storyKo: '612÷3! 십의 자리 1을 3으로 못 나눌 땐 빈칸 두지 말고 몫 자리에 반드시 0을 써서 204!',
    storyEn: 'When 1 ten cannot be divided by 3, write 0 in the tens place → 204!',
    traceItems: ['함정:', '612 ÷ 3 =', '2[   ]4 (0 필수!)'],
    exampleExpr: '612 ÷ 3 = 204',
    exampleReadKo: '이백사 (중간 0!)',
    exampleReadRoman: 'i-baek-sa',
  },
  'div-11': {
    pastelBg: 'bg-emerald-50',
    badgeTitleKo: '맞는지 확인 (검산) 치트키!',
    roman: 'geom-san [verify answer]',
    english: 'check: (divisor × quotient) + remainder',
    storyKo: '19÷4 = 4 … 3이 맞을까? [나누는 수 × 몫 + 나머지] = 4×4+3 = 19! 처음 수면 정답!',
    storyEn: 'Multiply divisor × quotient, then add remainder to verify!',
    traceItems: ['검산:', '(4 × [   ]) + [   ]', '= 19'],
    exampleExpr: '4 × 4 + 3 = 19',
    exampleReadKo: '검산 딱 맞아!',
    exampleReadRoman: 'geom-san ttak mat-a',
  },
  'div-13': {
    pastelBg: 'bg-violet-50',
    badgeTitleKo: '최종 보스! 나눗셈 3관문',
    roman: 'choe-jong bo-seu',
    english: 'final boss 3 challenges',
    storyKo: '□÷5=14…3일 때 □ 구하기, 중간 0 함정, 나머지 조건까지 3가지 보스 관문 도전!',
    storyEn: 'Beat middle-0 traps, reverse □ check, and remainder limit!',
    traceItems: ['보스:', '□ ÷ 5 = 14 … 3 →', '□ = [     ]'],
    exampleExpr: '5 × 14 + 3 = 73',
    exampleReadKo: '나누어지는 수 칠십삼',
    exampleReadRoman: 'chil-sip-sam',
  },
};

const CoinShareSvg: React.FC<{ tens: number; groups: number }> = ({
  tens,
  groups,
}) => (
  <div className="inline-flex flex-wrap items-center gap-1" aria-hidden="true">
    {Array.from({ length: groups }, (_, gIdx) => (
      <div
        key={gIdx}
        className="px-1 py-0.5 border border-slate-900 bg-sky-100 rounded flex items-center gap-0.5"
      >
        {Array.from({ length: tens }, (_, cIdx) => (
          <span
            key={cIdx}
            className="w-4 h-4 rounded-full bg-amber-300 border border-slate-900 text-[8px] font-mono-num font-bold inline-flex items-center justify-center"
          >
            10
          </span>
        ))}
      </div>
    ))}
  </div>
);

const VerticalDivBox: React.FC<{
  divisor: number;
  dividend: string;
}> = ({ divisor, dividend }) => (
  <div className="inline-flex flex-col items-end font-mono-num text-base sm:text-lg print:text-base font-bold text-slate-900 leading-none select-none">
    <div className="h-5 w-16 border-b border-dashed border-slate-300 mb-0.5" />
    <div className="flex items-center">
      <span className="pr-1.5">{divisor}</span>
      <span className="border-t-2 border-l-2 border-slate-900 rounded-tl-md px-2.5 pt-1 pb-0.5 tracking-widest">
        {dividend}
      </span>
    </div>
  </div>
);

const DivisionCardBox: React.FC<{
  card: ConceptCard;
  meta: DivisionCardMeta;
  showRoman: boolean;
}> = ({ card, meta, showRoman }) => (
  <article
    className={`min-w-0 border-2 border-slate-900 ${meta.pastelBg} p-3 print:p-2.5 flex flex-col justify-between gap-2`}
  >
    {/* Header */}
    <div className="w-full min-w-0 bg-white border border-slate-900 px-2.5 py-1.5 print:py-1">
      <div className="min-w-0 text-xs sm:text-[13px] print:text-[11px] font-bold leading-snug break-keep">
        <span className="text-sky-700 font-mono-num mr-1.5">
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
        <span className="font-mono-num text-violet-800 whitespace-nowrap">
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
    <span>J-man수학 | haebol.com · 3-2 나눗셈</span>
    <span className="font-mono-num shrink-0 whitespace-nowrap">
      Page {pageNum} / {totalPages}
    </span>
  </footer>
);

export const DivisionWorksheetView: React.FC<DivisionWorksheetViewProps> = ({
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
    () => pickCards(['div-01', 'div-02', 'div-03', 'div-04']),
    [cardMap]
  );

  const page2Cards = useMemo(
    () =>
      pickCards([
        'div-05',
        'div-06',
        'div-07',
        'div-08',
        'div-09',
        'div-10',
      ]),
    [cardMap]
  );

  const page3Cards = useMemo(
    () => pickCards(['div-11', 'div-13']),
    [cardMap]
  );

  const cutoutCards = useMemo(
    () =>
      pickCards([
        'div-01',
        'div-02',
        'div-05',
        'div-07',
        'div-10',
        'div-11',
      ]),
    [cardMap]
  );

  const praiseCard = cardMap.get('div-14');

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
                3-2 나눗셈 · 한국어 강사 &amp; 중도입국 가정용 학습지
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
              className="h-9 px-2.5 sm:px-4 border-2 border-slate-900 bg-sky-600 hover:bg-sky-700 text-white text-[11px] sm:text-xs font-bold inline-flex items-center gap-1 sm:gap-1.5 cursor-pointer whitespace-nowrap"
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
        {/* PAGE 1: COVER + KOREAN DIVISION VOCAB + CARDS 01~04              */}
        {/* ================================================================ */}
        <section className="worksheet-page w-full overflow-hidden bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 print:p-0 flex flex-col justify-between gap-3 print:gap-2">
          <div className="space-y-3 print:space-y-2.5 min-w-0">
            {/* Masthead */}
            <div className="border-2 border-slate-900 bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 text-white p-3.5 print:p-2.5 flex flex-col sm:flex-row print:flex-row sm:items-center print:items-center justify-between gap-2.5">
              <div className="min-w-0">
                <div className="text-[11px] print:text-[10px] font-bold tracking-wide text-yellow-200 break-keep">
                  한국어 강사 · 중도입국 학생 가정용 | Korean Math Bridge
                </div>
                <h1 className="font-game text-2xl sm:text-3xl print:text-2xl leading-tight break-keep">
                  3-2 나눗셈 {showRoman && <span className="text-yellow-200 text-lg">[na-nut-sem]</span>} · Division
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

            {/* Korean Division Core Rule & KSL Vocab */}
            <div className="border-2 border-slate-900 bg-amber-100 p-3 print:p-2.5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-game text-base print:text-sm text-slate-900 break-keep">
                  💡 한국어 나눗셈 읽기 &amp; 방향 핵심 규칙 (Division Order &amp; Terms!)
                </span>
                <span className="px-2 py-0.5 bg-white border border-slate-900 text-[11px] font-bold text-rose-700 whitespace-nowrap">
                  세로셈은 큰 자리(왼쪽)부터! (Start Left!)
                </span>
              </div>

              <p className="text-xs sm:text-[13px] print:text-[11px] font-body text-slate-900 leading-relaxed break-keep">
                식 <span className="font-mono-num font-bold">47 ÷ 3 = 15 … 2</span>는{' '}
                <strong className="whitespace-nowrap">
                  “사십칠 나누기 삼은 몫 십오, 나머지 이”
                </strong>
                {showRoman ? ' [sa-sip-chil na-nu-gi sam-eun mok sip-o, na-meo-ji i]' : ''}라고 읽어요!
                덧셈·뺄셈·곱셈과 달리 <strong>세로셈은 왼쪽(큰 자리)부터</strong> 내려가며 나눠요!
              </p>

              <div className="bg-white border border-slate-900 px-2.5 py-1.5 text-[11.5px] print:text-[10.5px] font-bold text-slate-900 break-keep">
                🚨 발음 &amp; 뜻 주의: <strong>몫</strong>은 받침 ㄳ 때문에{' '}
                <span className="text-rose-700 whitespace-nowrap">[목 / mok]</span>으로 읽어요! 남는 게 0이면{' '}
                <strong>‘나누어떨어진다’</strong>라고 말해요.
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5 pt-0.5">
                {[
                  { ko: '나누기 (÷)', roman: 'na-nu-gi', en: 'divided by', bg: 'bg-white' },
                  { ko: '몫 [발음: 목]', roman: 'mok', en: 'quotient (result)', bg: 'bg-sky-50' },
                  { ko: '나머지 (…)', roman: 'na-meo-ji', en: 'remainder (leftover)', bg: 'bg-orange-50' },
                  { ko: '검산 (확인)', roman: 'geom-san', en: 'verify / check', bg: 'bg-emerald-50' },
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
                const meta = DIVISION_META[card.id];
                if (!meta) return null;
                return (
                  <DivisionCardBox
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
            <div className="border-2 border-slate-900 bg-rose-100 px-3 py-2 print:py-1.5 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-game text-base sm:text-lg print:text-base text-slate-900 break-keep">
                PART 2 · 세로셈 0 함정 · 나머지 철칙 · 세 자리 나눗셈{' '}
                {showRoman && (
                  <span className="text-xs font-body font-bold text-violet-700 inline-block">
                    [se-ro-sem · na-meo-ji · se ja-ri]
                  </span>
                )}
              </h2>
              <span className="text-[11px] font-bold text-slate-700">
                Zero Trap, Remainder Rules &amp; 3-Digit Division
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-3 print:gap-2">
              {page2Cards.map((card) => {
                const meta = DIVISION_META[card.id];
                if (!meta) return null;
                return (
                  <DivisionCardBox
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
        {/* PAGE 3: PART 3 — VERIFY & BOSS + 3 GOLDEN RULES + READING TABLE  */}
        {/* ================================================================ */}
        <section className="worksheet-page w-full overflow-hidden bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 print:p-0 flex flex-col justify-between gap-3 print:gap-2">
          <div className="space-y-3 print:space-y-2.5 min-w-0">
            <div className="border-2 border-slate-900 bg-emerald-100 px-3 py-2 print:py-1.5 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-game text-base sm:text-lg print:text-base text-slate-900 break-keep">
                PART 3 · 검산 치트키 · 최종 보스 &amp; 나눗셈 3대 철칙{' '}
                {showRoman && (
                  <span className="text-xs font-body font-bold text-violet-700 inline-block">
                    [geom-san · choe-jong bo-seu]
                  </span>
                )}
              </h2>
              <span className="text-[11px] font-bold text-slate-700">
                Check Formula &amp; Division Golden Rules
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-3 print:gap-2">
              {page3Cards.map((card) => {
                const meta = DIVISION_META[card.id];
                if (!meta) return null;
                return (
                  <DivisionCardBox
                    key={card.id}
                    card={card}
                    meta={meta}
                    showRoman={showRoman}
                  />
                );
              })}
            </div>

            {/* 3 Golden Rules Cheat Sheet */}
            <div className="border-2 border-slate-900 bg-slate-900 text-white p-3 print:p-2.5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-game text-base print:text-sm text-yellow-300 break-keep">
                  📌 나눗셈 3대 철칙 한눈에 치트시트 (3 Golden Rules)
                </h3>
                {showRoman && (
                  <span className="text-[11px] text-slate-300 font-mono-num">
                    [direction · remainder · verify]
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 print:grid-cols-3 gap-2.5 print:gap-2 text-slate-900">
                {[
                  {
                    badge: '철칙 ① 방향 & 0 자리',
                    roman: 'oen-jjok-bu-teo + 0',
                    en: 'Left-to-Right & Keep 0',
                    rule: '큰 자리(왼쪽)부터 차례대로! 못 나눌 땐 몫에 0 꼭 쓰기!',
                    ex: '612 ÷ 3 = 204',
                    bg: 'bg-sky-50',
                  },
                  {
                    badge: '철칙 ② 나머지 크기',
                    roman: 'na-meo-ji < na-nu-neun su',
                    en: 'Remainder < Divisor',
                    rule: '나머지는 항상 나누는 수보다 작아야 해요! 같거나 크면 땡!',
                    ex: '23 ÷ 4 = 5 … 3 (3 < 4)',
                    bg: 'bg-orange-50',
                  },
                  {
                    badge: '철칙 ③ 역돌리기 검산',
                    roman: 'geom-san gong-sik',
                    en: 'Check Formula',
                    rule: '(나누는 수 × 몫) + 나머지 = 처음 수! 맞으면 100% 정답!',
                    ex: '(4 × 4) + 3 = 19',
                    bg: 'bg-emerald-50',
                  },
                ].map((r) => (
                  <div
                    key={r.badge}
                    className={`border-2 border-white ${r.bg} p-2.5 print:p-2 flex flex-col justify-between gap-1 break-keep`}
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
                    <div className="bg-white border border-slate-900 px-2 py-0.5 text-center font-mono-num text-xs font-bold text-violet-800">
                      {r.ex}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Korean Division Reading & Vertical Table */}
            <div className="border-2 border-slate-900 bg-amber-50 p-3 print:p-2.5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-game text-sm sm:text-base print:text-sm text-slate-900 break-keep">
                  📖 나눗셈 한국어 읽기표 (Korean Division Reading Examples)
                </h3>
                <span className="text-[11px] font-bold text-rose-700 whitespace-nowrap">
                  [처음 수] 나누기 [나누는 수]는 몫 [  ], 나머지 [  ]
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-1.5 text-[11px] print:text-[10px] font-bold">
                {[
                  {
                    expr: '60 ÷ 3 = 20',
                    ko: '육십 나누기 삼은 이십 (나누어떨어짐)',
                    rom: 'yuk-sip na-nu-gi sam-eun i-sip',
                  },
                  {
                    expr: '48 ÷ 2 = 24',
                    ko: '사십팔 나누기 이는 이십사',
                    rom: 'sa-sip-pal na-nu-gi i-neun i-sip-sa',
                  },
                  {
                    expr: '19 ÷ 4 = 4 … 3',
                    ko: '십구 나누기 사는 몫 사, 나머지 삼',
                    rom: 'sip-gu na-nu-gi sa-neun mok sa, na-meo-ji sam',
                  },
                  {
                    expr: '612 ÷ 3 = 204',
                    ko: '육백십이 나누기 삼은 이백사',
                    rom: 'yuk-baek-sip-i na-nu-gi sam-eun i-baek-sa',
                  },
                ].map((row) => (
                  <div
                    key={row.expr}
                    className="bg-white border border-slate-400 px-2.5 py-1.5 flex items-center justify-between gap-2 min-w-0 break-keep"
                  >
                    <span className="font-mono-num text-xs text-sky-800 shrink-0 whitespace-nowrap">
                      {row.expr}
                    </span>
                    <div className="min-w-0 text-right leading-tight">
                      <div className="text-slate-900">{row.ko}</div>
                      {showRoman && (
                        <div className="text-[9.5px] text-violet-700">[{row.rom}]</div>
                      )}
                    </div>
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
                  PART 4 · J-man 나눗셈 실전 연습 (1){' '}
                  {showRoman && (
                    <span className="text-yellow-200 text-xs sm:text-sm inline-block">
                      [sil-jeon yeon-seup]
                    </span>
                  )}
                </h2>
                <p className="text-xs print:text-[11px] text-emerald-50 font-bold break-keep">
                  Mission 1 &amp; Mission 2 · 선을 잇고 한국어로 나눗셈을 직접 써 보세요!
                </p>
              </div>
              <div className="bg-white text-slate-900 border-2 border-slate-900 px-3 py-1.5 font-game text-sm sm:text-base shrink-0 whitespace-nowrap">
                점수 (Score): _______ / 100점
              </div>
            </div>

            {/* MISSION 1: Match Visuals & Rules (25점) */}
            <div className="border-2 border-slate-900 bg-sky-50/70 p-3 sm:p-4 print:p-3 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <h3 className="font-game text-base sm:text-lg print:text-base text-slate-900 break-keep">
                  ⚔️ Mission 1 (25점): 그림·설명과 알맞은 나눗셈 식을 선으로 이으세요!
                </h3>
                <span className="text-xs print:text-[10.5px] font-bold text-slate-600 whitespace-nowrap">
                  Draw a line to match {showRoman ? '[seon it-gi]' : ''}
                </span>
              </div>

              <div className="grid grid-cols-[1.08fr_20px_1fr] sm:grid-cols-[1fr_56px_1fr] print:grid-cols-[1fr_48px_1fr] items-stretch gap-2">
                <div className="space-y-3 print:space-y-2.5 min-w-0 flex flex-col justify-between">
                  {[
                    {
                      label: '(1) 10원 동전 6개를 3명에게!',
                      en: '6 ten-won coins shared by 3',
                      node: <CoinShareSvg tens={2} groups={3} />,
                    },
                    {
                      label: '(2) 남는 게 0! 나누어떨어진다',
                      en: '24 shared by 4 with 0 left',
                      node: (
                        <div className="w-14 h-11 border border-slate-900 bg-white overflow-hidden shrink-0">
                          <JollamanComicScene
                            sceneType="division_exact_zero"
                            denominator={4}
                            numerator={24}
                            whole={6}
                          />
                        </div>
                      ),
                    },
                    {
                      label: '(3) 중간 0 함정! 몫을 조심해',
                      en: '6 hundreds, 1 ten, 2 ones ÷ 3',
                      node: (
                        <div className="w-14 h-11 border border-slate-900 bg-white overflow-hidden shrink-0">
                          <JollamanComicScene
                            sceneType="division_3by1_zero_trap"
                            denominator={3}
                            numerator={612}
                            whole={204}
                          />
                        </div>
                      ),
                    },
                    {
                      label: '(4) 검산: (4 × 4) + 3 = 19',
                      en: '19 shared by 4 with remainder 3',
                      node: (
                        <div className="w-14 h-11 border border-slate-900 bg-white overflow-hidden shrink-0">
                          <JollamanComicScene
                            sceneType="division_check_verify"
                            denominator={4}
                            numerator={19}
                            whole={4}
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
                      expr: '24 ÷ 4 = 6',
                      ko: '나머지 0 · 나누어떨어짐',
                      roman: 'na-meo-ji 0',
                      en: 'exact division',
                    },
                    {
                      tag: 'B',
                      expr: '60 ÷ 3 = 20',
                      ko: '육십 나누기 삼은 이십',
                      roman: 'yuk-sip na-nu-gi sam-eun i-sip',
                      en: '20 each',
                    },
                    {
                      tag: 'C',
                      expr: '19 ÷ 4 = 4 … 3',
                      ko: '몫 4, 나머지 3',
                      roman: 'mok 4, na-meo-ji 3',
                      en: 'with remainder 3',
                    },
                    {
                      tag: 'D',
                      expr: '612 ÷ 3 = 204',
                      ko: '이백사 (중간 0 필수!)',
                      roman: 'i-baek-sa',
                      en: 'middle 0 in quotient',
                    },
                  ].map((opt) => (
                    <div
                      key={opt.tag}
                      className="w-full min-w-0 min-h-[72px] print:min-h-[62px] bg-white border border-slate-900 px-2.5 py-2 flex items-center gap-2"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-sky-600 shrink-0" />
                      <div className="min-w-0 flex-1 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2.5">
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="font-mono-num text-xs font-bold text-slate-500">
                            {opt.tag}.
                          </span>
                          <span className="font-game text-sm sm:text-base print:text-sm text-slate-900 whitespace-nowrap">
                            {opt.expr}
                          </span>
                        </div>
                        <div className="min-w-0 text-[11px] print:text-[10px] leading-snug break-keep">
                          <div className="font-bold text-slate-900">
                            <span className="whitespace-nowrap">{opt.ko}</span>{' '}
                            {showRoman && (
                              <span className="text-violet-700 inline-block">
                                [{opt.roman}]
                              </span>
                            )}
                          </div>
                          <div className="text-slate-600">{opt.en}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* MISSION 2: Korean Division Reading & Writing (25점) */}
            <div className="border-2 border-slate-900 bg-amber-50/80 p-3 sm:p-4 print:p-3 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-game text-base sm:text-lg print:text-base text-slate-900 break-keep">
                  ✍️ Mission 2 (25점): 한국어로 나눗셈 읽기 &amp; 쓰기 연습
                </h3>
                <span className="text-xs print:text-[10.5px] font-bold text-rose-700 whitespace-nowrap">
                  나누기 [na-nu-gi] · 몫 [mok] · 나머지 [na-meo-ji]
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 print:gap-2">
                {[
                  {
                    num: '예시',
                    expr: '24 ÷ 4 = 6',
                    en: '24 divided by 4 is 6',
                    answerHint: '이십사 나누기 사는 육',
                    romanHint: 'i-sip-sa na-nu-gi sa-neun yuk',
                    isExample: true,
                  },
                  {
                    num: '1번',
                    expr: '60 ÷ 3 = 20',
                    en: '60 divided by 3 is 20',
                    answerHint: '육십 (            ) 삼은 (            )',
                    romanHint: 'yuk-sip na-nu-gi sam-eun i-sip',
                    isExample: false,
                  },
                  {
                    num: '2번',
                    expr: '48 ÷ 2 = 24',
                    en: '48 divided by 2 is 24',
                    answerHint: '사십팔 나누기 이는 (                  )',
                    romanHint: 'sa-sip-pal na-nu-gi i-neun i-sip-sa',
                    isExample: false,
                  },
                  {
                    num: '3번',
                    expr: '23 ÷ 4 = 5 … 3',
                    en: 'quotient 5, remainder 3',
                    answerHint: '이십삼 나누기 사는 (      ) 오, (            ) 삼',
                    romanHint: 'i-sip-sam na-nu-gi sa-neun mok o, na-meo-ji sam',
                    isExample: false,
                  },
                ].map((q) => (
                  <div
                    key={q.num}
                    className={`min-w-0 border border-slate-900 px-3 py-2.5 print:py-2 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 ${
                      q.isExample ? 'bg-amber-200/70' : 'bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="px-2 py-0.5 bg-slate-900 text-white text-xs font-bold whitespace-nowrap">
                        {q.num}
                      </span>
                      <span className="font-game text-lg sm:text-xl print:text-base whitespace-nowrap">
                        {q.expr}
                      </span>
                      <span className="text-xs text-slate-600 font-bold">
                        ({q.en})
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
        {/* PAGE 5: PRACTICE PART 2 — MISSION 3 (BLANKS) & MISSION 4 (CALC)  */}
        {/* ================================================================ */}
        <section className="worksheet-page w-full overflow-hidden bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 print:p-0 flex flex-col justify-between gap-3 print:gap-2">
          <div className="space-y-4 print:space-y-3 min-w-0">
            {/* MISSION 3: Picture-Guided Blanks (25점) */}
            <div className="border-2 border-slate-900 bg-violet-50/70 p-3 sm:p-4 print:p-3 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-game text-base sm:text-lg print:text-base text-slate-900 break-keep">
                  🧩 Mission 3 (25점): 그림을 보고 알맞은 수·빈칸을 채우세요!
                </h2>
                <span className="text-xs print:text-[10.5px] font-bold text-slate-600 whitespace-nowrap">
                  Fill in the blanks {showRoman ? '[bin-kan chae-u-gi]' : ''}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2 print:gap-1.5">
                {[
                  {
                    no: 'Q1',
                    scene: 'division_2by1_regroup' as const,
                    parts: [
                      '52 ÷ 2: 십의 자리 5÷2=2 하고 남은 1(10)에 일의 자리 2가 내려와',
                      '[     ]로 합체! →',
                      '52 ÷ 2 = [     ]',
                    ],
                    hint: showRoman
                      ? '힌트: 10 + 2 = 12, 그리고 12 ÷ 2 = 6!'
                      : 'Hint: 10 + 2 = 12, then 12 ÷ 2 = 6!',
                  },
                  {
                    no: 'Q2',
                    scene: 'division_remainder_rule_trap' as const,
                    parts: [
                      '□ ÷ 6 = 4 … ★ 에서 나머지(★)가 될 수 있는 가장 큰 수는?',
                      '[     ]',
                    ],
                    hint: showRoman
                      ? '힌트: 철칙! 나머지(na-meo-ji) < 나누는 수 6'
                      : 'Hint: Remainder must be strictly smaller than 6!',
                  },
                  {
                    no: 'Q3',
                    scene: 'division_3by1_zero_trap' as const,
                    parts: [
                      '612 ÷ 3: 십의 자리 1을 3으로 못 나눌 땐 몫 자리에 [   ]을 꼭 써서',
                      '612 ÷ 3 = [     ]!',
                    ],
                    hint: showRoman
                      ? '힌트: 중간 0 함정! 24가 아니라 세 자리 수예요.'
                      : 'Hint: Never leave the tens place empty — write 0!',
                  },
                  {
                    no: 'Q4',
                    scene: 'division_boss' as const,
                    parts: [
                      '검산 역추적: □ ÷ 5 = 14 … 3 일 때 처음 수 □는?',
                      '(5 × 14) + 3 = [     ]',
                    ],
                    hint: showRoman
                      ? '힌트: 검산 공식(geom-san): (나누는 수 × 몫) + 나머지'
                      : 'Hint: Multiply 5 × 14 first, then add 3!',
                  },
                ].map((q) => (
                  <div
                    key={q.no}
                    className="bg-white border border-slate-900 p-2.5 print:p-2 flex items-center gap-3 min-w-0"
                  >
                    <div className="w-20 h-[72px] print:w-[70px] print:h-[64px] border border-slate-900 bg-slate-50 overflow-hidden shrink-0">
                      <JollamanComicScene
                        sceneType={q.scene}
                        denominator={1}
                        numerator={1}
                        whole={0}
                      />
                    </div>
                    <div className="min-w-0 space-y-1 flex-1">
                      <div className="text-xs sm:text-[13px] print:text-[11px] font-bold text-slate-900 leading-relaxed flex flex-wrap items-center gap-x-1 gap-y-0.5 break-keep">
                        <span className="text-violet-700 mr-0.5">{q.no}.</span>
                        {q.parts.map((part, pIdx) => (
                          <span key={pIdx} className="inline-block whitespace-nowrap">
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

            {/* MISSION 4: Real Vertical Division, Verification & Story Problem (25점) */}
            <div className="border-2 border-slate-900 bg-rose-50/70 p-3 sm:p-4 print:p-3 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-game text-base sm:text-lg print:text-base text-slate-900 break-keep">
                  🔥 Mission 4 (25점): 세로셈 직접 계산 · 검산 · 문장제!
                </h2>
                <span className="text-xs print:text-[10.5px] font-bold text-rose-700 whitespace-nowrap">
                  Vertical Division, Check &amp; Word Problem
                </span>
              </div>

              {/* A. 3 Vertical Divisions */}
              <div className="grid grid-cols-1 sm:grid-cols-3 print:grid-cols-3 gap-2.5 print:gap-2">
                {[
                  { no: '①', divisor: 3, dividend: '75', sub: '내림 있는 두 자리' },
                  { no: '②', divisor: 2, dividend: '486', sub: '세 자리 나누기' },
                  { no: '③', divisor: 4, dividend: '29', sub: '몫과 나머지 구하기' },
                ].map((prob) => (
                  <div
                    key={prob.no}
                    className="bg-white border border-slate-900 p-3 print:p-2 flex flex-col justify-between gap-2 break-keep"
                  >
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-sky-800">{prob.no} {prob.sub}</span>
                    </div>
                    <div className="py-2 flex justify-center">
                      <VerticalDivBox divisor={prob.divisor} dividend={prob.dividend} />
                    </div>
                    <div className="h-12 border-t border-dashed border-slate-300 pt-1 text-[10px] text-slate-400 font-bold text-right">
                      몫: [    ] {prob.no === '③' ? '… [    ]' : ''}
                    </div>
                  </div>
                ))}
              </div>

              {/* B. Word Problem */}
              <div className="bg-white border border-slate-900 p-3 print:p-2.5 space-y-2 break-keep">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs print:text-[11px] font-bold text-emerald-800">
                    ④ 문장제 도전 &amp; 검산 확인 (Word Problem &amp; Verify)
                  </span>
                  <span className="text-[10.5px] font-bold text-slate-500">
                    Write division + check!
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] print:text-[11px] font-bold text-slate-900 leading-relaxed">
                  사과 <strong>47개</strong>를 한 상자에 <strong>3개씩</strong> 담으려고 합니다.
                  몇 상자에 담고 몇 개가 남을까요? 식을 쓰고 검산까지 해 보세요!{' '}
                  <span className="text-slate-600 font-normal">
                    (Pack 47 apples into boxes of 3 each.)
                  </span>
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 text-xs sm:text-sm print:text-xs font-bold text-slate-900 pt-0.5">
                  <div className="bg-slate-50 border border-slate-400 px-3 py-2 whitespace-nowrap">
                    나눗셈 식: 47 ÷ 3 = [     ] … [   ]
                  </div>
                  <div className="bg-emerald-50 border border-emerald-400 px-3 py-2 whitespace-nowrap">
                    검산 확인: (3 × [     ]) + [   ] = 47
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
                  <span>오려 쓰는 ‘3-2 나눗셈 수학포카’ 미니 카드 (6장)</span>
                  {showRoman && (
                    <span className="text-violet-700 text-xs whitespace-nowrap">
                      [su-hak-po-ka]
                    </span>
                  )}
                </h2>
                <span className="text-[11px] print:text-[10px] font-bold text-slate-600 break-keep">
                  점선을 따라 오려 한국어 나눗셈 핵심 규칙 카드로 복습하세요!
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 print:grid-cols-3 gap-2.5 sm:gap-3 print:gap-2.5">
                {cutoutCards.map((card) => {
                  const meta = DIVISION_META[card.id];
                  if (!meta) return null;
                  return (
                    <div
                      key={card.id}
                      className={`min-w-0 border-2 border-dashed border-slate-700 ${meta.pastelBg} p-2 sm:p-2.5 print:p-2 flex flex-col items-center text-center gap-1.5`}
                    >
                      <div className="w-full flex items-center justify-between text-[11px] print:text-[10px] font-bold text-slate-700">
                        <span className="font-mono-num">{card.cardCode.slice(-2)}</span>
                        <span className="font-mono-num text-sky-800 whitespace-nowrap">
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
            <div className="border-2 border-slate-900 bg-gradient-to-r from-amber-100 via-yellow-50 to-sky-100 p-4 print:p-3 flex flex-col sm:flex-row print:flex-row items-center justify-between gap-3">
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
                    “3-2 한국어 나눗셈 마스터 인증!”
                  </h3>
                  <p className="text-xs print:text-[10.5px] font-bold text-slate-700">
                    I Mastered Korean Division!{' '}
                    {showRoman && (
                      <span className="text-violet-700 inline-block">
                        [han-guk-eo na-nut-sem ma-seu-teo]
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
                  ✅ 강사 · 학부모용 정답지 &amp; 지도 가이드 (3-2 나눗셈)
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
                    <div>(1) → B (60 ÷ 3 = 20)</div>
                    <div>(2) → A (24 ÷ 4 = 6, 나누어떨어짐)</div>
                    <div>(3) → D (612 ÷ 3 = 204, 중간 0)</div>
                    <div>(4) → C (19 ÷ 4 = 4 … 3, 검산)</div>
                  </div>
                </div>

                <div className="bg-amber-50 border-2 border-slate-900 p-3 print:p-2 space-y-1 break-keep">
                  <div className="font-game text-sm sm:text-base print:text-sm text-amber-900">
                    2. Mission 2 정답 (읽기·쓰기 · 25점)
                  </div>
                  <div className="space-y-0.5 font-bold">
                    <div>1번 (60÷3=20): 육십 <strong>나누기</strong> 삼은 <strong>이십</strong></div>
                    <div>2번 (48÷2=24): 사십팔 나누기 이는 <strong>이십사</strong></div>
                    <div>3번 (23÷4=5…3): 이십삼 나누기 사는 <strong>몫</strong> 오, <strong>나머지</strong> 삼</div>
                  </div>
                </div>

                <div className="bg-violet-50 border-2 border-slate-900 p-3 print:p-2 space-y-1 break-keep">
                  <div className="font-game text-sm sm:text-base print:text-sm text-violet-900">
                    3. Mission 3 정답 (그림 빈칸 · 25점)
                  </div>
                  <div className="space-y-0.5 font-bold">
                    <div>Q1: 12로 합체 → 52 ÷ 2 = 26</div>
                    <div>Q2: 5 (나머지는 나누는 수 6보다 작아야 함)</div>
                    <div>Q3: 0을 꼭 써서 → 612 ÷ 3 = 204</div>
                    <div>Q4: (5 × 14) + 3 = 73</div>
                  </div>
                </div>

                <div className="bg-rose-50 border-2 border-slate-900 p-3 print:p-2 space-y-1 break-keep">
                  <div className="font-game text-sm sm:text-base print:text-sm text-rose-900">
                    4. Mission 4 정답 (세로셈·문장제 · 25점)
                  </div>
                  <div className="space-y-0.5 font-bold">
                    <div>① 75 ÷ 3 = 25 · ② 486 ÷ 2 = 243</div>
                    <div>③ 29 ÷ 4 = 7 … 1</div>
                    <div>④ 식: 47 ÷ 3 = 15 … 2 (15상자, 2개 남음)</div>
                    <div>④ 검산: (3 × 15) + 2 = 47</div>
                  </div>
                </div>
              </div>

              <div className="border-2 border-slate-900 bg-slate-50 p-3.5 print:p-2.5 space-y-2 break-keep">
                <h3 className="font-game text-base print:text-sm text-slate-900">
                  🧑‍🏫 한국어 강사 · 중도입국 학생 가정 지도 팁 3가지 (Coaching Tips)
                </h3>
                <ul className="space-y-1.5 text-xs print:text-[10.5px] font-bold text-slate-800 leading-relaxed list-disc pl-5">
                  <li>
                    <strong>‘몫 [목]’ 발음과 받침 지도:</strong> 한국어 수학에서 ‘몫’은 받침 ㄳ 때문에{' '}
                    <span className="text-sky-700">[목]</span>으로 읽습니다. 학생이 ‘나누기·몫·나머지’ 세 단어를 소리 내어 말한 뒤 식을 읽도록 해 주세요.
                  </li>
                  <li>
                    <strong>세로셈 방향 차이 짚기:</strong> 덧셈·뺄셈·곱셈은 모두 일의 자리(오른쪽)부터 계산하지만,{' '}
                    <span className="text-rose-700">나눗셈 세로셈(⟌)만 유일하게 큰 자리(왼쪽)부터</span> 시작한다는 점을 1쪽 카드 03번 그림으로 먼저 보여 주세요.
                  </li>
                  <li>
                    <strong>0 함정 &amp; 역돌리기 검산 습관화:</strong> 60÷3=2나 612÷3=24처럼 0을 빠뜨리는 실수가 가장 많습니다.{' '}
                    <span className="text-emerald-700">“답을 쓰면 무조건 곱하기로 다시 확인(검산)!”</span> 습관을 들이면 스스로 오답을 100% 찾아냅니다.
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

export default DivisionWorksheetView;
