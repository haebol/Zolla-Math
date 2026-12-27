import React, { useEffect } from 'react';
import { CardVideoTarget } from '../data/videoCardLinks';
import { MulLessonShortsPlayer } from './MulLessonShortsPlayer';
import { MulBibleJollamanStudio } from './MulBibleJollamanStudio';
import { DivLessonShortsPlayer } from './DivLessonShortsPlayer';
import { DivBibleJollamanStudio } from './DivBibleJollamanStudio';
import { DecMulShortsPlayer } from './DecMulShortsPlayer';
import { DecDivShortsPlayer } from './DecDivShortsPlayer';
import { DecDiv6_2ShortsPlayer } from './DecDiv6_2ShortsPlayer';
import { DecAddShortsPlayer } from './DecAddShortsPlayer';
import { FracMulShortsPlayer } from './FracMulShortsPlayer';
import { FracDiv6_1ShortsPlayer } from './FracDiv6_1ShortsPlayer';
import { AddSubShortsPlayer } from './AddSubShortsPlayer';
import { AddSubExtraShortsPlayer } from './AddSubExtraShortsPlayer';
import { AddSubEarlyShortsPlayer } from './AddSubEarlyShortsPlayer';
import { RedFrac5ShortsPlayer } from './RedFrac5ShortsPlayer';
import { FracAdd4ShortsPlayer } from './FracAdd4ShortsPlayer';
import { Mixed5ShortsPlayer } from './Mixed5ShortsPlayer';
import { DivMul5ShortsPlayer } from './DivMul5ShortsPlayer';
import { FracAdd5ShortsPlayer } from './FracAdd5ShortsPlayer';
import { FracDiv6_2ShortsPlayer } from './FracDiv6_2ShortsPlayer';
import { FracDec3ShortsPlayer } from './FracDec3ShortsPlayer';
import { Ratio6ShortsPlayer } from './Ratio6ShortsPlayer';

export interface ActiveCardVideoModal {
  target: CardVideoTarget;
  title: string;
  bridgeNote?: string;
  qrLanding?: {
    pathLabel: string;
    fromAppClick?: boolean;
  };
}

interface CardVideoShortsModalProps {
  activeVideo: ActiveCardVideoModal | null;
  closeLabel?: string;
  onClose: () => void;
}

