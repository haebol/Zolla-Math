import React from 'react';
import { ArrowLeft, Pause, Play } from 'lucide-react';

interface ShortsCompactControlBarProps {
  progress01: number;
  onSeek01: (value01: number) => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onBack: () => void;
  accentColor?: 'violet' | 'emerald' | 'slate';
}

export const ShortsCompactControlBar: React.FC<ShortsCompactControlBarProps> = ({
  progress01,
  onSeek01,
  isPlaying,
  onTogglePlay,
  onBack,
  accentColor = 'slate',
}) => {
  const clamped = Math.max(0, Math.min(1, progress01));
  const sliderVal = Math.round(clamped * 1000);

  const sliderAccentClass =
    accentColor === 'emerald'
      ? 'accent-emerald-600'
      : accentColor === 'violet'
      ? 'accent-violet-600'
      : 'accent-slate-900';

  return (
    <div className="w-full border-2 border-slate-900 bg-white px-2 py-1.5 flex items-center gap-2 shadow-[3px_3px_0px_#141B29]">
      <input
        type="range"
        min={0}
        max={1000}
        step={1}
        value={sliderVal}
        onChange={(e) => onSeek01(Number(e.target.value) / 1000)}
        aria-label="재생 위치 이동"
        className={`flex-1 min-w-0 h-8 cursor-pointer ${sliderAccentClass}`}
      />

      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={isPlaying ? '일시정지' : '재생'}
        title={isPlaying ? '일시정지' : '재생'}
        className={`w-9 h-9 aspect-square shrink-0 border-2 border-slate-900 inline-flex items-center justify-center cursor-pointer transition-colors ${
          isPlaying
            ? 'bg-amber-300 hover:bg-amber-400 text-slate-900'
            : 'bg-slate-900 hover:bg-slate-800 text-white'
        }`}
      >
        {isPlaying ? (
          <Pause className="w-4 h-4" />
        ) : (
          <Play className="w-4 h-4 fill-current" />
        )}
      </button>

      <button
        type="button"
        onClick={onBack}
        aria-label="돌아가기"
        title="돌아가기"
        className="w-9 h-9 aspect-square shrink-0 border-2 border-slate-900 bg-white hover:bg-slate-100 text-slate-900 inline-flex items-center justify-center cursor-pointer transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
      </button>
    </div>
  );
};
