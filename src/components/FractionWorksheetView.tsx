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
import { RichFractionText } from './RichFractionText';

interface FractionWorksheetViewProps {
  cards: ConceptCard[];
  onBack: () => void;
}

interface CardBilingualMeta {
  pastelBg: string;
  badgeTitleKo: string;
  roman: string;
  english: string;
  storyKo: string;
  storyEn: string;
  traceItems: string[];
  exampleFrac: string;
  exampleReadKo: string;
  exampleReadRoman: string;
}

const CARD_META: Record<string, CardBilingualMeta> = {
  'frac-sp1': {
    pastelBg: 'bg-amber-50',
    badgeTitleKo: '분수 · 분모 · 분자',
    roman: 'bun-su · bun-mo · bun-ja',
    english: 'fraction / denominator · numerator',
    storyKo: '아래에서 받쳐 주는 엄마(분모), 위에서 어부바 아기(분자)!',
    storyEn: 'Bottom Mom (denominator) carries Top Baby (numerator)!',
    traceItems: ['따라 쓰기:', '분모 (          )', '분자 (          )'],
    exampleFrac: '[[1/4]]',
    exampleReadKo: '사분의 일',
    exampleReadRoman: 'sa-bun-ui il',
  },
  'frac-sp2-count': {
    pastelBg: 'bg-sky-50',
    badgeTitleKo: '개수 세기 분수',
    roman: 'gae-su se-gi bun-su',
    english: 'counting parts of a whole',
    storyKo: '전체 6개(아래) 중에 내가 4개(위)를 고르면 6분의 4!',
    storyEn: 'Pick 4 out of 6 total items!',
    traceItems: ['빈칸:', '6개 중 4개 →', '(      )분의 (      )'],
    exampleFrac: '[[4/6]]',
    exampleReadKo: '육분의 사',
    exampleReadRoman: 'yuk-bun-ui sa',
  },
  'frac-01': {
    pastelBg: 'bg-emerald-50',
    badgeTitleKo: '묶음의 분수',
    roman: 'muk-keum-ui bun-su',
    english: 'fraction of equal groups',
    storyKo: '낱개가 아니라 똑같이 나눈 3묶음 중 2묶음으로 세어요!',
    storyEn: 'Count the equal bundles, not single pieces!',
    traceItems: ['빈칸:', '3묶음 중 2묶음 =', '[[2/3]] (            )'],
    exampleFrac: '[[2/3]]',
    exampleReadKo: '삼분의 이',
    exampleReadRoman: 'sam-bun-ui i',
  },
  'frac-trap': {
    pastelBg: 'bg-rose-50',
    badgeTitleKo: '똑같이 나누기 함정',
    roman: 'ttok-gat-i na-nu-gi ham-jeong',
    english: 'equal-parts rule trap!',
    storyKo: '조각 크기가 다르면 사기 피자! 분수가 될 수 없어요.',
    storyEn: 'Unequal slices? TRAP! Not a valid fraction.',
    traceItems: ['체크:', '크기가 똑같아야 분수!', '[  O  /  X  ]'],
    exampleFrac: '[[1/3]]',
    exampleReadKo: '삼분의 일 (똑같이 셋)',
    exampleReadRoman: 'sam-bun-ui il',
  },
  'frac-14': {
    pastelBg: 'bg-indigo-50',
    badgeTitleKo: '단위분수 레고',
    roman: 'dan-wi-bun-su',
    english: 'unit fraction (numerator = 1)',
    storyKo: '5분의 1 레고 블록 3개가 딸깍 합체하면 5분의 3!',
    storyEn: 'Three 1/5 unit blocks snap together to make 3/5!',
    traceItems: ['빈칸:', '[[3/5]]은 [[1/5]]이', '[      ]개!'],
    exampleFrac: '[[3/5]]',
    exampleReadKo: '오분의 삼',
    exampleReadRoman: 'o-bun-ui sam',
  },
  'frac-02': {
    pastelBg: 'bg-teal-50',
    badgeTitleKo: '전체의 분수만큼',
    roman: 'jeon-che-ui bun-su-man-keum',
    english: 'fraction of a set (÷ then ×)',
    storyKo: '① 분모로 나누고(10÷5=2) ② 분자만큼 곱해요(2×3=6)!',
    storyEn: 'Step 1: Divide by bottom · Step 2: Multiply by top!',
    traceItems: ['빈칸:', '10 ÷ 5 = [    ]', '[    ] × 3 = [    ]'],
    exampleFrac: '[[3/5]]',
    exampleReadKo: '10의 오분의 삼 = 6',
    exampleReadRoman: 'sib-ui o-bun-ui sam',
  },
  'frac-03': {
    pastelBg: 'bg-sky-50',
    badgeTitleKo: '진분수',
    roman: 'jin-bun-su',
    english: 'proper fraction (< 1)',
    storyKo: '분자가 분모보다 작은 날씬한 비율! 언제나 1보다 작아요.',
    storyEn: 'Top < Bottom — always smaller than 1!',
    traceItems: ['따라 쓰기:', '진분수', '(                )'],
    exampleFrac: '[[3/5]]',
    exampleReadKo: '오분의 삼',
    exampleReadRoman: 'o-bun-ui sam',
  },
  'frac-04': {
    pastelBg: 'bg-orange-50',
    badgeTitleKo: '가분수',
    roman: 'ga-bun-su',
    english: 'improper fraction (≥ 1)',
    storyKo: '분자가 분모와 같거나 더 큰 대두 분수! 1 이상이에요.',
    storyEn: 'Big-head fraction! Top ≥ Bottom (1 or more).',
    traceItems: ['따라 쓰기:', '가분수', '(                )'],
    exampleFrac: '[[6/5]]',
    exampleReadKo: '오분의 육',
    exampleReadRoman: 'o-bun-ui yuk',
  },
  'frac-05': {
    pastelBg: 'bg-emerald-50',
    badgeTitleKo: '1과 같은 분수',
    roman: 'il-gwa gat-eun bun-su',
    english: 'fraction equal to 1',
    storyKo: '분자와 분모가 똑같으면 자연수 1로 변신해요!',
    storyEn: 'When top equals bottom, the fraction equals 1!',
    traceItems: ['빈칸:', '[[4/4]] =', '[      ]'],
    exampleFrac: '[[4/4]]',
    exampleReadKo: '사분의 사 = 일',
    exampleReadRoman: 'sa-bun-ui sa = il',
  },
  'frac-06': {
    pastelBg: 'bg-violet-50',
    badgeTitleKo: '대분수',
    roman: 'dae-bun-su',
    english: 'mixed number (whole + proper)',
    storyKo: '자연수와 진분수가 나란히 서 있는 분수예요.',
    storyEn: 'A whole number and a proper fraction side-by-side!',
    traceItems: ['따라 쓰기:', '대분수', '(                )'],
    exampleFrac: '[[1|1/4]]',
    exampleReadKo: '일과 사분의 일',
    exampleReadRoman: 'il-gwa sa-bun-ui il',
  },
  'frac-07': {
    pastelBg: 'bg-amber-50',
    badgeTitleKo: '대분수 → 가분수',
    roman: 'dae-bun-su → ga-bun-su',
    english: 'mixed to improper',
    storyKo: '분모는 그대로! (분모 × 자연수) + 분자로 합체해요.',
    storyEn: 'Keep bottom! (Bottom × Whole) + Top!',
    traceItems: ['빈칸:', '[[1|2/3]] = [[?/3]]', '→ 분자 [      ]'],
    exampleFrac: '[[5/3]]',
    exampleReadKo: '삼분의 오',
    exampleReadRoman: 'sam-bun-ui o',
  },
  'frac-08': {
    pastelBg: 'bg-teal-50',
    badgeTitleKo: '가분수 → 대분수',
    roman: 'ga-bun-su → dae-bun-su',
    english: 'improper to mixed',
    storyKo: '분자÷분모! 몫은 자연수 자리, 나머지는 분자 자리!',
    storyEn: 'Divide! Quotient in front, remainder on top!',
    traceItems: ['빈칸:', '7 ÷ 2 =', '몫[    ] 나머지[    ]'],
    exampleFrac: '[[3|1/2]]',
    exampleReadKo: '삼과 이분의 일',
    exampleReadRoman: 'sam-gwa i-bun-ui il',
  },
  'frac-09': {
    pastelBg: 'bg-sky-50',
    badgeTitleKo: '분모 같을 때 비교',
    roman: 'bun-mo gat-eul ttae bi-gyo',
    english: 'comparing same denominator',
    storyKo: '앞 자연수 먼저 비교! 자연수가 같으면 분자가 큰 쪽 승!',
    storyEn: 'Compare whole numbers first, then numerators!',
    traceItems: ['크기 비교:', '[[2|3/5]]', '[    ]', '[[1|4/5]]'],
    exampleFrac: '[[2|3/5]]',
    exampleReadKo: '이와 오분의 삼',
    exampleReadRoman: 'i-wa o-bun-ui sam',
  },
  'frac-10': {
    pastelBg: 'bg-yellow-50',
    badgeTitleKo: '대분수·가분수 비교',
    roman: 'dae-bun-su · ga-bun-su bi-gyo',
    english: 'mixed vs improper compare',
    storyKo: '둘 다 가분수로 통일하면 분자만 보고 쉽게 비교해요!',
    storyEn: 'Convert both to improper — compare tops fast!',
    traceItems: ['빈칸:', '[[1|3/4]] = [[?/4]]', '→ 분자 [      ]'],
    exampleFrac: '[[7/4]]',
    exampleReadKo: '사분의 칠',
    exampleReadRoman: 'sa-bun-ui chil',
  },
  'frac-11': {
    pastelBg: 'bg-indigo-50',
    badgeTitleKo: '분수와 수직선',
    roman: 'bun-su-wa su-jik-seon',
    english: 'fractions on a number line',
    storyKo: '0~1 사이 칸 수 = 분모, 0부터 이동한 칸 = 분자!',
    storyEn: '0 to 1 spaces = denominator; jumps = numerator!',
    traceItems: ['따라 쓰기:', '수직선', '(                )'],
    exampleFrac: '[[2/3]]',
    exampleReadKo: '삼분의 이',
    exampleReadRoman: 'sam-bun-ui i',
  },
  'frac-12': {
    pastelBg: 'bg-emerald-50',
    badgeTitleKo: '대분수와 수직선',
    roman: 'dae-bun-su-wa su-jik-seon',
    english: 'mixed numbers on number line',
    storyKo: '자연수 1만큼 크게 점프한 뒤, 작은 칸을 세어요!',
    storyEn: 'Big hop to whole 1, then count mini steps!',
    traceItems: ['빈칸:', '1 + [[1/3]] =', '[          ]'],
    exampleFrac: '[[1|1/3]]',
    exampleReadKo: '일과 삼분의 일',
    exampleReadRoman: 'il-gwa sam-bun-ui il',
  },
  'frac-13': {
    pastelBg: 'bg-rose-50',
    badgeTitleKo: '수직선 함정 주의',
    roman: 'su-jik-seon ham-jeong',
    english: 'number line denominator trap!',
    storyKo: '전체 끝까지 세면 속아요! 분모는 꼭 0~1 사이 칸 수만!',
    storyEn: 'Do not count to the end! Count ONLY 0 to 1!',
    traceItems: ['함정 체크:', '0~1 사이 4칸', '→ 분모 [      ]'],
    exampleFrac: '[[5/4]]',
    exampleReadKo: '사분의 오',
    exampleReadRoman: 'sa-bun-ui o',
  },
  'frac-boss': {
    pastelBg: 'bg-purple-50',
    badgeTitleKo: '최종 보스 줄 세우기',
    roman: 'jul se-u-gi',
    english: 'ordering mixed & improper',
    storyKo: '전부 분모가 같은 가분수로 변신시켜 작은 수부터 정렬!',
    storyEn: 'Turn all into /4 improper fractions and sort!',
    traceItems: ['순서 빈칸:', '[[4/4]] < [[?/4]] < [[9/4]]'],
    exampleFrac: '[[9/4]]',
    exampleReadKo: '사분의 구',
    exampleReadRoman: 'sa-bun-ui gu',
  },
};