export const CardVideoShortsModal: React.FC<CardVideoShortsModalProps> = ({
  activeVideo,
  closeLabel = '카드로',
  onClose,
}) => {
  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideo, onClose]);

  if (!activeVideo) return null;

  const { target, title, qrLanding } = activeVideo;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className={`no-print fixed inset-0 z-[70] ${
        qrLanding ? 'bg-slate-950 p-1.5 sm:p-4' : 'bg-slate-950/85 p-2 sm:p-4'
      } overflow-y-auto overscroll-contain flex items-center justify-center`}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="my-auto w-full flex flex-col items-center"
      >
        {qrLanding && (
          <div className="w-full max-w-[390px] mb-1.5 px-2.5 py-1 bg-slate-900 border border-slate-700 flex items-center justify-between gap-2 text-white">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="font-game text-[11px] px-1.5 py-0.5 bg-amber-400 text-slate-950 shrink-0 leading-none">
                영상 QR
              </span>
              <span className="text-[11px] font-bold text-slate-100 truncate">
                {title}
              </span>
            </div>
            <span className="font-mono-num text-[10px] text-slate-400 shrink-0">
              {qrLanding.pathLabel}
            </span>
          </div>
        )}
        {target.kind === 'mul_lesson' && (
          <MulLessonShortsPlayer
            isModal
            lessonId={target.lessonId}
            closeLabel={closeLabel}
            onClose={onClose}
          />
        )}

        {target.kind === 'mul_bible' && (
          <MulBibleJollamanStudio
            isModal
            initialNumA={target.numA}
            initialNumB={target.numB}
            lockedLessonTitle={target.lockedTitle}
            playbackSpeed={target.playbackSpeed}
            normalSpeedOnCarryBonk={target.normalSpeedOnCarryBonk}
            skipFloor2ShiftTrap={target.skipFloor2ShiftTrap}
            closeLabel={closeLabel}
            onClose={onClose}
          />
        )}

        {target.kind === 'div_lesson' && (
          <DivLessonShortsPlayer
            isModal
            lessonId={target.lessonId}
            closeLabel={closeLabel}
            onClose={onClose}
          />
        )}

        {target.kind === 'div_bible' && (
          <DivBibleJollamanStudio
            isModal
            initialDividend={target.dividend}
            initialDivisor={target.divisor}
            lockedLessonTitle={target.lockedTitle}
            suppressUnderQTrap={target.suppressUnderQTrap}
            conceptMode={target.conceptMode}
            idleAtOnes={target.idleAtOnes}
            carryFirstQuotient={target.carryFirstQuotient}
            pinpointVariant={target.pinpointVariant}
            trapMode={target.trapMode}
            closeLabel={closeLabel}
            onClose={onClose}
          />
        )}

        {target.kind === 'dec_mul_lesson' && (
          <DecMulShortsPlayer
            isModal
            lessonId={target.lessonId}
            closeLabel={closeLabel}
            onClose={onClose}
          />
        )}

        {target.kind === 'dec_div_lesson' && (
          <DecDivShortsPlayer
            isModal
            lessonId={target.lessonId}
            closeLabel={closeLabel}
            onClose={onClose}
          />
        )}

        {target.kind === 'dec_div6_2_lesson' && (
          <DecDiv6_2ShortsPlayer
            isModal
            lessonId={target.lessonId}
            closeLabel={closeLabel}
            onClose={onClose}
          />
        )}

        {target.kind === 'dec_add_lesson' && (
          <DecAddShortsPlayer
            isModal
            lessonId={target.lessonId}
            closeLabel={closeLabel}
            onClose={onClose}
          />
        )}

        {target.kind === 'frac_mul_lesson' && (
          <FracMulShortsPlayer
            isModal
            lessonId={target.lessonId}
            closeLabel={closeLabel}
            onClose={onClose}
          />
        )}

        {target.kind === 'frac_div6_1_lesson' && (
          <FracDiv6_1ShortsPlayer
            isModal
            lessonId={target.lessonId}
            closeLabel={closeLabel}
            onClose={onClose}
          />
        )}

        {target.kind === 'add_sub_lesson' && (
          <AddSubShortsPlayer
            isModal
            lessonId={target.lessonId}
            closeLabel={closeLabel}
            onClose={onClose}
          />
        )}

        {target.kind === 'add_sub_extra_lesson' && (
          <AddSubExtraShortsPlayer
            isModal
            lessonId={target.lessonId}
            closeLabel={closeLabel}
            onClose={onClose}
          />
        )}

        {target.kind === 'add_sub_early_lesson' && (
          <AddSubEarlyShortsPlayer
            isModal
            lessonId={target.lessonId}
            closeLabel={closeLabel}
            onClose={onClose}
          />
        )}

        {target.kind === 'red_frac5_lesson' && (
          <RedFrac5ShortsPlayer
            isModal
            lessonId={target.lessonId}
            closeLabel={closeLabel}
            onClose={onClose}
          />
        )}

        {target.kind === 'frac_add4_lesson' && (
          <FracAdd4ShortsPlayer
            isModal
            lessonId={target.lessonId}
            closeLabel={closeLabel}
            onClose={onClose}
          />
        )}

        {target.kind === 'mixed5_lesson' && (
          <Mixed5ShortsPlayer
            isModal
            lessonId={target.lessonId}
            closeLabel={closeLabel}
            onClose={onClose}
          />
        )}

        {target.kind === 'divmul5_lesson' && (
          <DivMul5ShortsPlayer
            isModal
            lessonId={target.lessonId}
            closeLabel={closeLabel}
            onClose={onClose}
          />
        )}

        {target.kind === 'fracadd5_lesson' && (
          <FracAdd5ShortsPlayer
            isModal
            lessonId={target.lessonId}
            closeLabel={closeLabel}
            onClose={onClose}
          />
        )}

        {target.kind === 'fracdiv6_2_lesson' && (
          <FracDiv6_2ShortsPlayer
            isModal
            lessonId={target.lessonId}
            closeLabel={closeLabel}
            onClose={onClose}
          />
        )}

        {target.kind === 'fracdec3_lesson' && (
          <FracDec3ShortsPlayer
            isModal
            lessonId={target.lessonId}
            closeLabel={closeLabel}
            onClose={onClose}
          />
        )}

        {target.kind === 'ratio6_lesson' && (
          <Ratio6ShortsPlayer
            isModal
            lessonId={target.lessonId}
            closeLabel={closeLabel}
            onClose={onClose}
          />
        )}
      </div>
    </div>
  );
};
