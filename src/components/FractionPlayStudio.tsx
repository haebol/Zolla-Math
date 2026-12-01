import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Eye,
  FileText,
  Minus,
  Plus,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { ConceptCard } from '../types/card';
import { RichFractionText } from './RichFractionText';
import { ConceptPhotocard } from './ConceptPhotocard';
import { cartoonAudio } from '../utils/cartoonAudioEngine';

type LabTab = 'builder' | 'numberline' | 'set_fraction';

interface FractionPlayStudioProps {
  cards: ConceptCard[];
  onBackToGallery: () => void;
  onOpenWorksheet?: () => void;
  backLabel?: string;
}

/** Crisp SVG Pie Visual */
const PieVisualSvg: React.FC<{
  denominator: number;
  numerator: number;
  size?: number;
}> = ({ denominator, numerator, size = 120 }) => {
  const pieCount = Math.max(1, Math.ceil(Math.max(1, numerator) / denominator));

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {Array.from({ length: pieCount }, (_, pieIdx) => {
        const filledInThisPie = Math.max(
          0,
          Math.min(denominator, numerator - pieIdx * denominator)
        );
        return (
          <svg
            key={pieIdx}
            width={pieCount > 1 ? Math.round(size * 0.88) : size}
            height={pieCount > 1 ? Math.round(size * 0.88) : size}
            viewBox="0 0 120 120"
            aria-label={`똑같이 ${denominator}조각으로 나뉜 원 중 ${filledInThisPie}조각 색칠`}
            className="shrink-0"
          >
            <circle cx="60" cy="60" r="52" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
            {Array.from({ length: denominator }, (_, sliceIdx) => {
              const startAngle = (sliceIdx * 2 * Math.PI) / denominator - Math.PI / 2;
              const endAngle = ((sliceIdx + 1) * 2 * Math.PI) / denominator - Math.PI / 2;
              const x1 = 60 + 52 * Math.cos(startAngle);
              const y1 = 60 + 52 * Math.sin(startAngle);
              const x2 = 60 + 52 * Math.cos(endAngle);
              const y2 = 60 + 52 * Math.sin(endAngle);
              const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
              const isFilled = sliceIdx < filledInThisPie;
              return (
                <path
                  key={sliceIdx}
                  d={`M60,60 L${x1.toFixed(2)},${y1.toFixed(2)} A52,52 0 ${largeArc},1 ${x2.toFixed(
                    2
                  )},${y2.toFixed(2)} Z`}
                  fill={isFilled ? '#F59E0B' : '#F8FAFC'}
                  stroke="#0F172A"
                  strokeWidth="2.2"
                />
              );
            })}
            <circle cx="60" cy="60" r="3" fill="#0F172A" />
          </svg>
        );
      })}
    </div>
  );
};