const MiniPieSvg: React.FC<{
  n: number;
  d: number;
  size?: number;
}> = ({ n, d, size = 44 }) => {
  const pies = Math.max(1, Math.ceil(n / d));
  return (
    <div className="inline-flex items-center gap-1 shrink-0" aria-hidden="true">
      {Array.from({ length: pies }, (_, pIdx) => {
        const fillCount = Math.max(0, Math.min(d, n - pIdx * d));
        return (
          <svg key={pIdx} width={size} height={size} viewBox="0 0 80 80" className="shrink-0">
            <circle cx="40" cy="40" r="34" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.4" />
            {Array.from({ length: d }, (_, sIdx) => {
              const a1 = (sIdx * 2 * Math.PI) / d - Math.PI / 2;
              const a2 = ((sIdx + 1) * 2 * Math.PI) / d - Math.PI / 2;
              const x1 = 40 + 34 * Math.cos(a1);
              const y1 = 40 + 34 * Math.sin(a1);
              const x2 = 40 + 34 * Math.cos(a2);
              const y2 = 40 + 34 * Math.sin(a2);
              const largeArc = a2 - a1 > Math.PI ? 1 : 0;
              return (
                <path
                  key={sIdx}
                  d={`M40,40 L${x1.toFixed(1)},${y1.toFixed(1)} A34,34 0 ${largeArc},1 ${x2.toFixed(
                    1
                  )},${y2.toFixed(1)} Z`}
                  fill={sIdx < fillCount ? '#F59E0B' : '#F8FAFC'}
                  stroke="#0F172A"
                  strokeWidth="1.6"
                />
              );
            })}
          </svg>
        );
      })}
    </div>
  );
};

