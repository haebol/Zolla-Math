import React, { useEffect } from 'react';
import { DIV_BIBLE_PRESETS } from '../utils/divBibleEngine';
import { DivLessonId, getDivLessonConfig } from '../data/divLessonConfigs';
import { DivBibleJollamanStudio } from './DivBibleJollamanStudio';

interface DivLessonShortsPlayerProps {
  lessonId: DivLessonId;
  onClose: () => void;
  closeLabel?: string;
  isModal?: boolean;
}

export const DivLessonShortsPlayer: React.FC<DivLessonShortsPlayerProps> = ({
  lessonId,
  onClose,
  closeLabel = '목록',
  isModal = false,
}) => {
  const config = getDivLessonConfig(lessonId);

  useEffect(() => {
    if (!isModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isModal, onClose]);

  return (
    <DivBibleJollamanStudio
      initialDividend={config.dividend}
      initialDivisor={config.divisor}
      lockedLessonTitle={config.title}
      lessonBadge={config.badge}
      suppressUnderQTrap={config.suppressUnderQTrap}
      onClose={onClose}
      closeLabel={closeLabel}
      isModal={isModal}
    />
  );
};

export const DIV_BIBLE_MASTER_LABEL = DIV_BIBLE_PRESETS[0].label;
