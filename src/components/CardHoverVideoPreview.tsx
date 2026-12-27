import React, { useEffect, useState } from 'react';
import { CardVideoTarget } from '../data/videoCardLinks';
import { MulBibleJollamanStudio } from './MulBibleJollamanStudio';
import { MulLessonShortsPlayer } from './MulLessonShortsPlayer';
import { RedFrac5ShortsPlayer } from './RedFrac5ShortsPlayer';
import { FracAdd4ShortsPlayer } from './FracAdd4ShortsPlayer';
import { Mixed5ShortsPlayer } from './Mixed5ShortsPlayer';
import { DivMul5ShortsPlayer } from './DivMul5ShortsPlayer';
import { FracAdd5ShortsPlayer } from './FracAdd5ShortsPlayer';
import { FracDiv6_2ShortsPlayer } from './FracDiv6_2ShortsPlayer';
import { FracDec3ShortsPlayer } from './FracDec3ShortsPlayer';
import { Ratio6ShortsPlayer } from './Ratio6ShortsPlayer';

interface CardHoverVideoPreviewProps {
  target: CardVideoTarget;
  title: string;
  durationMs?: number;
}

const NOOP_CLOSE = () => {};

export const CardHoverVideoPreview: React.FC<CardHoverVideoPreviewProps> = ({
  target,
  title,
  durationMs = 3800,
}) => {
  const [elapsedMs, setElapsedMs] = useState(0);
  const previewEnded = elapsedMs >= durationMs;

  useEffect(() => {
    setElapsedMs(0);
    const startAt = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const next = Math.min(durationMs, now - startAt);
      setElapsedMs(next);
      if (next < durationMs) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [target, durationMs]);

  const progressPct = Math.min(100, Math.max(0, (elapsedMs / durationMs) * 100));

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 flex flex-col border-2 border-slate-900 bg-slate-950 shadow-[4px_4px_0px_#141B29] overflow-hidden"
    >
      {/* Top Preview Header */}
      <div className="bg-slate-900 text-white px-2 py-1 flex items-center justify-between gap-1.5 shrink-0">
        <div className="flex items-center gap-1 min-w-0">
          <span className="font-game text-[9px] px-1.5 py-[2px] bg-amber-400 text-slate-950 leading-none shrink-0">
            ▶ 미리보기
          </span>
          <span className="text-[10px] font-bold text-slate-100 truncate">
            {title}
          </span>
        </div>
        <span className="font-mono-num text-[9px] font-bold text-amber-300 shrink-0 whitespace-nowrap">
          {previewEnded ? '종료' : '무음'}
        </span>
      </div>

      {/* Slim 3.8s Countdown Progress Bar */}
      <div className="h-[2.5px] w-full bg-slate-800 shrink-0">
        <div
          style={{ width: `${progressPct}%` }}
          className="h-full bg-amber-400"
        />
      </div>

      {/* 3:4 Animated Stage */}
      <div className="relative flex-1 min-h-0 w-full bg-sky-300 flex items-center justify-center overflow-hidden">
        {target.kind === 'mul_bible' && (
          <MulBibleJollamanStudio
            initialNumA={target.numA}
            initialNumB={target.numB}
            lockedLessonTitle={target.lockedTitle}
            playbackSpeed={target.playbackSpeed}
            normalSpeedOnCarryBonk={target.normalSpeedOnCarryBonk}
            skipFloor2ShiftTrap={target.skipFloor2ShiftTrap}
            onClose={NOOP_CLOSE}
            previewMode
            previewPaused={previewEnded}
          />
        )}

        {target.kind === 'mul_lesson' && (
          <MulLessonShortsPlayer
            lessonId={target.lessonId}
            onClose={NOOP_CLOSE}
            previewMode
            previewPaused={previewEnded}
          />
        )}

        {target.kind === 'red_frac5_lesson' && (
          <RedFrac5ShortsPlayer
            lessonId={target.lessonId}
            onClose={NOOP_CLOSE}
            previewMode
            previewPaused={previewEnded}
          />
        )}

        {target.kind === 'frac_add4_lesson' && (
          <FracAdd4ShortsPlayer
            lessonId={target.lessonId}
            onClose={NOOP_CLOSE}
            previewMode
            previewPaused={previewEnded}
          />
        )}

        {target.kind === 'mixed5_lesson' && (
          <Mixed5ShortsPlayer
            lessonId={target.lessonId}
            onClose={NOOP_CLOSE}
            previewMode
            previewPaused={previewEnded}
          />
        )}

        {target.kind === 'divmul5_lesson' && (
          <DivMul5ShortsPlayer
            lessonId={target.lessonId}
            onClose={NOOP_CLOSE}
            previewMode
            previewPaused={previewEnded}
          />
        )}

        {target.kind === 'fracadd5_lesson' && (
          <FracAdd5ShortsPlayer
            lessonId={target.lessonId}
            onClose={NOOP_CLOSE}
            previewMode
            previewPaused={previewEnded}
          />
        )}

        {target.kind === 'fracdiv6_2_lesson' && (
          <FracDiv6_2ShortsPlayer
            lessonId={target.lessonId}
            onClose={NOOP_CLOSE}
            previewMode
            previewPaused={previewEnded}
          />
        )}

        {target.kind === 'fracdec3_lesson' && (
          <FracDec3ShortsPlayer
            lessonId={target.lessonId}
            onClose={NOOP_CLOSE}
            previewMode
            previewPaused={previewEnded}
          />
        )}

        {target.kind === 'ratio6_lesson' && (
          <Ratio6ShortsPlayer
            lessonId={target.lessonId}
            onClose={NOOP_CLOSE}
            previewMode
            previewPaused={previewEnded}
          />
        )}

        {previewEnded && (
          <div className="absolute inset-x-0 bottom-0 bg-slate-950/90 border-t-2 border-amber-400 px-2 py-1.5 text-center">
            <span className="font-game text-[10.5px] text-amber-300 tracking-tight">
              미리보기 끝 · 클릭하면 소리 + 전체 영상 ▶
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