const MiniBarSvg: React.FC<{ n: number; d: number }> = ({ n, d }) => (
  <div className="inline-flex items-center gap-0.5 shrink-0" aria-hidden="true">
    {Array.from({ length: d }, (_, i) => (
      <span
        key={i}
        className={`w-4 h-5 border border-slate-900 ${
          i < n ? 'bg-violet-500' : 'bg-white'
        }`}
      />
    ))}
  </div>
);

const NumberLineQuizSvg: React.FC = () => (
  <svg
    viewBox="0 0 420 76"
    className="w-full max-w-[420px] h-auto block"
    aria-label="0부터 2까지 4등분된 수직선"
  >
    {/* Base line */}
    <line x1="24" y1="42" x2="396" y2="42" stroke="#0F172A" strokeWidth="2.5" />
    <polygon points="396,37 408,42 396,47" fill="#0F172A" />

    {/* 0 to 2 with 4 equal subdivisions per unit (8 steps total) */}
    {Array.from({ length: 9 }, (_, i) => {
      const x = 32 + i * 44;
      const isWhole = i % 4 === 0;
      const wholeVal = i / 4;
      return (
        <g key={i}>
          <line
            x1={x}
            y1={isWhole ? 30 : 35}
            x2={x}
            y2={isWhole ? 54 : 49}
            stroke="#0F172A"
            strokeWidth={isWhole ? 2.8 : 1.8}
          />
          {isWhole && (
            <text
              x={x}
              y="69"
              textAnchor="middle"
              fontSize="13"
              fontWeight="900"
              fill="#0F172A"
            >
              {wholeVal}
            </text>
          )}
        </g>
      );
    })}

    {/* Marker A at 3/4 (i = 3 -> x = 164) */}
    <circle cx="164" cy="42" r="5.5" fill="#EA580C" stroke="#0F172A" strokeWidth="1.8" />
    <rect x="150" y="6" width="28" height="20" rx="4" fill="#FFEDD5" stroke="#EA580C" strokeWidth="1.6" />
    <text x="164" y="20" textAnchor="middle" fontSize="12" fontWeight="900" fill="#9A3412">
      ㉠
    </text>

    {/* Marker B at 6/4 = 1 2/4 (i = 6 -> x = 296) */}
    <circle cx="296" cy="42" r="5.5" fill="#7C3AED" stroke="#0F172A" strokeWidth="1.8" />
    <rect x="282" y="6" width="28" height="20" rx="4" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1.6" />
    <text x="296" y="20" textAnchor="middle" fontSize="12" fontWeight="900" fill="#5B21B6">
      ㉡
    </text>
  </svg>
);

const ConceptCardBox: React.FC<{
  card: ConceptCard;
  meta: CardBilingualMeta;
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

    {/* Comic + Bilingual Explanation */}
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

    {/* Spacious Trace / Blank + Example Reading (atomic spans prevent bracket split) */}
    <div className="bg-white border border-slate-400 px-2.5 py-1.5 print:py-1 flex flex-wrap items-center justify-between gap-1.5 text-[11px] print:text-[10px] min-w-0">
      <span className="font-bold text-slate-900 inline-flex flex-wrap items-center gap-x-1 gap-y-0.5 min-w-0 break-keep">
        {meta.traceItems.map((chunk, idx) => (
          <span key={idx} className="whitespace-nowrap">
            <RichFractionText text={chunk} small />
          </span>
        ))}
      </span>
      <span className="max-w-full px-2 py-0.5 border border-slate-900 bg-amber-100 font-bold inline-flex flex-wrap items-center gap-x-1 gap-y-0.5 text-left break-keep">
        <RichFractionText text={meta.exampleFrac} small />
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
    <span>J-man수학 | haebol.com · 3-2 분수</span>
    <span className="font-mono-num shrink-0 whitespace-nowrap">
      Page {pageNum} / {totalPages}
    </span>
  </footer>
);

