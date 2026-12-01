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

interface GugudanWorksheetViewProps {
  cards: ConceptCard[];
  onBack: () => void;
}

interface GugudanCardMeta {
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

const GUGUDAN_META: Record<string, GugudanCardMeta> = {
  'gugu-01': {
    pastelBg: 'bg-amber-50',
    badgeTitleKo: '더하기 돌려 곱하기!',
    roman: 'deo-ha-gi → gop-ha-gi',
    english: 'addition turned into multiplication',
    storyKo: '똑같은 수를 여러 번 더하기(+) 귀찮아서 45° 돌리면 곱하기(×)!',
    storyEn: 'Rotate (+) by 45° to shortcut repeated addition!',
    traceItems: ['빈칸:', '2 + 2 + 2 =', '2 × [     ] = [     ]'],
    exampleExpr: '2 × 3 = 6',
    exampleReadKo: '이 삼은 육',
    exampleReadRoman: 'i sam-eun yuk',
  },
  'gugu-02': {
    pastelBg: 'bg-sky-50',
    badgeTitleKo: '몇 묶음, 몇 배 = ×!',
    roman: 'myeot muk-keum · myeot bae',
    english: 'groups of & times mean ×',
    storyKo: '‘3개씩 4묶음’도 3×4, ‘3의 4배’도 3×4! 둘 다 곱셈 짝꿍이에요.',
    storyEn: 'Both “4 groups of 3” and “4 times 3” mean 3 × 4!',
    traceItems: ['빈칸:', '3개씩 4묶음 =', '[     ] × [     ]'],
    exampleExpr: '3 × 4 = 12',
    exampleReadKo: '삼 사 십이',
    exampleReadRoman: 'sam sa sip-i',
  },
  'gugu-03': {
    pastelBg: 'bg-blue-50',
    badgeTitleKo: '2단 곱셈구구',
    roman: 'i-dan (2 times table)',
    english: 'skip count by 2 (even rhythm)',
    storyKo: '2, 4, 6, 8, 10… 끝자리가 모두 짝수라 2씩 점프하면 1초 컷!',
    storyEn: 'Jump by +2! Every answer ends in an even digit.',
    traceItems: ['이어 쓰기:', '2 - 4 - [   ] - [   ] - 10'],
    exampleExpr: '2 × 4 = 8',
    exampleReadKo: '이 사 팔',
    exampleReadRoman: 'i sa pal',
  },
  'gugu-04': {
    pastelBg: 'bg-indigo-50',
    badgeTitleKo: '3단 곱셈구구',
    roman: 'sam-dan (3 times table)',
    english: '3·6·9 game & +3 jump',
    storyKo: '삼·육·구(3, 6, 9) 리듬으로 앞 3개 클리어! 뒤에는 +3씩 점프!',
    storyEn: 'Start with 3-6-9 game, then keep jumping +3!',
    traceItems: ['이어 쓰기:', '3 - 6 - 9 - [   ] - 15'],
    exampleExpr: '3 × 5 = 15',
    exampleReadKo: '삼 오 십오',
    exampleReadRoman: 'sam o sip-o',
  },
  'gugu-05': {
    pastelBg: 'bg-emerald-50',
    badgeTitleKo: '4단 곱셈구구',
    roman: 'sa-dan (4 times table)',
    english: 'anchor 4×5 = 20 flag',
    storyKo: '중간 깃발 ‘사오 이십(4×5=20)’ 기준으로 위는 -4, 아래는 +4!',
    storyEn: 'Use 4×5=20 as your anchor: -4 above, +4 below!',
    traceItems: ['빈칸:', '4×5=20 →', '4×4=[   ], 4×6=[   ]'],
    exampleExpr: '4 × 5 = 20',
    exampleReadKo: '사 오 이십',
    exampleReadRoman: 'sa o i-sip',
  },
  'gugu-06': {
    pastelBg: 'bg-teal-50',
    badgeTitleKo: '5단 곱셈구구',
    roman: 'o-dan (5 times table)',
    english: '5 and 0 ending loop',
    storyKo: '홀수를 곱하면 끝자리 5, 짝수를 곱하면 끝자리 0이 반복돼요!',
    storyEn: 'Endings repeat 5, 0, 5, 0 every single step!',
    traceItems: ['빈칸:', '5 - 10 - [   ] - 20 - [   ]'],
    exampleExpr: '5 × 7 = 35',
    exampleReadKo: '오 칠 삼십오',
    exampleReadRoman: 'o chil sam-sip-o',
  },
  'gugu-07': {
    pastelBg: 'bg-sky-50',
    badgeTitleKo: '6단 곱셈구구',
    roman: 'yuk-dan (6 times table)',
    english: 'anchor 6×5 = 30 seesaw',
    storyKo: '시소 중심 ‘육오 삼십(6×5=30)’! 30-6=24, 30+6=36이 자동!',
    storyEn: 'Center 6×5=30! Go -6 for 24, +6 for 36!',
    traceItems: ['빈칸:', '6×5=30 →', '6×6 = [      ]'],
    exampleExpr: '6 × 5 = 30',
    exampleReadKo: '육 오 삼십',
    exampleReadRoman: 'yuk o sam-sip',
  },
  'gugu-08': {
    pastelBg: 'bg-amber-50',
    badgeTitleKo: '7단 곱셈구구',
    roman: 'chil-dan (7 times table)',
    english: '7-day calendar trick',
    storyKo: '일주일은 7일! 달력 세로줄 7→14→21→28을 외우고 7×5=35부터 +7!',
    storyEn: '1 week = 7 days! Follow Saturdays: 7, 14, 21, 28!',
    traceItems: ['달력 줄:', '7 - 14 - [   ] - [   ] - 35'],
    exampleExpr: '7 × 4 = 28',
    exampleReadKo: '칠 사 이십팔',
    exampleReadRoman: 'chil sa i-sip-pal',
  },
  'gugu-09': {
    pastelBg: 'bg-orange-50',
    badgeTitleKo: '8단 곱셈구구',
    roman: 'pal-dan (8 times table)',
    english: '8·6·4·2·0 ending combo',
    storyKo: '끝자리가 8·6·4·2·0으로 2씩 줄어들고, 8×5=40에서 한 바퀴 반복!',
    storyEn: 'Endings drop by 2 (8-6-4-2-0), anchored at 8×5=40!',
    traceItems: ['빈칸:', '8×5=40 →', '8×6 = [      ]'],
    exampleExpr: '8 × 5 = 40',
    exampleReadKo: '팔 오 사십',
    exampleReadRoman: 'pal o sa-sip',
  },
  'gugu-10': {
    pastelBg: 'bg-violet-50',
    badgeTitleKo: '9단 곱셈구구',
    roman: 'gu-dan (9 times table)',
    english: 'tens +1, ones -1 magic',
    storyKo: '내려갈수록 십의 자리는 +1, 일의 자리는 -1! 두 숫자 합은 항상 9!',
    storyEn: 'Tens go +1, ones go -1! Digits always add up to 9!',
    traceItems: ['빈칸:', '18 - 27 - [   ] - 45 - [   ]'],
    exampleExpr: '9 × 4 = 36',
    exampleReadKo: '구 사 삼십육',
    exampleReadRoman: 'gu sa sam-sim-nyuk',
  },
  'gugu-11': {
    pastelBg: 'bg-rose-50',
    badgeTitleKo: '1과 0 곱셈 함정',
    roman: '1-gwa 0 ham-jeong',
    english: '1 = mirror · 0 = black hole',
    storyKo: '1을 곱하면 거울처럼 그대로! 0을 곱하면 어떤 수든 한 방에 0!',
    storyEn: '×1 mirrors the same number; ×0 vanishes into 0!',
    traceItems: ['빈칸:', '7×1=[   ],', '7×0=[   ]'],
    exampleExpr: '8 × 0 = 0',
    exampleReadKo: '팔 영은 영',
    exampleReadRoman: 'pal yeong-eun yeong',
  },
  'gugu-12': {
    pastelBg: 'bg-yellow-50',
    badgeTitleKo: '곱셈표 대칭 마법',
    roman: 'gop-sem-pyo dae-ching',
    english: 'order swap (a×b = b×a)',
    storyKo: '앞뒤 숫자를 바꿔 곱해도(3×5 = 5×3) 값은 같아요! 외울 게 절반!',
    storyEn: 'Flipping the numbers gives the exact same answer!',
    traceItems: ['빈칸:', '3 × 5 = 5 × [   ] = [   ]'],
    exampleExpr: '3 × 5 = 5 × 3',
    exampleReadKo: '삼 오 십오 = 오 삼 십오',
    exampleReadRoman: 'sam o sip-o',
  },
  'gugu-13': {
    pastelBg: 'bg-purple-50',
    badgeTitleKo: '암기 치트키 1탄',
    roman: 'am-gi chi-teu-ki 1',
    english: 'fun Korean sound tricks!',
    storyKo: '5×2=10(오이), 6×6=36(삼겹살), 8×2=16(팔이 아파), 56=7×8!',
    storyEn: 'Memory rhymes: 5-6-7-8 → 56 = 7 × 8!',
    traceItems: ['빈칸:', '6×6=[   ],', '7×8=[   ]'],
    exampleExpr: '7 × 8 = 56',
    exampleReadKo: '칠 팔 오십육',
    exampleReadRoman: 'chil pal o-sim-nyuk',
  },
  'gugu-14': {
    pastelBg: 'bg-pink-50',
    badgeTitleKo: '암기 치트키 2탄',
    roman: 'am-gi chi-teu-ki 2',
    english: 'story rhymes for 6,7,8,9',
    storyKo: '6×7=42(사이), 7×7=49(사구), 8×8=64(육사라면), 9×9=81(구구콘)!',
    storyEn: '6×7=42 · 7×7=49 · 8×8=64 · 9×9=81!',
    traceItems: ['빈칸:', '6×7=[   ],', '8×8=[   ]'],
    exampleExpr: '8 × 8 = 64',
    exampleReadKo: '팔 팔 육십사',
    exampleReadRoman: 'pal pal yuk-sip-sa',
  },
  'gugu-15': {
    pastelBg: 'bg-indigo-50',
    badgeTitleKo: '같은 구구단 12·18',
    roman: 'gat-eun dap 12 · 18',
    english: 'pair teams making 12 & 18',
    storyKo: '2~9단에서 답이 12인 짝꿍(2×6, 3×4...)과 18인 짝꿍(2×9, 3×6...) 찾기!',
    storyEn: 'Find all pairs equal to 12 and 18!',
    traceItems: ['빈칸:', '12 = 2×[   ] = 3×[   ]'],
    exampleExpr: '2×6 = 3×4 = 12',
    exampleReadKo: '이 육 십이 = 삼 사 십이',
    exampleReadRoman: 'i yuk sip-i',
  },
  'gugu-16': {
    pastelBg: 'bg-rose-50',
    badgeTitleKo: '최종 보스 6·7·8·9단',
    roman: 'choe-jong bo-seu',
    english: 'final boss 4 combos',
    storyKo: '가장 많이 헷갈리는 6×7=42, 7×8=56, 8×8=64, 6×6=36 완전 정복!',
    storyEn: 'Master the toughest 4: 42, 56, 64, and 36!',
    traceItems: ['보스전:', '7×8=[   ],', '9×9=[   ]'],
    exampleExpr: '9 × 9 = 81',
    exampleReadKo: '구 구 팔십일',
    exampleReadRoman: 'gu gu pal-sip-il',
  },
};

const GroupDotsSvg: React.FC<{ groups: number; perGroup: number }> = ({
  groups,
  perGroup,
}) => (
  <div className="inline-flex flex-wrap items-center gap-1" aria-hidden="true">
    {Array.from({ length: groups }, (_, gIdx) => (
      <div
        key={gIdx}
        className="px-1 py-0.5 border border-slate-900 bg-amber-100 rounded flex items-center gap-0.5"
      >
        {Array.from({ length: perGroup }, (_, iIdx) => (
          <span
            key={iIdx}
            className="w-2 h-2 rounded-full bg-violet-600 inline-block"
          />
        ))}
      </div>
    ))}
  </div>
);

const GugudanCardBox: React.FC<{
  card: ConceptCard;
  meta: GugudanCardMeta;
  showRoman: boolean;
}> = ({ card, meta, showRoman }) => (
  <article
    className={`min-w-0 border-2 border-slate-900 ${meta.pastelBg} p-3 print:p-2.5 flex flex-col justify-between gap-2`}
  >
    {/* Header Badge */}
    <div className="w-full min-w-0 bg-white border border-slate-900 px-2.5 py-1.5 print:py-1">
      <div className="min-w-0 text-xs sm:text-[13px] print:text-[11px] font-bold leading-snug break-keep">
        <span className="text-violet-700 font-mono-num mr-1.5">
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

    {/* Blank + Example Chant */}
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
    <span>J-man수학 | haebol.com · 2-2 곱셈구구</span>
    <span className="font-mono-num shrink-0 whitespace-nowrap">
      Page {pageNum} / {totalPages}
    </span>
  </footer>
);

export const GugudanWorksheetView: React.FC<GugudanWorksheetViewProps> = ({
  cards,
  onBack,
}) => {
  const [showRoman, setShowRoman] = useState<boolean>(true);
  const [showKey, setShowKey] = useState<boolean>(true);

  const totalPages = showKey ? 8 : 7;

  const cardMap = useMemo(() => new Map(cards.map((c) => [c.id, c])), [cards]);

  const pickCards = (ids: string[]) =>
    ids.map((id) => cardMap.get(id)).filter((c): c is ConceptCard => Boolean(c));

  const page1Cards = useMemo(
    () => pickCards(['gugu-01', 'gugu-02', 'gugu-03', 'gugu-04']),
    [cardMap]
  );

  const page2Cards = useMemo(
    () =>
      pickCards([
        'gugu-05',
        'gugu-06',
        'gugu-07',
        'gugu-08',
        'gugu-09',
        'gugu-10',
      ]),
    [cardMap]
  );

  const page3Cards = useMemo(
    () =>
      pickCards([
        'gugu-11',
        'gugu-12',
        'gugu-13',
        'gugu-14',
        'gugu-15',
        'gugu-16',
      ]),
    [cardMap]
  );

  const cutoutCards = useMemo(
    () =>
      pickCards([
        'gugu-01',
        'gugu-05',
        'gugu-10',
        'gugu-11',
        'gugu-13',
        'gugu-16',
      ]),
    [cardMap]
  );

  const praiseCard = cardMap.get('gugu-17');

  return (
    <div className="min-h-screen bg-slate-200 print:bg-white text-slate-900 overflow-x-hidden">
      {/* Fixed Top Toolbar (Hidden in Print) */}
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
                2-2 곱셈구구 · 한국어 강사 &amp; 중도입국 가정용 학습지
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
              className="h-9 px-2.5 sm:px-4 border-2 border-slate-900 bg-violet-600 hover:bg-violet-700 text-white text-[11px] sm:text-xs font-bold inline-flex items-center gap-1 sm:gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="sm:hidden">인쇄/PDF</span>
              <span className="hidden sm:inline">인쇄 / PDF 저장</span>
            </button>
          </div>
        </div>
      </header>

      {/* Spacious A4 Portrait Workbook Stack */}
      <main className="max-w-[216mm] mx-auto py-3 sm:py-5 print:py-0 px-2 sm:px-4 print:px-0 space-y-5 sm:space-y-6 print:space-y-0">
        {/* ================================================================ */}
        {/* PAGE 1: COVER + KOREAN GUGUDAN CHANT RULE + BASICS & 2·3단       */}
        {/* ================================================================ */}
        <section className="worksheet-page w-full overflow-hidden bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 print:p-0 flex flex-col justify-between gap-3 print:gap-2">
          <div className="space-y-3 print:space-y-2.5 min-w-0">
            {/* Masthead */}
            <div className="border-2 border-slate-900 bg-gradient-to-r from-indigo-600 via-violet-600 to-amber-500 text-white p-3.5 print:p-2.5 flex flex-col sm:flex-row print:flex-row sm:items-center print:items-center justify-between gap-2.5">
              <div className="min-w-0">
                <div className="text-[11px] print:text-[10px] font-bold tracking-wide text-yellow-200 break-keep">
                  한국어 강사 · 중도입국 학생 가정용 | Korean Math Bridge
                </div>
                <h1 className="font-game text-2xl sm:text-3xl print:text-2xl leading-tight break-keep">
                  2-2 곱셈구구{' '}
                  {showRoman && (
                    <span className="text-yellow-200 text-lg">[gop-sem-gu-gu]</span>
                  )}{' '}
                  · Multiplication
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

            {/* Korean Gugudan Chant Rule Banner */}
            <div className="border-2 border-slate-900 bg-amber-100 p-3 print:p-2.5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-game text-base print:text-sm text-slate-900 break-keep">
                  💡 한국어 구구단 노래 리듬 규칙 (Korean Times Table Chant!)
                </span>
                <span className="px-2 py-0.5 bg-white border border-slate-900 text-[11px] font-bold text-rose-700 whitespace-nowrap">
                  [앞 수] + [뒤 수] + [답]!
                </span>
              </div>

              <p className="text-xs sm:text-[13px] print:text-[11px] font-body text-slate-900 leading-relaxed break-keep">
                한국어는 ‘곱하기·는’을 생략하고 <strong>한자어 리듬</strong>으로 외워요!
                한 자리 답(1~9)에는 <strong>은/는</strong>이 붙고(예: 2×3=6 →{' '}
                <strong className="whitespace-nowrap">
                  이 삼은 육{showRoman ? ' [i sam-eun yuk]' : ''}
                </strong>
                ), 두 자리 답은 바로 이어 말해요(예: 3×4=12 →{' '}
                <strong className="whitespace-nowrap">
                  삼 사 십이{showRoman ? ' [sam sa sip-i]' : ''}
                </strong>
                ).
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5 pt-0.5">
                {[
                  { ko: '곱셈 (×)', roman: 'gop-sem', en: 'multiplication', bg: 'bg-white' },
                  { ko: '몇 묶음', roman: 'myeot muk-keum', en: 'groups of', bg: 'bg-blue-50' },
                  { ko: '몇 배', roman: 'myeot bae', en: 'times', bg: 'bg-orange-50' },
                  { ko: '~단', roman: '~dan', en: 'times table', bg: 'bg-violet-50' },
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
                const meta = GUGUDAN_META[card.id];
                if (!meta) return null;
                return (
                  <GugudanCardBox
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
        {/* PAGE 2: 4단 ~ 9단 (6 CARDS IN SPACIOUS 2x3 GRID)                 */}
        {/* ================================================================ */}
        <section className="worksheet-page w-full overflow-hidden bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 print:p-0 flex flex-col justify-between gap-3 print:gap-2">
          <div className="space-y-3 print:space-y-2.5 min-w-0">
            <div className="border-2 border-slate-900 bg-emerald-100 px-3 py-2 print:py-1.5 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-game text-base sm:text-lg print:text-base text-slate-900 break-keep">
                PART 2 · 4단 ~ 9단 공략법{' '}
                {showRoman && (
                  <span className="text-xs font-body font-bold text-violet-700 inline-block">
                    [sa-dan ~ gu-dan gong-nyak]
                  </span>
                )}
              </h2>
              <span className="text-[11px] font-bold text-slate-700">
                4× ~ 9× Anchor Tricks &amp; Patterns
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-3 print:gap-2">
              {page2Cards.map((card) => {
                const meta = GUGUDAN_META[card.id];
                if (!meta) return null;
                return (
                  <GugudanCardBox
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
        {/* PAGE 3: TRAPS, SYMMETRY, CHEAT CODES & FINAL BOSS (6 CARDS)      */}
        {/* ================================================================ */}
        <section className="worksheet-page w-full overflow-hidden bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 print:p-0 flex flex-col justify-between gap-3 print:gap-2">
          <div className="space-y-3 print:space-y-2.5 min-w-0">
            <div className="border-2 border-slate-900 bg-violet-100 px-3 py-2 print:py-1.5 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-game text-base sm:text-lg print:text-base text-slate-900 break-keep">
                PART 3 · 0·1 함정 · 곱셈표 대칭 · 암기 치트키{' '}
                {showRoman && (
                  <span className="text-xs font-body font-bold text-violet-700 inline-block">
                    [ham-jeong · dae-ching · chi-teu-ki]
                  </span>
                )}
              </h2>
              <span className="text-[11px] font-bold text-slate-700">
                Traps, Symmetry &amp; Memory Rhymes
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-3 print:gap-2">
              {page3Cards.map((card) => {
                const meta = GUGUDAN_META[card.id];
                if (!meta) return null;
                return (
                  <GugudanCardBox
                    key={card.id}
                    card={card}
                    meta={meta}
                    showRoman={showRoman}
                  />
                );
              })}
            </div>
          </div>

          <PageFooter pageNum={3} totalPages={totalPages} />
        </section>

        {/* ================================================================ */}
        {/* PAGE 4: FULL 2~9 TIMES TABLE + KOREAN CHANT & PRONUNCIATION GUIDE*/}
        {/* ================================================================ */}
        <section className="worksheet-page w-full overflow-hidden bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 print:p-0 flex flex-col justify-between gap-3 print:gap-2">
          <div className="space-y-3.5 print:space-y-2.5 min-w-0">
            <div className="border-2 border-slate-900 bg-sky-100 px-3 py-2 print:py-1.5 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-game text-base sm:text-lg print:text-base text-slate-900 break-keep">
                PART 4 · 2~9단 한눈에 구구단표 &amp; 한국어 발음 가이드
              </h2>
              <span className="text-[11px] font-bold text-slate-700">
                Full 2–9 Chart &amp; Korean Rhythm Reference
              </span>
            </div>

            {/* 2~9 Full Times Table Grid */}
            <div className="border-2 border-slate-900 bg-white overflow-x-auto">
              <table className="w-full border-collapse text-center text-xs sm:text-sm print:text-[11px] font-mono-num">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="py-1.5 px-1 border border-slate-700 font-game">×</th>
                    {[2, 3, 4, 5, 6, 7, 8, 9].map((dan) => (
                      <th key={dan} className="py-1.5 px-1 border border-slate-700 font-game">
                        {dan}단
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((mul) => {
                    const isAnchor = mul === 5;
                    return (
                      <tr
                        key={mul}
                        className={isAnchor ? 'bg-amber-100 font-bold' : 'even:bg-slate-50'}
                      >
                        <th className="py-1.5 px-1 border border-slate-300 bg-slate-100 text-slate-900 font-bold">
                          ×{mul}
                        </th>
                        {[2, 3, 4, 5, 6, 7, 8, 9].map((dan) => (
                          <td
                            key={dan}
                            className={`py-1.5 px-1 border border-slate-300 ${
                              isAnchor
                                ? 'text-rose-700 font-bold'
                                : dan === mul
                                ? 'bg-violet-50 font-bold text-violet-900'
                                : 'text-slate-900'
                            }`}
                          >
                            {dan * mul}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-[11px] print:text-[10px] font-bold text-slate-700 break-keep">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 bg-amber-100 border border-slate-900 inline-block" />
                노란 가로줄(×5)은 모든 단의 중간 깃발!
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 bg-violet-50 border border-slate-900 inline-block" />
                보라색 칸(2×2, 3×3…)은 대칭 중심선!
              </span>
            </div>

            {/* KSL Korean Chant & Pronunciation Caution Box */}
            <div className="border-2 border-slate-900 bg-amber-50 p-3 print:p-2.5 space-y-2.5 break-keep">
              <h3 className="font-game text-sm sm:text-base print:text-sm text-slate-900">
                🗣️ 중도입국 학생을 위한 한국어 구구단 읽기 3포인트
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 print:grid-cols-3 gap-2 text-xs print:text-[10px]">
                <div className="bg-white border border-slate-900 p-2.5 space-y-1">
                  <div className="font-bold text-violet-800">① 한 자리 답 → ‘은/는’ 연결</div>
                  <div className="text-slate-700 font-bold">
                    2×1=2 → 이 <u>일은</u> 이{' '}
                    {showRoman ? '[i il-eun i]' : ''}
                  </div>
                  <div className="text-slate-700 font-bold">
                    3×3=9 → 삼 <u>삼은</u> 구{' '}
                    {showRoman ? '[sam sam-eun gu]' : ''}
                  </div>
                </div>

                <div className="bg-white border border-slate-900 p-2.5 space-y-1">
                  <div className="font-bold text-emerald-800">② 두 자리 답 → 바로 이어 읽기</div>
                  <div className="text-slate-700 font-bold">
                    4×5=20 → 사 오 이십{' '}
                    {showRoman ? '[sa o i-sip]' : ''}
                  </div>
                  <div className="text-slate-700 font-bold">
                    9×9=81 → 구 구 팔십일{' '}
                    {showRoman ? '[gu gu pal-sip-il]' : ''}
                  </div>
                </div>

                <div className="bg-white border border-slate-900 p-2.5 space-y-1">
                  <div className="font-bold text-rose-700">③ 헷갈리는 발음 주의!</div>
                  <div className="text-slate-700 font-bold">
                    4×4=16 → 사 사 <strong>십육</strong> [sim-nyuk]
                  </div>
                  <div className="text-slate-700 font-bold">
                    7×8=56 → 칠 팔 <strong>오십육</strong> [o-sim-nyuk]
                  </div>
                </div>
              </div>
            </div>
          </div>

          <PageFooter pageNum={4} totalPages={totalPages} />
        </section>

        {/* ================================================================ */}
        {/* PAGE 5: PRACTICE PART 1 — MISSION 1 (MATCH) & MISSION 2 (CHANT)  */}
        {/* ================================================================ */}
        <section className="worksheet-page w-full overflow-hidden bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 print:p-0 flex flex-col justify-between gap-3 print:gap-2">
          <div className="space-y-4 print:space-y-3 min-w-0">
            {/* Battle Header */}
            <div className="border-2 border-slate-900 bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-3.5 print:p-2.5 flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <h2 className="font-game text-lg sm:text-2xl print:text-xl leading-tight break-keep">
                  PART 5 · J-man 구구단 실전 연습 (1){' '}
                  {showRoman && (
                    <span className="text-yellow-200 text-xs sm:text-sm inline-block">
                      [sil-jeon yeon-seup]
                    </span>
                  )}
                </h2>
                <p className="text-xs print:text-[11px] text-emerald-50 font-bold break-keep">
                  Mission 1 &amp; Mission 2 · 알맞은 식을 선으로 잇고 한국어 리듬으로 써 보세요!
                </p>
              </div>
              <div className="bg-white text-slate-900 border-2 border-slate-900 px-3 py-1.5 font-game text-sm sm:text-base shrink-0 whitespace-nowrap">
                점수 (Score): _______ / 100점
              </div>
            </div>

            {/* MISSION 1: Match Groups & Anchors (25점) */}
            <div className="border-2 border-slate-900 bg-sky-50/70 p-3 sm:p-4 print:p-3 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <h3 className="font-game text-base sm:text-lg print:text-base text-slate-900 break-keep">
                  ⚔️ Mission 1 (25점): 그림·단서와 알맞은 구구단을 선으로 이으세요!
                </h3>
                <span className="text-xs print:text-[10.5px] font-bold text-slate-600 whitespace-nowrap">
                  Match each clue with its answer
                </span>
              </div>

              <div className="grid grid-cols-[1.08fr_20px_1fr] sm:grid-cols-[1fr_56px_1fr] print:grid-cols-[1fr_48px_1fr] items-stretch gap-2">
                <div className="space-y-3 print:space-y-2.5 min-w-0 flex flex-col justify-between">
                  {[
                    {
                      label: '(1) 3개씩 4묶음',
                      en: '4 groups of 3',
                      node: <GroupDotsSvg groups={4} perGroup={3} />,
                    },
                    {
                      label: '(2) 4단 중간 깃발 4×5',
                      en: '4 times table ×5 anchor',
                      node: (
                        <span className="px-2 py-1 bg-emerald-100 border border-slate-900 font-mono-num text-xs font-bold whitespace-nowrap">
                          4 × 5
                        </span>
                      ),
                    },
                    {
                      label: '(3) 0 블랙홀! 7 × 0',
                      en: 'anything times zero',
                      node: (
                        <span className="px-2 py-1 bg-rose-100 border border-slate-900 font-mono-num text-xs font-bold whitespace-nowrap">
                          7 × 0
                        </span>
                      ),
                    },
                    {
                      label: '(4) 5·6·7·8 순서 보스!',
                      en: '56 = 7 × 8 trick',
                      node: (
                        <span className="px-2 py-1 bg-violet-100 border border-slate-900 font-mono-num text-xs font-bold whitespace-nowrap">
                          7 × 8
                        </span>
                      ),
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="w-full min-w-0 min-h-[70px] print:min-h-[60px] bg-white border border-slate-900 px-2.5 py-2 flex items-center justify-between gap-2"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2.5 min-w-0 flex-1">
                        <div className="shrink-0">{item.node}</div>
                        <div className="min-w-0">
                          <div className="text-xs print:text-[11px] font-bold text-slate-900 leading-snug break-keep">
                            {item.label}
                          </div>
                          <div className="text-[10.5px] print:text-[9.5px] text-slate-600 leading-tight">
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
                    { tag: 'A', val: '0', ko: '칠 영은 영', rom: 'chil yeong-eun yeong' },
                    { tag: 'B', val: '12', ko: '삼 사 십이', rom: 'sam sa sip-i' },
                    { tag: 'C', val: '56', ko: '칠 팔 오십육', rom: 'chil pal o-sim-nyuk' },
                    { tag: 'D', val: '20', ko: '사 오 이십', rom: 'sa o i-sip' },
                  ].map((opt) => (
                    <div
                      key={opt.tag}
                      className="w-full min-w-0 min-h-[70px] print:min-h-[60px] bg-white border border-slate-900 px-2.5 py-2 flex items-center gap-2"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-violet-600 shrink-0" />
                      <div className="min-w-0 flex-1 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <span className="font-mono-num text-xs font-bold text-slate-500">
                          {opt.tag}.
                        </span>
                        <span className="font-game text-lg print:text-base text-slate-900">
                          {opt.val}
                        </span>
                        <div className="min-w-0 text-[11px] print:text-[10px] font-bold break-keep">
                          <span className="text-slate-900 whitespace-nowrap">{opt.ko}</span>{' '}
                          {showRoman && (
                            <span className="text-violet-700 inline-block">[{opt.rom}]</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* MISSION 2: Korean Gugudan Chant Reading & Writing (25점) */}
            <div className="border-2 border-slate-900 bg-amber-50/80 p-3 sm:p-4 print:p-3 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-game text-base sm:text-lg print:text-base text-slate-900 break-keep">
                  ✍️ Mission 2 (25점): 한국어 구구단 리듬으로 읽기 &amp; 쓰기
                </h3>
                <span className="text-xs print:text-[10.5px] font-bold text-rose-700 whitespace-nowrap">
                  1자리 답은 ‘은/는’, 2자리 답은 바로 이어 쓰기!
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 print:gap-2">
                {[
                  {
                    num: '예시',
                    expr: '2 × 3 = 6',
                    hint: '이 삼은 육',
                    rom: 'i sam-eun yuk',
                    isExample: true,
                  },
                  {
                    num: '1번',
                    expr: '3 × 3 = 9',
                    hint: '(       ) (         ) (       )',
                    rom: 'sam sam-eun gu',
                    isExample: false,
                  },
                  {
                    num: '2번',
                    expr: '6 × 7 = 42',
                    hint: '(       ) (       ) (            )',
                    rom: 'yuk chil sa-sip-i',
                    isExample: false,
                  },
                  {
                    num: '3번',
                    expr: '8 × 8 = 64',
                    hint: '(       ) (       ) (            )',
                    rom: 'pal pal yuk-sip-sa',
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
                      <span className="font-game text-lg sm:text-xl print:text-lg text-slate-900 whitespace-nowrap">
                        {q.expr}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0 text-right space-y-0.5">
                      <div className="text-sm sm:text-base print:text-sm font-bold text-slate-900 whitespace-nowrap">
                        {q.hint}
                      </div>
                      {showRoman && (
                        <div className="text-[11px] print:text-[10px] text-violet-700 font-bold">
                          [{q.rom}]
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <PageFooter pageNum={5} totalPages={totalPages} />
        </section>

        {/* ================================================================ */}
        {/* PAGE 6: PRACTICE PART 2 — MISSION 3 (COMIC BLANKS) & MISSION 4 (PARTNERS/BOSS) */}
        {/* ================================================================ */}
        <section className="worksheet-page w-full overflow-hidden bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 print:p-0 flex flex-col justify-between gap-3 print:gap-2">
          <div className="space-y-4 print:space-y-3 min-w-0">
            {/* MISSION 3: Comic-Guided Fill-in-the-Blanks (25점) */}
            <div className="border-2 border-slate-900 bg-violet-50/70 p-3 sm:p-4 print:p-3 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-game text-base sm:text-lg print:text-base text-slate-900 break-keep">
                  🧩 Mission 3 (25점): 그림을 보고 알맞은 빈칸을 채우세요!
                </h2>
                <span className="text-xs print:text-[10.5px] font-bold text-slate-600 whitespace-nowrap">
                  Fill in the blanks using the tricks
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2 print:gap-1.5">
                {[
                  {
                    no: 'Q1',
                    scene: 'gugudan_turn_plus' as const,
                    parts: ['3 + 3 + 3 + 3 + 3 =', '3 × [     ] = [     ]'],
                    hint: '같은 수를 5번 더했어요! (3 added 5 times)',
                  },
                  {
                    no: 'Q2',
                    scene: 'gugudan_one_zero' as const,
                    parts: ['거울과 블랙홀:', '9 × 1 = [     ],', '9 × 0 = [     ]'],
                    hint: '1을 곱하면 그대로, 0을 곱하면 블랙홀!',
                  },
                  {
                    no: 'Q3',
                    scene: 'gugudan_9' as const,
                    parts: ['9단 규칙 (십+1, 일-1):', '9×3=27 →', '9×4=[     ], 9×5=[     ]'],
                    hint: '두 자리 숫자의 합은 언제나 9!',
                  },
                  {
                    no: 'Q4',
                    scene: 'gugudan_cheat_1' as const,
                    parts: ['치트키 출동!', '6 × 6 = [     ] (삼겹살),', '8 × 2 = [     ] (팔이 아파)'],
                    hint: '6×6=육육 삼십육 · 8×2=팔이 아파 십육!',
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
                      <div className="text-xs sm:text-[13px] print:text-[11px] font-bold text-slate-900 leading-relaxed flex flex-wrap items-center gap-x-1.5 gap-y-0.5 break-keep">
                        <span className="text-violet-700">{q.no}.</span>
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

            {/* MISSION 4: Equal-Answer Partners, Boss 4 & Word Problem (25점) */}
            <div className="border-2 border-slate-900 bg-rose-50/70 p-3 sm:p-4 print:p-3 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-game text-base sm:text-lg print:text-base text-slate-900 break-keep">
                  🔥 Mission 4 (25점): 같은 답 짝꿍 찾기 · 보스 4대장 · 문장제!
                </h2>
                <span className="text-xs print:text-[10.5px] font-bold text-rose-700 whitespace-nowrap">
                  Pairs for 12 &amp; 18, Boss 4, Word Problem
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2.5 print:gap-2">
                {/* 1. Same Answer Pairs (12 & 18) */}
                <div className="bg-white border border-slate-900 p-3 print:p-2 space-y-2 break-keep">
                  <div className="text-xs print:text-[11px] font-bold text-indigo-800">
                    ① 2~9단 중 같은 답이 되는 짝꿍 4개 쓰기! (1단 제외)
                  </div>
                  <div className="space-y-1.5 text-xs sm:text-sm print:text-xs font-bold text-slate-900">
                    <div>
                      답 <strong>12</strong>:{' '}
                      <span className="whitespace-nowrap">
                        2×[   ], 3×[   ], 4×[   ], 6×[   ]
                      </span>
                    </div>
                    <div>
                      답 <strong>18</strong>:{' '}
                      <span className="whitespace-nowrap">
                        2×[   ], 3×[   ], 6×[   ], 9×[   ]
                      </span>
                    </div>
                  </div>
                </div>

                {/* 2. Boss 4 */}
                <div className="bg-white border border-slate-900 p-3 print:p-2 space-y-2 break-keep">
                  <div className="text-xs print:text-[11px] font-bold text-rose-700">
                    ② 마의 4대장 보스 5초 컷! (Boss 4)
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 text-sm print:text-xs font-bold font-mono-num text-slate-900">
                    <div className="bg-slate-50 border border-slate-300 px-2 py-1 whitespace-nowrap">
                      6 × 7 = [     ]
                    </div>
                    <div className="bg-slate-50 border border-slate-300 px-2 py-1 whitespace-nowrap">
                      7 × 8 = [     ]
                    </div>
                    <div className="bg-slate-50 border border-slate-300 px-2 py-1 whitespace-nowrap">
                      8 × 8 = [     ]
                    </div>
                    <div className="bg-slate-50 border border-slate-300 px-2 py-1 whitespace-nowrap">
                      9 × 9 = [     ]
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Korean Word Problem */}
              <div className="bg-white border border-slate-900 p-3 print:p-2 space-y-1.5 break-keep">
                <div className="text-xs sm:text-[13px] print:text-[11px] font-bold text-slate-900">
                  ③ 문장제: 사탕이 한 봉지에 <strong>4개씩</strong>, 모두{' '}
                  <strong>6봉지</strong> 있습니다. 사탕은 모두 몇 개일까요?
                </div>
                <div className="text-[11px] print:text-[9.5px] text-slate-600 font-bold">
                  (4 candies per bag, 6 bags in total. How many candies?)
                </div>
                <div className="pt-1 text-xs sm:text-sm print:text-xs font-bold text-slate-900 flex flex-wrap items-center gap-2">
                  <span className="whitespace-nowrap">
                    식: [     ] × [     ] = [     ]개
                  </span>
                  <span className="text-slate-500 whitespace-nowrap">
                    (읽기: [       ] [       ] [          ]개)
                  </span>
                </div>
              </div>
            </div>
          </div>

          <PageFooter pageNum={6} totalPages={totalPages} />
        </section>

        {/* ================================================================ */}
        {/* PAGE 7: CUTOUT MINI PHOTOCARDS (6 LARGE) + MASTERY CERTIFICATE   */}
        {/* ================================================================ */}
        <section className="worksheet-page w-full overflow-hidden bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 print:p-0 flex flex-col justify-between gap-3 print:gap-2">
          <div className="space-y-4 print:space-y-3 min-w-0">
            {/* Cutout Mini Photocards (3x2) */}
            <div className="border-2 border-slate-900 bg-amber-50/70 p-3 sm:p-4 print:p-3 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-game text-base sm:text-lg print:text-base text-slate-900 inline-flex flex-wrap items-center gap-1.5 break-keep">
                  <Scissors className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>오려 쓰는 ‘2-2 곱셈구구 수학포카’ 미니 카드 (6장)</span>
                  {showRoman && (
                    <span className="text-violet-700 text-xs whitespace-nowrap">
                      [su-hak-po-ka]
                    </span>
                  )}
                </h2>
                <span className="text-[11px] print:text-[10px] font-bold text-slate-600 break-keep">
                  점선을 따라 오려 한국어 구구단 암기 카드로 복습하세요!
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 print:grid-cols-3 gap-2.5 sm:gap-3 print:gap-2.5">
                {cutoutCards.map((card) => {
                  const meta = GUGUDAN_META[card.id];
                  if (!meta) return null;
                  return (
                    <div
                      key={card.id}
                      className={`min-w-0 border-2 border-dashed border-slate-700 ${meta.pastelBg} p-2 sm:p-2.5 print:p-2 flex flex-col items-center text-center gap-1.5`}
                    >
                      <div className="w-full flex items-center justify-between text-[11px] print:text-[10px] font-bold text-slate-700">
                        <span className="font-mono-num">{card.cardCode.slice(-2)}</span>
                        <span className="font-mono-num text-violet-700 whitespace-nowrap">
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
            <div className="border-2 border-slate-900 bg-gradient-to-r from-amber-100 via-yellow-50 to-emerald-100 p-4 print:p-3 flex flex-col sm:flex-row print:flex-row items-center justify-between gap-3">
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
                    “2-2 한국어 곱셈구구 마스터 인증!”
                  </h3>
                  <p className="text-xs print:text-[10.5px] font-bold text-slate-700">
                    I Mastered Korean Multiplication Tables!{' '}
                    {showRoman && (
                      <span className="text-violet-700 inline-block">
                        [gop-sem-gu-gu ma-seu-teo]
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

          <PageFooter pageNum={7} totalPages={totalPages} />
        </section>

        {/* ================================================================ */}
        {/* PAGE 8 (OPTIONAL): TEACHER / PARENT ANSWER KEY & COACHING GUIDE  */}
        {/* ================================================================ */}
        {showKey && (
          <section className="worksheet-page w-full overflow-hidden bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 print:p-0 flex flex-col justify-between gap-3 print:gap-2">
            <div className="space-y-3.5 print:space-y-2.5 min-w-0">
              <div className="border-2 border-slate-900 bg-emerald-700 text-white p-3.5 print:p-2.5">
                <h2 className="font-game text-lg sm:text-2xl print:text-xl leading-tight break-keep">
                  ✅ 강사 · 학부모용 정답지 &amp; 지도 가이드 (2-2 곱셈구구)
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
                    <div>(1) → B (3×4 = 12, 삼 사 십이)</div>
                    <div>(2) → D (4×5 = 20, 사 오 이십)</div>
                    <div>(3) → A (7×0 = 0, 칠 영은 영)</div>
                    <div>(4) → C (7×8 = 56, 칠 팔 오십육)</div>
                  </div>
                </div>

                <div className="bg-amber-50 border-2 border-slate-900 p-3 print:p-2 space-y-1 break-keep">
                  <div className="font-game text-sm sm:text-base print:text-sm text-amber-900">
                    2. Mission 2 정답 (구구단 읽기·쓰기 · 25점)
                  </div>
                  <div className="space-y-0.5 font-bold">
                    <div>
                      1번 (3×3=9): <strong>삼 삼은 구</strong>{' '}
                      {showRoman ? '[sam sam-eun gu]' : ''}
                    </div>
                    <div>
                      2번 (6×7=42): <strong>육 칠 사십이</strong>{' '}
                      {showRoman ? '[yuk chil sa-sip-i]' : ''}
                    </div>
                    <div>
                      3번 (8×8=64): <strong>팔 팔 육십사</strong>{' '}
                      {showRoman ? '[pal pal yuk-sip-sa]' : ''}
                    </div>
                  </div>
                </div>

                <div className="bg-violet-50 border-2 border-slate-900 p-3 print:p-2 space-y-1 break-keep">
                  <div className="font-game text-sm sm:text-base print:text-sm text-violet-900">
                    3. Mission 3 정답 (그림 빈칸 · 25점)
                  </div>
                  <div className="space-y-0.5 font-bold">
                    <div>Q1: 3 × 5 = 15</div>
                    <div>Q2: 9 × 1 = 9, 9 × 0 = 0</div>
                    <div>Q3: 9 × 4 = 36, 9 × 5 = 45</div>
                    <div>Q4: 6 × 6 = 36, 8 × 2 = 16</div>
                  </div>
                </div>

                <div className="bg-rose-50 border-2 border-slate-900 p-3 print:p-2 space-y-1 break-keep">
                  <div className="font-game text-sm sm:text-base print:text-sm text-rose-900">
                    4. Mission 4 정답 (짝꿍·보스·문장제 · 25점)
                  </div>
                  <div className="space-y-0.5 font-bold">
                    <div>① 12: 2×6, 3×4, 4×3, 6×2 · 18: 2×9, 3×6, 6×3, 9×2</div>
                    <div>② 6×7=42 · 7×8=56 · 8×8=64 · 9×9=81</div>
                    <div>③ 4 × 6 = 24개 (사 육 이십사개)</div>
                  </div>
                </div>
              </div>

              <div className="border-2 border-slate-900 bg-slate-50 p-3.5 print:p-2.5 space-y-2 break-keep">
                <h3 className="font-game text-base print:text-sm text-slate-900">
                  🧑‍🏫 한국어 강사 · 중도입국 학생 가정 지도 팁 3가지 (Coaching Tips)
                </h3>
                <ul className="space-y-1.5 text-xs print:text-[10.5px] font-bold text-slate-800 leading-relaxed list-disc pl-5">
                  <li>
                    <strong>한국어 리듬(은/는) 익숙해지기:</strong> 영어는 “two times three is six”처럼 문장으로 말하지만, 한국어는{' '}
                    <span className="text-violet-700">“이 삼은 육 / 사 오 이십”</span>처럼 3박자 노래로 외워야 계산 속도가 빨라집니다.
                  </li>
                  <li>
                    <strong>한자어 수 고정 지도:</strong> 구구단은 절대 “둘 셋은 여섯”으로 읽지 않고{' '}
                    <span className="text-rose-700">100% 한자어(일·이·삼·사·오·육·칠·팔·구)</span>로만 읽습니다. 16(십육[심뉵]), 56(오십육[오심뉵]) 발음도 함께 짚어 주세요.
                  </li>
                  <li>
                    <strong>×5 깃발과 대칭표 활용:</strong> 4~9단이 어렵다면 4쪽 곱셈표에서 노란색(×5)과 보라색 대칭선만 먼저 익혀도 외울 개수가 절반으로 줄어듭니다.
                  </li>
                </ul>
              </div>
            </div>

            <PageFooter pageNum={8} totalPages={totalPages} />
          </section>
        )}
      </main>
    </div>
  );
};

export default GugudanWorksheetView;