/** Interactive Number Line SVG (0 to maxWhole) */
const NumberLineSvg: React.FC<{
  denominator: number;
  markerTick: number;
  maxWhole?: number;
  showGuide?: boolean;
  onSelectTick: (tick: number) => void;
}> = ({ denominator, markerTick, maxWhole = 2, showGuide = true, onSelectTick }) => {
  const totalTicks = maxWhole * denominator;
  const vbW = 540;
  const vbH = 148;
  const padX = 36;
  const lineW = vbW - padX * 2;
  const lineY = 92;

  const tickX = (t: number) => padX + (t / totalTicks) * lineW;
  const markerX = tickX(Math.min(markerTick, totalTicks));
  const wholeJump = Math.floor(markerTick / denominator);
  const remTick = markerTick % denominator;

  return (
    <svg
      viewBox={`0 0 ${vbW} ${vbH}`}
      className="w-full max-w-[540px] h-auto select-none"
      role="group"
      aria-label={`0부터 ${maxWhole}까지 1을 ${denominator}칸씩 나눈 수직선`}
    >
      {showGuide && (
        <g>
          <rect
            x={tickX(0)}
            y={lineY - 6}
            width={tickX(denominator) - tickX(0)}
            height={12}
            fill="#DBEAFE"
            rx="2"
          />
          <text
            x={(tickX(0) + tickX(denominator)) / 2}
            y={lineY + 46}
            textAnchor="middle"
            fill="#1D4ED8"
            fontSize="12"
            fontWeight="700"
          >
            0~1 사이 = {denominator}칸 (분모)
          </text>
        </g>
      )}

      <line x1={padX - 10} y1={lineY} x2={vbW - padX + 12} y2={lineY} stroke="#0F172A" strokeWidth="3" />
      <polygon
        points={`${vbW - padX + 18},${lineY} ${vbW - padX + 8},${lineY - 5} ${vbW - padX + 8},${lineY + 5}`}
        fill="#0F172A"
      />

      {markerTick > 0 && wholeJump > 0 && (
        <path
          d={`M ${tickX(0)} ${lineY} Q ${(tickX(0) + tickX(wholeJump * denominator)) / 2} ${
            lineY - 46
          } ${tickX(wholeJump * denominator)} ${lineY}`}
          fill="none"
          stroke="#059669"
          strokeWidth="2.5"
          strokeDasharray="5 3"
        />
      )}
      {remTick > 0 && (
        <path
          d={`M ${tickX(wholeJump * denominator)} ${lineY} Q ${
            (tickX(wholeJump * denominator) + markerX) / 2
          } ${lineY - 30} ${markerX} ${lineY}`}
          fill="none"
          stroke="#EA580C"
          strokeWidth="2.5"
        />
      )}

      {Array.from({ length: totalTicks + 1 }, (_, t) => {
        const x = tickX(t);
        const isWhole = t % denominator === 0;
        const isSelected = t === markerTick;
        return (
          <g key={t} onClick={() => onSelectTick(t)} className="cursor-pointer">
            <rect x={x - 14} y={lineY - 26} width={28} height={54} fill="transparent" />
            <line
              x1={x}
              y1={isWhole ? lineY - 12 : lineY - 7}
              x2={x}
              y2={isWhole ? lineY + 12 : lineY + 7}
              stroke={isSelected ? '#7C3AED' : '#0F172A'}
              strokeWidth={isWhole ? 3 : 2}
            />
            {isWhole && (
              <text
                x={x}
                y={lineY + 28}
                textAnchor="middle"
                fill="#0F172A"
                fontSize="15"
                fontWeight="800"
              >
                {t / denominator}
              </text>
            )}
            <circle
              cx={x}
              cy={lineY}
              r={isSelected ? 6 : 4}
              fill={isSelected ? '#7C3AED' : '#FFFFFF'}
              stroke={isSelected ? '#0F172A' : '#64748B'}
              strokeWidth="2"
            />
          </g>
        );
      })}

      <g transform={`translate(${markerX}, ${lineY - 16})`}>
        <polygon points="0,12 -5,2 5,2" fill="#EF4444" />
        <circle cx="0" cy="-22" r="9" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" />
        <circle cx="-3" cy="-23" r="1.2" fill="#0F172A" />
        <circle cx="3" cy="-23" r="1.2" fill="#0F172A" />
        <path d="M-3,-19 Q0,-16 3,-19" fill="none" stroke="#0F172A" strokeWidth="1.5" />
        <line x1="0" y1="-13" x2="0" y2="-2" stroke="#0F172A" strokeWidth="2.2" />
        <line x1="-7" y1="-9" x2="7" y2="-9" stroke="#0F172A" strokeWidth="2" />
        <line x1="0" y1="-2" x2="-5" y2="5" stroke="#0F172A" strokeWidth="2" />
        <line x1="0" y1="-2" x2="5" y2="5" stroke="#0F172A" strokeWidth="2" />
      </g>
    </svg>
  );
};