export const FractionWorksheetView: React.FC<FractionWorksheetViewProps> = ({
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
    () => pickCards(['frac-sp1', 'frac-sp2-count', 'frac-01', 'frac-trap']),
    [cardMap]
  );

  const page2Cards = useMemo(
    () =>
      pickCards([
        'frac-14',
        'frac-02',
        'frac-03',
        'frac-04',
        'frac-05',
        'frac-06',
      ]),
    [cardMap]
  );

  const page3Cards = useMemo(
    () =>
      pickCards([
        'frac-07',
        'frac-08',
        'frac-09',
        'frac-10',
        'frac-11',
        'frac-12',
      ]),
    [cardMap]
  );

  const page4Cards = useMemo(
    () => pickCards(['frac-13', 'frac-boss']),
    [cardMap]
  );

  const cutoutCards = useMemo(
    () =>
      pickCards([
        'frac-sp1',
        'frac-trap',
        'frac-14',
        'frac-03',
        'frac-04',
        'frac-06',
      ]),
    [cardMap]
  );

  const praiseCard = cardMap.get('frac-praise');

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
                3-2 분수 · 한국어 강사 &amp; 중도입국 가정용 학습지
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

      {/* Spacious A4 Portrait Workbook Stack (7p Student / 8p w/ Teacher-Parent Key) */}
      <main className="max-w-[216mm] mx-auto py-3 sm:py-5 print:py-0 px-2 sm:px-4 print:px-0 space-y-5 sm:space-y-6 print:space-y-0">
        {/* ================================================================ */}
        {/* PAGE 1: COVER + KOREAN READING RULE + CORE CONCEPTS (PART 1)     */}
        {/* ================================================================ */}
        <section className="worksheet-page w-full overflow-hidden bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 print:p-0 flex flex-col justify-between gap-3 print:gap-2">
          <div className="space-y-3 print:space-y-2.5 min-w-0">
            {/* Masthead */}
            <div className="border-2 border-slate-900 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-orange-500 text-white p-3.5 print:p-2.5 flex flex-col sm:flex-row print:flex-row sm:items-center print:items-center justify-between gap-2.5">
              <div className="min-w-0">
                <div className="text-[11px] print:text-[10px] font-bold tracking-wide text-yellow-200 break-keep">
                  한국어 강사 · 중도입국 학생 가정용 | Korean Math Bridge
                </div>
                <h1 className="font-game text-2xl sm:text-3xl print:text-2xl leading-tight break-keep">
                  3-2 분수 {showRoman && <span className="text-yellow-200 text-lg">[bun-su]</span>} · Fractions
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

            {/* Korean Fraction Core Rule & KSL Number Tip */}
            <div className="border-2 border-slate-900 bg-amber-100 p-3 print:p-2.5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-game text-base print:text-sm text-slate-900 break-keep">
                  💡 한국어 분수 읽기 핵심 규칙 (Korean Fraction Reading Order!)
                </span>
                <span className="px-2 py-0.5 bg-white border border-slate-900 text-[11px] font-bold text-rose-700 whitespace-nowrap">
                  English와 반대 순서! (Reverse Order!)
                </span>
              </div>

              <p className="text-xs sm:text-[13px] print:text-[11px] font-body text-slate-900 leading-relaxed break-keep">
                영어는 <strong>분자(위)</strong>부터 읽지만(two-thirds), 한국어는{' '}
                <strong>[분모(아래) + 분의{showRoman ? ' (bun-ui)' : ''} + 분자(위)]</strong> 순서로 읽어요!
                예) <RichFractionText text="[[2/3]]" small /> →{' '}
                <strong className="whitespace-nowrap">
                  3분의 2{showRoman ? ' [sam-bun-ui i]' : ''}
                </strong>{' '}
                <span className="whitespace-nowrap">(two-thirds)</span>
              </p>

              <div className="bg-white border border-slate-900 px-2.5 py-1.5 text-[11.5px] print:text-[10.5px] font-bold text-slate-900 break-keep">
                🚨 중도입국 학생 주의: ‘하나·둘·셋’이 아니라{' '}
                <strong>한자어 숫자(일·이·삼·사·오·육·칠·팔·구)</strong>로 읽어요!{' '}
                <span className="text-slate-600">(Read with Sino-Korean numbers)</span>
              </div>

              {/* Clean Printable Vocabulary Boxes */}
              <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-1.5 pt-0.5">
                {[
                  { ko: '분수', roman: 'bun-su', en: 'fraction', bg: 'bg-white' },
                  { ko: '분모 (아래)', roman: 'bun-mo', en: 'denominator', bg: 'bg-blue-50' },
                  { ko: '분자 (위)', roman: 'bun-ja', en: 'numerator', bg: 'bg-orange-50' },
                  { ko: '~분의 ~', roman: '~bun-ui ~', en: 'reading order', bg: 'bg-violet-50' },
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
                const meta = CARD_META[card.id];
                if (!meta) return null;
                return (
                  <ConceptCardBox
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
        {/* PAGE 2: CONCEPT PART 2 (6 CARDS IN SPACIOUS 2x3 GRID)            */}
        {/* ================================================================ */}
        <section className="worksheet-page w-full overflow-hidden bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 print:p-0 flex flex-col justify-between gap-3 print:gap-2">
          <div className="space-y-3 print:space-y-2.5 min-w-0">
            <div className="border-2 border-slate-900 bg-sky-100 px-3 py-2 print:py-1.5 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-game text-base sm:text-lg print:text-base text-slate-900 break-keep">
                PART 2 · 단위분수 &amp; 분수의 종류{' '}
                {showRoman && (
                  <span className="text-xs font-body font-bold text-violet-700 inline-block">
                    [dan-wi-bun-su · jin-bun-su · ga-bun-su · dae-bun-su]
                  </span>
                )}
              </h2>
              <span className="text-[11px] font-bold text-slate-700">
                Unit Fractions, Proper, Improper &amp; Mixed Numbers
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-3 print:gap-2">
              {page2Cards.map((card) => {
                const meta = CARD_META[card.id];
                if (!meta) return null;
                return (
                  <ConceptCardBox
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
        {/* PAGE 3: CONCEPT PART 3 (6 CARDS IN SPACIOUS 2x3 GRID)            */}
        {/* ================================================================ */}
        <section className="worksheet-page w-full overflow-hidden bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 print:p-0 flex flex-col justify-between gap-3 print:gap-2">
          <div className="space-y-3 print:space-y-2.5 min-w-0">
            <div className="border-2 border-slate-900 bg-emerald-100 px-3 py-2 print:py-1.5 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-game text-base sm:text-lg print:text-base text-slate-900 break-keep">
                PART 3 · 분수 변신 · 크기 비교 · 수직선{' '}
                {showRoman && (
                  <span className="text-xs font-body font-bold text-violet-700 inline-block">
                    [byeon-sin · bi-gyo · su-jik-seon]
                  </span>
                )}
              </h2>
              <span className="text-[11px] font-bold text-slate-700">
                Conversions, Comparisons &amp; Number Line
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-3 print:gap-2">
              {page3Cards.map((card) => {
                const meta = CARD_META[card.id];
                if (!meta) return null;
                return (
                  <ConceptCardBox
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
        {/* PAGE 4: TRAP/BOSS + FRACTION FAMILY CHEAT SHEET + READING TABLE  */}
        {/* ================================================================ */}
        <section className="worksheet-page w-full overflow-hidden bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 print:p-0 flex flex-col justify-between gap-3 print:gap-2">
          <div className="space-y-3 print:space-y-2.5 min-w-0">
            <div className="border-2 border-slate-900 bg-rose-100 px-3 py-2 print:py-1.5 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-game text-base sm:text-lg print:text-base text-slate-900 break-keep">
                PART 4 · 함정 탈출 &amp; 한눈에 총정리{' '}
                {showRoman && (
                  <span className="text-xs font-body font-bold text-violet-700 inline-block">
                    [ham-jeong tal-chul · chong-jeong-ri]
                  </span>
                )}
              </h2>
              <span className="text-[11px] font-bold text-slate-700">
                Final Boss, Family Cheat Sheet &amp; Number Reading Table
              </span>
            </div>

            {/* Remaining 2 Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-3 print:gap-2">
              {page4Cards.map((card) => {
                const meta = CARD_META[card.id];
                if (!meta) return null;
                return (
                  <ConceptCardBox
                    key={card.id}
                    card={card}
                    meta={meta}
                    showRoman={showRoman}
                  />
                );
              })}
            </div>

            {/* Fraction Family 3-Type Cheat Sheet */}
            <div className="border-2 border-slate-900 bg-slate-900 text-white p-3 print:p-2.5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-game text-base print:text-sm text-yellow-300 break-keep">
                  📌 분수 패밀리 3종 비교 치트시트 (Fraction Family Cheat Sheet)
                </h3>
                {showRoman && (
                  <span className="text-[11px] text-slate-300 font-mono-num">
                    [jin-bun-su vs ga-bun-su vs dae-bun-su]
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 print:grid-cols-3 gap-2.5 print:gap-2 text-slate-900">
                {[
                  {
                    title: '진분수',
                    roman: 'jin-bun-su',
                    en: 'Proper Fraction',
                    rule: '분자 < 분모 (1보다 작아요 < 1)',
                    frac: '[[3/5]]',
                    read: '오분의 삼',
                    readRom: 'o-bun-ui sam',
                    pieN: 3,
                    pieD: 5,
                    bg: 'bg-sky-50',
                  },
                  {
                    title: '가분수',
                    roman: 'ga-bun-su',
                    en: 'Improper Fraction',
                    rule: '분자 ≥ 분모 (1과 같거나 커요 ≥ 1)',
                    frac: '[[6/5]]',
                    read: '오분의 육',
                    readRom: 'o-bun-ui yuk',
                    pieN: 6,
                    pieD: 5,
                    bg: 'bg-orange-50',
                  },
                  {
                    title: '대분수',
                    roman: 'dae-bun-su',
                    en: 'Mixed Number',
                    rule: '자연수 + 진분수 (1보다 커요 > 1)',
                    frac: '[[1|1/4]]',
                    read: '일과 사분의 일',
                    readRom: 'il-gwa sa-bun-ui il',
                    pieN: 5,
                    pieD: 4,
                    bg: 'bg-violet-50',
                  },
                ].map((fam) => (
                  <div
                    key={fam.title}
                    className={`border-2 border-white ${fam.bg} p-2.5 print:p-2 flex flex-col items-center text-center gap-1.5 break-keep`}
                  >
                    <MiniPieSvg n={fam.pieN} d={fam.pieD} size={42} />
                    <div className="space-y-0.5 min-w-0">
                      <div className="text-sm print:text-xs font-bold">
                        {fam.title}{' '}
                        {showRoman && (
                          <span className="text-violet-700 text-xs whitespace-nowrap">
                            ({fam.roman})
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] print:text-[9.5px] font-bold text-slate-700">
                        {fam.en}
                      </div>
                      <div className="text-[11px] print:text-[9.5px] font-bold text-slate-600">
                        {fam.rule}
                      </div>
                      <div className="pt-0.5 text-xs print:text-[10.5px] font-bold text-slate-900">
                        예) <RichFractionText text={fam.frac} small />{' '}
                        <span className="whitespace-nowrap">{fam.read}</span>{' '}
                        {showRoman && (
                          <span className="text-violet-700 whitespace-nowrap">
                            [{fam.readRom}]
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sino-Korean Number & Fraction Reading Table */}
            <div className="border-2 border-slate-900 bg-amber-50 p-3 print:p-2.5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-game text-sm sm:text-base print:text-sm text-slate-900 break-keep">
                  📖 한자어 숫자 &amp; 자주 쓰는 분수 읽기표 (Sino-Korean Reading Table)
                </h3>
                <span className="text-[11px] font-bold text-rose-700 whitespace-nowrap">
                  분모 + 분의 + 분자
                </span>
              </div>

              <div className="grid grid-cols-5 sm:grid-cols-10 print:grid-cols-10 gap-1 text-center">
                {[
                  ['1', '일', 'il'],
                  ['2', '이', 'i'],
                  ['3', '삼', 'sam'],
                  ['4', '사', 'sa'],
                  ['5', '오', 'o'],
                  ['6', '육', 'yuk'],
                  ['7', '칠', 'chil'],
                  ['8', '팔', 'pal'],
                  ['9', '구', 'gu'],
                  ['10', '십', 'sip'],
                ].map(([num, ko, rom]) => (
                  <div
                    key={num}
                    className="bg-white border border-slate-900 py-1 px-0.5 text-[11px] print:text-[10px] font-bold"
                  >
                    <span className="font-mono-num text-violet-700 mr-0.5">{num}</span>
                    <span>{ko}</span>
                    {showRoman && (
                      <div className="text-[9.5px] print:text-[8.5px] text-slate-500">[{rom}]</div>
                    )}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 print:grid-cols-3 gap-1.5 text-[11px] print:text-[10px] font-bold">
                {[
                  { f: '[[1/2]]', ko: '이분의 일', rom: 'i-bun-ui il', en: '1/2' },
                  { f: '[[2/3]]', ko: '삼분의 이', rom: 'sam-bun-ui i', en: '2/3' },
                  { f: '[[3/4]]', ko: '사분의 삼', rom: 'sa-bun-ui sam', en: '3/4' },
                  { f: '[[3/5]]', ko: '오분의 삼', rom: 'o-bun-ui sam', en: '3/5' },
                  { f: '[[6/5]]', ko: '오분의 육', rom: 'o-bun-ui yuk', en: '6/5' },
                  { f: '[[1|1/4]]', ko: '일과 사분의 일', rom: 'il-gwa sa-bun-ui il', en: '1 1/4' },
                ].map((ex) => (
                  <div
                    key={ex.en}
                    className="bg-white border border-slate-400 px-2 py-1 flex items-center gap-1.5 min-w-0 break-keep"
                  >
                    <RichFractionText text={ex.f} small />
                    <div className="min-w-0 leading-tight">
                      <div className="text-slate-900 whitespace-nowrap">{ex.ko}</div>
                      {showRoman && (
                        <div className="text-[9.5px] text-violet-700">[{ex.rom}]</div>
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
        {/* PAGE 5: PRACTICE PART 1 — MISSION 1 (MATCH) & MISSION 2 (READ)   */}
        {/* ================================================================ */}
        <section className="worksheet-page w-full overflow-hidden bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 print:p-0 flex flex-col justify-between gap-3 print:gap-2">
          <div className="space-y-4 print:space-y-3 min-w-0">
            {/* Battle Header */}
            <div className="border-2 border-slate-900 bg-gradient-to-r from-emerald-500 to-teal-600 text-white p-3.5 print:p-2.5 flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <h2 className="font-game text-lg sm:text-2xl print:text-xl leading-tight break-keep">
                  PART 5 · J-man 분수 실전 연습 (1){' '}
                  {showRoman && (
                    <span className="text-yellow-200 text-xs sm:text-sm inline-block">
                      [sil-jeon yeon-seup]
                    </span>
                  )}
                </h2>
                <p className="text-xs print:text-[11px] text-emerald-50 font-bold break-keep">
                  Mission 1 &amp; Mission 2 · 선을 긋고 손글씨로 직접 써 보세요!
                </p>
              </div>
              <div className="bg-white text-slate-900 border-2 border-slate-900 px-3 py-1.5 font-game text-sm sm:text-base shrink-0 whitespace-nowrap">
                점수 (Score): _______ / 100점
              </div>
            </div>

            {/* MISSION 1: Match Visuals with Lines (25점) */}
            <div className="border-2 border-slate-900 bg-sky-50/70 p-3 sm:p-4 print:p-3 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <h3 className="font-game text-base sm:text-lg print:text-base text-slate-900 break-keep">
                  ⚔️ Mission 1 (25점): 그림·장면과 알맞은 분수를 선으로 이으세요!
                </h3>
                <span className="text-xs print:text-[10.5px] font-bold text-slate-600 whitespace-nowrap">
                  Draw a line to match {showRoman ? '[seon it-gi]' : ''}
                </span>
              </div>

              <div className="grid grid-cols-[1.08fr_20px_1fr] sm:grid-cols-[1fr_56px_1fr] print:grid-cols-[1fr_48px_1fr] items-stretch gap-2">
                {/* Left Visuals */}
                <div className="space-y-3 print:space-y-2.5 min-w-0 flex flex-col justify-between">
                  {[
                    {
                      label: '(1) 똑같이 4조각 중 3조각',
                      en: '3 out of 4 equal slices',
                      node: <MiniPieSvg n={3} d={4} size={40} />,
                    },
                    {
                      label: '(2) [[1/5]] 레고 3개 합체!',
                      en: '3 blocks of unit 1/5',
                      node: <MiniBarSvg n={3} d={5} />,
                    },
                    {
                      label: '(3) 자연수 1과 [[1/4]] 대분수',
                      en: '1 whole and 1/4 mixed',
                      node: <MiniPieSvg n={5} d={4} size={32} />,
                    },
                    {
                      label: '(4) 0~1이 4칸 · 5칸째',
                      en: '5th tick (0~1 is 4 steps)',
                      node: (
                        <div className="w-12 h-11 border border-slate-900 bg-white overflow-hidden shrink-0">
                          <JollamanComicScene
                            sceneType="numberline_boss_trap"
                            denominator={4}
                            numerator={5}
                            whole={1}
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
                            <RichFractionText text={item.label} small />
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

                {/* Middle Line-Drawing Space */}
                <div className="h-full flex flex-col items-center justify-around py-4 text-xs text-slate-400 font-bold select-none">
                  <span>···</span>
                  <span>···</span>
                  <span>···</span>
                  <span>···</span>
                </div>

                {/* Right Shuffled Targets */}
                <div className="space-y-3 print:space-y-2.5 min-w-0 flex flex-col justify-between">
                  {[
                    {
                      tag: 'A',
                      frac: '[[1|1/4]]',
                      ko: '일과 사분의 일',
                      roman: 'il-gwa sa-bun-ui il',
                      en: 'one and 1/4',
                    },
                    {
                      tag: 'B',
                      frac: '[[3/4]]',
                      ko: '사분의 삼',
                      roman: 'sa-bun-ui sam',
                      en: 'three-fourths',
                    },
                    {
                      tag: 'C',
                      frac: '[[5/4]]',
                      ko: '사분의 오',
                      roman: 'sa-bun-ui o',
                      en: 'five-fourths',
                    },
                    {
                      tag: 'D',
                      frac: '[[3/5]]',
                      ko: '오분의 삼',
                      roman: 'o-bun-ui sam',
                      en: 'three-fifths',
                    },
                  ].map((opt) => (
                    <div
                      key={opt.tag}
                      className="w-full min-w-0 min-h-[72px] print:min-h-[62px] bg-white border border-slate-900 px-2.5 py-2 flex items-center gap-2"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-violet-600 shrink-0" />
                      <div className="min-w-0 flex-1 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2.5">
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="font-mono-num text-xs font-bold text-slate-500">
                            {opt.tag}.
                          </span>
                          <span className="font-game text-base sm:text-lg print:text-base text-slate-900">
                            <RichFractionText text={opt.frac} small />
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

            {/* MISSION 2: Korean Fraction Reading & Writing (25점) */}
            <div className="border-2 border-slate-900 bg-amber-50/80 p-3 sm:p-4 print:p-3 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-game text-base sm:text-lg print:text-base text-slate-900 break-keep">
                  ✍️ Mission 2 (25점): 한국어로 분수 읽기 &amp; 쓰기 연습
                </h3>
                <span className="text-xs print:text-[10.5px] font-bold text-rose-700 whitespace-nowrap">
                  규칙: [분모] + 분의 + [분자] (한자어 수)
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 print:gap-2">
                {[
                  {
                    num: '예시',
                    frac: '[[3/4]]',
                    en: 'three-fourths',
                    answerHint: '사분의 삼',
                    romanHint: 'sa-bun-ui sam',
                    isExample: true,
                  },
                  {
                    num: '1번',
                    frac: '[[2/5]]',
                    en: 'two-fifths',
                    answerHint: '(            )분의 (            )',
                    romanHint: 'o-bun-ui i',
                    isExample: false,
                  },
                  {
                    num: '2번',
                    frac: '[[7/4]]',
                    en: 'seven-fourths (improper)',
                    answerHint: '(            )분의 (            )',
                    romanHint: 'sa-bun-ui chil',
                    isExample: false,
                  },
                  {
                    num: '3번',
                    frac: '[[1|2/3]]',
                    en: 'one and two-thirds (mixed)',
                    answerHint: '(         )과 (         )분의 (         )',
                    romanHint: 'il-gwa sam-bun-ui i',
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
                      <span className="font-game text-xl print:text-lg">
                        <RichFractionText text={q.frac} />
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

          <PageFooter pageNum={5} totalPages={totalPages} />
        </section>

        {/* ================================================================ */}
        {/* PAGE 6: PRACTICE PART 2 — MISSION 3 (BLANKS) & MISSION 4 (TRANSFORM/COMPARE/NUMBER LINE) */}
        {/* ================================================================ */}
        <section className="worksheet-page w-full overflow-hidden bg-white border-2 border-slate-900 shadow-lg p-3 sm:p-6 print:p-0 flex flex-col justify-between gap-3 print:gap-2">
          <div className="space-y-4 print:space-y-3 min-w-0">
            {/* MISSION 3: Picture-Guided Fill-in-the-Blanks (25점) */}
            <div className="border-2 border-slate-900 bg-violet-50/70 p-3 sm:p-4 print:p-3 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-game text-base sm:text-lg print:text-base text-slate-900 break-keep">
                  🧩 Mission 3 (25점): 그림을 보고 알맞은 분수·단어 빈칸을 채우세요!
                </h2>
                <span className="text-xs print:text-[10.5px] font-bold text-slate-600 whitespace-nowrap">
                  Fill in the blanks {showRoman ? '[bin-kan chae-u-gi]' : ''}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2 print:gap-1.5">
                {[
                  {
                    no: 'Q1',
                    scene: 'equal_parts_trap' as const,
                    d: 3,
                    n: 1,
                    w: 0,
                    parts: [
                      '크기가 다른 사기 피자! 분수가 되려면 조각 크기가',
                      '[              ]',
                      '나누어져야 해요.',
                    ],
                    hint: showRoman
                      ? '힌트: ttok-gat-i (equally / the same size)'
                      : 'Hint: equally / the same size',
                  },
                  {
                    no: 'Q2',
                    scene: 'fraction_of_set_heavy' as const,
                    d: 5,
                    n: 3,
                    w: 0,
                    parts: [
                      '10의 [[3/5]]은?',
                      '① 10 ÷ 5 = [      ],',
                      '② [      ] × 3 = [      ]개',
                    ],
                    hint: showRoman
                      ? '힌트: 10을 5묶음(muk-keum)으로 나눈 뒤 3묶음!'
                      : 'Hint: Divide 10 by 5, then multiply by 3!',
                  },
                  {
                    no: 'Q3',
                    scene: 'mixed_to_improper_chop' as const,
                    d: 3,
                    n: 2,
                    w: 1,
                    parts: [
                      '대분수 [[1|2/3]]을 가분수로 변신시키면',
                      '[[?/3]] → 분자는 [      ]!',
                    ],
                    hint: showRoman
                      ? '힌트: (분모 bun-mo 3 × 자연수 1) + 분자 bun-ja 2'
                      : 'Hint: (3 × 1) + 2',
                  },
                  {
                    no: 'Q4',
                    scene: 'intro_mother_baby' as const,
                    d: 4,
                    n: 1,
                    w: 0,
                    parts: [
                      '분수 [[1/4]]에서 아래 숫자 4는 [          ],',
                      '위 숫자 1은 [          ]라고 불러요.',
                    ],
                    hint: showRoman
                      ? '힌트: bun-mo (denominator) · bun-ja (numerator)'
                      : 'Hint: denominator (bottom) · numerator (top)',
                  },
                ].map((q) => (
                  <div
                    key={q.no}
                    className="bg-white border border-slate-900 p-2.5 print:p-2 flex items-center gap-3 min-w-0"
                  >
                    <div className="w-20 h-[72px] print:w-[70px] print:h-[64px] border border-slate-900 bg-slate-50 overflow-hidden shrink-0">
                      <JollamanComicScene
                        sceneType={q.scene}
                        denominator={q.d}
                        numerator={q.n}
                        whole={q.w}
                      />
                    </div>
                    <div className="min-w-0 space-y-1 flex-1">
                      <div className="text-xs sm:text-[13px] print:text-[11px] font-bold text-slate-900 leading-relaxed flex flex-wrap items-center gap-x-1 gap-y-0.5 break-keep">
                        <span className="text-violet-700 mr-0.5">{q.no}.</span>
                        {q.parts.map((part, pIdx) => (
                          <span key={pIdx} className="inline-block">
                            <RichFractionText text={part} small />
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

            {/* MISSION 4: Real Transform, Comparison & Number Line Challenge (25점) */}
            <div className="border-2 border-slate-900 bg-rose-50/70 p-3 sm:p-4 print:p-3 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-game text-base sm:text-lg print:text-base text-slate-900 break-keep">
                  🔥 Mission 4 (25점): 분수 변신 · 크기 비교 · 수직선 실전 문제!
                </h2>
                <span className="text-xs print:text-[10.5px] font-bold text-rose-700 whitespace-nowrap">
                  Convert, Compare &amp; Read Number Line
                </span>
              </div>

              {/* A. Convert + Compare */}
              <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2.5 print:gap-2">
                <div className="bg-white border border-slate-900 p-3 print:p-2 space-y-2 break-keep">
                  <div className="text-xs print:text-[11px] font-bold text-violet-800">
                    ① 대분수 ↔ 가분수 바꾸기 (Convert)
                  </div>
                  <div className="space-y-1.5 text-sm print:text-xs font-bold text-slate-900">
                    <div className="flex items-center justify-between gap-2">
                      <span className="whitespace-nowrap">
                        (1) <RichFractionText text="[[1|3/4]]" small /> =
                      </span>
                      <span className="px-3 py-1 border border-slate-400 bg-slate-50 min-w-[72px] text-center whitespace-nowrap">
                        분모 4 / 위 [   ]
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="whitespace-nowrap">
                        (2) <RichFractionText text="[[7/3]]" small /> =
                      </span>
                      <span className="px-3 py-1 border border-slate-400 bg-slate-50 min-w-[72px] text-center whitespace-nowrap">
                        [   ]과 [   ]/3
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-slate-900 p-3 print:p-2 space-y-2 break-keep">
                  <div className="text-xs print:text-[11px] font-bold text-rose-700">
                    ② 알맞은 부등호( &gt; , = , &lt; ) 넣기 (Compare)
                  </div>
                  <div className="space-y-1.5 text-sm print:text-xs font-bold text-slate-900">
                    <div className="flex items-center justify-center gap-3">
                      <RichFractionText text="[[2|1/5]]" small />
                      <span className="w-8 h-8 border-2 border-slate-900 bg-amber-50 inline-flex items-center justify-center">
                        {' '}
                      </span>
                      <RichFractionText text="[[1|4/5]]" small />
                    </div>
                    <div className="flex items-center justify-center gap-3">
                      <RichFractionText text="[[1|2/4]]" small />
                      <span className="w-8 h-8 border-2 border-slate-900 bg-amber-50 inline-flex items-center justify-center">
                        {' '}
                      </span>
                      <RichFractionText text="[[6/4]]" small />
                    </div>
                  </div>
                </div>
              </div>

              {/* B. Number Line Reading */}
              <div className="bg-white border border-slate-900 p-3 print:p-2 space-y-2 break-keep">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs print:text-[11px] font-bold text-slate-900">
                    ③ 수직선에서 ㉠, ㉡이 나타내는 분수를 쓰세요! (0~1 사이 = 4칸)
                  </span>
                  <span className="text-[10.5px] font-bold text-slate-500">
                    Write the fractions at ㉠ and ㉡
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row print:flex-row items-center justify-between gap-3">
                  <NumberLineQuizSvg />
                  <div className="w-full sm:w-auto shrink-0 space-y-1.5 text-xs print:text-[11px] font-bold">
                    <div className="bg-orange-50 border border-orange-300 px-3 py-1.5 whitespace-nowrap">
                      ㉠ = [       ] / 4
                    </div>
                    <div className="bg-violet-50 border border-violet-300 px-3 py-1.5 whitespace-nowrap">
                      ㉡ = 가분수 [   ]/4 = 대분수 [   ]과 [   ]/4
                    </div>
                  </div>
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
            {/* Cutout Mini Photocards (3x2 Large Dashed Cards, crisp break-keep) */}
            <div className="border-2 border-slate-900 bg-amber-50/70 p-3 sm:p-4 print:p-3 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-game text-base sm:text-lg print:text-base text-slate-900 inline-flex flex-wrap items-center gap-1.5 break-keep">
                  <Scissors className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>오려 쓰는 ‘3-2 분수 수학포카’ 미니 카드 (6장)</span>
                  {showRoman && (
                    <span className="text-violet-700 text-xs whitespace-nowrap">
                      [su-hak-po-ka]
                    </span>
                  )}
                </h2>
                <span className="text-[11px] print:text-[10px] font-bold text-slate-600 break-keep">
                  점선을 따라 오려 한국어·수학 단어 카드로 복습하세요! (Cut along dashed lines)
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 print:grid-cols-3 gap-2.5 sm:gap-3 print:gap-2.5">
                {cutoutCards.map((card) => {
                  const meta = CARD_META[card.id];
                  if (!meta) return null;
                  return (
                    <div
                      key={card.id}
                      className={`min-w-0 border-2 border-dashed border-slate-700 ${meta.pastelBg} p-2 sm:p-2.5 print:p-2 flex flex-col items-center text-center gap-1.5`}
                    >
                      <div className="w-full flex items-center justify-between text-[11px] print:text-[10px] font-bold text-slate-700">
                        <span className="font-mono-num">{card.cardCode.slice(-2)}</span>
                        <span className="text-violet-700">
                          <RichFractionText text={meta.exampleFrac} small />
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

            {/* Completion Certificate Banner */}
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
                    “3-2 한국어 분수 마스터 인증!”
                  </h3>
                  <p className="text-xs print:text-[10.5px] font-bold text-slate-700">
                    I Mastered Korean Fractions!{' '}
                    {showRoman && (
                      <span className="text-violet-700 inline-block">
                        [han-guk-eo bun-su ma-seu-teo]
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
                  ✅ 강사 · 학부모용 정답지 &amp; 지도 가이드
                </h2>
                <p className="text-xs print:text-[11px] text-emerald-100 font-bold break-keep mt-0.5">
                  Answer Key &amp; KSL Teaching Notes · 학생용 인쇄 시 상단 [정답지]를 끄면 이 페이지는 제외됩니다.
                </p>
              </div>

              {/* Answer Key Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2.5 print:gap-2 text-xs print:text-[10.5px] text-slate-900">
                <div className="bg-emerald-50 border-2 border-slate-900 p-3 print:p-2 space-y-1 break-keep">
                  <div className="font-game text-sm sm:text-base print:text-sm text-emerald-900">
                    1. Mission 1 정답 (선 잇기 · 25점)
                  </div>
                  <div className="space-y-0.5 font-bold">
                    <div>
                      <RichFractionText text="(1) → B ([[3/4]] 사분의 삼)" small />
                    </div>
                    <div>
                      <RichFractionText text="(2) → D ([[3/5]] 오분의 삼)" small />
                    </div>
                    <div>
                      <RichFractionText text="(3) → A ([[1|1/4]] 일과 사분의 일)" small />
                    </div>
                    <div>
                      <RichFractionText text="(4) → C ([[5/4]] 사분의 오)" small />
                    </div>
                  </div>
                </div>

                <div className="bg-amber-50 border-2 border-slate-900 p-3 print:p-2 space-y-1 break-keep">
                  <div className="font-game text-sm sm:text-base print:text-sm text-amber-900">
                    2. Mission 2 정답 (읽기·쓰기 · 25점)
                  </div>
                  <div className="space-y-0.5 font-bold">
                    <div>
                      1번 (<RichFractionText text="[[2/5]]" small />): <strong>오분의 이</strong>{' '}
                      {showRoman ? '[o-bun-ui i]' : ''}
                    </div>
                    <div>
                      2번 (<RichFractionText text="[[7/4]]" small />): <strong>사분의 칠</strong>{' '}
                      {showRoman ? '[sa-bun-ui chil]' : ''}
                    </div>
                    <div>
                      3번 (<RichFractionText text="[[1|2/3]]" small />):{' '}
                      <strong>일과 삼분의 이</strong>{' '}
                      {showRoman ? '[il-gwa sam-bun-ui i]' : ''}
                    </div>
                  </div>
                </div>

                <div className="bg-violet-50 border-2 border-slate-900 p-3 print:p-2 space-y-1 break-keep">
                  <div className="font-game text-sm sm:text-base print:text-sm text-violet-900">
                    3. Mission 3 정답 (그림 빈칸 · 25점)
                  </div>
                  <div className="space-y-0.5 font-bold">
                    <div>Q1: 똑같이 (equally)</div>
                    <div>Q2: ① 10 ÷ 5 = 2, ② 2 × 3 = 6개</div>
                    <div>
                      Q3: <RichFractionText text="[[5/3]]" small /> → 분자 5
                    </div>
                    <div>
                      Q4: 아래 = 분모{showRoman ? '(bun-mo)' : ''}, 위 = 분자
                      {showRoman ? '(bun-ja)' : ''}
                    </div>
                  </div>
                </div>

                <div className="bg-rose-50 border-2 border-slate-900 p-3 print:p-2 space-y-1 break-keep">
                  <div className="font-game text-sm sm:text-base print:text-sm text-rose-900">
                    4. Mission 4 정답 (변신·비교·수직선 · 25점)
                  </div>
                  <div className="space-y-0.5 font-bold">
                    <div>
                      ① (1) <RichFractionText text="[[7/4]]" small /> (위 7) · (2){' '}
                      <RichFractionText text="[[2|1/3]]" small />
                    </div>
                    <div>
                      ② <RichFractionText text="[[2|1/5]] > [[1|4/5]]" small /> ·{' '}
                      <RichFractionText text="[[1|2/4]] = [[6/4]]" small />
                    </div>
                    <div>
                      ③ ㉠ = <RichFractionText text="[[3/4]]" small /> · ㉡ ={' '}
                      <RichFractionText text="[[6/4]] = [[1|2/4]]" small />
                    </div>
                  </div>
                </div>
              </div>

              {/* Practical KSL / Home Coaching Tips */}
              <div className="border-2 border-slate-900 bg-slate-50 p-3.5 print:p-2.5 space-y-2 break-keep">
                <h3 className="font-game text-base print:text-sm text-slate-900">
                  🧑‍🏫 한국어 강사 · 중도입국 학생 가정 지도 팁 3가지 (Coaching Tips)
                </h3>
                <ul className="space-y-1.5 text-xs print:text-[10.5px] font-bold text-slate-800 leading-relaxed list-disc pl-5">
                  <li>
                    <strong>읽기 순서부터 교정하기:</strong> 영어·러시아어 등 많은 언어는 위(분자)부터 읽지만 한국어는{' '}
                    <span className="text-rose-700">아래(분모) + 분의 + 위(분자)</span> 순서입니다. 손가락으로 아래 숫자를 먼저 짚고 읽게 해 주세요.
                  </li>
                  <li>
                    <strong>고유어 수 vs 한자어 수 혼동 주의:</strong> “셋분의 둘”이 아니라{' '}
                    <span className="text-violet-700">“삼분의 이”</span>처럼 한자어 수(일·이·삼·사·오...)만 쓴다는 점을 4쪽 읽기표로 반복해 주세요.
                  </li>
                  <li>
                    <strong>실물 자르기 + 7쪽 미니 포카 활용:</strong> 식빵·김밥·색종이를 똑같이 자르며 ‘똑같이 나누기’를 체험한 뒤, 7쪽 미니 카드를 오려 한국어 단어 카드로 복습하면 효과적입니다.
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

export default FractionWorksheetView;