export const FractionPlayStudio: React.FC<FractionPlayStudioProps> = ({
  cards,
  onBackToGallery,
  onOpenWorksheet,
  backLabel = '목록',
}) => {
  const [sfxEnabled, setSfxEnabled] = useState<boolean>(true);
  const [previewCard, setPreviewCard] = useState<ConceptCard | null>(null);

  // Clean up previously stored flashcard & quiz local data
  useEffect(() => {
    try {
      localStorage.removeItem('haebol-frac-mastered-v1');
      localStorage.removeItem('haebol-frac-quiz-best-v1');
    } catch {
      // Ignore storage cleanup error
    }
  }, []);

  const playCue = useCallback(
    (cue: Parameters<typeof cartoonAudio.playSfx>[0]) => {
      if (sfxEnabled) cartoonAudio.playSfx(cue);
    },
    [sfxEnabled]
  );

  // ==========================================
  // INTERACTIVE FRACTION LAB STATE
  // ==========================================
  const [labTab, setLabTab] = useState<LabTab>('builder');
  const [labDen, setLabDen] = useState<number>(4);
  const [labNum, setLabNum] = useState<number>(3);

  const [nlDen, setNlDen] = useState<number>(4);
  const [nlTick, setNlTick] = useState<number>(3);
  const [nlShowGuide, setNlShowGuide] = useState<boolean>(true);

  const [setTotal, setSetTotal] = useState<number>(10);
  const [setDen, setSetDen] = useState<number>(5);
  const [setNum, setSetNum] = useState<number>(3);
  const [setStep, setSetStep] = useState<0 | 1 | 2>(0);

  const validFractionsForTotal = useMemo(() => {
    const map: Record<number, Array<[number, number]>> = {
      6: [
        [1, 2],
        [1, 3],
        [2, 3],
        [5, 6],
      ],
      8: [
        [1, 2],
        [1, 4],
        [3, 4],
        [5, 8],
      ],
      9: [
        [1, 3],
        [2, 3],
      ],
      10: [
        [1, 2],
        [1, 5],
        [2, 5],
        [3, 5],
        [4, 5],
      ],
      12: [
        [1, 2],
        [1, 3],
        [2, 3],
        [1, 4],
        [3, 4],
        [5, 6],
      ],
      15: [
        [1, 3],
        [2, 3],
        [2, 5],
        [3, 5],
        [4, 5],
      ],
    };
    return map[setTotal] ?? [[1, 2]];
  }, [setTotal]);

  const builderStatus = useMemo(() => {
    if (labNum === 0) {
      return {
        label: '0 (아직 조각을 고르지 않았어요)',
        tone: 'bg-slate-100 text-slate-700 border-slate-300',
        formula: `[[0/${labDen}]] = 0`,
      };
    }
    if (labNum < labDen) {
      return {
        label: '진분수 · 1보다 작아요',
        tone: 'bg-blue-50 text-blue-800 border-blue-300',
        formula: `[[${labNum}/${labDen}]] = [[1/${labDen}]]이 ${labNum}개`,
      };
    }
    if (labNum === labDen) {
      return {
        label: '가분수 = 자연수 1로 변신!',
        tone: 'bg-emerald-50 text-emerald-800 border-emerald-300',
        formula: `[[${labNum}/${labDen}]] = 1`,
      };
    }
    const whole = Math.floor(labNum / labDen);
    const rem = labNum % labDen;
    if (rem === 0) {
      return {
        label: `가분수 = 자연수 ${whole}!`,
        tone: 'bg-emerald-50 text-emerald-800 border-emerald-300',
        formula: `[[${labNum}/${labDen}]] = ${whole}`,
      };
    }
    return {
      label: `가분수 · 대분수로 변신 가능!`,
      tone: 'bg-amber-50 text-amber-900 border-amber-300',
      formula: `[[${labNum}/${labDen}]] = [[${whole}|${rem}/${labDen}]]`,
    };
  }, [labNum, labDen]);

  const openCardById = (cardId: string) => {
    const found = cards.find((c) => c.id === cardId);
    if (found) setPreviewCard(found);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-3 sm:px-6 pt-4 pb-12 space-y-5">
      {/* Studio Top Bar */}
      <div className="pb-3 border-b-2 border-slate-900 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBackToGallery}
            className="h-9 px-3 border-2 border-slate-900 bg-white hover:bg-slate-100 text-slate-900 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{backLabel}</span>
          </button>

          <div className="min-w-0">
            <h1 className="font-game text-xl sm:text-2xl text-slate-900 tracking-tight leading-none">
              3-2 분수 실험실
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              피자·레고, 수직선 점프, 묶기(÷×)를 직접 눌러 보며 분수 원리를 체험해요.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto">
          {onOpenWorksheet && (
            <button
              type="button"
              onClick={onOpenWorksheet}
              className="h-10 px-3.5 border-2 border-slate-900 bg-violet-600 hover:bg-violet-700 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors"
            >
              <FileText className="w-4 h-4 shrink-0" />
              <span>한국어·수학 학습지</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setSfxEnabled((v) => !v)}
            aria-label={sfxEnabled ? '효과음 끄기' : '효과음 켜기'}
            title={sfxEnabled ? '효과음 끄기' : '효과음 켜기'}
            className={`w-10 h-10 border-2 border-slate-900 inline-flex items-center justify-center cursor-pointer shrink-0 transition-colors ${
              sfxEnabled
                ? 'bg-white hover:bg-slate-100 text-slate-900'
                : 'bg-slate-100 text-slate-400'
            }`}
          >
            {sfxEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Lab Activity Selector */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'builder', label: '1. 피자·레고 분수 만들기' },
              { id: 'numberline', label: '2. 수직선 점프 실험' },
              { id: 'set_fraction', label: '3. 분수만큼 묶기 (÷×)' },
            ] as { id: LabTab; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setLabTab(tab.id)}
              className={`h-10 px-3.5 text-xs sm:text-sm font-bold border-2 cursor-pointer transition-colors whitespace-nowrap ${
                labTab === tab.id
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-300 bg-white text-slate-800 hover:border-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* LAB 1: FRACTION BUILDER (LEGO + PIE + CONVERSION) */}
        {labTab === 'builder' && (
          <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-5 items-stretch">
            <div className="border-2 border-slate-900 bg-white p-4 sm:p-6 flex flex-col justify-between gap-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className={`px-3 py-1 border text-xs sm:text-sm font-bold ${builderStatus.tone}`}>
                  {builderStatus.label}
                </span>
                <button
                  type="button"
                  onClick={() => openCardById(labNum > labDen ? 'frac-07' : 'frac-14')}
                  className="h-8 px-2.5 border border-slate-900 bg-white hover:bg-slate-100 text-xs font-bold text-slate-900 inline-flex items-center gap-1 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>관련 개념카드</span>
                </button>
              </div>

              <div className="py-3 flex items-center justify-center min-h-[150px] bg-slate-50 border border-slate-200 px-3">
                <PieVisualSvg denominator={labDen} numerator={labNum} size={136} />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-600">
                  <span className="font-bold text-slate-900">
                    단위분수 레고 블록 (블록을 직접 눌러 보세요!)
                  </span>
                  <span className="tabular-nums font-bold text-slate-900">
                    <RichFractionText text={`[[1/${labDen}]] × ${labNum}개`} small />
                  </span>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
                  {Array.from({ length: labDen * 2 }, (_, idx) => {
                    const blockNum = idx + 1;
                    const filled = blockNum <= labNum;
                    const isSecondWhole = idx >= labDen;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          playCue('pop');
                          setLabNum(blockNum === labNum ? blockNum - 1 : blockNum);
                        }}
                        className={`h-11 border-2 font-game text-xs sm:text-sm flex items-center justify-center cursor-pointer transition-colors ${
                          filled
                            ? isSecondWhole
                              ? 'bg-amber-400 border-slate-900 text-slate-900'
                              : 'bg-violet-600 border-slate-900 text-white'
                            : 'bg-white border-slate-300 text-slate-400 hover:border-slate-900'
                        }`}
                      >
                        <RichFractionText
                          text={`[[1/${labDen}]]`}
                          small
                          onDarkHeader={filled && !isSecondWhole}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="border-2 border-slate-900 bg-slate-50 p-4 sm:p-6 flex flex-col justify-between gap-4">
              <div className="space-y-4">
                <h2 className="font-game text-lg text-slate-900">분자 · 분모 조절하기</h2>

                <div className="bg-white border-2 border-slate-900 p-4 flex items-center justify-around gap-4">
                  <div className="flex flex-col items-center gap-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="분자 줄이기"
                        onClick={() => {
                          playCue('whoosh');
                          setLabNum((n) => Math.max(0, n - 1));
                        }}
                        className="w-11 h-11 border-2 border-slate-900 bg-white hover:bg-slate-100 text-slate-900 inline-flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <div className="w-14 text-center">
                        <div className="text-[11px] font-bold text-orange-600">분자(위)</div>
                        <div className="font-game text-3xl text-orange-600 tabular-nums leading-none">
                          {labNum}
                        </div>
                      </div>
                      <button
                        type="button"
                        aria-label="분자 늘리기"
                        onClick={() => {
                          playCue('pop');
                          setLabNum((n) => Math.min(labDen * 2, n + 1));
                        }}
                        className="w-11 h-11 border-2 border-slate-900 bg-white hover:bg-slate-100 text-slate-900 inline-flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="w-28 h-[3px] bg-slate-900" />

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="분모 줄이기"
                        onClick={() => {
                          playCue('whoosh');
                          const nextDen = Math.max(2, labDen - 1);
                          setLabDen(nextDen);
                          setLabNum((n) => Math.min(n, nextDen * 2));
                        }}
                        className="w-11 h-11 border-2 border-slate-900 bg-white hover:bg-slate-100 text-slate-900 inline-flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <div className="w-14 text-center">
                        <div className="font-game text-3xl text-blue-700 tabular-nums leading-none">
                          {labDen}
                        </div>
                        <div className="text-[11px] font-bold text-blue-700">분모(아래)</div>
                      </div>
                      <button
                        type="button"
                        aria-label="분모 늘리기"
                        onClick={() => {
                          playCue('pop');
                          setLabDen((d) => Math.min(8, d + 1));
                        }}
                        className="w-11 h-11 border-2 border-slate-900 bg-white hover:bg-slate-100 text-slate-900 inline-flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-white border-2 border-slate-900 p-3.5 text-center space-y-1">
                  <div className="text-xs font-bold text-slate-500">변신 결과</div>
                  <div className="font-game text-xl sm:text-2xl text-slate-900">
                    <RichFractionText text={builderStatus.formula} />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="text-xs font-bold text-slate-700">카드 예제 바로 불러오기</div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {[
                    { label: '[[1/4]] 기본', n: 1, d: 4 },
                    { label: '[[3/5]] 진분수', n: 3, d: 5 },
                    { label: '[[4/4]] = 1', n: 4, d: 4 },
                    { label: '[[7/4]] 변신', n: 7, d: 4 },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        playCue('boing');
                        setLabDen(preset.d);
                        setLabNum(preset.n);
                      }}
                      className="h-11 px-1 border border-slate-900 bg-white hover:bg-violet-50 text-[11px] font-bold text-slate-900 cursor-pointer flex items-center justify-center"
                    >
                      <RichFractionText text={preset.label} small />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LAB 2: NUMBER LINE JUMP */}
        {labTab === 'numberline' && (
          <div className="border-2 border-slate-900 bg-white p-4 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-game text-lg sm:text-xl text-slate-900">
                  수직선 눈금을 직접 눌러 J-man을 점프시켜 보세요!
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  분모는 언제나 0부터 1 사이의 칸 수로 결정됩니다.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setNlShowGuide((v) => !v)}
                  className={`h-9 px-3 border text-xs font-bold cursor-pointer ${
                    nlShowGuide
                      ? 'border-blue-600 bg-blue-50 text-blue-800'
                      : 'border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  0~1 칸 가이드 {nlShowGuide ? 'ON' : 'OFF'}
                </button>
                <button
                  type="button"
                  onClick={() => openCardById('frac-13')}
                  className="h-9 px-3 border border-slate-900 bg-white hover:bg-slate-100 text-xs font-bold text-slate-900 inline-flex items-center gap-1 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>수직선 함정 카드</span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-700">0~1 사이 칸 수(분모):</span>
              {[2, 3, 4, 5, 6].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => {
                    playCue('pop');
                    setNlDen(d);
                    setNlTick((t) => Math.min(t, d * 2));
                  }}
                  className={`h-10 px-3.5 border-2 text-xs font-bold cursor-pointer ${
                    nlDen === d
                      ? 'border-slate-900 bg-violet-600 text-white'
                      : 'border-slate-300 bg-white text-slate-800 hover:border-slate-900'
                  }`}
                >
                  {d}칸
                </button>
              ))}
            </div>

            <div className="bg-slate-50 border border-slate-200 p-3 sm:p-5 flex justify-center">
              <NumberLineSvg
                denominator={nlDen}
                markerTick={nlTick}
                maxWhole={2}
                showGuide={nlShowGuide}
                onSelectTick={(t) => {
                  playCue('boing');
                  setNlTick(t);
                }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
              <div className="border border-slate-300 bg-slate-50 p-3">
                <div className="text-xs text-slate-500">0부터 이동한 칸</div>
                <div className="font-game text-xl text-slate-900 mt-1 tabular-nums">{nlTick}칸</div>
              </div>
              <div className="border border-slate-300 bg-slate-50 p-3">
                <div className="text-xs text-slate-500">분수 / 가분수 표현</div>
                <div className="font-game text-xl text-slate-900 mt-1">
                  <RichFractionText text={`[[${nlTick}/${nlDen}]]`} />
                </div>
              </div>
              <div className="border border-slate-300 bg-slate-50 p-3">
                <div className="text-xs text-slate-500">자연수 · 대분수 표현</div>
                <div className="font-game text-xl text-slate-900 mt-1">
                  {nlTick % nlDen === 0 ? (
                    <span>{nlTick / nlDen}</span>
                  ) : nlTick > nlDen ? (
                    <RichFractionText
                      text={`[[${Math.floor(nlTick / nlDen)}|${nlTick % nlDen}/${nlDen}]]`}
                    />
                  ) : (
                    <RichFractionText text={`[[${nlTick}/${nlDen}]] (진분수)`} />
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LAB 3: FRACTION OF A SET (÷ × ONE-TWO PUNCH) */}
        {labTab === 'set_fraction' && (
          <div className="border-2 border-slate-900 bg-white p-4 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-game text-lg sm:text-xl text-slate-900">
                  {setTotal}의 <RichFractionText text={`[[${setNum}/${setDen}]]`} />은 얼마일까요?
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  1단계 분모로 나누기(÷) → 2단계 분자만큼 곱하기(×) 순서로 눌러 보세요!
                </p>
              </div>

              <button
                type="button"
                onClick={() => openCardById('frac-02')}
                className="h-9 px-3 border border-slate-900 bg-white hover:bg-slate-100 text-xs font-bold text-slate-900 inline-flex items-center gap-1 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>원투펀치 카드 보기</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-xs font-bold text-slate-700">전체 개수:</span>
                {[6, 8, 9, 10, 12, 15].map((total) => (
                  <button
                    key={total}
                    type="button"
                    onClick={() => {
                      setSetTotal(total);
                      setSetStep(0);
                      const firstMap: Record<number, [number, number]> = {
                        6: [2, 3],
                        8: [3, 4],
                        9: [2, 3],
                        10: [3, 5],
                        12: [3, 4],
                        15: [2, 5],
                      };
                      const [n, d] = firstMap[total] ?? [1, 2];
                      setSetNum(n);
                      setSetDen(d);
                    }}
                    className={`h-9 px-2.5 border text-xs font-bold tabular-nums cursor-pointer ${
                      setTotal === total
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-300 bg-white text-slate-800 hover:border-slate-900'
                    }`}
                  >
                    {total}개
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-xs font-bold text-slate-700">분수:</span>
                {validFractionsForTotal.map(([n, d]) => {
                  const active = setNum === n && setDen === d;
                  return (
                    <button
                      key={`${n}-${d}`}
                      type="button"
                      onClick={() => {
                        setSetNum(n);
                        setSetDen(d);
                        setSetStep(0);
                      }}
                      className={`h-9 px-3 border text-xs font-bold cursor-pointer ${
                        active
                          ? 'border-slate-900 bg-violet-100 text-violet-900'
                          : 'border-slate-300 bg-white text-slate-800 hover:border-slate-900'
                      }`}
                    >
                      <RichFractionText text={`[[${n}/${d}]]`} small />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-4 flex flex-wrap items-center justify-center gap-3 min-h-[140px]">
              {setStep === 0 ? (
                <div className="flex flex-wrap items-center justify-center gap-2 max-w-[460px]">
                  {Array.from({ length: setTotal }, (_, idx) => (
                    <div
                      key={idx}
                      className="w-9 h-9 rounded-full border-2 border-slate-900 bg-white flex items-center justify-center font-game text-xs text-slate-700"
                    >
                      {idx + 1}
                    </div>
                  ))}
                </div>
              ) : (
                Array.from({ length: setDen }, (_, gIdx) => {
                  const perGroup = setTotal / setDen;
                  const isPicked = setStep === 2 && gIdx < setNum;
                  return (
                    <div
                      key={gIdx}
                      className={`p-2.5 border-2 border-dashed flex flex-wrap items-center gap-1.5 transition-colors ${
                        isPicked
                          ? 'border-violet-600 bg-violet-100'
                          : 'border-slate-400 bg-white'
                      }`}
                    >
                      {Array.from({ length: perGroup }, (_, iIdx) => (
                        <div
                          key={iIdx}
                          className={`w-8 h-8 rounded-full border-2 border-slate-900 flex items-center justify-center font-game text-xs ${
                            isPicked
                              ? 'bg-amber-400 text-slate-900'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          ●
                        </div>
                      ))}
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playCue('chop');
                    setSetStep(1);
                  }}
                  className={`h-11 px-4 border-2 border-slate-900 text-xs sm:text-sm font-bold cursor-pointer ${
                    setStep >= 1 ? 'bg-blue-600 text-white' : 'bg-white hover:bg-blue-50 text-slate-900'
                  }`}
                >
                  ① {setDen}묶음으로 나누기 ({setTotal} ÷ {setDen} = {setTotal / setDen})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playCue('ding');
                    setSetStep(2);
                  }}
                  className={`h-11 px-4 border-2 border-slate-900 text-xs sm:text-sm font-bold cursor-pointer ${
                    setStep === 2
                      ? 'bg-emerald-600 text-white'
                      : 'bg-white hover:bg-emerald-50 text-slate-900'
                  }`}
                >
                  ② {setNum}묶음 고르기 ({setTotal / setDen} × {setNum} = {(setTotal / setDen) * setNum})
                </button>
              </div>

              {setStep > 0 && (
                <button
                  type="button"
                  onClick={() => setSetStep(0)}
                  className="h-11 px-3 border border-slate-900 bg-white hover:bg-slate-100 text-xs font-bold text-slate-800 cursor-pointer"
                >
                  처음으로
                </button>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Concept Photocard Reference Modal */}
      {previewCard && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${previewCard.title} 개념카드`}
          className="fixed inset-0 z-50 bg-slate-900/75 flex items-center justify-center p-4"
          onClick={() => setPreviewCard(null)}
        >
          <div className="flex flex-col items-center gap-2.5" onClick={(e) => e.stopPropagation()}>
            <div className="w-full flex items-center justify-between">
              <span className="px-2.5 py-1 border-2 border-slate-900 bg-white text-xs font-bold text-slate-900">
                {previewCard.cardCode} · {previewCard.badgeLabel}
              </span>
              <button
                type="button"
                aria-label="카드 닫기"
                onClick={() => setPreviewCard(null)}
                className="w-8 h-8 border-2 border-slate-900 bg-white hover:bg-slate-100 text-slate-900 inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="shadow-2xl">
              <ConceptPhotocard card={previewCard} widthPx={300} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
